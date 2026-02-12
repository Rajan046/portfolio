import { Github, Linkedin, Mail, Smartphone } from 'lucide-react';

export const personalInfo = {
    name: "RAJENDRA M",
    role: "Full Stack Developer",
    location: "Andhra Pradesh, India",
    phone: "+91-8328399576",
    email: "mrajmrajendra@gmail.com",
    linkedin: "http://linkedin.com/in/rajendra73",
    github: "https://github.com/Rajan046",
    summary: "Full Stack Web Developer Intern with hands-on experience in building scalable web applications, responsive user interfaces, and admin dashboards. Proficient in React.js, Node.js, REST APIs, PostgreSQL, and Tailwind CSS. Experienced in developing end-to-end features, integrating backend services, and managing dynamic content through admin panels. Strong problem-solving skills, quick learner, and effective team collaborator.",
};

export const education = [
    {
        institution: "TADIPATRI ENGINEERING COLLEGE",
        degree: "Bachelor of Technology (B. Tech) – Computer Science Engineering",
        location: "Tadipatri, AP, India",
        date: "April 2025",
    },
];

export const experience = [
    {
        company: "VISYS CLOUD TECHNOLOGIES INDIA PVT. LTD.",
        role: "Full Stack Developer Intern",
        location: "Hyderabad, India",
        date: "Sep 2025 – Present",
        points: [
            "Architected and maintained scalable SaaS platforms using React.js, Node.js, Express.js, and PostgreSQL with multi-tenancy and data isolation.",
            "Developed and optimized REST APIs and SQL queries, improving system response time by 35% and reducing database load.",
            "Built responsive and reusable UI components using React.js and Tailwind CSS to enhance user experience across devices.",
        ],
    },
    {
        company: "GREEN TREE SOFTWARE SOLUTIONS",
        role: "Web Developer Intern",
        location: "Hyderabad, India",
        date: "May 2024 - July 2024",
        points: [
            "Developed and maintained responsive web interfaces using HTML, CSS, and JavaScript, ensuring cross-browser compatibility.",
            "Enhanced UI responsiveness and usability by identifying and fixing layout and functional issues.",
            "Collaborated with the development team to implement UI updates based on project requirements. Improved UI responsiveness and resolved functional bugs.",
        ],
    },
];

export const projects = [
    {
        title: "Doorbell Camera Web Application",
        tech: ["React.js", "Tailwind CSS", "Node.js"],
        points: [
            "Designed and developed an interactive doorbell camera web interface regarding visitor logs and real-time snapshots.",
            "Integrated Node.js REST APIs to handle visitor logs, real-time snapshots, motion detection alerts, and visitor history management.",
            "Implemented dynamic data rendering and state management to display real-time visitor activity efficiently.",
            "Ensured smooth user experience through optimized API integration and responsive design practices.",
        ],
    },
    {
        title: "Yoga Studio Management System",
        tech: ["Node.js", "Express.js", "PostgreSQL", "React.js"],
        points: [
            "Developed a full-stack Yoga Studio Management System with a public-facing website and a secure admin dashboard.",
            "Implemented backend services using Node.js, Express.js, and PostgreSQL to manage classes, schedules, trainers, and user registrations.",
            "Designed the admin panel to handle memberships, class bookings and content management.",
        ],
    },
    {
        title: "Cori Mint – Cloud Kitchen",
        tech: ["React.js", "Node.js", "MySQL"],
        points: [
            "Developed a dynamic cloud kitchen website with online food ordering and real-time order management.",
            "Built an admin dashboard to manage menu items, pricing, availability, and customer orders efficiently.",
            "Implemented secure user flows for browsing, ordering, and order status tracking.",
            "Designed responsive, mobile-first UI components to ensure smooth customer experience across devices.",
        ],
    },
];

export const skills = {
    programming: ["JavaScript (ES6+)", "Java", "SQL", "Python", "Asynchronous Programming"],
    frontend: ["React.js", "React Hooks", "React Router", "HTML5", "CSS3", "Responsive Design", "Tailwind CSS"],
    backend: ["Node.js", "Express.js", "RESTful API", "Authentication (JWT)", "Input Validation"],
    database: ["PostgreSQL", "MySQL", "Relational Schema Design"],
    tools: ["Git", "GitHub", "VS Code", "Postman"],
};

export const certifications = [
    {
        title: "Oracle Certified Foundation Associate",
        issuer: "Oracle",
        date: "September 2025",
    },
];
