# Scène 05 — Épilogues : Les 5 Fins Incarnées (« Lendemain Matin, 09h00 »)

- **Horodatage in-game :** `Lendemain — Dimanche, 09h00`
- **Principe dramaturgique :** Aucun « Game Over » punitif ni bulletin scolaire. Chaque fin est une vraie scène du lendemain matin (notifications téléphone, presse ou message vocal, puis débriefing avec **Clara**, **Mehdi** et **Sonia**), suivie d'un **écran de bilan chiffré** qui pousse naturellement à relancer une partie pour débloquer les autres fins.

---

## <a id="FIN_1"></a>FIN 1 — Le Crash au Décollage : « Erreur 503 : Horizon Out »
`[SI STA <= 1]` *(Chemins : `BABB`, `BBBB` | Équivalent fusée : explosion sur le pas de tir)*

### Ouverture (`Dimanche — 09h00`)

`[UI: NOTIFICATION_MATIN | PRESSE CULTURELLE]`
> **Le Quotidien Culture — 08h42**
> **« Fiasco numérique pour Horizon Sound : des milliers de fans bloqués deux heures devant une page blanche. »**

`[UI: MESSAGE_VOCAL | Clara — 08h55 — 0:18]`
> *« Salut... J'ai passé la matinée au téléphone avec nos sponsors. On a dû annuler la vente d'hier et tout reprogrammer à vendredi prochain. Passe au bureau à 9h, il faut qu'on débrieffe à froid. »*

### Scène de Débriefing (`09h05 — Café tendu dans les bureaux`)

**Mehdi** *(cerné, deuxième espresso à la main)*
« J'ai fini de remettre la base de données d'équerre à quatre heures du matin. Elle avait tellement de requêtes en attente qu'elle s'est couchée net à 10h12. »

`[SI Choix2=A]` *(Parcours `BABB`)*
**Mehdi** *(secoue la tête, presque impressionné)*
« Le plus dingue, c'est qu'on n'a même pas eu un problème de bots : notre Bouclier les a tous stoppés. On a ouvert les vannes sur des serveurs fixes, et ce sont les vrais fans qui ont fait tomber le site. »
`[FIN SI]`

`[SI Choix2=B]` *(Parcours `BBBB`)*
**Mehdi**
« Serveurs fixes sans filet, bots dans les tuyaux, et la story Instagram par-dessus... La base ne pouvait pas survivre sans coupure. »
`[FIN SI]`

**Sonia** *(lève les yeux de son téléphone, fatiguée mais combative)*
« J'ai posté un thread d'excuses transparent ce matin avec deux-trois mèmes d'autodérision. Les fans râlent encore, mais ils seront là vendredi prochain. »

**Clara** *(tendue, mais lucide)*
« On a perdu deux jours de comm' et une grosse partie de l'effet de surprise. Vendredi, je veux un lancement qui tienne debout — quitte à faire patienter les gens un peu plus longtemps. »

### Écran de Bilan Final (`[UI: BILAN_FINAL]`)

| Indicateur | Valeur de ta partie |
| :--- | :--- |
| **Badge débloqué** | `💥 Erreur 503 : Horizon Out` |
| **Taux de vrais fans** | `[SI Choix2=B]` `12 %` *(vente interrompue)* / `[SI Choix2=A]` `19 %` *(vente interrompue)* |
| **Facture finale** | `[SI Choix2=B]` `14 800 €` / `[SI Choix2=A]` `14 500 €` *(budget 15 000 € + coûts de relance)* |
| **Temps d'attente moyen** | `[SI Choix2=B]` `2h05 (Site HS)` / `[SI Choix2=A]` `1h50 (Site HS)` |
| **Ce que tu retiens** | *« Vouloir que tout soit fluide et pas cher ne sert à rien si les fondations cèdent au premier pic imprévu. »* |
| **Progression** | `Fins débloquées : X / 5` — `[BOUTON : Relancer le lancement]` |

---

## <a id="FIN_2"></a>FIN 2 — Le Décollage Détourné : « Le Paradis des Scalpers »
`[SI STA >= 2 ET SEC <= 1]` *(Chemins : `ABBA`, `ABBB`, `BBBA` | Équivalent fusée : la fusée décolle, mais la cargaison a été volée)*

### Ouverture (`Dimanche — 09h00`)

