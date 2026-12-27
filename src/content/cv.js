import { LINKS, SITE_URL } from "@/content/site";

const links = [
  ["devaleff.com", SITE_URL],
  ["linkedin.com/in/aleff-espinosa-cordova", LINKS.linkedin],
  ["github.com/aleff-eco", LINKS.github],
];

const es = {
  title: "CV de Aleff Espinosa Córdova",
  job: "Tech Lead · Arquitecto de Software · AWS y DevOps",
  place: "Tuxtla Gutiérrez, Chiapas, México · Remoto",
  links,
  facts: [["30+", "proyectos"], ["5", "apps publicadas"], ["2", "equipos Scrum"], ["100,000+", "consultas a mi API"]],
  profile: "Perfil profesional",
  profileText:
    "Tech Lead y arquitecto de software con 5+ años llevando sistemas web y móviles escalables de la idea a producción en AWS. Hoy dirijo desarrollo, nube y seguridad de una universidad con miles de alumnos. Lidero equipos Scrum, doy mentoría, trato con clientes y sigo programando en Laravel, .NET, Next.js y Flutter.",
  experience: "Experiencia profesional",
  jobs: [
    {
      role: "Tech Lead · Cloud & DevOps",
      org: "UNINNOVA",
      when: "04/2026 – Actualidad",
      results: [
        "Dirijo la arquitectura, la infraestructura en AWS, los despliegues y la seguridad de la universidad.",
        "Diseñé, desarrollé y desplegué 4 sistemas internos nuevos, y mantengo y mejoro otros 3 existentes.",
        "Automaticé los despliegues de 3 aplicaciones con GitHub Actions y construí un entorno de staging en AWS que replica producción.",
        "Desarrollé APPinnova, la app para iOS y Android en Flutter, y su API REST en Laravel con OpenAPI.",
        "Audité 7,000+ transacciones de 4 pasarelas de pago.",
      ],
    },
    {
      role: "Desarrollador Full-Stack & DevOps",
      org: "Independiente",
      when: "2023 – 2026",
      results: [
        "Entregué 25+ proyectos con Laravel y APIs REST en AWS para clientes de salud, educación, crédito y gestión de flotas.",
        "Publiqué 5 apps en App Store y Google Play con Flutter y React Native.",
        "Llevé cada proyecto de la arquitectura al despliegue y me quedé a operarlo después del lanzamiento.",
        "Diseñé bases de datos con 100,000+ registros en producción e integré pagos en línea.",
      ],
    },
    {
      role: "Líder Técnico (Tech Lead)",
      org: "CYBAC TI",
      when: "04/2024 – 03/2025",
      results: [
        "Dirigí 2 equipos Scrum y entregué a tiempo 9 sistemas web con Laravel y .NET para universidades, transporte nacional y PYMES.",
        "Diseñé arquitecturas escalables y definí los estándares de calidad, las revisiones de código y el CI/CD.",
        "Traté directamente con los clientes, de las primeras reuniones a la presentación y la entrega.",
        "Optimicé sistemas heredados y normalicé sus bases de datos.",
      ],
    },
    {
      role: "Desarrollador Full-Stack",
      org: "WAX Revolution",
      when: "01/2022 – 03/2024",
      results: [
        "Reduje 62 % el tiempo de carga del módulo de productos, de 400 a 150 ms.",
        "Desarrollé módulos nuevos para la plataforma que la empresa usa a diario en sus 4 sucursales.",
        "Participé en pruebas de QA, despliegues y CI/CD con GitHub, con arquitectura MVC y principios SOLID.",
      ],
    },
  ],
  projects: "Proyectos destacados",
  work: [
    { name: "México API", role: "Código abierto", tech: "Node.js, Express, MySQL", text: "API gratuita con los datos postales y geográficos de todo México: 100,000+ consultas en su primera semana." },
    { name: "LUSE", role: "Código abierto", tech: "Python, Rust, Tauri", text: "App de escritorio para Linux y Windows que muestra el uso de los agentes de IA Claude Code y Codex." },
    { name: "ExpoCiencias", role: "Desarrollador principal", tech: "Laravel, MySQL, PWA", text: "Evaluación de proyectos científicos en vivo: jueces sin conexión, rankings y ceremonia de premiación." },
    { name: "BNI Chiapas", role: "Líder técnico", tech: "Laravel, Livewire, MercadoPago", text: "Membresías, pagos en línea y reportes para 100+ miembros." },
  ],
  skills: "Habilidades técnicas",
  skillRows: [
    ["Cloud y DevOps", "Amazon Web Services (AWS): EC2, S3, RDS, VPC, Lambda, IAM, EBS; Docker, GitHub Actions, CI/CD, Nginx, Cloudflare, Linux, Git"],
    ["Arquitectura", "Microservicios, APIs REST, OpenAPI, SOLID, MVC, documentación técnica"],
    ["Liderazgo", "Mentoría técnica, Scrum, metodologías ágiles, revisión de código, trato con clientes"],
    ["Backend", "PHP, Laravel, Livewire, C#, .NET, ASP.NET Core, Node.js, Express, Python, FastAPI, Go"],
    ["Frontend y móvil", "React, Next.js, TypeScript, JavaScript, Tailwind CSS, Flutter, React Native"],
    ["Bases de datos", "SQL, MySQL, PostgreSQL"],
    ["Seguridad y QA", "Pruebas automáticas (Pest, PHPUnit, xUnit, Playwright), monitoreo (Sentry), hardening, SSO, CVE"],
    ["Idiomas", "Español, inglés B2"],
  ],
  education: "Educación",
  school: { role: "Ingeniería en Software", org: "Universidad Politécnica de Chiapas", when: "2020 – 2024", text: "Titulado con cédula profesional." },
  certs: "Certificaciones",
  certRows: [
    ["En proceso", "AWS Solutions Architect – Associate, AWS DevOps Engineer – Professional"],
    ["AWS Academy", "Cloud Foundations (2022), Cloud Operations (2022), Cloud Security Foundations (2023)"],
    ["Cisco Academy", "Introduction to Cybersecurity, Endpoint Security, Cyber Threat Management (2023)"],
  ],
};

