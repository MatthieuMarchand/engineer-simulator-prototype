# Matrice Exhaustive des 16 Chemins (`AAAA` à `BBBB`)

> **Rappel des valeurs initiales :** `STA = 4`, `SEC = 3`, `UXB = 0`
> **Légende des choix :**
> - **C1 (J-21) :** `A` = Cloud élastique (`+2, 0, +2`) | `B` = File d'attente fixe (`0, 0, -1`)
> - **C2 (J-10) :** `A` = Bouclier SMS/Captcha (`0, +2, -2`) | `B` = Filtrage discret (`-1, -2, +1`)
> - **C3 (09h45) :** `A` = Protéger système/marge (`+1, +1, -1`) | `B` = Protéger expérience fans (`-2, -1, +2`)
> - **C4 (10h05) :** `A` = Pause technique 10 min + purge (`+2, +1, -2`) | `B` = Ajustement en vol (`-1, 0, +1`)

---

## 1. Tableau Maître des 16 Combinaisons

| # | Chemin | Jauges à 09h45<br>`(STA, SEC, UXB)` | Variante Acte 3<br>*(09h45)* | Jauges à 10h05<br>`(STA, SEC, UXB)` | Variante Acte 4<br>*(10h05)* | Score Final<br>`(STA, SEC, UXB)` | Fin Atteinte | Justification Narrative Synthétique |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| 1 | **`AAAA`** | `(6, 5, 0)` | **`3-AA`** | `(7, 6, -1)` | **`4-FRICTION`** | **`(9, 7, -3)`** | **Fin 4** — *La Traversée du Désert* | Cloud + Bouclier + Bridage + Pause 10 min : 3 couches de freins empilées, vente interminable malgré zéro bug. |
| 2 | **`AAAB`** | `(6, 5, 0)` | **`3-AA`** | `(7, 6, -1)` | **`4-FRICTION`** | **`(6, 6, 0)`** | **Fin 5** — *Sold Out en 18 Minutes* | Cloud + Bouclier, plafonné tôt à 09h45 (budget sauvé), puis piloté en vol sans coupure à 10h05 (UX rattrapée). |
| 3 | **`AABA`** | `(6, 5, 0)` | **`3-AA`** | `(4, 4, +2)` | **`4-BUDGET`** | **`(6, 5, 0)`** | **Fin 5** — *Sold Out en 18 Minutes* | Cloud + Bouclier assouplis à 09h45 (vente éclair), puis pause chirurgicale à 10h05 qui coupe l'emballement Cloud à temps. |
| 4 | **`AABB`** | `(6, 5, 0)` | **`3-AA`** | `(4, 4, +2)` | **`4-BUDGET`** | **`(3, 4, +3)`** | **Fin 3** — *Complet, mais à quel prix ?* | Cloud sans plafond + ouverture des vannes à 09h45 + capacité d'urgence à 10h05 : fans ravis, facture à 68 000 €. |
| 5 | **`ABAA`** | `(5, 1, +3)` | **`3-AB`** | `(6, 2, +2)` | **`4-BUDGET`** | **`(8, 3, 0)`** | **Fin 5** — *Sold Out en 18 Minutes* | Départ fluide (Cloud + Discret) redressé à 09h45 (durcissement) puis purgé à 10h05 : bots éjectés, facture contenue, reprise éclair. |
| 6 | **`ABAB`** | `(5, 1, +3)` | **`3-AB`** | `(6, 2, +2)` | **`4-BUDGET`** | **`(5, 2, +3)`** | **Fin 3** — *Complet, mais à quel prix ?* | Les bots ont fait flamber le Cloud dès 09h30 ; malgré le durcissement de 09h45, la capacité d'urgence à 10h05 explose la facture. |
| 7 | **`ABBA`** | `(5, 1, +3)` | **`3-AB`** | `(3, 0, +5)` | **`4-BOTS`** | **`(5, 1, +3)`** | **Fin 2** — *Le Paradis des Scalpers* | Autoroute Cloud sans vrai filtre ouverte jusqu'à 10h05 : la pause arrive trop tard, plus d'un tiers du stock est déjà chez les bots. |
| 8 | **`ABBB`** | `(5, 1, +3)` | **`3-AB`** | `(3, 0, +5)` | **`4-BOTS`** | **`(2, 0, +6)`** | **Fin 2** — *Le Paradis des Scalpers* | Pire scénario anti-fraude : Cloud ultra-rapide + aucun verrou réel (`2B+3B+4B`). 80 000 places parties en 4 min, ~48 % aux scalpers. |
| 9 | **`BAAA`** | `(4, 5, -3)` | **`3-BA`** | `(5, 6, -4)` | **`4-FRICTION`** | **`(7, 7, -6)`** | **Fin 4** — *La Traversée du Désert* | Prudence absolue à chaque acte : budget nickel et zéro bot, mais 3h30 d'attente et triple SMS. |
| 10 | **`BAAB`** | `(4, 5, -3)` | **`3-BA`** | `(5, 6, -4)` | **`4-FRICTION`** | **`(4, 6, -3)`** | **Fin 4** — *La Traversée du Désert* | File stricte + Bouclier + resserrage à 09h45 : éviter la pause à 10h05 limite un peu la casse, mais le goulot reste interminable. |
| 11 | **`BABA`** | `(4, 5, -3)` | **`3-BA`** | `(2, 4, -1)` | **`4-CRITIQUE`** | **`(4, 5, -3)`** | **Fin 4** — *La Traversée du Désert* | Ouverture des vannes sur serveurs fixes à 09h45 : la pause à 10h05 évite le crash 503 de justesse, au prix d'une vente très pénible. |
| 12 | **`BABB`** | `(4, 5, -3)` | **`3-BA`** | `(2, 4, -1)` | **`4-CRITIQUE`** | **`(1, 4, 0)`** | **Fin 1** — *Erreur 503 : Horizon Out* | Serveurs fixes + vannes de la file ouvertes à 09h45 + refus de couper face à la story Insta : les vrais humains suffisent à faire tomber la base ! |
| 13 | **`BBAA`** | `(3, 1, 0)` | **`3-BB`** | `(4, 2, -1)` | **`4-FRICTION`** | **`(6, 3, -3)`** | **Fin 4** — *La Traversée du Désert* | File + Discret corrigés à 09h45, puis sur-freinés par une pause de 10 min à 10h05 : sécurité et budget sauvés, mais attente trop longue. |
| 14 | **`BBAB`** | `(3, 1, 0)` | **`3-BB`** | `(4, 2, -1)` | **`4-FRICTION`** | **`(3, 2, 0)`** | **Fin 5** — *Sold Out en 18 Minutes* | **Parcours signature :** File (budget sûr) + Discret (fluide) + durcissement à 09h45 (bots bloqués) + ajustement en vol à 10h05 (vague absorbée). |
| 15 | **`BBBA`** | `(3, 1, 0)` | **`3-BB`** | `(1, 0, +2)` | **`4-CRITIQUE`** | **`(3, 1, 0)`** | **Fin 2** — *Le Paradis des Scalpers* | File ouverte en grand à 09h45 avec des bots dedans : la pause à 10h05 sauve les serveurs fixes du 503, mais les bots ont déjà pillé la vente. |
| 16 | **`BBBB`** | `(3, 1, 0)` | **`3-BB`** | `(1, 0, +2)` | **`4-CRITIQUE`** | **`(0, 0, +3)`** | **Fin 1** — *Erreur 503 : Horizon Out* | Effondrement total : serveurs fixes saturés par les bots + vannes ouvertes + refus de pause face au tsunami Instagram → panne 503 de 2 heures. |

