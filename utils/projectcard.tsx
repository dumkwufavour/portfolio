import { Server, ShieldCheck, Users, KeyRound, BarChart, Globe, Settings, Mail, FileText, ShieldAlert, Code, Leaf, Sparkles } from 'lucide-react';


export const backendProjects = [
    {
        data: {
            title: 'File Organization Project',
            Para1: 'A utility for automated file management featuring a Python script and a custom Windows service. It helps users maintain an organized workspace by sorting files into categories and optionally running in the background.',
            subheading1: '📁 Overview',
            subpara1:
                'This project includes two core tools: a Python script (`organize.py`) that categorizes files based on defined rules, and a Windows service (`fileorgwinservice.py`) that runs the script automatically at intervals. It’s perfect for maintaining an organized file system without manual effort.',
            subheading2: '🛠️ Setup & Usage',
            subpara2:
                'Install Python, configure your `.env` and `config.json`, and run the script manually or set it up as a Windows service. Make sure to check the detailed documentation included in the project before using the service script, it modifies files and is best handled by experienced users.',
        },
        github: 'https://github.com/dumkwufavour/fileorg',
        image: "",
        badges: ['🧹 Auto Cleanup', '⚠️ Expert Only', '🪟 Windows Only', '🧪 In Development'],
        customBg: 'bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950',
        features: [
            {
                icon: () => <ShieldAlert size={32} className='text-red-500' />,
                title: 'Safety Warning',
                description:
                    'This script modifies your file system. Do not run the service if you are unsure of its effects. It is intended for advanced users who can troubleshoot system-level changes.',
            },
            {
                icon: () => <Code size={32} />,
                title: 'organize.py Script',
                description: 'Cleans and categorizes files based on a configurable set of rules defined in `config.json`.',
            },
            {
                icon: () => <Settings size={32} />,
                title: 'Windows Service',
                description: 'Runs the file organization script automatically using a persistent background service.',
            },
            {
                icon: () => <FileText size={32} />,
                title: 'Comprehensive Docs',
                description:
                    'Detailed guides are available for both the Python script and the Windows service in the `/docs` folder and README of the repository.',
            },
            {
                icon: () => <Mail size={32} />,
                title: 'Support Available',
                description: 'For questions or support, feel free to reach out via email at favourson71@gmail.com.',
            },
        ],
    },

    {
        data: {
            title: "Employee Management Backend",
            Para1: "This backend system is like the brain behind an employee management platform. It helps companies securely handle staff details, login sessions, admin tools, and public employee profiles. It's reliable, secure, and works behind the scenes to keep everything running smoothly.",
            subheading1: "Why this matters:",
            subpara1: "In any real-world organization, it could be a school, company, or charity-managing staff data is a big responsibility. You need to know who works where, what their role is, when they joined, and more. This system was built to handle that job automatically and securely. It acts like a digital record keeper-organizing employee data, tracking changes, and making sure only the right people can access or update information.",
            subheading2: "How it works:",
            subpara2: "Imagine you're running a business. You need to keep track of all your team members, what they do, their details, their photos, and how active they are. This backend system quietly runs behind the scenes, making sure all of that works smoothly. It checks who is allowed to do what, records every important action, and keeps everything clean and safe using smart design and secure coding.",
        },
        github: "https://github.com/dumkwufavour/EMS_Backend",
        image: "",
        badges: ['👥 Workforce Management', '🧪 In Development'],
        customBg: 'bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950',
        features: [
            {
                icon: () => <Server size={32} />,
                title: "Smart Technology",
                description: "Uses fast and reliable tools like Node.js and MongoDB. Redis adds speed. Everything is neatly organized for easy updates.",
            },
            {
                icon: () => <ShieldCheck size={32} className="hover:animate-bounce" />,
                title: "Safe Logins",
                description: "Admins and employees log in securely with special cookies that protect their session. It also blocks anyone from accessing things they shouldn't.",
            },
            {
                icon: () => <Users size={32} className="hover:animate-bounce" />,
                title: "Admin Dashboard",
                description: "Admins can create, update, or delete staff profiles. They manage roles and monitor the system. Employees only see their own details.",
            },
            {
                icon: () => <Globe size={32} className="hover:animate-bounce" />,
                title: "Public Info",
                description: "Each employee has a public profile, like a business card that anyone can view without logging in. Great for external visibility.",
            },
            {
                icon: () => <KeyRound size={32} className="hover:animate-bounce" />,
                title: "Full Activity Logs",
                description: "Every login, logout, and profile change is tracked with time, user, and IP address. This helps with transparency and accountability.",
            },
            {
                icon: () => <BarChart size={32} className="hover:animate-bounce" />,
                title: "Built to Scale",
                description: "Designed to work for growing teams. Whether it’s a small startup or a big company, this backend can handle it all and connect easily with web or mobile apps.",
            },
        ],
    },
    {
        data: {
            title: "Admin Dashboard Backend",
            Para1:
                "This backend powers the internal tools of a sustainability-focused organization. It helps manage outreach events, member attendance, and administrative operations securely. From organizing community activities to tracking who participated and when, it's built to support mission-driven projects that evolve over time.",
            subheading1: "Why this matters:",
            subpara1:
                "Community-led projects, especially in areas like sustainability, rely on effective coordination. This system gives admins the tools to plan events, manage members, and monitor engagement. It enforces secure access, keeps records accurate, and supports future expansion with a clean, modular architecture.",
            subheading2: "How it works:",
            subpara2:
                "Authorized admins log in to create or update events, register new members, or review attendance. The system uses secure tokens and rate limits to protect sensitive actions. Attendance data and change logs are recorded, ensuring transparency and providing insight into community involvement. While still in development, additional features from the private core version will be gradually integrated.",
        },
        github: "https://github.com/dumkwufavour/admin_dashboard_backend",
        badges: ['🌱 Community-Driven', '🧪 In Development'],
        image: " ",
        customBg: 'bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950',
        features: [
            {
                icon: () => <ShieldCheck size={32} />,
                title: "Secure Admin Login",
                description: "Only verified admins can access the dashboard. JWT tokens and rate limiting protect all sensitive routes.",
            },
            {
                icon: () => <Users size={32} />,
                title: "Member Management",
                description: "Register, update, or remove community members. Designed for growth and clean data tracking.",
            },
            {
                icon: () => <BarChart size={32} />,
                title: "Event & Outreach Scheduling",
                description: "Create and manage outreach events or internal activities. Includes tools for attendance tracking.",
            },
            {
                icon: () => <KeyRound size={32} />,
                title: "Activity & Audit Logs",
                description: "Tracks admin actions, member activity, and event participation. Essential for transparency and future impact analysis.",
            },
            {
                icon: () => <Server size={32} />,
                title: "Modular & Expandable",
                description: "Built with Express and MongoDB, structured for upcoming features from the original private repository.",
            },
        ],
    },
];