const en = {
  title: "Aleff Espinosa Córdova, résumé",
  job: "Tech Lead · Software Architect · AWS & DevOps",
  place: "Tuxtla Gutiérrez, Chiapas, Mexico · Remote",
  links,
  facts: [["30+", "projects"], ["5", "published apps"], ["2", "Scrum teams"], ["100,000+", "queries to my API"]],
  profile: "Professional Summary",
  profileText:
    "Tech Lead and software architect with 5+ years taking scalable web and mobile systems from idea to production on AWS. I currently lead development, cloud and security for a university with thousands of students. I lead Scrum teams, mentor developers, work directly with clients and still write code in Laravel, .NET, Next.js and Flutter.",
  experience: "Work Experience",
  jobs: [
    {
      role: "Tech Lead · Cloud & DevOps",
      org: "UNINNOVA",
      when: "04/2026 – Present",
      results: [
        "Lead architecture, AWS infrastructure, deployments and security across the university.",
        "Designed, built and deployed 4 new internal systems; maintain and improve 3 existing ones.",
        "Automated deployments for 3 applications with GitHub Actions and built an AWS staging environment that mirrors production.",
        "Built APPinnova, the university’s iOS and Android app in Flutter, and its Laravel REST API with OpenAPI.",
        "Audited 7,000+ transactions across 4 payment gateways.",
      ],
    },
    {
      role: "Full-Stack Developer & DevOps",
      org: "Independent",
      when: "2023 – 2026",
      results: [
        "Delivered 25+ projects with Laravel and REST APIs on AWS for clients in healthcare, education, lending and fleet management.",
        "Published 5 apps on the App Store and Google Play with Flutter and React Native.",
        "Took each project from architecture to deployment and stayed on to run it after launch.",
        "Designed production databases with 100,000+ records and integrated online payments.",
      ],
    },
    {
      role: "Technical Lead",
      org: "CYBAC TI",
      when: "04/2024 – 03/2025",
      results: [
        "Led 2 Scrum teams and delivered 9 web systems on time with Laravel and .NET for universities, national transport and SMBs.",
        "Designed scalable architectures and defined quality standards, code reviews and CI/CD workflows.",
        "Worked directly with clients, from the first meetings to the final presentation and delivery.",
        "Optimized legacy systems and normalized their databases.",
      ],
    },
    {
      role: "Full-Stack Developer",
      org: "WAX Revolution",
      when: "01/2022 – 03/2024",
      results: [
        "Cut load time in the products module by 62%, from 400 to 150 ms.",
        "Built new modules for the platform the company uses every day across its 4 branches.",
        "Took part in QA, deployments and CI/CD with GitHub, following MVC architecture and SOLID principles.",
      ],
    },
  ],
  projects: "Selected Projects",
  work: [
    { name: "México API", role: "Open source", tech: "Node.js, Express, MySQL", text: "Free API with postal and geographic data for all of Mexico: 100,000+ queries in its first week." },
    { name: "LUSE", role: "Open source", tech: "Python, Rust, Tauri", text: "Desktop app for Linux and Windows that tracks usage of the AI agents Claude Code and Codex." },
    { name: "ExpoCiencias", role: "Lead developer", tech: "Laravel, MySQL, PWA", text: "Live judging for science projects: offline judges, rankings and an awards ceremony." },
    { name: "BNI Chiapas", role: "Technical lead", tech: "Laravel, Livewire, MercadoPago", text: "Memberships, online payments and reports for 100+ members." },
  ],
  skills: "Technical Skills",
  skillRows: [
    ["Cloud & DevOps", "Amazon Web Services (AWS): EC2, S3, RDS, VPC, Lambda, IAM, EBS; Docker, GitHub Actions, CI/CD, Nginx, Cloudflare, Linux, Git"],
    ["Architecture", "Microservices, REST APIs, OpenAPI, SOLID, MVC, technical documentation"],
    ["Leadership", "Technical mentoring, Scrum, Agile, code review, client communication"],
    ["Backend", "PHP, Laravel, Livewire, C#, .NET, ASP.NET Core, Node.js, Express, Python, FastAPI, Go"],
    ["Frontend & mobile", "React, Next.js, TypeScript, JavaScript, Tailwind CSS, Flutter, React Native"],
    ["Databases", "SQL, MySQL, PostgreSQL"],
    ["Quality & security", "Automated testing (Pest, PHPUnit, xUnit, Playwright), monitoring (Sentry), hardening, SSO, CVE"],
    ["Languages", "Spanish, English B2"],
  ],
  education: "Education",
  school: { role: "B.Eng. in Software Engineering", org: "Universidad Politécnica de Chiapas", when: "2020 – 2024", text: "Degree completed, with Mexican professional license." },
  certs: "Certifications",
  certRows: [
    ["In progress", "AWS Solutions Architect – Associate, AWS DevOps Engineer – Professional"],
    ["AWS Academy", "Cloud Foundations (2022), Cloud Operations (2022), Cloud Security Foundations (2023)"],
    ["Cisco Academy", "Introduction to Cybersecurity, Endpoint Security, Cyber Threat Management (2023)"],
  ],
};

export const cv = { es, en };