`[UI: NOTIFICATION_MATIN | TIKTOK & X]`
> **Tendance France #1 : `#BoycottHorizonSound`**
> Capture virale (820 000 vues) : *« 10h04 : Sold Out. 10h06 : 12 000 places en revente à 350 € au lieu de 85 €. Merci les robots 👏🤬 »*

`[UI: NOTIFICATION_MATIN | SONIA — 08h58]`
> *« Mes DM explosent depuis hier soir. Viens en visio maintenant, j'ai besoin qu'on voie quoi répondre aux fans. »*

### Scène de Débriefing (`09h05 — Salle de crise réseaux sociaux`)

**Sonia** *(les yeux rougis, fait défiler son écran)*
« Regarde ces vidéos de lycéens qui avaient économisé depuis Noël. Ils n'ont même pas eu le temps de voir le bouton "Payer" que tout était déjà à 350 € chez les revendeurs. »

**Sonia** *(voix plus basse)*
« J'ai poussé pour que ce soit ultra-fluide en 15 secondes... J'avais pas réalisé que ça déroulait surtout le tapis rouge aux tricheurs. »

**Mehdi** *(amer mais factuel)*
« Techniquement, le site a tourné comme une fusée — pas une erreur 503. Sauf que sans vrai verrou en amont, les scripts ont raflé près de la moitié du festival avant les humains. »

**Clara** *(sérieuse, dossier juridique ouvert devant elle)*
« Je suis avec notre avocate depuis 8h00 pour essayer d'annuler les lots achetés par des robots. C'est un casse-tête qui va nous coûter du temps et de l'argent. »

`[SI Choix1=A]` *(Parcours `ABBA`, `ABBB`)*
**Clara** *(ajoute, glaciale)*
« Et le comble ? Le fournisseur Cloud vient de nous facturer plus de 24 000 euros... pour avoir hébergé les robots des fraudeurs. »
`[FIN SI]`

### Écran de Bilan Final (`[UI: BILAN_FINAL]`)

| Indicateur | Valeur de ta partie |
| :--- | :--- |
| **Badge débloqué** | `🤖 Le Paradis des Scalpers` |
| **Taux de vrais fans** | `[SI Choix1=A ET Choix4=B]` `52 %` *(48 % bots)* / `[SI Choix1=A ET Choix4=A]` `61 %` *(39 % bots)* / `[SI Choix1=B]` `63 %` *(37 % bots)* |
| **Facture finale** | `[SI Choix1=A ET Choix4=B]` `34 000 €` / `[SI Choix1=A ET Choix4=A]` `24 500 €` / `[SI Choix1=B]` `14 600 €` *(budget 15 000 €)* |
| **Temps d'attente moyen** | `[SI Choix1=A ET Choix4=B]` `1 min` / `[SI Choix1=A ET Choix4=A]` `12 min` / `[SI Choix1=B]` `18 min` |
| **Ce que tu retiens** | *« Un système ultra-rapide sans garde-fous ne protège pas les utilisateurs : il profite d'abord à ceux qui trichent. »* |
| **Progression** | `Fins débloquées : X / 5` — `[BOUTON : Relancer le lancement]` |

---

## <a id="FIN_3"></a>FIN 3 — Le Décollage à Perte : « Complet, mais à quel prix ? »
`[SI STA >= 2 ET SEC >= 2 ET UXB >= 3]` *(Chemins : `AABB`, `ABAB` | Équivalent fusée : mise en orbite réussie, mais tout le carburant de la mission suivante est brûlé)*

### Ouverture (`Dimanche — 09h00`)

`[UI: NOTIFICATION_MATIN | DOUBLE NOTIFICATION]`
> **Sonia (08h48) :** *« 80 000 places vendues sans un bug, les fans sont aux anges !! 🎉 Je ramène les croissants ! »*
>
> **Facturation Cloud (08h50) :** `[SI Choix2=A]` **`Facture arrêtée : 68 000 € TTC`** / `[SI Choix2=B]` **`Facture arrêtée : 54 000 € TTC`** *(Enveloppe prévue : `15 000 €`)*

### Scène de Débriefing (`09h05 — Bureau de Clara, la facture imprimée posée au centre de la table`)

**Sonia** *(arrive avec un sac de croissants, sourire radieux)*
« Franchement, meilleur lancement de l'histoire du festival ! Zéro bug, zéro file, tout le monde nous applaudit sur Insta ! »

