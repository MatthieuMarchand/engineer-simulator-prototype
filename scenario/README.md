# HORIZON SOUND : J-21 — Jeu Narratif Mobile d'Orientation Numérique

> **Concept :** La tension graduée d'un lancement de fusée appliquée à l'ingénierie numérique — la mise en vente de **80 000 billets** d'un grand festival d'été à 10h00 pile.

---

## 1. Pitch & Concept Verrouillé

Tu es ingénieur(e) dans une petite agence numérique chargée de piloter l'architecture et la mise en ligne de la billetterie d'**Horizon Sound**, un grand festival électro/pop d'été. Cette année, grâce à une tête d'affiche mondiale surprise, l'affluence attendue est **5 fois supérieure** à l'édition précédente.

Tu as **3 semaines** (de **J-21** jusqu'à **Jour J — 10h05**, au cœur de la crise en direct) et exactement **4 arbitrages décisifs** pour réussir le « décollage » de la billetterie sans faire planter le site, sans laisser les robots de revente (*scalpers*) piller les places, sans ruiner le festival et sans dégoûter les fans.

---

## 2. Public Cible, Ton & Identité

| Dimension | Exigence cahier des charges |
| :--- | :--- |
| **Public cible** | Lycéens de **Terminale** en réflexion sur leur orientation (aucun prérequis en informatique). |
| **Ton** | Réaliste, concret, rythmé, incarné et enthousiasmant — donner envie de découvrir les métiers du numérique. |
| **À éviter absolument** | Le jargon technique opaque, le ton scolaire ou moralisateur, le « Game Over » punitif et les scénarios irréalistes ou de science-fiction. |
| **Ancrage émotionnel** | Une situation vécue par presque tous les lycéens (tenter d'acheter une place de concert/festival à 10h00 sur son téléphone), vue cette fois **depuis les coulisses de la war room**. |

---

## 3. Objectif Pédagogique Central

### Posture Technicienne vs Posture d'Ingénieur

Le jeu ne cherche pas à enseigner du code, mais à faire **ressentir par l'action** deux réalités concrètes du numérique :

1. **Un domaine numérique précis et tangible :** le triptyque **Cloud / Haute Disponibilité / Cybersécurité** et son impact direct sur l'expérience utilisateur et l'économie d'un projet.
2. **La nuance Technicien vs Ingénieur :**
   - **Posture technicienne :** chercher l'outil optimal dans son coin (serveurs les plus puissants possibles, sécurité la plus blindée possible, interface la plus rapide possible).
   - **Posture d'ingénieur :** cadrer un problème flou sous incertitude, **arbitrer entre des contraintes contradictoires** (Budget / Technique / Humain), accepter qu'aucune solution n'est gratuite et **ajuster un équilibre vivant** quand le réel (bots, buzz Instagram) déjoue les prévisions.

### Règle d'Or des Choix
- **Aucun choix « évidemment stupide » :** chaque option est défendue par un membre de l'équipe avec un argument solide.
- **Aucune option définitivement « mauvaise » :** chacune des deux options (A ou B) à chaque acte permet d'atteindre la fin optimale (*L'Orbite parfaite*), **à condition** d'équilibrer son parcours lors des choix suivants.
- **Pas de Game Over moralisateur :** même les échecs techniques (crash 503, pillage par les scalpers, facture explosée, attente interminable) donnent lieu à une scène d'épilogue mémorable qui explique *pourquoi* cet arbitrage a produit ce résultat — déclenchant immédiatement l'envie de rejouer.

---

## 4. Architecture Ludique & Règles de Design Mobile

### Structure de Partie
- **Durée cible d'un run :** 4 à 6 minutes sur smartphone (format court, haute rejouabilité).
- **Exactement 4 choix binaires** (`A` ou `B`) → **16 combinaisons possibles** (`AAAA` à `BBBB`).
- **3 jauges invisibles** pilotant la logique : **Stabilité (`STA`)**, **Sécurité (`SEC`)**, **Expérience / Budget (`UXB`)**.
- **2 scènes pivots à croisements dynamiques** (Acte 3 à **09h45** et Acte 4 à **10h05**) : toutes les parties se recoupent aux mêmes heures clés du compte à rebours, mais avec un état système, des alertes et des réactions de personnages radicalement différents selon les décisions antérieures.
- **5 fins incarnées graduées** (inspirées de l'échelle d'un lancement spatial, du crash sur le pas de tir jusqu'à l'orbite nominale), conclues par un **écran de bilan chiffré** et un compteur `Fins débloquées : X/5`.

### Contraintes d'Écriture Mobile
- **Messages courts & rythmés :** 2 à 3 phrases maximum par bulle/écran (180 à 240 caractères max par prise de parole), pensés pour une lecture verticale au pouce (style messagerie pro / war room + notifications push).
- **Feedback immédiat obligatoire :** chaque choix est suivi sans délai d'une micro-séquence concrète montrant son effet sur le terrain (réaction des personnages, message Slack/WhatsApp, indicateur de test, capture réseau social) avant d'avancer dans le compte à rebours.
- **Vulgarisation en action :** chaque terme technique (*Cloud élastique*, *scalpers*, *file d'attente virtuelle*, *erreur 503*, *auto-scaling*) est compris instantanément par la situation, jamais par un encadré de cours.

---

## 5. Casting Récurrent (Le Triangle de l'Ingénieur)

| Personnage | Rôle | Sommet incarné | Ce qu'il/elle protège en priorité |
| :--- | :--- | :--- | :--- |
| **Clara** | Directrice du festival *Horizon Sound* (cliente) | **Budget & Image** | Tenir le budget serveur (15 000 €), remplir le festival vite, éviter le scandale presse. |
| **Mehdi** | Développeur senior (ton binôme en agence) | **Technique & Sécurité** | Empêcher la panne (503) et bloquer les bots, quitte à brider l'expérience. |
| **Sonia** | Responsable communication du festival | **Expérience Utilisateur (UX)** | Zéro friction sur mobile, bonheur des fans sur TikTok/X, éviter le bad buzz. |

---

## 6. Arborescence du Projet

```text
engineer-simulator/
├── README.md                                  # Vue d'ensemble, cahier des charges & règles mobile
├── 01_BIBLE_NARRATIVE/
│   ├── personnages.md                         # Fiches détaillées de Clara, Mehdi et Sonia + arcs d'attitude
│   └── univers_et_enjeux.md                   # Contexte Horizon Sound, chiffres clés & lexique vulgarisé
├── 02_SYSTEME_ET_MATRICE/
│   ├── variables_et_regles.md                 # Définition mathématique des 3 jauges, modificateurs & règles de fin
│   └── matrice_16_chemins.md                  # Cartographie exhaustive des 16 chemins (AAAA -> BBBB)
└── 03_SCENARIO/
    ├── 00_introduction.md                     # Squelette — Accroche mobile & briefing (J-21)
    ├── 01_acte1_architecture.md               # Squelette — Choix 1 (Cloud vs File) + feedback J-21 à J-11
    ├── 02_acte2_securite.md                   # Squelette — Choix 2 (Bouclier vs Discret) + feedback J-10 à 09h44
    ├── 03_acte3_croisement_09h45.md           # Squelette — Pivot n°1 (4 variantes) + Choix 3 + feedback jusqu'à 10h00
    ├── 04_acte4_crise_10h05.md                # Squelette — Pivot n°2 (Story Insta, 4 états) + Choix 4 + bascule
    └── 05_epilogues_5_fins.md                 # Squelette — 5 fins incarnées (lendemain 9h00) + écran de bilan
```

---

## 7. Conventions Techniques pour l'Intégration Code

Tous les fichiers de `03_SCENARIO/` utilisent des **balises conditionnelles standardisées** afin de pouvoir être traduits directement en arbre JSON/Ink/Yarn ou moteur TypeScript/Flutter :

- **Choix :** `Choix1`, `Choix2`, `Choix3`, `Choix4` ∈ `{"A", "B"}`
- **Jauges :** `STA` (Stabilité), `SEC` (Sécurité), `UXB` (Équilibre Expérience/Budget)
- **Conditions explicites :**
  - `[SI Choix1=A ET Choix2=B]` ... `[FIN SI]`
  - `[SI STA<=2]` ... `[SINON SI SEC<=1]` ... `[FIN SI]`
- **Effets de choix :** `[EFFET: STA+2, SEC+0, UXB+2]`
- **Interfaces mobiles prévues :** `[UI: NOTIFICATION]`, `[UI: DASHBOARD]`, `[UI: RESEAUX_SOCIAUX]`, `[UI: CHOIX_BINAIRE]`, `[UI: BILAN_FINAL]`
