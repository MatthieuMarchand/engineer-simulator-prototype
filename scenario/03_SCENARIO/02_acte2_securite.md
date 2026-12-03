# Acte 2 — J-10 : « Les Loups à la Porte » (La Cybersécurité)

- **Horodatage in-game :** `J-10 — Vendredi, 14h00` → Feedback immédiat jusqu'à `Jour J — 09h44`
- **Thématique numérique :** **Bouclier maximal (SMS + Captcha + Anti-VPN) vs Filtrage discret comportemental**
- **Jauges en entrée :**
  - `[SI Choix1=A]` : `STA=6`, `SEC=3`, `UXB=+2`
  - `[SI Choix1=B]` : `STA=4`, `SEC=3`, `UXB=-1`
- **Arbitrage central :** *Des réseaux de scalpers préparent leurs robots. Jusqu'où blinder la porte au risque de bloquer de vrais fans ?*

---

## Séquence 2.1 — Alerte Scalpers & État du Projet (`J-10 — 14h00`)

`[UI: VISIO_EQUIPE | Participants : Clara, Mehdi, Sonia]`

**Clara** *(arrive essoufflée, tasse de café à la main)*
« Mehdi, ton message d'hier soir avait l'air sympa... Qu'est-ce qui se passe sur les pré-inscriptions ? »

**Mehdi** *(partage une capture d'écran sombre de logs et d'un groupe Telegram)*
« Regardez ça. Depuis mardi, on a repéré des milliers de requêtes automatisées qui scannent notre page de billetterie. »

`[UI: LOGS_ALERTE]`
> **ALERTE SÉCURITÉ — J-10**
> - **Source détectée :** Groupes privés de revente (*scalpers*)
> - **Outil vendu :** Script « Horizon-Sniper v2 » — panier + paiement en **`0,4 seconde`**
> - **Objectif estimé :** Rafler les pass à `85 €` pour les revendre **`350 €`** dès 10h05

**Sonia** *(choquée)*
« 350 euros le pass ?! Les bots, ils vont littéralement voler les places de nos lycéens avant même qu'ils aient tapé leur numéro de carte ! »

**Mehdi** *(sec)*
« Les bots, eux, ils n'ont pas besoin de café pour cliquer en 400 millisecondes. Et vu l'architecture qu'on a choisie la semaine dernière, le problème est très concret. »

`[SI Choix1=A]`
**Mehdi**
« Avec notre **Cloud élastique**, c'est double peine : non seulement les bots peuvent vider les billets, mais chaque millier de robots qui bombarde le site va allumer des serveurs... et faire tourner la facture de Clara. »

**Clara** *(se raidit)*
« Payer du Cloud à prix d'or pour héberger des arnaqueurs ? Hors de question. »
`[FIN SI]`

`[SI Choix1=B]`
**Mehdi**
« Avec notre **file d'attente fixe**, les bots vont prendre des milliers de tickets virtuels dès l'ouverture. Ils vont repousser les vrais fans en fin de file et faire monter nos serveurs fixes dans le rouge. »

**Sonia** *(blêmit)*
« Super... déjà qu'on avait 38 minutes d'attente au test de charge, si des robots prennent la moitié de la queue, on est finis. »
`[FIN SI]`

---

## Séquence 2.2 — Le Dilemme Anti-Bots (`J-10 — 14h08`)

**Clara**
« OK, on a compris l'urgence. Quelles sont nos options pour les bloquer ? »

**Mehdi**
« Option un : je déploie un **Bouclier maximal**. Code de vérification par SMS obligatoire, puzzle visuel renforcé et blocage strict des VPN et proxies. »

**Mehdi**
« C'est un contrôle d'identité complet à chaque porte. Quasi aucun robot ne passe. »

**Sonia** *(lève aussitôt la main)*
« Attends, stop ! Tu sais combien de lycéens achètent leur place dans le bus, dans le métro ou sur le Wi-Fi du lycée qui passe par un proxy ? »