**Clara** *(pousse calmement la feuille imprimée vers elle)*
« Lis le chiffre en bas à droite, Sonia. »

**Sonia** *(le sourire se fige instantanément)*
« ...Attends. Il y a un zéro en trop, là, non ? »

**Clara** *(calme, presque glaciale)*
« Non. Pour encaisser les pics sans jamais brider ni couper le Cloud, on a cramé plus de trois fois le budget prévu. »

**Clara**
« Le festival est complet, bravo. Sauf que pour boucher ce trou dans la trésorerie, je viens d'annuler la scène B des jeunes artistes locaux cet été. »

**Mehdi** *(regarde ses chaussures, voix basse)*
« Techniquement, ça a tourné comme une horloge suisse. Mais on a loué un porte-avions pour traverser une rivière. »

### Écran de Bilan Final (`[UI: BILAN_FINAL]`)

| Indicateur | Valeur de ta partie |
| :--- | :--- |
| **Badge débloqué** | `💸 Complet, mais à quel prix ?` |
| **Taux de vrais fans** | `[SI Choix2=A]` `93 %` / `[SI Choix2=B]` `86 %` |
| **Facture finale** | `[SI Choix2=A]` **`68 000 €`** *(×4,5)* / `[SI Choix2=B]` **`54 000 €`** *(×3,6)* *(budget 15 000 €)* |
| **Temps d'attente moyen** | `[SI Choix2=A]` `3 min` / `[SI Choix2=B]` `5 min` |
| **Ce que tu retiens** | *« En ingénierie, une solution techniquement parfaite qui ruine le projet du client reste un mauvais arbitrage. »* |
| **Progression** | `Fins débloquées : X / 5` — `[BOUTON : Relancer le lancement]` |

---

## <a id="FIN_4"></a>FIN 4 — Le Décollage dans la Douleur : « La Traversée du Désert »
`[SI STA >= 2 ET SEC >= 2 ET UXB <= -3]` *(Chemins : `AAAA`, `BAAA`, `BAAB`, `BABA`, `BBAA` | Équivalent fusée : lancement laborieux, mais mission accomplie)*

### Ouverture (`Dimanche — 09h00`)

`[UI: NOTIFICATION_MATIN | TIKTOK VIRAL]`
> **@leo_termS — 450 000 vues**
> *« POV : t'as enfin eu ta place pour Horizon Sound après 3 heures de file d'attente et 4 codes SMS, j'ai pris dix ans d'un coup 💀🎫 »*

`[UI: MESSAGE_VOCAL | Sonia — 08h56 — 0:15]`
> *« Bon, on a tout vendu hier à 14h30, c'est déjà ça... Mais j'ai encore des crampes aux pouces à force de répondre aux gens en panique. On se fait un café à 9h ? »*

### Scène de Débriefing (`09h05 — Café mitigé dans la war room`)

**Mehdi** *(fier de son écran de logs immaculé)*
« Zéro panne, zéro bot passé, quasi 100 % de vrais acheteurs. Côté technique, on ne peut pas faire plus propre. »

**Clara** *(hoche la tête, soulagée)*
« Et la facture est dans les clous. Financièrement, la saison est sauvée — c'est déjà énorme. »

**Sonia** *(pose son téléphone sur la table avec un sourire épuisé)*
« Oui, c'est vendu. Mais allez dire ça aux centaines de lycéens qui ont dû abandonner quand la sonnerie de fin de récré a retenti après deux heures devant une barre jaune. »

`[SI Choix1=B ET Choix2=A ET Choix3=A ET Choix4=A]` *(Parcours `BAAA`)*
**Sonia** *(rigole jaune en te pointant du doigt)*
« Sérieux, t'as mis une ceinture, des bretelles, un parachute *et* un mur en béton armé ! »
`[FIN SI]`

**Mehdi** *(admet à demi-mot)*
« OK... on a peut-être un peu trop serré la vis. La prochaine fois, on laissera un peu d'air aux humains. »

### Écran de Bilan Final (`[UI: BILAN_FINAL]`)

