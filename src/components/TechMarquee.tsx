"use client";
import {
  SiReact,
  SiVuedotjs,
  SiHtml5,
  SiBootstrap,
  SiTailwindcss,
  SiPhp,
  SiPython,
  SiKotlin,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiGithub
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { PiFileCSharp, PiFileSql } from "react-icons/pi";

const TechList = [
  { name: "React", icon: <SiReact />, Textcolor: "text-blue-500", BgColor: "hover:bg-blue-500/20"},
  { name: "Vue.js", icon: <SiVuedotjs />, Textcolor: "text-green-500", BgColor: "hover:bg-green-500/20"},
  { name: "Javascript", icon: <SiJavascript />, Textcolor: "text-yellow-500", BgColor: "hover:bg-yellow-500/20"},
  { name: "TypeScript", icon: <SiTypescript />, Textcolor: "text-blue-500", BgColor: "hover:bg-blue-500/20"},
  { name: "Next.js", icon: <SiNextdotjs />, Textcolor: "text-stone-500", BgColor: "hover:bg-stone-500/20"},
  { name: "HTML5", icon: <SiHtml5 />, Textcolor: "text-orange-500", BgColor: "hover:bg-orange-500/20"},
  { name: "Bootstrap", icon: <SiBootstrap />, Textcolor: "text-purple-500", BgColor: "hover:bg-purple-500/20"},
  { name: "TailwindCSS", icon: <SiTailwindcss />, Textcolor: "text-blue-500", BgColor: "hover:bg-blue-500/20"},
  { name: "PHP", icon: <SiPhp />, Textcolor: "text-purple-500", BgColor: "hover:bg-purple-500/20"},
  { name: "Python", icon: <SiPython />, Textcolor: "text-yellow-500", BgColor: "hover:bg-yellow-500/20"},
  { name: "Java", icon: <FaJava />, Textcolor: "text-orange-500", BgColor: "hover:bg-orange-500/20" },
  { name: "C#", icon: <PiFileCSharp />, Textcolor: "text-purple-500", BgColor: "hover:bg-purple-500/20" },
  { name: "Kotlin", icon: <SiKotlin />, Textcolor: "text-pink-500", BgColor: "hover:bg-pink-500/20"},
  { name: "SQL", icon: <PiFileSql />, Textcolor: "text-orange-500", BgColor: "hover:bg-orange-500/20" },
  { name: "Git", icon: <SiGithub />, Textcolor: "text-purple-500", BgColor: "hover:bg-purple-500/20"},
];
const marqueeItems = [...TechList, ...TechList];
export default function TechMarquee() {
  return (
    <div className="flex flex-col h-full justify-center">
      <h2 className="text-xs font-bold uppercase opacity-50 mb-4 tracking-widest pl-4">
        Technologies
      </h2>

      <div className="overflow-hidden w-full relative marquee-container">
        
        <div className="flex w-max animate-scroll gap-4 group">
          
          {marqueeItems.map((tech, index) => (
            <div 
              key={index} 
              className={`flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-500/10 border border-stone-500/10 backdrop-blur-sm transition-colors duration-300 ${tech.BgColor}`}
            >
              <span className={`text-2xl ${tech.Textcolor}`}>{tech.icon}</span>
              <span className="font-bold text-sm opacity-80 whitespace-nowrap">{tech.name}</span>
            </div>
          ))}

        </div>
        <div className="absolute top-0 left-0 h-full w-10 bg-gradient-to-r from-stone-100 dark:from-[#111] to-transparent pointer-events-none"></div>
        <div className="absolute top-0 right-0 h-full w-10 bg-gradient-to-l from-stone-100 dark:from-[#111] to-transparent pointer-events-none"></div>
      </div>
    </div>
  );
}
