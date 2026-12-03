# Acte 3 — Jour J, 09h45 : « T-15 Minutes » (Scène Pivot n°1)

- **Horodatage in-game :** `Jour J — Samedi, 09h45` → Feedback immédiat et allumage `10h00` (jusqu'à `10h04`)
- **Lieu / Ambiance :** *War room* en direct — écrans de monitoring, chat d'équipe, fil X/TikTok en temps réel.
- **Mécanique clé :** **Premier croisement dynamique** — 4 ouvertures radicalement différentes selon `(Choix1, Choix2)`.
- **Arbitrage central :** *À 15 minutes de l'ouverture, les pré-connexions explosent déjà. Faut-il brider/durcir pour protéger le système et la marge, ou ouvrir/assouplir pour protéger l'expérience des fans ?*

---

## Séquence 3.1 — Ouverture Dynamique en War Room (`Jour J — 09h45`)

### Variante `3-AA` : Le Bouclier qui chauffe le compteur
`[SI Choix1=A ET Choix2=A]` *(Cloud élastique + Bouclier maximal | Jauges : `STA=6, SEC=5, UXB=0`)*

`[UI: DASHBOARD_WAR_ROOM]`
> **WAR ROOM — 09h45 (T-15 MIN)**
> - **Pré-connectés :** `124 000`
> - **Charge Cloud :** `38 %` *(Vert)* | **Bots bloqués :** `99,4 %` *(Vert)*
> - **Compteur Cloud engagé :** `3 400 €` *(Orange — en hausse)*
> - **Réseaux sociaux :** *Plaintes SMS / Captcha en hausse*

**Mehdi** *(les yeux sur ses courbes vertes)*
« Côté technique, c'est propre : 124 000 personnes déjà sur la page, les serveurs sont à 38 % et quasi aucun bot ne passe le Bouclier. »

**Sonia** *(tourne son smartphone vers vous, déjà tendue)*
« Ouais, sauf que regarde mon fil X ! Des dizaines de lycéens galèrent à recevoir le SMS de pré-vérif et ratent le puzzle trois fois de suite sur mobile. »

**Clara** *(pointe un autre écran, sourcils froncés)*
« Et regardez mon compteur Cloud à droite : **3 400 €** déjà consommés avant même 10h00 ! Pourquoi ça monte comme ça si les ventes ne sont pas ouvertes ? »

**Mehdi**
« Parce que chaque fan qui rate son Captcha recharge trois fois la page — et notre Cloud élastique allume de nouveaux serveurs pour encaisser les rechargements. »

**Clara**
« Si on ne met pas un plafond sur le Cloud maintenant, on va exploser les 15 000 € dès 10h05. »

**Sonia**
« Et si tu rajoutes un frein par-dessus des SMS qui rament, on va se prendre un mur sur TikTok avant même d'ouvrir ! »

`[FIN SI]`

---

### Variante `3-AB` : L'Autoroute à Bots qui fait flamber la facture
`[SI Choix1=A ET Choix2=B]` *(Cloud élastique + Filtrage discret | Jauges : `STA=5, SEC=1, UXB=+3`)*

`[UI: DASHBOARD_WAR_ROOM]`
> **WAR ROOM — 09h45 (T-15 MIN)**
> - **Pré-connectés :** `168 000` *(dont trafic suspect massif)*
> - **Charge Cloud :** `64 %` *(Orange)* | **Activité bots :** `ALERTE ROUGE`
> - **Compteur Cloud engagé :** `6 200 €` *(ROUGE — hors budget)*
> - **Réseaux sociaux :** *Fans hyper excités, aucune plainte*

**Mehdi** *(se lève d'un bond devant son écran)*
« Alerte rouge ! J'ai des milliers de faux visiteurs qui bombardent déjà la billetterie pour pré-charger les formulaires. Notre filtrage discret les laisse entrer ! »

**Clara** *(blêmit en fixant la courbe de facturation)*
« Attends... le compteur Cloud affiche **6 200 euros** alors qu'on n'a pas encore vendu un seul billet ?! »

**Mehdi** *(sec)*
« Exactement ce que je craignais : le Cloud allume des dizaines de serveurs en automatique pour répondre à des *robots*. On paie leur échauffement. »

**Clara**
« Il faut durcir le filtre et plafonner le Cloud tout de suite ! Sinon on y laisse la chemise et les scalpers raflent tout à 10h00 ! »

**Sonia** *(essaie de temporiser)*
« Attendez ! Sur TikTok tout le monde est ultra-chaud, zéro plainte sur le site. Si on serre l'algo comportemental à l'arrache à 09h45, on risque de bloquer des milliers de vrais fans qui cliquent vite ! »

**Mehdi**
« Tu préfères bloquer 5 % de fans pressés ou regarder 40 % des places partir sur le marché noir ? »

`[FIN SI]`

---

### Variante `3-BA` : La File qui bout avant l'ouverture
`[SI Choix1=B ET Choix2=A]` *(File d'attente fixe + Bouclier maximal | Jauges : `STA=4, SEC=5, UXB=-3`)*

`[UI: DASHBOARD_WAR_ROOM]`
> **WAR ROOM — 09h45 (T-15 MIN)**
> - **Pré-connectés dans le sas :** `131 000`
> - **Charge serveurs fixes :** `45 %` *(Vert)* | **Bots bloqués :** `99,5 %` *(Vert)*
> - **Budget engagé :** `14 200 € fixe` *(Vert)*
> - **Temps d'attente estimé :** `45 min` | **Tendance X :** `#HorizonGalere` *(ROUGE)*

**Sonia** *(fait défiler son écran, vraiment nerveuse)*
« Regardez ce qui vient d'apparaître sur X : `#HorizonGalere`. La file affiche déjà 45 minutes avant 10h00 et les codes SMS mettent deux minutes à arriver ! »

**Sonia**
« Les fans ont l'impression qu'on les punit d'essayer d'acheter une place. Il faut ouvrir la file et alléger ce Captcha maintenant ! »

**Clara** *(regarde le hashtag, tendue)*
« Côté budget, on est nickel à 14 200 €... mais si ce hashtag monte en tendance France, nos sponsors vont m'appeler avant midi. On ne peut pas desserrer un peu ? »

**Mehdi** *(tape du doigt sur la courbe CPU)*
« Doucement. Nos serveurs fixes sont à 45 % *uniquement* parce que la file régule les entrées et que le Bouclier stoppe les bots. »

**Mehdi**
« Je vous rappelle qu'on n'a pas de Cloud élastique derrière. Si on ouvre grand les vannes à 10h00 et que le trafic explose, nos serveurs encaissent le choc en direct. »

`[FIN SI]`

---

### Variante `3-BB` : Les Bots cachés dans la File
`[SI Choix1=B ET Choix2=B]` *(File d'attente fixe + Filtrage discret | Jauges : `STA=3, SEC=1, UXB=0`)*

`[UI: DASHBOARD_WAR_ROOM]`
> **WAR ROOM — 09h45 (T-15 MIN)**
> - **Pré-connectés dans le sas :** `175 000`
> - **Charge serveurs fixes :** `75 %` *(Orange)* | **Budget :** `14 200 € fixe` *(Vert)*
> - **Suspects dans la file :** `~38 % de bots estimés` *(ROUGE)*
> - **Réseaux sociaux :** *Impatients mais fluides*

**Sonia** *(perplexe devant son tableau)*
« Bizarre... Les fans trouvent le site super fluide sans SMS, mais la file vient de prendre vingt minutes d'un coup. Il y a tant de monde que ça ? »

**Mehdi** *(zoome sur les adresses IP, visage fermé)*
« Non. Ce sont des fermes de bots. Notre filtrage discret ne les a pas tous arrêtés : ils prennent des milliers de numéros dans la file virtuelle. »

**Mehdi**
« Résultat : ils repoussent les vrais fans tout au bout de la queue, et nos serveurs fixes sont déjà à **75 % de charge** avant même l'ouverture. »

**Clara** *(inquiète)*
« 75 % avant 10h00 ?! Si on laisse rentrer tout ça en bloc dans quinze minutes, le site va tenir ? »

**Mehdi**
« Pas si on accélère la file. Il faut resserrer le débit et durcir le filtrage tout de suite pour éjecter les faux tickets. »

**Sonia**
« Mais si tu resserres la file maintenant, les vrais fans qui attendent déjà depuis 9h30 vont reculer encore plus ! On peut pas plutôt faire passer les gens plus vite ? »

`[FIN SI]`

---

## Séquence 3.2 — CHOIX 3 (`[UI: CHOIX_BINAIRE]`)

> **Ton arbitrage (`09h48` — T-12 min) :** *Quel réglage appliques-tu à chaud avant l'allumage de 10h00 ?*

- **Option 3A — Protéger le système et la marge**
  - `[SI Choix1=A]` *En clair :* Plafonner l'auto-scaling Cloud et durcir le filtrage dès maintenant pour contenir la facture et bloquer les bots.
  - `[SI Choix1=B]` *En clair :* Resserrer le débit de la file d'attente et durcir les contrôles anti-bots pour protéger les serveurs fixes.
  - `[SET Choix3="A"]`
  - `[EFFET: STA+1, SEC+1, UXB-1]`

- **Option 3B — Protéger l'expérience des fans**
  - `[SI Choix1=A]` *En clair :* Laisser le Cloud tourner sans plafond et assouplir les vérifications pour une ouverture ultra-fluide à 10h00.
  - `[SI Choix1=B]` *En clair :* Ouvrir plus largement les vannes de la file et garder un parcours souple pour désengorger avant 10h00.
  - `[SET Choix3="B"]`
  - `[EFFET: STA-2, SEC-1, UXB+2]`

---

## Séquence 3.3 — Feedback Immédiat : Compte à Rebours & Allumage (`09h50 → 10h04`)

### Branche A — Protéger le système et la marge (`Choix3=A`)
`[SI Choix3=A]`

**Mehdi** *(tape nerveusement une série de commandes)*
« Bien reçu. Nouveaux seuils déployés à 09h53. Les voyants repassent sous contrôle juste avant l'ouverture. »

**Sonia** *(serre son téléphone)*
« OK, je prépare mes messages d'accompagnement sur X. Accrochez-vous, les gens vont sentir le coup de frein dès 10h00. »

`[UI: COMPTE_A_REBOURS | 09h59:55 → 10h00:00 — BILLETTERIE OUVERTE]`

`[SI Choix1=A ET Choix2=A]` *(Parcours `AAA` — Jauges : `STA=7, SEC=6, UXB=-1`)*
**Clara** *(souffle)*
« Le plafond Cloud tient, la facture a arrêté de s'envoler ! »

**Sonia**
« Par contre, entre le sas de régulation et les codes SMS, ça grogne sec en commentaires. Les gens trouvent le parcours super lent. »
`[FIN SI]`

`[SI Choix1=A ET Choix2=B]` *(Parcours `ABA` — Jauges : `STA=6, SEC=2, UXB=+2`)*
**Mehdi**
« Bien joué ! Le durcissement du filtre vient d'éjecter les deux tiers des bots qui faisaient chauffer les serveurs ! »

**Clara**
« C'est mieux, mais avec le rush de 10h00, le compteur Cloud grimpe encore très vite... On approche déjà des 11 000 € ! »
`[FIN SI]`

`[SI Choix1=B ET Choix2=A]` *(Parcours `BAA` — Jauges : `STA=5, SEC=6, UXB=-4`)*
**Mehdi**
« 10h03 : zéro bot, serveurs fixes calmes à 52 %, budget intact. Techniquement, c'est un bunker. »

**Sonia** *(grimaçante)*
« Un bunker où la file vient de passer à **1h40 d'attente**... Les vidéos de fans furieux commencent déjà à pleuvoir sur TikTok. »
`[FIN SI]`

`[SI Choix1=B ET Choix2=B]` *(Parcours `BBA` — Jauges : `STA=4, SEC=2, UXB=-1`)*
**Mehdi**
« Purée, on a bien fait ! Les faux numéros de file viennent d'être purgés, nos serveurs fixes redescendent à 66 %. »

**Sonia**
« Les vrais fans avancent enfin dans la file, même si le débit serré fait un peu râler. Pour l'instant, ça tient ! »
`[FIN SI]`

`[FIN SI]`

---

### Branche B — Protéger l'expérience des fans (`Choix3=B`)
`[SI Choix3=B]`

**Sonia** *(soulagée)*
« Merci ! Je tweete direct que tout est fluide pour 10h00. On va leur offrir une super ouverture ! »

**Mehdi** *(mâchoire serrée, mains au-dessus du clavier)*
« OK, vannes ouvertes. Je laisse mes commandes d'urgence prêtes — si ça part en vrille à 10h00, on n'aura pas trente secondes pour réagir. »

`[UI: COMPTE_A_REBOURS | 09h59:55 → 10h00:00 — BILLETTERIE OUVERTE]`

`[SI Choix1=A ET Choix2=A]` *(Parcours `AAB` — Jauges : `STA=4, SEC=4, UXB=+2`)*
**Sonia** *(euphorique)*
« 10h03 : déjà 30 000 billets vendus ! Zéro plainte SMS, les fans adorent ! »

**Clara** *(fixe son écran avec angoisse)*
« Oui, et le Cloud vient de cramer 11 500 € en quatre minutes ! Si le trafic continue comme ça, on explose le budget dans deux minutes ! »
`[FIN SI]`

`[SI Choix1=A ET Choix2=B]` *(Parcours `ABB` — Jauges : `STA=3, SEC=0, UXB=+5`)*
**Sonia**
« Incroyable, on vend 6 000 billets à la minute ! C'est un record absolu ! »

**Mehdi** *(coupe brutalement)*
« Arrête de fêter ça, Sonia ! Les paniers sont validés en **0,4 seconde** : ce ne sont pas tes fans, ce sont les scalpers qui vident le stock ! Et la facture Cloud est déjà hors budget ! »
`[FIN SI]`

`[SI Choix1=B ET Choix2=A]` *(Parcours `BAB` — Jauges : `STA=2, SEC=4, UXB=-1`)*
**Sonia**
« Les gens rentrent enfin vite, le hashtag `#HorizonGalere` redescend ! »

**Mehdi** *(tendu à l'extrême)*
« Sauf que sans le frein de la file, nos serveurs fixes viennent de sauter à **91 % de charge** ! Encore une petite vague et la base de données lâche ! »
`[FIN SI]`

`[SI Choix1=B ET Choix2=B]` *(Parcours `BBB` — Jauges : `STA=1, SEC=0, UXB=+2`)*
**Mehdi** *(voix qui monte d'un cran)*
« On a un énorme problème ! Les serveurs fixes sont à **95 %**, la base commence à ramer... et les bots sont en train d'aspirer les paniers ! »

**Clara**
« Quoi ?! Ça ne fait que quatre minutes qu'on a ouvert ! »
`[FIN SI]`

`[FIN SI]`

---

## Séquence 3.4 — L'Événement Déclencheur (`Jour J — 10h05` pile)

`[UI: NOTIFICATION_ALERTE]`
> **Instagram — Story EN DIRECT de la Tête d'Affiche (12M d'abonnés)**
> 🔥 « Les places pour Horizon Sound sont EN LIGNE maintenant !! Lien direct juste ici, dépêchez-vous avant qu'il n'y en ait plus 🚀 »

**Sonia** *(les yeux écarquillés sur son téléphone)*
« Oh non... Elle vient de poster le lien direct en story Instagram sans nous prévenir ! »

**Mehdi** *(les courbes de trafic sortent littéralement du cadre)*
« **+180 000 visiteurs mobiles d'un coup** — et la seconde vague de bots attaque en même temps ! »

`[GOTO: 04_acte4_crise_10h05.md]`