| Indicateur | Valeur de ta partie |
| :--- | :--- |
| **Badge débloqué** | `🌵 La Traversée du Désert` |
| **Taux de vrais fans** | `[SI UXB=-6]` `99 %` / `[SINON]` `96 %` |
| **Facture finale** | `[SI UXB=-6]` `13 200 €` / `[SINON]` `14 400 €` *(budget 15 000 €)* |
| **Temps d'attente moyen** | `[SI UXB=-6]` **`3h15`** / `[SINON]` **`2h25`** |
| **Ce que tu retiens** | *« À force de vouloir éliminer 100 % des risques techniques, on finit par oublier l'humain impatient derrière l'écran. »* |
| **Progression** | `Fins débloquées : X / 5` — `[BOUTON : Relancer le lancement]` |

---

## <a id="FIN_5"></a>FIN 5 — L'Orbite Parfaite : « Sold Out en 18 Minutes »
`[SI STA >= 2 ET SEC >= 2 ET UXB >= -2 ET UXB <= 2]` *(Chemins : `AAAB`, `AABA`, `ABAA`, `BBAB` | Équivalent fusée : décollage nominal, mise en orbite au millimètre)*

### Ouverture (`Dimanche — 09h00`)

`[UI: NOTIFICATION_MATIN | DOUBLE NOTIFICATION]`
> **Le Quotidien Culture — 08h30 :**
> **« Horizon Sound affiche complet en 18 minutes chrono — une billetterie saluée comme un modèle anti-scalpers. »**
>
> **TikTok (partagé par Sonia) :** Vidéo d'un groupe d'amis qui hurle de joie en brandissant quatre billets confirmés sur leurs téléphones.

### Scène de Débriefing (`09h05 — Café détendu & croissants`)

**Clara** *(rayonnante, pose deux dossiers sur la table)*
« 80 000 places vendues en 18 minutes, une presse en or, et une facture sous les 15 000 €. Si tu es partant(e), je te fais signer dès lundi pour l'édition de l'année prochaine. »

**Sonia** *(te montre son téléphone en riant)*
« Regarde les commentaires sous la vidéo de la tête d'affiche : les fans hallucinent d'avoir eu leurs places aussi facilement sans se faire doubler par des robots. »

`[SI Choix4=A]` *(Parcours `AABA`, `ABAA`)*
**Sonia**
« Franchement, quand tu as coupé 10 minutes à 10h05, j'ai cru que j'allais faire un malaise ! Mais notre compte à rebours spécial a retourné TikTok et tout s'est vendu en trois minutes à la reprise. »
`[FIN SI]`

`[SI Choix4=B]` *(Parcours `AAAB`, `BBAB`)*
**Sonia**
« Moins de huit minutes d'attente dans une file animée, zéro coupure malgré la story Instagram... C'était du velours. »
`[FIN SI]`

**Mehdi** *(lève son gobelet de café vers toi avec un vrai sourire)*
`[SI Choix2=B]` *(Parcours `ABAA`, `BBAB`)*
« Avoue : quand tu as refusé mon bouclier SMS à J-10, j'ai cru qu'on allait droit dans le mur. Mais ton recadrage en direct à 09h45 et 10h05 a tout changé. Bien joué. »
`[FIN SI]`

`[SI Choix2=A]` *(Parcours `AAAB`, `AABA`)*
« T'as su blinder la porte tôt puis lâcher du lest exactement au bon moment. Propre. Vraiment propre. »
`[FIN SI]`

### Écran de Bilan Final (`[UI: BILAN_FINAL]`)

| Indicateur | Valeur de ta partie |
| :--- | :--- |
| **Badge débloqué** | `🚀 Orbite Parfaite : Sold Out en 18 Minutes` |
| **Taux de vrais fans** | `[SI Choix4=B]` **`95 %`** / `[SI Choix4=A]` **`94 %`** |
| **Facture finale** | `[SI Choix4=B]` **`14 200 €`** / `[SI Choix4=A]` **`14 700 €`** *(budget 15 000 €)* |
| **Temps d'attente moyen** | `[SI Choix4=B]` **`7 min`** / `[SI Choix4=A]` **`10 min` *(pause incluse)*** |
| **Ce que tu retiens** | *« Être ingénieur, ce n'est pas appliquer une recette toute faite : c'est piloter un équilibre vivant entre technique, budget et humain. »* |
| **Progression** | `Fins débloquées : X / 5` — `[BOUTON : Explorer les autres fins]` |
