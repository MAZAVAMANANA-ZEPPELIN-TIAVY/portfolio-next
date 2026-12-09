import type { IconName } from "./icons";
import { formatProjectPeriod, projectsByDate, projectsPage } from "./projects";
import { contact, site } from "./site";

const heroPills: { icon: IconName; label: string }[] = [
  { icon: "laptopCode", label: "React / Laravel" },
  { icon: "database", label: "Base de données" },
  { icon: "code", label: "UI moderne" },
];

export const cvHero = {
  badge: "Profil professionnel",
  title: "Curriculum Vitae",
  description:
    "Développeur web orienté création d’applications modernes, responsives et bien structurées, avec une attention particulière portée à l’interface utilisateur, à la logique métier et à la conception de bases de données.",
  pills: heroPills,
  download: "Télécharger le CV",
  summaryTitle: "Résumé",
  summary:
    "Profil motivé, rigoureux et orienté résultat, avec expérience en développement web, travail en équipe agile et conception de solutions modernes.",
} as const;

/** Cartes de contact ; `href` rend la valeur cliquable (ouverte dans un nouvel onglet). */
export const cvContactCards: { icon: IconName; label: string; value: string; href?: string }[] = [
  { icon: "email", label: "Email", value: contact.email },
  { icon: "phone", label: "Téléphone", value: contact.phone },
  { icon: "whatsapp", label: "WhatsApp", value: contact.whatsapp, href: contact.whatsappHref },
  { icon: "location", label: "Adresse", value: site.location },
];

export type CvSection = {
  /** Ancre utilisée par la navigation collante (D11). */
  id: string;
  icon: IconName;
  title: string;
  subtitle: string;
};

export type TimelineEntry = {
  title: string;
  period: string;
  /** Établissement ou contexte, affiché seulement s'il est rempli. */
  place?: string;
  description?: string;
  /** Liste à puces affichée sous la description. */
  points?: string[];
};

export const education: CvSection & { entries: TimelineEntry[] } = {
  id: "education",
  icon: "graduationCap",
  title: "Éducation",
  subtitle: "Parcours académique",
  entries: [
    {
      title: "DELF B1",
      period: "2026",
      description: "Diplôme d’études en langue française, niveau B1",
    },
    {
      title: "Master d’Aptitude au Professorat – Ingénierie en Mathématiques et Informatique",
      period: "2023 – 2024",
      place: "École Normale",
    },
    {
      title: "Licence d’Aptitude au Professorat – Génie Mathématiques et Informatique",
      period: "2021 – 2022",
      place: "École Normale",
    },
    {
      title: "Baccalauréat Série C",
      period: "2017 – 2018",
      place: "Lycée Mixte Antsiranana 1",
    },
  ],
};

/** Seule expérience professionnelle : les projets sont des projets personnels (section suivante). */
export const experience: CvSection & { entries: TimelineEntry[] } = {
  id: "experience",
  icon: "briefcase",
  title: "Expérience",
  subtitle: "Expérience professionnelle",
  entries: [
    {
      title: "Développeur web (stagiaire)",
      period: "Août 2024 – Décembre 2024",
      place: "MADA-Digital — Antsiranana",
      points: [
        "Développement d’une application de gestion du personnel avec Laravel, Bootstrap et JavaScript.",
        "Travail en équipe selon la méthode Agile (Scrum), participation aux sprints et aux revues.",
      ],
    },
  ],
};

/** Projet présenté sur le site, avec sa page détail. */
export type SiteProjectEntry = {
  title: string;
  period: string;
  category: string;
  description: string;
  stack: string[];
  href: string;
};

/** Projet du CV PDF sans page détail sur le site. */
export type OtherProject = {
  title: string;
  year: string;
  stack: string[];
  description?: string;
};

