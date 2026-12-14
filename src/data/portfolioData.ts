export interface NavItem {
  label: string;
  href: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  practiceNote: string;
  iconName: 'Code2' | 'Workflow' | 'BrainCircuit' | 'Database' | 'Network' | 'Wrench';
  items: string[];
}

export type ProjectCategory = 'all' | 'data-ia' | 'fullstack';

export interface FlagshipProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'data-ia' | 'fullstack';
  categoryLabel: string;
  shortDescription: string;
  problem: string;
  solution: string;
  contribution: string;
  features: string[];
  technologies: string[];
  keyFact: string;
  ethicalNote?: string;
  visualType: 'edepot' | 'mamacare' | 'youtube-pipeline' | 'ml-housing';
  githubUrl: string;
  liveUrl?: string;
}

export interface SecondaryProject {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  location: string;
  period: string;
  statusLabel: string;
  statusTone: 'obtained' | 'awaiting-confirmation';
  description: string;
  details: string[];
  certificateUrl?: string;
}

export interface EngagementItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  missions: string[];
}

export const PROFILE_DATA = {
  fullName: 'Collé Syll',
  fullNameUpper: 'COLLÉ SYLL',
  initials: 'CS',
  positioning: 'Ingénierie Informatique Junior | Data Engineering | IA | Développement',
  heroHeadline:
    'Je conçois des solutions numériques et transforme les données en outils utiles pour répondre à des problématiques concrètes.',
  heroSummary:
    "Formée en Ingénierie Informatique à l'UASZ et certifiée en Data Engineering via FORCE-N, je combine développement frontend et backend, conception de pipelines de données et Machine Learning pour bâtir des applications fiables et orientées impact.",
  location: 'Dakar, Sénégal',
  cvUrl: './cv-colle-syll.pdf',
  cvFileName: 'CV_Colle_Syll_Data_Engineering_IA.pdf',
  portfolioUrl: 'https://collesyll0607.github.io/',
  contact: {
    email: 'collesyll9@gmail.com',
    phone: '+221 78 462 93 02',
    phoneHref: 'tel:+221784629302',
    location: 'Dakar, Sénégal',
    github: 'https://github.com/Collesyll0607',
    githubDisplay: 'github.com/Collesyll0607',
    /**
     * Renseignez votre URL LinkedIn complète dès qu'elle est prête :
     * ex. 'https://www.linkedin.com/in/colle-syll/'
     */
    linkedin: 'https://www.linkedin.com/in/coll%C3%A9-syll-423b13338/',
    ctaText:
      'Vous avez un projet, une opportunité de stage ou souhaitez échanger autour de la technologie ? Contactons-nous.',
  },
  languages: [
    { name: 'Français', level: 'Courant' },
    { name: 'Anglais', level: 'Intermédiaire' },
    { name: 'Wolof', level: 'Langue maternelle' },
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'À propos', href: '#a-propos' },
  { label: 'Compétences', href: '#competences' },
  { label: 'Projets', href: '#projets' },
  { label: 'Formation', href: '#formation' },
  { label: 'Engagement', href: '#engagement' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_HIGHLIGHTS = [
  {
    label: 'Formation',
    value: 'Licence 3 Ingénierie Informatique',
    detail: 'UASZ · 2023 – 2026',
  },
  {
    label: 'Certification',
    value: 'Data Engineering — FORCE-N',
    detail: 'Obtenue en 2026',
  },
  {
    label: 'Réalisations',
    value: 'Pipelines Data, IA & Full-Stack',
    detail: 'Projets déployés & documentés',
  },
];

export const ABOUT_DATA = {
  eyebrow: 'À propos',
  title: 'Un parcours construit sur la pratique, la rigueur technique et l’envie d’apprendre.',
  paragraphs: [
    "J'ai achevé ma formation de Licence 3 en Ingénierie Informatique à l'Université Assane Seck de Ziguinchor (UASZ), les résultats du dernier semestre et la délivrance officielle du diplôme restant à confirmer. En parallèle, j'ai obtenu la certification en Data Engineering du programme FORCE-N.",
    "Ce qui m'anime au quotidien, c'est de partir d'un besoin concret — qu'il s'agisse de faciliter la logistique agricole en Casamance, d'orienter des mères en santé pédiatrique ou de structurer des flux de données — et de concevoir une réponse technique claire, testée et utilisable.",
    "J'interviens aussi bien sur le développement frontend et backend que sur les architectures de données (pipelines, modélisation dimensionnelle, entrepôts) et le Machine Learning. Je recherche aujourd'hui un environnement exigeant et bienveillant où continuer à apprendre, contribuer activement à des projets réels et consolider mon expertise.",
  ],
  focusAreas: [
    {
      title: 'Ingénierie des données',
      description:
        'Collecte, ingestion en flux, transformation, modélisation en étoile et stockage analytique.',
    },
    {
      title: 'Intelligence Artificielle & ML',
      description:
        'Préparation de jeux de données, entraînement de modèles supervisés, évaluation rigoureuse et NLP.',
    },
    {
      title: 'Développement applicatif',
      description:
        'Conception d’interfaces claires (React, TypeScript, Streamlit) et d’API backend (Spring Boot, Python).',
    },
    {
      title: 'Solutions utiles à impact',
      description:
        'Attention portée aux usages réels, à la clarté fonctionnelle, aux tests et à la fiabilité.',
    },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'developpement',
    title: 'Développement',
    summary: 'Conception d’applications web, d’interfaces réactives et de services backend REST.',
    practiceNote: 'Pratique régulière en projets complets',
    iconName: 'Code2',
    items: [
      'Python',
      'Java',
      'JavaScript',
      'TypeScript',
      'React',
      'Angular',
      'Flutter',
      'Spring Boot',
      'Streamlit',
      'API REST',
    ],
  },
  {
    id: 'data-engineering',
    title: 'Data Engineering',
    summary: 'Ingestion, structuration et modélisation analytique de flux de données.',
    practiceNote: 'Certification FORCE-N & projets dédiés',
    iconName: 'Workflow',
    items: [
      'Apache Kafka',
      'Hive',
      'Snowflake',
      'SQL',
      'Pipelines de données',
      'Modélisation dimensionnelle',
    ],
  },
  {
    id: 'data-science-ia',
    title: 'Data Science & IA',
    summary: 'Exploration de données, modélisation prédictive, analyse de sentiments et interfaces ML.',
    practiceNote: 'Projets appliqués & communautaires',
    iconName: 'BrainCircuit',
    items: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Scikit-learn',
      'Machine Learning',
      'Random Forest',
      'TextBlob',
      'Gradio',
    ],
  },
  {
    id: 'bases-de-donnees',
    title: 'Bases de données',
    summary: 'Modélisation relationnelle, persistance transactionnelle et requêtage structuré.',
    practiceNote: 'Utilisées en production locale & projets',
    iconName: 'Database',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'Conception de bases de données'],
  },
  {
    id: 'reseaux-systemes',
    title: 'Réseaux, systèmes et sécurité',
    summary: 'Socle académique en administration Linux, réseaux IP et principes de sécurisation.',
    practiceNote: 'Acquis académiques & travaux pratiques',
    iconName: 'Network',
    items: ['TCP/IP', 'Adressage IP', 'Routage', 'DHCP', 'DNS', 'FTP', 'Linux', 'ACL', 'OpenSSL'],
  },
  {
    id: 'outils',
    title: 'Outils',
    summary: 'Versioning collaboratif, conteneurisation, tests unitaires et bureautique.',
    practiceNote: 'Environnement de travail quotidien',
    iconName: 'Wrench',
    items: ['Git', 'GitHub', 'Docker', 'unittest', 'Excel', 'Word', 'PowerPoint'],
  },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'edepot',
    index: '01',
    title: 'E-Dépôt – Plateforme numérique de transport de marchandises',
    subtitle: 'Logistique agricole & mise en relation multi-acteurs en Casamance',
    category: 'fullstack',
    categoryLabel: 'Développement Full-Stack',
    shortDescription:
      'Plateforme web complète destinée à fluidifier le transport de marchandises en Casamance en reliant producteurs agricoles, commerçants, transporteurs et destinataires.',
    problem:
      'En Casamance, l’acheminement des récoltes vers les marchés urbains souffre d’un manque de visibilité entre expéditeurs et transporteurs, de retours à vide coûteux et d’une insécurité lors des paiements à la livraison.',
    solution:
      'Une application frontend/backend structurée par rôles étanches (commerçant, camionneur, destinataire, administrateur), intégrant publication d’offres, négociation, suivi cartographique et mécanisme de séquestre en environnement Wave Sandbox.',
    contribution:
      'Contribution au développement frontend (React 18, TypeScript, interfaces multi-rôles et carte interactive) et backend (Spring Boot 3, sécurité JWT, API REST, persistance PostgreSQL, tests et déploiement).',
    features: [
      'Publication d’offres de transport et mise en relation directe entre acteurs',
      'Gestion des propositions des transporteurs et suivi des statuts d’expédition',
      'Authentification sécurisée (JWT) et gestion dédiée par rôle utilisateur',
      'Intégration de fonctionnalités de paiement en environnement Wave Sandbox',
      'Géolocalisation, suivi cartographique, tests et déploiement en ligne',
    ],
    technologies: [
      'Java',
      'Spring Boot 3',
      'React 18',
      'TypeScript',
      'PostgreSQL',
      'JWT',
      'Docker',
      'Wave Sandbox',
    ],
    keyFact: 'Full-Stack · Multi-rôles · Wave Sandbox',
    visualType: 'edepot',
    githubUrl: 'https://github.com/Collesyll0607/e-depot-plateforme',
    liveUrl: 'https://collesyll0607.github.io/e-depot-plateforme/',
  },
  {
    id: 'mamacare-ia',
    index: '02',
    title: 'MamaCare IA – Prévention et orientation en santé maternelle et infantile',
    subtitle: 'Accompagnement santé (0–5 ans) adapté au contexte sénégalais',
    category: 'data-ia',
    categoryLabel: 'IA & Santé Numérique',
    shortDescription:
      'Solution numérique de prévention, de suivi et d’orientation en santé maternelle et pédiatrique pour les enfants de 0 à 5 ans, accessible en plusieurs langues locales sénégalaises.',
    problem:
      'De nombreuses familles rencontrent des difficultés pour suivre le calendrier vaccinal PEV, interpréter les repères de croissance ou accéder rapidement à une orientation fiable dans leur langue.',
    solution:
      'Une application web Streamlit structurée en modules cohérents : gestion des profils enfants, suivi vaccinal PEV du Sénégal avec export PDF, triage et orientation selon le protocole OMS/PCIME, suivi nutritionnel avec courbes de croissance et assistant IA.',
    contribution:
      'Contribution au développement frontend et backend, notamment sur le module de suivi vaccinal PEV du Sénégal, la structuration des données, les tests fonctionnels et l’amélioration continue de l’application.',
    features: [
      'Gestion centralisée des profils enfants et persistance MySQL / SQLite',
      'Suivi vaccinal calé sur le PEV du Sénégal avec génération de fiches PDF (ReportLab)',
      'Triage des symptômes à priorité stricte et orientation vers les structures de santé',
      'Suivi nutritionnel et tracé des courbes de croissance OMS (NumPy, Matplotlib)',
      'Assistant conversationnel multilingue (Gemini API), tests fonctionnels et déploiement',
    ],
    technologies: [
      'Python',
      'Streamlit',
      'MySQL / SQLite',
      'NumPy',
      'Matplotlib',
      'ReportLab',
      'Gemini API',
      'Docker',
    ],
    keyFact: 'Prévention & Orientation · 0–5 ans',
    ethicalNote:
      'Cadre éthique : MamaCare IA est un outil d’information, de prévention et d’orientation. Il ne pose aucun diagnostic médical et ne remplace en aucun cas un professionnel de santé.',
    visualType: 'mamacare',
    githubUrl: 'https://github.com/Mamadoulaminecissoko/Projet_Innovations_Technologiques',
    liveUrl: 'https://projetinnovationstechnologiques-2g5f7dp9zdzzsxqbasd2y3.streamlit.app/',
  },
  {
    id: 'youtube-pipeline',
    index: '03',
    title: 'Pipeline Data Engineering – Analyse des données YouTube',
    subtitle: 'Ingestion temps réel, modélisation en étoile & analyse de sentiments',
    category: 'data-ia',
    categoryLabel: 'Data Engineering',
    shortDescription:
      'Pipeline complet permettant de collecter, ingérer en flux, structurer en entrepôt analytique et analyser les vidéos et commentaires issus de l’API YouTube.',
    problem:
      'Les données brutes d’interactions YouTube (vidéos, chaînes, commentaires textuels) sont hétérogènes et volumineuses : elles nécessitent un pipeline structuré pour devenir exploitables en analyse décisionnelle.',
    solution:
      'Mise en place d’une architecture de données combinant collecte Python via l’API YouTube, ingestion en flux avec Apache Kafka, traitement et stockage dans Hive, modélisation dimensionnelle en schéma en étoile sous Snowflake et classification des sentiments avec TextBlob.',
    contribution:
      'Conception de l’architecture complète du pipeline, scripts d’ingestion Kafka, tables Hive, modélisation du schéma en étoile Snowflake (tables de faits et dimensions), analyse de sentiments et tests unitaires.',
    features: [
      'Collecte automatisée des métadonnées vidéos et commentaires via l’API YouTube',
      'Ingestion des flux de données en temps réel avec Apache Kafka (Docker)',
      'Traitement distribué et stockage intermédiaire avec Apache Hive',
      'Modélisation dimensionnelle en schéma en étoile dans Snowflake (SQL)',
      'Classification des sentiments des commentaires : positif, négatif et neutre (TextBlob)',
    ],
    technologies: ['Python', 'Apache Kafka', 'Hive', 'SQL', 'Snowflake', 'TextBlob'],
    keyFact: 'Schéma en étoile · Kafka → Hive & Snowflake',
    visualType: 'youtube-pipeline',
    githubUrl: 'https://github.com/Collesyll0607/projet-4-youtube-streaming-analytics',
    liveUrl: 'https://collesyll0607.github.io/projet-4-youtube-streaming-analytics/',
  },
  {
    id: 'prediction-loyers',
    index: '04',
    title: 'Prédiction des loyers immobiliers avec Machine Learning',
    subtitle: 'Régression supervisée Random Forest & interface interactive Gradio',
    category: 'data-ia',
    categoryLabel: 'Machine Learning',
    shortDescription:
      'Modèle de Machine Learning supervisé estimant les prix de location immobilière à partir des caractéristiques des logements, accompagné d’une interface interactive de prédiction.',
    problem:
      'Estimer un loyer cohérent à partir de critères multiples (surface, nombre de pièces, localisation, équipements) reste difficile sans outillage statistique structuré.',
    solution:
      'Construction d’un pipeline complet en Python : nettoyage et préparation du jeu de données, entraînement et validation d’un modèle Random Forest Regressor sous Scikit-learn, puis exposition du modèle via une interface interactive Gradio.',
    contribution:
      'Préparation et nettoyage des données avec Pandas, entraînement et évaluation statistique du modèle Random Forest, création de l’interface Gradio et rédaction des tests du pipeline.',
    features: [
      'Nettoyage, encodage et préparation du jeu de données immobilières avec Pandas',
      'Entraînement supervisé et réglage d’un modèle Random Forest (Scikit-learn)',
      'Évaluation rigoureuse sur jeu de test : coefficient de détermination R² ≈ 0,767',
      'Interface interactive réalisée avec Gradio pour tester des estimations en direct',
      'Code structuré et vérifié par tests unitaires automatisés',
    ],
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Random Forest', 'Gradio'],
    keyFact: 'Random Forest · R² ≈ 0,767',
    visualType: 'ml-housing',
    githubUrl: 'https://github.com/Collesyll0607/prediction-loyers-ml',
    liveUrl: 'https://collesyll0607.github.io/prediction-loyers-ml/',
  },
];

