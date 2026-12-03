# Moteur Logique — Variables, Jauges & Règles de Décision

Ce document définit le moteur mathématique complet du jeu. Il est volontairement **simple, déterministe et sans cas particulier caché** afin de garantir une intégration propre dans le code mobile et une cohérence narrative totale sur les 16 parcours.

---

## 1. Variables d'État d'une Partie

### 1.1. Historique des 4 Choix
- `Choix1` ∈ `{"A", "B"}` — Acte 1 (J-21 : Architecture serveurs)
- `Choix2` ∈ `{"A", "B"}` — Acte 2 (J-10 : Protection anti-bots)
- `Choix3` ∈ `{"A", "B"}` — Acte 3 (Jour J, 09h45 : Calibrage pré-ouverture)
- `Choix4` ∈ `{"A", "B"}` — Acte 4 (Jour J, 10h05 : Pilotage de crise en direct)

### 1.2. Les 3 Jauges Invisibles

Les 3 jauges évoluent en arrière-plan à chaque choix. Elles ne sont **jamais affichées sous forme de chiffres bruts** pendant la partie (pour éviter l'effet « tableur »), mais **traduites visuellement et humainement** par les courbes de la *war room* et les réactions de Clara, Mehdi et Sonia.

| Jauge | Code | Valeur de départ | Plage réelle atteinte | Nature & Rôle |
| :--- | :---: | :---: | :---: | :--- |
| **Stabilité** | `STA` | **`4`** | `0` à `9` | Capacité de l'infrastructure (serveurs + base de données) à encaisser le pic de 10h00 et la vague Instagram de 10h05 sans panne `503`. |
| **Sécurité** | `SEC` | **`3`** | `0` à `7` | Capacité du dispositif anti-fraude à bloquer les bots de *scalpers* avant qu'ils ne raflent le stock. |
| **Expérience / Budget** | `UXB` | **`0`** | `-6` à `+6` | **Jauge d'équilibre bipolaire** modélisant la tension permanente entre **Confort UX / Dépense** (pôle positif `+`) et **Rigueur Budgétaire / Friction UX** (pôle négatif `-`). |

> **Pourquoi une jauge bipolaire pour `UXB` ?**
> Dans le monde réel comme dans *Horizon Sound*, les décisions qui **verrouillent le budget** (file d'attente fixe, contrôles stricts, bridage, pause technique) créent de la **friction utilisateur** (`UXB < 0`), tandis que les décisions qui **suppriment toute friction** (Cloud élastique sans plafond, pas de file, serveurs relais d'urgence) exposent la **trésorerie du festival** (`UXB > 0`).
> Une seule jauge centrée sur `0` permet ainsi de détecter proprement les **deux déséquilibres opposés** :
> - Trop haut (`UXB >= +3`) → **Budget explosé** (Fin 3)
> - Trop bas (`UXB <= -3`) → **Expérience sacrifiée** (Fin 4)
> - Zone centrale (`-2 <= UXB <= +2`) → **Équilibre UX / Budget réussi** (Fin 5 si `STA` et `SEC` tiennent)

---

## 2. Table Exacte des Modificateurs par Choix

Chaque choix applique des modificateurs entiers compris dans `{-2, -1, 0, +1, +2}` :

| Acte & Moment | Option | Intitulé de la décision | `Δ STA` | `Δ SEC` | `Δ UXB` | Logique métier & compromis incarné |
| :--- | :---: | :--- | :---: | :---: | :---: | :--- |
| **Acte 1**<br>J-21<br>*Architecture* | **1A** | **Cloud élastique automatique** | **`+2`** | `0` | **`+2`** | Auto-scaling : forte réserve de stabilité (`+2`), zéro attente UX mais facture exposée aux pics (`+2`). Ne filtre pas les bots en soi (`0`). |
| **Acte 1**<br>J-21<br>*Architecture* | **1B** | **File d'attente virtuelle (serveurs fixes)** | `0` | `0` | **`-1`** | Tient la charge nominale sans réserve élastique (`0`), ne filtre pas les bots (`0`), verrouille le budget au prix d'une file d'attente (`-1`). |
| **Acte 2**<br>J-10<br>*Sécurité* | **2A** | **Bouclier maximal** *(SMS + Captcha + anti-VPN)* | `0` | **`+2`** | **`-2`** | Ne change pas le plafond serveur face aux humains (`0`), stoppe quasi tous les bots (`+2`), mais forte friction mobile pour coût modéré (`-2`). |
| **Acte 2**<br>J-10<br>*Sécurité* | **2B** | **Filtrage discret comportemental** | **`-1`** | **`-2`** | **`+1`** | Les requêtes bots atteignent les serveurs (`-1`), les scalpers pros contournent (`-2`), mais parcours humain ultra-fluide en 15s (`+1`). |
| **Acte 3**<br>Jour J, 09h45<br>*Pré-ouverture* | **3A** | **Protéger le système et la marge** *(plafonner / resserrer / durcir)* | **`+1`** | **`+1`** | **`-1`** | Soulage l'infrastructure (`+1`), durcit les filtres (`+1`), contient la facture mais ajoute de la friction (`-1`). |
| **Acte 3**<br>Jour J, 09h45<br>*Pré-ouverture* | **3B** | **Protéger l'expérience des fans** *(ouvrir les vannes / assouplir)* | **`-2`** | **`-1`** | **`+2`** | Expose directement les serveurs au rush de 10h00 (`-2`), crée des brèches anti-bots (`-1`), maximise la fluidité mais gonfle les coûts (`+2`). |
| **Acte 4**<br>Jour J, 10h05<br>*Crise Story Insta* | **4A** | **Action technique radicale** *(Pause 10 min + purge)* | **`+2`** | **`+1`** | **`-2`** | Décharge la base en urgence (`+2`), éjecte les sessions bots actives (`+1`), coupe toute dérive budgétaire mais choc UX fort (`-2`). |
| **Acte 4**<br>Jour J, 10h05<br>*Crise Story Insta* | **4B** | **Ajustement en vol** *(rester ouvert + 1 billet max + relais d'urgence)* | **`-1`** | `0` | **`+1`** | Maintient les serveurs sous très haute pression (`-1`), la limite 1 billet compense la seconde vague sans purger l'existant (`0`), évite la coupure mais ajoute un coût d'appoint (`+1`). |

---

## 3. Règles des Points de Croisement Dynamiques

### 3.1. Croisement n°1 — Acte 3 (Jour J, 09h45)
Déterminé directement par le couple `(Choix1, Choix2)` → **4 variantes d'ouverture** :

| Variante | Condition exacte | Jauges à 09h45 `(STA, SEC, UXB)` | Tension dominante dans la war room |
| :--- | :--- | :---: | :--- |
| **`3-AA`** | `[SI Choix1=A ET Choix2=A]` | `(6, 5, 0)` | Système blindé, mais SMS/Captcha qui chauffent les réseaux + auto-scaling déjà sollicité par les tentatives répétées. |
| **`3-AB`** | `[SI Choix1=A ET Choix2=B]` | `(5, 1, +3)` | **Alerte rouge Mehdi + Clara :** des milliers de bots testent le site et font déjà flamber la facture Cloud avant 10h00. |
| **`3-BA`** | `[SI Choix1=B ET Choix2=A]` | `(4, 5, -3)` | **Alerte rouge Sonia :** budget intact et zéro bot, mais file déjà estimée à 45 min + SMS lents (`#HorizonGalere`). |
| **`3-BB`** | `[SI Choix1=B ET Choix2=B]` | `(3, 1, 0)` | **Piège silencieux :** budget OK et fans sereins, mais des fermes de bots remplissent la file d'attente et poussent les serveurs fixes à 75 %. |

### 3.2. Croisement n°2 — Acte 4 (Jour J, 10h05)
Evalué **après le Choix 3** (à l'arrivée de la story Instagram + seconde vague de bots) selon les jauges courantes, dans cet ordre de priorité strict (partition exhaustive sans chevauchement) :

| Priorité | Variante | Condition exacte à 10h05 | Chemins concernés | Crise vécue en direct |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **`4-CRITIQUE`** | `[SI STA <= 2]` | `BAB`, `BBB` | **Surchauffe serveurs fixes (CPU 98 %) :** la base de données est à deux doigts de l'erreur 503. |
| 2 | **`4-BOTS`** | `[SINON SI SEC <= 1]` | `ABB` | **Hémorragie Scalpers en direct :** le Cloud tient, mais les bots vident le stock à vitesse éclair. |
| 3 | **`4-BUDGET`** | `[SINON SI UXB >= 1]` | `AAB`, `ABA` | **Emballement facture Cloud :** l'alerte de Clara passe les 14 000 € en 5 min face à la story Instagram. |
| 4 | **`4-FRICTION`** | `[SINON]` *(soit `UXB <= 0`)* | `AAA`, `BAA`, `BBA` | **Engorgement & grogne sociale :** le système tient, mais la file/sécurité bloque la vague Instagram. |

---

## 4. Arbre de Résolution des 5 Fins (Post-Choix 4)

Après application des modificateurs du Choix 4, la fin atteinte est déterminée par l'algorithme suivant, dans un **ordre de priorité physique/réaliste** (une panne totale prime sur une revente ; une rafle par les bots prime sur le budget ; sinon l'équilibre UX/Budget tranche) :

```text
SI STA <= 1 :
    -> FIN 1 : Le Crash au décollage — « Erreur 503 : Horizon Out »

SINON SI SEC <= 1 :
    -> FIN 2 : Le Décollage détourné — « Le Paradis des Scalpers »

SINON SI UXB >= 3 :
    -> FIN 3 : Le Décollage à perte — « Complet, mais à quel prix ? »

SINON SI UXB <= -3 :
    -> FIN 4 : Le Décollage dans la douleur — « La Traversée du Désert »

SINON (STA >= 2 ET SEC >= 2 ET -2 <= UXB <= +2) :
    -> FIN 5 : L'Orbite parfaite — « Sold Out en 18 Minutes »
```

---

## 5. Garanties d'Équilibrage & Propriétés Mathématiques

- **Aucune option « piège » irrécupérable dès le début :**
  Les 4 parcours menant à la **Fin 5 (Orbite parfaite)** sont `AAAB`, `AABA`, `ABAA` et `BBAB`.
  Chacune des 8 options individuelles (`1A`, `1B`, `2A`, `2B`, `3A`, `3B`, `4A`, `4B`) appartient à **au moins un chemin gagnant**.
- **Haute agentivité jusqu'au dernier clic :**
  Sur les 8 états possibles avant le Choix 4, **6 états sur 8** mènent à deux fins différentes selon que le joueur choisit `4A` ou `4B`. De plus, selon la crise vécue à 10h05, c'est tantôt **`4A`** (`AAB`, `ABA`) tantôt **`4B`** (`AAA`, `BBA`) qui conduit à la Fin 5 : impossible de gagner en cliquant toujours sur la même lettre.
- **Équilibre des 5 fins sur les 16 combinaisons :**
  - **Fin 1 (Crash 503)** : 2 chemins (12,5 %)
  - **Fin 2 (Paradis des Scalpers)** : 3 chemins (18,75 %)
  - **Fin 3 (Décollage à perte)** : 2 chemins (12,5 %)
  - **Fin 4 (Traversée du Désert)** : 5 chemins (31,25 %)
  - **Fin 5 (Orbite parfaite)** : 4 chemins (25,0 %)
- **Modulation fine de l'écran de bilan chiffré :**
  Même lorsque deux parcours proches aboutissent à la même famille de fin (ex. `ABBA` et `ABBB` en Fin 2, ou `BAAA` et `BAAB` en Fin 4), leurs valeurs exactes `(STA, SEC, UXB)` permettent d'ajuster les 3 compteurs chiffrés de l'épilogue (*% vrais fans*, *facture serveurs*, *temps d'attente moyen*), renforçant le sentiment d'impact réel au rejeu.