---

## 2. Synthèse de Répartition & Contrôle de Qualité

### 2.1. Distribution des 5 Fins
| Fin | Nombre de chemins | Part | Chemins exacts |
| :--- | :---: | :---: | :--- |
| **Fin 1** — *Erreur 503 : Horizon Out* (Crash) | **2** | 12,5 % | `BABB`, `BBBB` |
| **Fin 2** — *Le Paradis des Scalpers* (Fraude) | **3** | 18,75 % | `ABBA`, `ABBB`, `BBBA` |
| **Fin 3** — *Complet, mais à quel prix ?* (Budget) | **2** | 12,5 % | `AABB`, `ABAB` |
| **Fin 4** — *La Traversée du Désert* (Friction) | **5** | 31,25 % | `AAAA`, `BAAA`, `BAAB`, `BABA`, `BBAA` |
| **Fin 5** — *Sold Out en 18 Minutes* (Orbite parfaite) | **4** | 25,0 % | `AAAB`, `AABA`, `ABAA`, `BBAB` |
| **TOTAL** | **16** | **100 %** | Toutes les combinaisons couvertes |

### 2.2. Vérification de l'Équité des Options dans la Fin 5 (Orbite parfaite)
Les 4 chemins optimaux démontrent qu'il n'existe **aucune réponse magique unique** mais **4 architectures d'équilibre viables** :

