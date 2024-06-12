import {
    FaNodeJs,
    FaReact,
    FaPython,
    FaDatabase,
    FaUsers,
    FaCodeBranch,
    FaCloud,
    FaAws,
    FaTrello,
    FaDocker,
    FaFileExcel,
    FaJava,
  } from "react-icons/fa";
  


export const NavLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const skills = [
  {
    title: "JavaScript Ecosystem",
    description: "Expert in JavaScript, Node.js, React and Next.js.",
    icon: <FaNodeJs />,
  },
  {
    title: "Python",
    description:
      "Strong proficiency in Python for backend development, Automations and Scripting.",
    icon: <FaPython />,
  },
  {
    title: "Databases",
    description:
      "Experience with MongoDB and PostgreSQL for efficient data management.",
    icon: <FaDatabase />,
  },
  {
    title: "Collaborative",
    description:
      "Excel at collaborating with cross-functional teams to tackle challenges.",
    icon: <FaUsers />,
  },
  {
    title: "Scalable Solutions",
    description:
      "Passionate about delivering scalable and efficient solutions.",
    icon: <FaReact />,
  },
];

export const tools = [
    {title:"Python", icon:<FaPython />},
    {title:"GIT", icon:<FaCodeBranch />},
    {title:"MongoDB & PostgreSQL", icon:<FaDatabase  />},
    {title:"AWS", icon:<FaAws  />},
    {title:"Trello", icon:<FaTrello />},
    {title:"Docker", icon:<FaDocker />},
    {title:"Excel", icon: <FaFileExcel />},
    {title:"Java", icon: <FaJava />},
    
]