**Sonia**
« Si le SMS met deux minutes à arriver ou que le puzzle galère sur petit écran, tu vas bloquer de vrais fans ! »

**Clara**
« Et si les acheteurs abandonnent au moment de payer, on ne remplit pas. Tu proposes quoi d'autre, Mehdi ? »

**Mehdi** *(soupir contrôlé)*
« Option deux : un **filtrage discret en arrière-plan**. Un algorithme observe en silence la vitesse de frappe et les mouvements sur l'écran pour repérer une démarche de robot. »

**Sonia** *(s'illumine)*
« Zéro SMS, zéro puzzle, achat bouclé en 15 secondes pour un vrai humain ! C'est exactement ce qu'il nous faut. »

**Mehdi** *(te fixe droit dans les yeux)*
« Je te préviens maintenant pour ne pas avoir à te dire "je te l'avais dit" demain : les meilleurs bots savent imiter une main humaine. À toi de trancher. »

---

## Séquence 2.3 — CHOIX 2 (`[UI: CHOIX_BINAIRE]`)

> **Ton arbitrage (J-10) :** *Quel dispositif anti-bots déploies-tu avant le Jour J ?*

- **Option 2A — Activer le Bouclier maximal (SMS + Captcha + Anti-VPN)**
  - *En clair :* Quasi impénétrable pour les scalpers, mais parcours lourd et risqué pour les fans sur mobile ou mauvais réseau.
  - `[SET Choix2="A"]`
  - `[EFFET: STA+0, SEC+2, UXB-2]`
    - `[SI Choix1=A]` → Nouvelles jauges : `(STA=6, SEC=5, UXB=0)`
    - `[SI Choix1=B]` → Nouvelles jauges : `(STA=4, SEC=5, UXB=-3)`

- **Option 2B — Déployer le Filtrage discret comportemental**
  - *En clair :* Achat fluide en 15 secondes sans friction visible, mais les bots les plus perfectionnés risquent de contourner le filtre.
  - `[SET Choix2="B"]`
  - `[EFFET: STA-1, SEC-2, UXB+1]`
    - `[SI Choix1=A]` → Nouvelles jauges : `(STA=5, SEC=1, UXB=+3)`
    - `[SI Choix1=B]` → Nouvelles jauges : `(STA=3, SEC=1, UXB=0)`

---

## Séquence 2.4 — Feedback Immédiat & Montée vers le Jour J (`J-10 → Jour J, 09h44`)

### Branche A — Bouclier maximal (SMS + Captcha + Anti-VPN)
`[SI Choix2=A]`

#### 1. Réaction à chaud en visio (`J-10 — 14h15`)

**Mehdi** *(petit sourire rare)*
« Enfin du solide. Les groupes Telegram peuvent mettre leur script à la poubelle, je branche les vérifs SMS et l'anti-VPN ce soir. »

**Sonia** *(soupire et attrape son carnet)*
« OK... alors je tourne un TikTok d'urgence demain pour prévenir tout le monde : "Coupez vos VPN, mettez-vous près d'une fenêtre pour capter le SMS." On va croiser les doigts. »

**Clara**
« Fais-en un truc clair et rassurant, Sonia. Les fans préfèrent un SMS plutôt que de voir leurs places revendues 350 €. »

#### 2. Bêta-test grandeur nature (`J-3 — Mercredi, 18h10`)

`[UI: CHAT_PRO | Canal #horizon-lancement]`

**Mehdi**
« Résultats du test bêta : j'ai lancé nos propres scripts de scalpers contre la billetterie. **100 % bloqués à la porte.** Zéro intrusion. »

`[UI: DASHBOARD]`
> **RAPPORT BÊTA-TEST — J-3 (BOUCLIER MAXIMAL)**
> - **Bots de test bloqués :** `100 %` *(Vert)*
> - **Bêta-testeurs humains (50 lycéens) :** `41 réussites / 9 blocages` *(Orange)*
> - **Causes d'échec humain :** SMS retardé (> 90s), Wi-Fi scolaire détecté comme proxy, puzzle raté sur mobile.

**Sonia** *(transfère une capture vocale d'un testeur)*
« Neuf personnes sur cinquante qui se font jeter alors qu'elles sont vraies ! Sur 200 000 fans samedi matin, faites le calcul... »

`[SI Choix1=B]`
**Sonia** *(ajoute aussitôt)*
« Et le pire, c'est qu'après avoir poireauté dans la **file d'attente**, si leur SMS n'arrive pas à temps, ils perdent leur tour ! Ça va chauffer sur X, je vous préviens. »
`[FIN SI]`

`[SI Choix1=A]`
**Clara**
« Et chaque fois qu'un fan recharge la page parce que son puzzle bugue, ça consomme un peu plus de Cloud. On restera hyper vigilants samedi à 09h45. »
`[FIN SI]`

`[FIN SI]`

---

### Branche B — Filtrage discret comportemental
`[SI Choix2=B]`

#### 1. Réaction à chaud en visio (`J-10 — 14h15`)

**Sonia** *(applaudit devant sa caméra)*
« Top ! Zéro prise de tête, pas de code SMS qui se perd dans le métro. Les fans vont boucler leur panier en 15 secondes ! »

**Clara** *(hoche la tête)*
« Si l'algo filtre discrètement sans faire fuir les acheteurs, c'est le meilleur des deux mondes. »

**Mehdi** *(visage fermé, mais pro)*
« C'est toi qui décides, je déploie l'algo comportemental. Mais je garde ma console de purge et mes règles d'urgence prêtes pour samedi — j'ai un mauvais pressentiment. »

#### 2. Bêta-test grandeur nature (`J-3 — Mercredi, 18h10`)

`[UI: CHAT_PRO | Canal #horizon-lancement]`

**Sonia**
« Retour de nos 50 lycéens bêta-testeurs : **98 % de satisfaction**, achat bouclé en **14 secondes** de moyenne ! Ils trouvent le site dingue. »

`[UI: DASHBOARD]`
> **RAPPORT BÊTA-TEST — J-3 (FILTRAGE DISCRET)**
> - **Bêta-testeurs humains (50 lycéens) :** `49 réussites / 14s moy.` *(Vert)*
> - **Bots basiques bloqués :** `92 %` *(Vert)*
> - **Bots avancés (simulation pro) :** `18 % ont passé le filtre` *(Rouge)*

**Mehdi** *(poste juste en dessous, sec)*
« Et voilà ce que je craignais : 18 % de mes faux scripts avancés ont imité un doigt humain et sont passés sans déclencher d'alerte. »

`[SI Choix1=A]`
**Mehdi**
« Je rappelle qu'on est sur du **Cloud élastique**. Si des milliers de bots avancés passent samedi, non seulement ils piquent les billets, mais Clara paie la facture de leur trafic. »

**Clara**
« Tu me fais froid dans le dos, Mehdi... Samedi matin, on ne quitte pas les écrans des yeux. »
`[FIN SI]`

`[SI Choix1=B]`
**Mehdi**
« Sur nos **serveurs fixes**, 18 % de bots en plus dans la file d'attente, c'est autant de charge inutile qui peut nous rapprocher dangereusement de la limite samedi. »

**Sonia**
« On verra les vraies courbes samedi à 09h45, Mehdi — pas besoin de paniquer trois jours avant ! »
`[FIN SI]`

`[FIN SI]`

---

## Séquence 2.5 — Entrée en War Room (`Jour J — 09h40 → 09h44`)

`[UI: COMPTE_A_REBOURS | J-3 -> J-1 -> JOUR J — 09h44]`

`[UI: NARRATION]`
Samedi matin. `09h44`.
Quatre écrans allumés, gobelets de café déjà tièdes, tout le monde connecté dans la *war room*.

`[UI: NARRATION]`
Il reste seize minutes avant l'allumage officiel des 80 000 billets — et les courbes de pré-connexion viennent déjà de décoller.

`[GOTO: 03_acte3_croisement_09h45.md]`
