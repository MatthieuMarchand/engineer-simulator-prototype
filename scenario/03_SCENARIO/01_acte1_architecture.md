# Acte 1 — J-21 : « Les Fondations du Pas de Tir » (L'Architecture)

- **Horodatage in-game :** `J-21 — Lundi, 09h30` → Feedback immédiat jusqu'à `J-11 — 22h40`
- **Thématique numérique :** **Cloud élastique (Auto-scaling) vs File d'attente virtuelle (Serveurs fixes)**
- **Jauges en entrée :** `STA=4`, `SEC=3`, `UXB=0`
- **Arbitrage central :** *Comment encaisser 200 000 connexions simultanées à 10h00 sans planter ni exploser la facture ?*

---

## Séquence 1.1 — Exposé du Dilemme (`J-21 — 09h30`)

`[UI: VISIO_EQUIPE | Participants : Clara, Mehdi, Sonia]`

**Mehdi** *(partage son écran avec deux schémas simples)*
« En trois semaines, on a deux architectures réalistes. Soit on loue un **Cloud élastique**, soit on monte une **file d'attente virtuelle**. »

**Clara** *(fronce les sourcils)*
« En français, ça donne quoi — et surtout ça nous coûte combien ? »

**Mehdi**
« Le Cloud élastique, c'est comme ouvrir automatiquement 50 caisses de supermarché dès qu'un bus arrive. Zéro queue, le site ne bronche pas... mais tu paies chaque caisse à la minute. »

**Mehdi**
« La file d'attente, c'est un videur à l'entrée. On loue un nombre fixe de serveurs, la facture est connue d'avance, et le site fait rentrer les acheteurs par petits groupes. »

