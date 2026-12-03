# Acte 4 — Jour J, 10h05 : « Turbulence en Vol » (Scène Pivot n°2 — Climax)

- **Horodatage in-game :** `Jour J — Samedi, 10h05` → Climax en direct et bascule vers les épilogues
- **Événement déclencheur commun :** À `10h05`, la tête d'affiche mondiale publie une **story Instagram imprévue avec lien direct** devant ses 12 millions d'abonnés → **+180 000 visiteurs mobiles simultanés** en 2 minutes + seconde vague coordonnée de bots.
- **Mécanique clé :** **Second croisement dynamique** — l'état de la *war room* à `10h05` se divise en **4 états de crise distincts** évalués par priorité stricte sur les 3 jauges.
- **Arbitrage central (Choix 4 final) :** *Couper la vente 10 minutes pour purger et stabiliser (`4A`) ou piloter un ajustement en vol sans jamais fermer le rideau (`4B`) ?*

---

## Séquence 4.1 — Impact de la Story Instagram (`Jour J — 10h05`)

`[UI: ALERTE_CRISE | TRAFIC ENTRANT : +180 000 MOBILES EN 120 SECONDES]`

---

### État `4-CRITIQUE` — « Surchauffe Serveurs : Crash 503 imminent »
`[SI STA <= 2]` *(Chemins : `BAB`, `BBB`)*

`[UI: DASHBOARD_WAR_ROOM]`
> **ALERTE CRITIQUE — 10h05**
> - **CPU Serveurs fixes :** `98 %` *(ROUGE CLIGNOTANT)*
> - **Temps de réponse base de données :** `9,4 secondes` *(Saturation)*
> - **Vague Instagram :** `+180 000 visiteurs mobiles`