export const SECONDARY_PROJECTS: SecondaryProject[] = [
  {
    id: 'eduanalytics-notes',
    title: 'EduAnalytics – Système Décisionnel & Data Warehouse',
    category: 'Data Warehouse & BI',
    description:
      'Modélisation MCD/MLD, pipeline ETL Python, base MySQL et tableau de bord analytique couvrant 360 étudiants et 1 347 évaluations.',
    technologies: ['Python', 'MySQL', 'ETL', 'Data Warehouse', 'Streamlit'],
    githubUrl: 'https://github.com/Collesyll0607/projet-global-gestion-notes',
    liveUrl: 'https://collesyll0607.github.io/projet-global-gestion-notes/',
  },
  {
    id: 'tourisme-mobile',
    title: 'Réservation de Visites Touristiques (Mémoire L3)',
    category: 'Mobile & API REST',
    description:
      'Application mobile multiplateforme Flutter/Dart connectée à un backend Spring Boot et MySQL pour la découverte du patrimoine et la réservation de circuits.',
    technologies: ['Flutter', 'Dart', 'Spring Boot', 'API REST', 'MySQL'],
    githubUrl: 'https://github.com/Collesyll0607/App_mobile_reservation_visites_touristiques',
    liveUrl: 'https://collesyll0607.github.io/App_mobile_reservation_visites_touristiques/',
  },
  {
    id: 'gestion-universitaire',
    title: 'Application de Gestion Universitaire N-Tier',
    category: 'Architecture 3 couches',
    description:
      'Application Java / Jakarta EE (Servlets, Apache Tomcat, MySQL) dédiée à la gestion des étudiants, cours et notes selon une séparation stricte en trois couches.',
    technologies: ['Java', 'Jakarta EE', 'Servlets', 'MySQL', 'Tomcat'],
    githubUrl: 'https://github.com/Collesyll0607/gestion-universitaire-jee',
    liveUrl: 'https://collesyll0607.github.io/gestion-universitaire-jee/',
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'licence-3-uasz',
    title: 'Licence 3 Ingénierie Informatique',
    institution: 'Université Assane Seck de Ziguinchor (UASZ)',
    location: 'Ziguinchor, Sénégal',
    period: '2023 – 2026',
    statusLabel: 'Formation achevée · Résultats finaux et diplôme à confirmer',
    statusTone: 'awaiting-confirmation',
    description:
      'Formation universitaire complète couvrant l’ingénierie logicielle, les bases de données, les réseaux et systèmes, l’algorithmique, le développement web/mobile et la science des données. Les enseignements sont achevés ; les résultats du dernier semestre et la délivrance officielle du diplôme restent en attente de confirmation.',
    details: [
      'Génie logiciel, UML & architectures N-tier / microservices',
      'Bases de données relationnelles (SQL, MCD/MLD)',
      'Développement Python, Java, React & Spring Boot',
      'Réseaux TCP/IP, administration Linux & sécurité',
    ],
  },
  {
    id: 'certif-force-n',
    title: 'Certification Data Engineering',
    institution: 'Programme FORCE-N',
    location: 'Sénégal',
    period: '2026',
    statusLabel: 'Certification obtenue',
    statusTone: 'obtained',
    description:
      'Parcours spécialisé et certifiant axé sur la conception de pipelines de données de bout en bout, l’ingestion en streaming, le stockage distribué, la modélisation dimensionnelle et l’exploitation d’entrepôts cloud.',
    details: [
      'Pipelines ETL & automatisation en Python',
      'Streaming temps réel avec Apache Kafka',
      'Stockage analytique Apache Hive & Snowflake',
      'Modélisation dimensionnelle & schéma en étoile',
    ],
    // Déposez votre PDF dans public/certificat-force-n.pdf et renseignez './certificat-force-n.pdf' pour activer l'aperçu
    certificateUrl: '',
  },
];

export const ENGAGEMENT_DATA: EngagementItem = {
  id: 'uasz-ai-community',
  role: 'Responsable de la Section Féminine',
  organization: 'UASZ AI Community',
  period: '2026 – aujourd’hui',
  location: 'Université Assane Seck de Ziguinchor, Sénégal',
  summary:
    'Engagement actif au sein de la communauté universitaire dédiée à l’Intelligence Artificielle pour encourager l’inclusion, structurer des actions collectives et favoriser l’accès des jeunes filles aux métiers du numérique et de la Data.',
  missions: [
    'Coordination de la commission et suivi de la feuille de route de la section féminine',
    'Organisation d’activités, d’ateliers pratiques et de sessions de partage autour de la Tech',
    'Participation active aux événements universitaires autour du numérique et de l’Intelligence Artificielle',
    'Promotion de la participation des femmes et des jeunes filles dans les filières scientifiques et numériques',
  ],
};