**Sonia** *(s'agite aussitôt)*
« Attends, "par petits groupes" ça veut dire 40 minutes devant une barre jaune qui n'avance pas ? Un lycéen qui a 10 minutes à la récré pour prendre sa place, il va péter un câble ! »

**Sonia**
« C'est censé être un moment de fête, pas un dossier de la CAF. Franchement, il nous faut le Cloud élastique. »

**Clara** *(coupe sec)*
« Et si le trafic est encore plus gros que prévu, ou que ça dérape ? Avec un Cloud à la minute, ma facture peut doubler sans prévenir. »

**Clara**
« 15 000 euros, c'est déjà le cachet de deux groupes sur la scène B. Avec la file d'attente, au moins, on sait exactement ce qu'on signe. »

**Mehdi** *(se cale dans sa chaise en te regardant)*
« Tu as les deux cartes sur la table. C'est toi qui arbitres : si tu signes, je déploie dès cet après-midi. »

---

## Séquence 1.2 — CHOIX 1 (`[UI: CHOIX_BINAIRE]`)

> **Ton arbitrage (J-21) :** *Quelle architecture choisis-tu pour encaisser la vague de 10h00 ?*

- **Option 1A — Déployer un Cloud élastique automatique**
  - *En clair :* Les serveurs montent en puissance tout seuls selon le trafic. Zéro attente pour les fans, mais la facture varie en temps réel.
  - `[SET Choix1="A"]`
  - `[EFFET: STA+2, SEC+0, UXB+2]` *(Jauges résultantes : `STA=6, SEC=3, UXB=+2`)*

- **Option 1B — Installer une file d'attente virtuelle stricte**
  - *En clair :* Serveurs fixes et budget verrouillé dans les 15 000 €, mais les fans patientent dans un sas avant d'accéder aux billets.
  - `[SET Choix1="B"]`
  - `[EFFET: STA+0, SEC+0, UXB-1]` *(Jauges résultantes : `STA=4, SEC=3, UXB=-1`)*

---

## Séquence 1.3 — Feedback Immédiat & Suivi de Terrain (`J-21 → J-11`)

### Branche A — Cloud élastique automatique
`[SI Choix1=A]`

#### 1. Réaction à chaud en visio (`J-21 — 09h38`)

**Sonia** *(lève les deux poings)*
« Oui ! Merci ! Les fans vont cliquer à 10h00 et arriver direct sur la billetterie, ça va être ultra-propre sur les réseaux. »

**Clara** *(soupir court, signe le bon de commande)*
« OK, je te fais confiance. Mais tu gardes un œil collé au compteur Cloud — je n'ai pas de chèque en blanc pour sauver la mise. »

**Mehdi** *(note déjà dans son terminal)*
« Reçu. Côté solidité, on va encaisser un raz-de-marée sans trembler. Par contre, on a intérêt à savoir *qui* on laisse entrer sur ces serveurs payés à la minute. »

#### 2. Déploiement & Test de charge (`J-14 — Lundi, 16h20`)

`[UI: CHAT_PRO | Canal #horizon-lancement]`

**Mehdi**
« Test de charge terminé. On vient de balancer 200 000 faux visiteurs simultanés sur la plateforme pendant 15 minutes. »

`[UI: DASHBOARD]`
> **RAPPORT TEST DE CHARGE — J-14 (CLOUD ÉLASTIQUE)**
> - **Pic simulé :** `200 000 connexions`
> - **Temps de réponse moyen :** `0,3 seconde` *(Vert)*
> - **Erreurs / Plantages :** `0 %` *(Vert)*
> - **Instances allumées automatiquement :** `48 serveurs`
> - **Coût brûlé sur ces 15 minutes de test :** `1 850 €` *(Orange)*

**Sonia**
« 0,3 seconde pour 200 000 personnes ?! C'est plus rapide que mon appli bancaire. Je peux teaser "zéro bug, zéro attente" sur Insta ? »

**Mehdi**
« Ne t'emballe pas trop vite. Regarde la dernière ligne du rapport avant de poster quoi que ce soit. »

**Clara** *(répond 20 secondes plus tard)*
« 1 850 € juste pour un quart d'heure de simulation... Si la vente dure une heure au lieu de vingt minutes, on est morts. On surveille ça comme le lait sur le feu. »

`[FIN SI]`

---

### Branche B — File d'attente virtuelle stricte
`[SI Choix1=B]`

#### 1. Réaction à chaud en visio (`J-21 — 09h38`)

**Clara** *(épaules qui se relâchent aussitôt)*
« 14 200 € devis ferme, tout compris. Là, je peux dormir tranquille et garder ma scène B intacte. Merci d'avoir pensé à la trésorerie. »

**Sonia** *(souffle en faisant la moue)*
« Bon... j'ai compris le message. Je vais préparer des messages un peu fun sur la page d'attente pour éviter que tout le monde rage dès 10h01. »

**Mehdi** *(hoche la tête)*
« C'est carré. Tant qu'on laisse le sas faire son boulot, nos serveurs fixes tiendront. Mais retiens bien une chose : si on ouvre la porte trop vite le jour J, il n'y a aucun filet derrière. »

#### 2. Déploiement & Test de charge (`J-14 — Lundi, 16h20`)

`[UI: CHAT_PRO | Canal #horizon-lancement]`

**Mehdi**
« Test de charge terminé. 200 000 faux visiteurs envoyés d'un coup dans le sas virtuel. »

`[UI: DASHBOARD]`
> **RAPPORT TEST DE CHARGE — J-14 (FILE D'ATTENTE FIXE)**
> - **Pic simulé :** `200 000 connexions`
> - **Charge serveurs fixes :** `72 %` *(Vert)*
> - **Facture engagée :** `14 200 € / 15 000 €` *(Vert — verrouillé)*
> - **Temps d'attente estimé (fin de file) :** `38 minutes` *(Orange)*

**Clara**
« Zéro dépassement, serveurs dans le vert. Franchement, c'est exactement ce que j'attendais. »

**Sonia** *(envoie une capture d'écran de la page d'attente sur mobile)*
« Sauf qu'en fin de file, la barre affiche 38 minutes... J'ai fait tester à mon petit frère en Terminale : au bout de 4 minutes il a voulu fermer l'onglet. »

**Mehdi**
« Il fermera moins l'onglet que devant une page blanche. Mais oui, le jour J, il ne faudra pas grand-chose pour que la file s'allonge encore. »

`[FIN SI]`

---

## Séquence 1.4 — Transition vers l'Acte 2 (`J-11 — Jeudi, 22h40`)

`[UI: NOTIFICATION]`
> **Mehdi (Message direct — 22h40)**
> T'es encore réveillé(e) ? Oublie les tests de charge, j'ai un truc beaucoup moins drôle sur les logs de pré-inscription.

`[UI: NOTIFICATION]`
> **Mehdi (22h41)**
> On a des invités qui n'ont rien de lycéens fans d'électro. On fait un point d'urgence demain 14h avec Clara et Sonia.

`[GOTO: 02_acte2_securite.md]`
