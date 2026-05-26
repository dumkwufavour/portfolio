import { Server, ShieldCheck, Users, KeyRound, BarChart3, Brain, Database, Quote, LucideIcon, Palette, Leaf, Workflow } from "lucide-react";

export type Testimonial = {
    name: string;
    company?: string;
    role: string;
    paragraphs: string[];
    rating: number;
    featured?: boolean;
    icon: LucideIcon;
    tags: string[];
    customBg: string;
    image?: string;
};

export const testimonials = [
    {
        name: "Angel Ngele",
        company: "Coach Angel",
        role: "Frontend Engineer, Coach & Consultant",
        rating: 5,
        featured: false,
        icon: Server,
        image: "/testimonials/Angel.jpg",
        paragraphs: [
            "Favour is an amazing person and software engineer. I have had the pleasure of collaborating with him on several projects, and his technical expertise and dedication have been consistently impressive.",

            "Favour excels in problem-solving and has a remarkable ability to quickly grasp and implement complex concepts. He has played a key role in website development and deployment demonstrating not only technical proficiency but also strong teamwork and communication skills.",

            "His commitment to delivering high-quality work and continuous improvement makes Favour an invaluable asset to any team. I do not doubt that he will continue to excel and contribute significantly to any organization."
        ],
        tags: ["Backend", "Architecture", "Scalability"],
        customBg: "bg-gradient-to-br from-slate-800 via-slate-900 to-black",
    },

    {
        name: "Abdullah Qasim",
        company: "City Meridian Academy",
        role: "Brand Designer, UI/UX Consultant & Graphics Designer",
        rating: 5,
        featured: false,
        icon: Palette,
        image: "/testimonials/Abdullah.jpeg",
        paragraphs: [
            "Working with Favour has been an inspiring experience. His ability to combine strong technical expertise with creative problem-solving makes him stand out in every project he handles. He approaches challenges with confidence, clarity, and a strong attention to detail.",

            "Beyond his backend and data engineering skills, Favour has a great understanding of collaboration and communication. He is reliable, consistent, and always focused on delivering solutions that are both functional and impactful. His dedication to continuous improvement is something I truly admire.",

            "I believe Favour will continue to grow into an exceptional technology leader. Any team or organization that works with him will benefit greatly from his professionalism, adaptability, and passion for building meaningful digital solutions."
        ],
        tags: ["Frontend", "UIUX"],
        customBg: "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950",
    },

    // {
    //     name: "Senior Engineer",
    //     company: "Remote Team",
    //     role: "Software Engineering",
    //     rating: 5,
    //     featured: true,
    //     icon: ShieldCheck,
    //     image: "",
    //     paragraphs: [
    //         "From architecture to deployment, he consistently delivers production-level thinking and reliable systems.",
    //     ],
    //     tags: ["DevOps", "Backend"],
    //     customBg: "bg-gradient-to-br from-slate-800 via-slate-950 to-black",
    // },

    // {
    //     name: "Data Strategy Consultant",
    //     company: "Analytics Team",
    //     role: "Data & Strategy",
    //     rating: 5,
    //     featured: false,
    //     icon: Database,
    //     image: "",
    //     paragraphs: [
    //         "Strong analytical thinking combined with excellent execution across dashboards and ETL systems.",
    //     ],
    //     tags: ["Data", "ETL", "Dashboards"],
    //     customBg: "bg-gradient-to-br from-slate-900 via-slate-950 to-black",
    // },

    // {
    //     name: "AI Development Perspective",
    //     company: "AI Systems",
    //     role: "Engineering Insight",
    //     rating: 5,
    //     featured: true,
    //     icon: Brain,
    //     image: "",
    //     paragraphs: [
    //         "Strong system design mindset focused on scalability and solving real operational problems.",
    //     ],
    //     tags: ["System Design", "AI", "Scalability"],
    //     customBg: "bg-gradient-to-br from-cyan-950 via-slate-900 to-black",
    // },

    // {
    //     name: "Program Manager",
    //     company: "NGO Sector",
    //     role: "Impact & Operations",
    //     rating: 5,
    //     featured: false,
    //     icon: Quote,
    //     image: "",
    //     paragraphs: [
    //         "His dashboards transformed how we track performance and make decisions.",
    //     ],
    //     tags: ["Dashboards", "KPI", "Leadership"],
    //     customBg: "bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950",
    // },

    {
        name: "Omidiji Miracle",
        company: "Mentorship Program",
        role: "Data Analytics Mentee",
        rating: 4.5,
        featured: false,
        icon: Quote,
        image: "/testimonials/miracle.jpg",
        paragraphs: [
            "I'm grateful to have such a knowledgeable and supportive Data Analyst mentor in Mr. Favour. His guidance, patience, and real-world insights have significantly improved my learning journey.",

            "Through his mentorship, I have gained a deeper understanding of data analysis concepts and practical applications. He consistently breaks down complex ideas in a clear and relatable way, which has greatly boosted my confidence and skills.",

            "His support and dedication to teaching make him an excellent mentor, and I truly appreciate the impact he has had on my growth in this field."
        ],
        tags: ["Mentorship", "Data Analysis", "Leadership"],
        customBg: "bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950",
    },

    {
        name: "Nicholas Ekam",
        role: "Project Manager, Business Analyst",
        rating: 4.5,
        company: "Circular Business Platform",
        featured: false,
        icon: Leaf,
        image: "/testimonials/nicholas_ekam.jpg",
        paragraphs: [

            "I had the pleasure of working closely with Favour Dumkwu for about a year at Growing Businesses Foundation, where he worked as an Analyst across several high impact projects including the Unilever Shakti and Global Alliance for Improved Nutrition's Innovative Access Model projects.",
            "During that time, he consistently demonstrated strong analytical thinking, professionalism, and an exceptional ability to adapt to complex project environments.",
            "Favour played a valuable role in supporting research, data analysis, reporting, stakeholder coordination, and operational execution.",
            "What stood out most was his attention to detail, commitment to quality, and ability to synthesize information into actionable insights that supported project objectives and decision making.",
            "He is highly dependable, intellectually curious, and collaborative, with a calm and solution-oriented approach to work."
        ],
        tags: ["Project Management", "Product", "Technology", "Sustainability 💡"],
        customBg: "bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950",
    },

    
    {
        name: "Michael Chen",
        role: "Software Engineering Team Lead",
        rating: 5,
        company: "Vertex Labs, San Francisco",
        featured: false,
        icon: Workflow,
        image: "/testimonials/michael_chen.jpg",
        paragraphs: [
            "Favour is one of those people who naturally combines technical skill with strong problem-solving ability. While working with him as a data analyst, I was consistently impressed by how quickly he could understand complex requirements and turn them into practical, well-executed solutions.",

            "He approaches his work with a high level of ownership and professionalism. Whether it was handling data, supporting operations, or contributing to technical discussions, and because he has a software engineering background, he always brought thoughtful ideas and paid close attention to the details that others often overlook.",

            "I appreciate mostly his willingness to learn and improve continuously. He adapts fast, communicates clearly and honestly, and works well with different teams and stakeholders, which makes him someone people genuinely enjoy collaborating with.",

            "Favour has the mindset and discipline needed to succeed in fast-paced technology environments, and I believe he has a very promising future ahead in software and data-driven roles."
        ],
        tags: ["Software Engineering", "Analytical Thinking", "Collaboration", "Problem Solving"],
        customBg: "bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950",
    },
];