- **`AAAB`** (*Cloud + Bouclier + Plafonner 09h45 + En vol 10h05*) : sécurité et puissance tôt, discipline budgétaire avant l'ouverture, souplesse en crise.
- **`AABA`** (*Cloud + Bouclier + Assouplir 09h45 + Pause chirurgicale 10h05*) : accélération à l'ouverture, coupe-circuit net au moment du pic Instagram.
- **`ABAA`** (*Cloud + Discret + Durcir/Plafonner 09h45 + Purge 10h05*) : pari fluide au départ, correction rapide face aux signaux faibles bots.
- **`BBAB`** (*File + Discret + Durcir 09h45 + En vol 10h05*) : maîtrise budgétaire dès J-21, parcours rapide et ajustement chirurgical en direct.

| Acte | Nb de Fin 5 avec `A` | Nb de Fin 5 avec `B` | Verdict |
| :--- | :---: | :---: | :--- |
| **Choix 1** (Architecture) | 3 (`AAAB`, `AABA`, `ABAA`) | 1 (`BBAB`) | ✅ Les deux architectures peuvent gagner |
| **Choix 2** (Sécurité) | 2 (`AAAB`, `AABA`) | 2 (`ABAA`, `BBAB`) | ✅ Équilibre exact 50/50 |
| **Choix 3** (09h45) | 3 (`AAAB`, `ABAA`, `BBAB`) | 1 (`AABA`) | ✅ Les deux arbitrages peuvent gagner |
| **Choix 4** (10h05) | 2 (`AABA`, `ABAA`) | 2 (`AAAB`, `BBAB`) | ✅ Équilibre exact 50/50 |

---

## 3. Matrice des Indicateurs Chiffrés (Écran de Bilan Final)

Pour renforcer le feedback de rejeu, l'écran de bilan affiche **3 indicateurs concrets** calibrés selon la fin et la nuance exacte du parcours (en plus du compteur `Fins débloquées : X/5`) :

| Chemin(s) | Fin | Billets aux vrais fans | Facture serveurs (budget 15 000 €) | Temps d'attente moyen |
| :--- | :--- | :---: | :---: | :---: |
| `BBBB` | Fin 1 *(Crash 503)* | `12 %` *(vente annulée)* | `14 800 €` *(+ coûts relance)* | `2h05 (Site HS)` |
| `BABB` | Fin 1 *(Crash 503)* | `19 %` *(vente annulée)* | `14 500 €` *(+ coûts relance)* | `1h50 (Site HS)` |
| `ABBB` | Fin 2 *(Scalpers)* | `52 %` *(48 % bots !)* | `34 000 €` | `1 min (4 min total)` |
| `ABBA` | Fin 2 *(Scalpers)* | `61 %` *(39 % bots !)* | `24 500 €` | `12 min` |
| `BBBA` | Fin 2 *(Scalpers)* | `63 %` *(37 % bots !)* | `14 600 €` | `18 min` |
| `AABB` | Fin 3 *(Budget)* | `93 %` | **`68 000 €`** *(×4,5 !)* | `3 min` |
| `ABAB` | Fin 3 *(Budget)* | `86 %` | **`54 000 €`** *(×3,6 !)* | `5 min` |
| `BAAA` | Fin 4 *(Désert)* | `99 %` | `13 200 €` | **`3h15`** |
| `AAAA`, `BAAB`, `BABA`, `BBAA` | Fin 4 *(Désert)* | `95 % – 98 %` | `13 800 € – 15 400 €` | **`2h10 – 2h45`** |
| `AAAB`, `BBAB` | Fin 5 *(Orbite)* | **`94 % – 96 %`** | **`14 200 € – 14 700 €`** | **`6 – 8 min`** |
| `AABA`, `ABAA` | Fin 5 *(Orbite)* | **`93 % – 95 %`** | **`14 500 € – 14 900 €`** | **`10 min` *(pause incluse, Sold Out 10h18)*** |
