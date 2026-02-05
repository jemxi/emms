import { 
  FaHtml5, FaCss3Alt, FaJs, FaPhp, FaGitAlt, FaFigma, FaGithub
} from 'react-icons/fa';
import { 
  SiTailwindcss, SiMysql, SiCsharp, SiDotnet, 
  SiVisualstudio, SiCanva
} from 'react-icons/si';

export const skillsData = [
  {
    category: "Frontend Development",
    skills: [
      { name: "HTML5", icon: FaHtml5, level: 95, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, level: 90, color: "#1572B6" },
      { name: "JavaScript", icon: FaJs, level: 85, color: "#F7DF1E" },
      { name: "Tailwind CSS", icon: SiTailwindcss, level: 88, color: "#06B6D4" },
    ]
  },
  {
    category: "Backend & Database",
    skills: [
      { name: "PHP", icon: FaPhp, level: 90, color: "#777BB4" },
      { name: "MySQL", icon: SiMysql, level: 85, color: "#4479A1" },
      { name: "C#", icon: SiCsharp, level: 75, color: "#239120" },
      { name: "ASP.NET", icon: SiDotnet, level: 70, color: "#512BD4" },
    ]
  },
  {
    category: "Design & Tools",
    skills: [
      { name: "Figma", icon: FaFigma, level: 92, color: "#F24E1E" },
      { name: "Canva", icon: SiCanva, level: 95, color: "#00C4CC" },
      { name: "Visual Studio", icon: SiVisualstudio, level: 80, color: "#5C2D91" },
    ]
  },
  {
    category: "Version Control & Collaboration",
    skills: [
      { name: "Git", icon: FaGitAlt, level: 88, color: "#F05032" },
      { name: "GitHub", icon: FaGithub, level: 90, color: "#ffffff" },
    ]
  }
];
