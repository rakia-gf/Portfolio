document.addEventListener("DOMContentLoaded", () => {

    const translations = {

        en: {
            role: "Software Engineer",

            nav_home: "Home",
            nav_about: "About",
            nav_skills: "Skills",
            nav_experience: "Experience",
            nav_education: "Education",
            nav_projects: "Projects",
            nav_activities: "Activities",
            nav_contact: "Contact",

            hero_eyebrow: "SOFTWARE ENGINEER",
            hero_hello: "Hello, I'm",
            hero_title: "Full-Stack Developer",
            hero_description: "I design and develop modern web applications by combining clean code, creative thinking and user-focused solutions.",
            hero_projects: "Explore my projects",
            hero_cv: "Download CV",

            about_title: "About me",
            about_p1: "I am a Software Engineer passionate about web development, technology and digital innovation.",
            about_p2: "I enjoy building practical applications, solving technical problems and continuously improving my development skills. My experience includes frontend and backend development through academic and professional projects.",
            about_p3: "I am interested in opportunities where I can contribute to meaningful projects and grow as a developer.",

            info_location: "Location",
            info_email: "Email",
            info_field: "Specialization",
            info_specialty: "Software Engineering",
            info_status: "Status",
            info_available: "Open to opportunities",

            skills_title: "Technical skills",
            skill_frontend: "Frontend Development",
            skill_backend: "Backend Development",
            skill_database: "Databases",
            skill_tools: "Tools & Technologies",

            experience_title: "Professional experience",
            exp_essat_role: "Final-Year Project Internship – MediSmart",
            exp_essat_description: "Development of MediSmart, an AI-assisted medical triage web application. Integration of an AI solution using Ollama to analyze patient symptoms and generate suggestions about possible pathologies, complementary examinations and patient priority. Development of the backend and frontend, with doctor validation and modification of AI-generated suggestions.",
            exp_colis_role: "Final-Year Project – Colis-Tunisie",
            exp_colis_description: "Full-stack development of a platform connecting parcel senders and transport providers. Backend developed with Symfony and creation of an intuitive user interface facilitating connections between users. Project carried out in a team of two, following software development best practices.",
            exp1_role: "Web Development Engineering Intern",
            exp1_description: "Contributed to the development of a web application dedicated to wedding dresses and accessories. Worked on the backend using Node.js and Express, MongoDB for data management and React.js for the frontend.",
            exp2_role: "Digital Transmission & Radio Internship",
            exp2_description: "Discovered telecommunications networks, GSM, PDH/SDH transmission technologies, optical fiber, copper networks and IP MSAN documentation.",
            exp3_role: "CCL Internship",
            exp3_description: "Learned about telecommunications network architecture, technical troubleshooting and safety procedures.",

            education_title: "Education",
            edu1_title: "Engineering Cycle in Software Engineering",
            edu2_title: "Applied Licence in STIC – Network Security",
            edu3_title: "Baccalaureate in Computer Science",

            projects_title: "Featured projects",
            project_academic: "Academic project",
            project_internship: "Internship project",
            project1_description: "An AI-assisted medical triage web application that analyzes patient symptoms and suggests a priority level, possible pathologies and complementary examinations. Doctors can review, validate or modify the AI-generated suggestions.",
            project2_description: "A web application for wedding dresses and accessories, developed during an engineering internship.",
            project3_description: "Full-stack development of a web platform connecting parcel senders with transport providers. Backend developed with Symfony and an intuitive interface facilitating connections. Developed in a team of two, following good development practices.",

            activities_title: "Certifications & activities",
            activity1_title: "ISET Innovation Awards",
            activity1_description: "Third Prize – 2021",
            activity2_description: "Hackathon participant",
            activity3_title: "Innovation Camp",
            activity3_description: "Participation in an innovation and creativity event.",
            activity4_title: "Community involvement",
            activity4_description: "Member of student clubs and volunteer activities.",

            languages_title: "Languages",
            contact_title: "Let's work together",
            contact_description: "Have a project or an opportunity in mind? Feel free to get in touch."
        },

        fr: {
            role: "Ingénieure en informatique",

            nav_home: "Accueil",
            nav_about: "À propos",
            nav_skills: "Compétences",
            nav_experience: "Expérience",
            nav_education: "Formation",
            nav_projects: "Projets",
            nav_activities: "Activités",
            nav_contact: "Contact",

            hero_eyebrow: "INGÉNIEURE EN INFORMATIQUE",
            hero_hello: "Bonjour, je suis",
            hero_title: "Développeuse Full-Stack",
            hero_description: "Je conçois et développe des applications web modernes en combinant un code propre, une réflexion créative et des solutions centrées sur l'utilisateur.",
            hero_projects: "Découvrir mes projets",
            hero_cv: "Télécharger mon CV",

            about_title: "À propos de moi",
            about_p1: "Je suis ingénieure en informatique, passionnée par le développement web, les technologies et l'innovation numérique.",
            about_p2: "J'aime développer des applications pratiques, résoudre des problèmes techniques et améliorer continuellement mes compétences. Mon expérience comprend le développement frontend et backend à travers des projets académiques et professionnels.",
            about_p3: "Je suis intéressée par des opportunités qui me permettront de contribuer à des projets utiles et de progresser en tant que développeuse.",

            info_location: "Localisation",
            info_email: "E-mail",
            info_field: "Spécialité",
            info_specialty: "Génie logiciel",
            info_status: "Disponibilité",
            info_available: "Ouverte aux opportunités",

            skills_title: "Compétences techniques",
            skill_frontend: "Développement Frontend",
            skill_backend: "Développement Backend",
            skill_database: "Bases de données",
            skill_tools: "Outils et technologies",

            experience_title: "Expérience professionnelle",
            exp_essat_role: "Stage de fin d'études – MediSmart",
            exp_essat_description: "Développement de MediSmart, une application web de triage médical assistée par l'intelligence artificielle. Intégration d'une solution IA avec Ollama pour analyser les symptômes des patients et générer des suggestions concernant les pathologies possibles, les examens complémentaires et le niveau de priorité. Développement du backend et du frontend, avec validation et modification des suggestions générées par l'IA par le médecin.",
            exp_colis_role: "Projet de fin d'études – Colis-Tunisie",
            exp_colis_description: "Développement full-stack d'une plateforme mettant en relation les expéditeurs et les transporteurs. Développement du backend avec Symfony et création d'une interface utilisateur intuitive facilitant la mise en relation. Projet réalisé en binôme dans le respect des bonnes pratiques de développement.",
            exp1_role: "Stage d'ingénierie en développement web",
            exp1_description: "Participation au développement d'une application web dédiée aux robes et accessoires de mariage. Travail sur le backend avec Node.js et Express, MongoDB pour la gestion des données et React.js pour le frontend.",
            exp2_role: "Stage en transmission numérique et radio",
            exp2_description: "Découverte des réseaux de télécommunication, GSM, technologies de transmission PDH/SDH, fibre optique, réseaux cuivre et documentation IP MSAN.",
            exp3_role: "Stage CCL",
            exp3_description: "Découverte de l'architecture des réseaux de télécommunication, du dépannage technique et des procédures de sécurité.",

            education_title: "Formation",
            edu1_title: "Cycle ingénieur en génie logiciel",
            edu2_title: "Licence appliquée STIC – Sécurité des réseaux",
            edu3_title: "Baccalauréat en informatique",

            projects_title: "Projets réalisés",
            project_academic: "Projet académique",
            project_internship: "Projet de stage",
            project1_description: "Une application web de triage médical assistée par l'IA qui analyse les symptômes des patients et propose un niveau de priorité, des pathologies possibles et des examens complémentaires. Le médecin peut examiner, valider ou modifier les suggestions générées par l'IA.",
            project2_description: "Une application web dédiée aux robes et accessoires de mariage, développée dans le cadre d'un stage d'ingénierie.",
            project3_description: "Développement full-stack d'une plateforme web mettant en relation les expéditeurs et les transporteurs. Développement du backend avec Symfony et création d'une interface intuitive facilitant la mise en relation. Projet réalisé en binôme dans le respect des bonnes pratiques de développement.",

            activities_title: "Certifications et activités",
            activity1_title: "ISET Innovation Awards",
            activity1_description: "Troisième prix – 2021",
            activity2_description: "Participation au hackathon",
            activity3_title: "Innovation Camp",
            activity3_description: "Participation à un événement consacré à l'innovation et à la créativité.",
            activity4_title: "Engagement associatif",
            activity4_description: "Membre de clubs étudiants et participation à des activités bénévoles.",

            languages_title: "Langues",
            contact_title: "Travaillons ensemble",
            contact_description: "Vous avez un projet ou une opportunité à proposer ? N'hésitez pas à me contacter."
        }

    };

    let currentLanguage = localStorage.getItem("portfolioLanguage") || "en";
    if (!translations[currentLanguage]) currentLanguage = "en";

    const languageToggle = document.getElementById("languageToggle");

    function setLanguage(language) {

        currentLanguage = language;

        document.documentElement.lang = language;

        document.querySelectorAll("[data-i18n]").forEach(element => {

            const key = element.dataset.i18n;

            if (translations[language][key]) {
                element.textContent = translations[language][key];
            }

        });

        if (languageToggle) {
            languageToggle.textContent = language === "en" ? "FR" : "EN";
        }

        localStorage.setItem("portfolioLanguage", language);
    }

    if (languageToggle) {
        languageToggle.addEventListener("click", () => {
            const newLanguage = currentLanguage === "en" ? "fr" : "en";
            setLanguage(newLanguage);
        });
    }

    // MOBILE SIDEBAR

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");

    menuToggle.addEventListener("click", () => {
        sidebar.classList.toggle("open");
    });

    document.querySelectorAll(".nav-link").forEach(link => {

        link.addEventListener("click", () => {
            sidebar.classList.remove("open");
        });

    });

    // ACTIVE NAVIGATION

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navLinks.forEach(link => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${currentId}`
                    );

                });

            }

        });

    }, {
        rootMargin: "-30% 0px -60% 0px"
    });

    sections.forEach(section => observer.observe(section));

    // CURRENT YEAR

    document.getElementById("currentYear").textContent =
        new Date().getFullYear();

    // INITIAL LANGUAGE

    setLanguage(currentLanguage);

});