**Mehdi** *(voix tendue à l'extrême, mains rivées au clavier)*
« On est à **98 % de charge** sur nos serveurs fixes ! La base de données met neuf secondes à répondre — encore deux minutes comme ça et tout saute en **Erreur 503** ! »

`[SI Choix2=A]` *(Parcours `BAB`)*
**Mehdi**
« Et ce ne sont même pas des bots : le Bouclier les bloque tous. Ce sont 180 000 vrais humains de la story Instagram qui sont en train de coucher nos serveurs fixes ! »
`[FIN SI]`

`[SI Choix2=B]` *(Parcours `BBB`)*
**Mehdi**
« C'est le pire combo possible : les bots pillent déjà les paniers *et* la vague Instagram vient d'achever notre base de données ! »
`[FIN SI]`

**Sonia** *(paniquée devant son téléphone)*
« Non, non, on ne peut pas couper le site pile quand la tête d'affiche vient de poster le lien ! Tout Instagram est en train de cliquer dessus ! »

**Mehdi**
« Si on ne coupe pas 10 minutes pour vider la pression, c'est le serveur qui va couper tout seul — et pas pour dix minutes ! »

**Clara** *(coupe court, regard planté sur toi)*
« On a dix secondes. Tu coupes en urgence ou tu tentes de tenir en vol ? »

`[FIN SI]`

---

### État `4-BOTS` — « Hémorragie Scalpers en Direct »
`[SINON SI SEC <= 1]` *(Chemin : `ABB`)*

`[UI: DASHBOARD_WAR_ROOM]`
> **ALERTE SÉCURITÉ — 10h05**
> - **Charge Cloud :** `71 %` *(Vert)* | **Vitesse :** `6 000 billets / min`
> - **Paniers automatisés (bots) :** `54 %` *(ROUGE)*
> - **Facture Cloud en cours :** `16 500 €` *(ROUGE — budget dépassé)*

**Mehdi** *(claque son poing sur le bureau)*
« Regardez les logs de paiement : plus de la moitié des paniers sont bouclés en 0,4 seconde par des scripts ! On vient déjà de perdre **25 000 billets** chez les scalpers en cinq minutes ! »

**Sonia** *(devient livide)*
« Vingt-cinq mille places ?! Et nos vrais fans arrivent seulement maintenant via la story Instagram... Il ne va plus rien rester pour eux ! »

**Clara** *(fixe son écran de facturation)*
« En plus la facture Cloud vient déjà de franchir les **16 500 €** avec la story. On paie des serveurs en or pour enrichir le marché noir ! »

**Mehdi**
« Coupe tout pendant 10 minutes ! Je purge toutes les sessions bots et je bloque leurs plages IP pour sauver ce qui reste du stock ! »

**Sonia**
« Mais si on ferme le site en pleine story, on perd les vrais fans aussi — limite à un billet par personne en direct, au moins ça reste ouvert ! »

`[FIN SI]`

---

### État `4-BUDGET` — « Emballement de la Facture Cloud »
`[SINON SI UXB >= 1]` *(Chemins : `AAB`, `ABA`)*

`[UI: DASHBOARD_WAR_ROOM]`
> **ALERTE FACTURATION — 10h05**
> - **Charge Cloud :** `52 %` *(Vert)* | **Billets vendus :** `38 000 / 80 000`
> - **Compteur Cloud atteint :** `14 100 € / 15 000 €` *(ROUGE)*
> - **Projection avec la story Insta :** `65 000 €+` *(CRITIQUE)*

**Clara** *(brandit son téléphone qui clignote en rouge)*
« Stop tout le monde ! Mon fournisseur Cloud vient de m'envoyer une alerte critique : on vient de griller **14 100 euros** en cinq minutes ! »

**Clara** *(voix blanche)*
« Avec la story Instagram qui débarque, le Cloud est en train d'allumer cent serveurs d'un coup. Si on ne coupe pas l'hémorragie maintenant, on va finir à **65 000 euros** — je devrai annuler la scène B cet été ! »

`[SI Choix2=B]` *(Parcours `ABA`)*
**Mehdi**
« D'autant que la seconde vague de bots attaque en même temps dans la story et gonfle encore la note Cloud. Une pause chirurgicale de 10 minutes règle les deux problèmes d'un coup. »
`[FIN SI]`

**Sonia** *(s'accroche)*
« Attend, on a déjà vendu presque la moitié des places sans un seul bug ! Si on met un écran de pause maintenant devant 180 000 personnes qui viennent d'Instagram, c'est la panique générale sur les réseaux ! »

**Clara**
« Sonia, si le festival perd 50 000 euros ce matin, il n'y aura plus de scène B à filmer cet été. À toi de décider ! »

`[FIN SI]`

---

### État `4-FRICTION` — « Engorgement & Tempête Réseaux Sociaux »
`[SINON]` *(Chemins : `AAA`, `BAA`, `BBA` — `STA >= 3, SEC >= 2, UXB <= 0`)*

`[UI: DASHBOARD_WAR_ROOM]`
> **ALERTE COMMUNAUTÉ — 10h05**
> - **Serveurs :** `58 %` *(Vert)* | **Bots bloqués :** `OK` *(Vert)*
> - **Budget engagé :** `Sous 15 000 €` *(Vert)*
> - **File / Réseaux sociaux :** `Explosion des plaintes sur TikTok` *(ROUGE)*

**Sonia** *(son téléphone vibre sans interruption)*
« Regardez TikTok ! Les 180 000 fans de la story viennent de tomber sur notre parcours verrouillé — la barre d'attente est figée et les appels au boycott montent en flèche ! »

`[SI UXB <= -3]` *(Parcours `BAA`)*
**Sonia**
« On était déjà à près de deux heures d'attente avant la story... Là c'est l'émeute dans les commentaires ! »

**Clara** *(s'inquiète aussi)*
« Côté budget on est tranquilles, mais l'image du festival est en train de prendre cher. »
`[FIN SI]`

`[SI UXB > -3]` *(Parcours `AAA` et `BBA`)*
**Mehdi** *(vérifie ses courbes de près)*
« Les serveurs tiennent encore, on a une petite marge technique. Par contre, la seconde vague de bots essaie de se glisser dans la story — par prudence, je peux mettre en pause 10 minutes pour tout purger proprement. »

**Sonia** *(te supplie du regard)*
« Pitié, ne coupe pas la vente maintenant ! Si tu rajoutes un écran de maintenance par-dessus la file, les fans vont tout lâcher. Garde le site ouvert et ajuste en direct ! »
`[FIN SI]`

`[FIN SI]`

---

## Séquence 4.2 — CHOIX 4 FINAL (`[UI: CHOIX_BINAIRE_URGENCE]`)

> **Décision finale (`10h06`) :** *La vague Instagram frappe la plateforme maintenant. Que fais-tu ?*

- **Option 4A — Coup d'arrêt technique : Pause de 10 minutes + Purge**
  - *En clair :* Geler les ventes 10 minutes pour purger les bots, refroidir les serveurs et bloquer la facture — choc immédiat sur les réseaux sociaux.
  - `[SET Choix4="A"]`
  - `[EFFET: STA+2, SEC+1, UXB-2]`

- **Option 4B — Ajustement en vol sans coupure**
  - *En clair :* Garder la billetterie ouverte en limitant à 1 billet par panier et en activant de la capacité d'appoint — fluidité préservée, pression maximale sur les serveurs et la marge.
  - `[SET Choix4="B"]`
  - `[EFFET: STA-1, SEC+0, UXB+1]`

---

## Séquence 4.3 — Résolution en Direct & Bascule (`10h06 → Fin de vente`)

`[UI: LIVE_TICKER | EXÉCUTION DE LA DÉCISION EN DIRECT]`

---

### Bascule 1 — Le Crash au Décollage (`Fin 1`)
`[SI STA <= 1]` *(Chemins : `BABB`, `BBBB`)*

**Mehdi** *(10h08 — les chiffres s'affolent en rouge)*
« La capacité d'appoint ne suit pas la vague Instagram... La file de requêtes déborde, la base de données sature ! »

**Mehdi** *(10h12 — un bip long traverse la salle)*
« ...C'est fini. Elle vient de lâcher. »

`[UI: ECRAN_ROUGE]`
> **`503 Service Temporarily Unavailable`**
> *Trafic traité : `0 req/s` — Billetterie hors ligne.*

**Sonia** *(chuchote, téléphone figé sur une page blanche)*
« Plus personne ne peut accéder au site. On vient de passer n°1 des tendances France... pour un crash en direct. »

`[GOTO: 05_epilogues_5_fins.md#FIN_1]`

---

### Bascule 2 — Le Décollage Détourné (`Fin 2`)
`[SINON SI SEC <= 1]` *(Chemins : `ABBA`, `ABBB`, `BBBA`)*

`[SI Choix4=A]` *(Parcours `ABBA`, `BBBA`)*
**Mehdi** *(10h15 — rouvre après la pause de 10 minutes)*
« Pause terminée, les bots restants sont purgés et les serveurs tiennent. On rouvre ! »

**Clara** *(fixe le compteur de stock qui s'effondre aussitôt)*
« Attends... il ne restait presque plus de billets avant la pause ? Tout est déjà parti ! »
`[FIN SI]`

`[SI Choix4=B]` *(Parcours `ABBB`)*
**Sonia** *(10h08 — sursaute)*
« 10h08 ! Compteur à zéro ! **80 000 billets vendus en huit minutes**, c'est un record absolu ! »
`[FIN SI]`

**Sonia** *(trente secondes plus tard, son sourire disparaît en ouvrant un site de revente)*
« ...Attendez. Regardez les plateformes de revente. Des milliers de nos billets sont déjà en ligne à **350 euros**. »

**Mehdi** *(éteint doucement son micro)*
« Les scalpers ont gagné la course. »

`[GOTO: 05_epilogues_5_fins.md#FIN_2]`

---

### Bascule 3 — Le Décollage à Perte (`Fin 3`)
`[SINON SI UXB >= 3]` *(Chemins : `AABB`, `ABAB`)*

**Sonia** *(10h25 — éclate de joie)*
« **SOLD OUT !** 80 000 billets vendus en 25 minutes, pas un seul crash, les fans sont en feu sur Instagram ! On a réussi ! »

**Mehdi** *(souffle en s'essuyant le front)*
« Les serveurs d'urgence ont encaissé toute la story sans broncher. Zéro erreur 503. »

**Clara** *(ne sourit pas — elle fixe en silence un mail qui vient d'apparaître sur son écran)*
« ...On se voit demain matin à 9h00 dans mon bureau. Tous les trois. »

`[UI: NOTIFICATION]`
> **Fournisseur Cloud — Alerte Facturation Finale**
> *Consommation pic auto-scaling & capacité d'urgence arrêtée. Montant à régler disponible.*

`[GOTO: 05_epilogues_5_fins.md#FIN_3]`

---

### Bascule 4 — Le Décollage dans la Douleur (`Fin 4`)
`[SINON SI UXB <= -3]` *(Chemins : `AAAA`, `BAAA`, `BAAB`, `BABA`, `BBAA`)*

**Mehdi** *(10h20 — courbes parfaitement plates)*
« Aucun serveur n'a bougé, zéro bot dans la caisse et le budget est intact. »

**Sonia** *(12h15 — voix fatiguée, le téléphone collé à l'oreille)*
« C'est super, Mehdi... sauf qu'il est midi passé, qu'on n'a écoulé que la moitié des places et que les gens attendent depuis plus de deux heures. »

`[UI: COMPTE_A_REBOURS | 10h06 → 12h30 → 14h30 — DERNIER BILLET VENDU]`

**Clara** *(14h30 — soupire longuement)*
« Tout est vendu. On a survécu... mais quelle galère. »

`[GOTO: 05_epilogues_5_fins.md#FIN_4]`

---

### Bascule 5 — L'Orbite Parfaite (`Fin 5`)
`[SINON]` *(Chemins : `AAAB`, `AABA`, `ABAA`, `BBAB`)*

`[SI Choix4=A]` *(Parcours `AABA`, `ABAA`)*
**Sonia** *(10h07 — improvise en direct sur Insta/TikTok)*
« OK, t'as coupé 10 minutes — je transforme ça en compte à rebours spécial avec un teaser exclusif de la tête d'affiche pour faire patienter les fans ! »

**Mehdi** *(10h15)*
« Facture Cloud verrouillée, bots purgés, serveurs frais. On rouvre les portes ! »

**Clara** *(10h18 — sourire immense)*
« **10h18 : SOLD OUT !** Trois minutes à la reprise, zéro panne, et on est sous les 15 000 € ! »
`[FIN SI]`

`[SI Choix4=B]` *(Parcours `AAAB`, `BBAB`)*
**Mehdi** *(10h09 — yeux rivés sur les courbes)*
« La limite à 1 billet par panier vient de casser les reins de la seconde vague de bots — et nos serveurs encaissent la story Instagram à 82 % sans lâcher ! »

**Sonia** *(10h14)*
« Moins de huit minutes d'attente dans la file animée, les fans postent déjà leurs captures d'écran de billets confirmés ! »

**Clara** *(10h18 — lève les deux bras)*
« **10h18 : COMPLET !** 80 000 places vendues proprement, et le budget est dans les clous ! »
`[FIN SI]`

`[GOTO: 05_epilogues_5_fins.md#FIN_5]`