/** Projets personnels (comme dans le CV PDF) : ceux de la page Projets, puis les autres. */
export const personalProjects: CvSection & {
  viewProject: string;
  siteProjects: { title: string; items: SiteProjectEntry[] };
  otherProjects: { title: string; items: OtherProject[] };
} = {
  id: "projets-personnels",
  icon: "folderOpen",
  title: "Projets personnels",
  subtitle: "Projets conçus et développés de ma propre initiative",
  viewProject: projectsPage.viewProject,
  siteProjects: {
    title: "Présentés sur ce site",
    // Générés depuis projects.ts, du plus récent au plus ancien : un projet ajouté apparaît automatiquement.
    items: projectsByDate.map((project) => ({
      title: project.title,
      period: formatProjectPeriod(project.period),
      category: project.category,
      description: project.shortDescription,
      stack: project.stack,
      href: `/projets/${project.slug}`,
    })),
  },
  otherProjects: {
    title: "Autres projets",
    // Ordre et contenu du CV PDF, du plus récent au plus ancien.
    items: [
      { title: "TransColis", year: "2026", stack: ["Laravel", "React"], description: "Gestion de messagerie" },
      { title: "Gestion d’hôpital", year: "2023", stack: ["HTML", "CSS", "PHP", "JavaScript", "WampServer"] },
      { title: "Chat en temps réel", year: "2023", stack: ["HTML", "CSS", "PHP", "JavaScript", "WampServer"] },
      { title: "Notes scolaires", year: "2022", stack: ["HTML", "CSS", "PHP", "WampServer"] },
      { title: "Gestion des inscriptions", year: "2022", stack: ["JDBC (Java)", "MongoDB", "NetBeans"] },
    ],
  },
};

/** Badge de compétence : avec icône de marque (badge blanc) ou texte seul (badge gris). */
export type SkillBadge = { name: string; icon?: IconName };

export type SkillBlock = {
  title: string;
  icon: IconName;
  badges: SkillBadge[];
};

export const skills: CvSection & { blocks: SkillBlock[] } = {
  id: "competences",
  icon: "code",
  title: "Compétences",
  subtitle: "Technologies, méthodes et outils maîtrisés",
  blocks: [
    {
      title: "Développement web",
      icon: "laptopCode",
      badges: [
        { name: "HTML", icon: "html5" },
        { name: "CSS", icon: "css3" },
        { name: "JavaScript", icon: "javascript" },
        { name: "Tailwind CSS" },
        { name: "React", icon: "react" },
        { name: "Next.js", icon: "nextjs" },
        { name: "PHP", icon: "php" },
        { name: "Laravel", icon: "laravel" },
        { name: "Git / GitHub", icon: "git" },
        { name: "Méthode Agile Scrum" },
      ],
    },
    {
      title: "Backend & base de données",
      icon: "database",
      badges: [
        { name: "SQL" },
        { name: "MySQL" },
        { name: "API REST" },
        { name: "Merise" },
        { name: "Modélisation MCD / MLD" },
      ],
    },
    {
      title: "JDBC / Développement Java",
      icon: "code",
      badges: [{ name: "Java", icon: "java" }, { name: "JDBC" }, { name: "NetBeans" }],
    },
    {
      title: "CMS",
      icon: "globe",
      badges: [{ name: "WordPress", icon: "wordpress" }],
    },
    {
      title: "Algorithmique et programmation",
      icon: "code",
      badges: [
        { name: "Conception d’algorithmes" },
        { name: "Structures de données" },
        { name: "Logique de programmation" },
      ],
    },
    {
      title: "Bureautique",
      icon: "briefcase",
      badges: [{ name: "Microsoft Word" }, { name: "Microsoft Excel" }, { name: "Microsoft PowerPoint" }],
    },
  ],
};

export const languages: CvSection & { items: { label: string; level: string; progress: number }[] } = {
  id: "langues",
  icon: "language",
  title: "Langues",
  subtitle: "Niveaux linguistiques",
  items: [
    { label: "Malagasy", level: "Natif", progress: 100 },
    { label: "Français", level: "Courant", progress: 85 },
    { label: "Anglais", level: "Débutant", progress: 35 },
  ],
};

export const hobbies: CvSection & { items: { name: string; icon: IconName }[] } = {
  id: "loisirs",
  icon: "globe",
  title: "Loisirs",
  subtitle: "Centres d’intérêt",
  items: [
    { name: "Basketball", icon: "basketball" },
    { name: "Musique", icon: "music" },
    { name: "Voyage", icon: "plane" },
  ],
};

export const qualities: CvSection & { items: string[] } = {
  id: "qualites",
  icon: "checkCircle",
  title: "Qualités",
  subtitle: "Points forts professionnels",
  // Soft skills du CV PDF.
  items: ["Rigueur et approche structurée", "Curiosité, veille technologique", "Travail en équipe (Agile)"],
};

/** Ordre de la navigation par ancres (D11) = ordre d'affichage. */
export const cvSections: CvSection[] = [
  education,
  experience,
  personalProjects,
  skills,
  languages,
  hobbies,
  qualities,
];