export const frontendProjects = [
    {
        data: {
            title: 'Green Minds Initiative Website',
            Para1: 'A modern, nature-inspired website for Green Minds Development Initiative (GMDI), designed to promote environmental sustainability and youth empowerment.',
            subheading1: '🌍 Vision & Purpose',
            subpara1:
                'This project supports the mission of Green Minds by providing a responsive, accessible, and engaging digital platform. The design captures the spirit of sustainability through color choices, iconography, and layout.',
            subheading2: '💻 Tech & Implementation',
            subpara2:
                'Built using Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion. Includes animated sections, partner showcases, and mobile-optimized interactions.',
        },
        website: 'https://greenminds-gmd.vercel.app/',
        image: "",
        badges: ['🌿 Sustainability', '🎨 UI Focused'],
        customBg: 'bg-gradient-to-br from-green-700 via-emerald-800 to-black',
        features: [
            {
                icon: () => <Leaf size={32} />,
                title: 'Nature-Inspired Design',
                description: 'Aesthetic inspired by natural tones and gradients to reflect the mission of environmental care.',
            },
            {
                icon: () => <Sparkles size={32} />,
                title: 'Framer Motion Effects',
                description: 'Subtle, elegant animations bring the story, values, and partner logos to life.',
            },
            {
                icon: () => <Globe size={32} />,
                title: 'Responsive & Accessible',
                description: 'Optimized for mobile, tablet, and desktop. Fully accessible and lightweight.',
            },
            {
                icon: () => <Users size={32} />,
                title: 'Team & Partner Highlights',
                description: 'Animated partner list and rich storytelling of the organization’s journey.',
            },
        ],
    }

];