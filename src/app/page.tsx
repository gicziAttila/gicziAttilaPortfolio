'use client';
import Card from "@/components/Card";
import { useThemeSwitcher } from "../hooks/useThemeSwitcher";
import { LuFacebook } from "react-icons/lu";
import { FaXTwitter } from "react-icons/fa6";
import SocialLink from "@/components/SocialLink";
import { SiDailydotdev } from "react-icons/si";
import { FaInstagram } from "react-icons/fa";
import { IoMailUnreadOutline } from "react-icons/io5";
import { FiLinkedin, FiGithub, FiMoon, FiSun } from "react-icons/fi";
import { AppleHelloEnglishEffect } from "@/components/ui/shadcn-io/apple-hello-effect";


const cards = [
  {
    className: "col-span-4 row-span-3",
    content: (
      <div className="p-5 flex flex-col gap-2">
        <h1>Hi I'm Attila Giczi - </h1>
        <p>Currently a student at Óbuda University</p>
      </div>
    ),
  },
  {
    className: "col-span-2 row-span-3",
    content: (
      <div className="p-5 flex flex-col gap-2">
        <h1>Hi I'm Attila Giczi - </h1>
        <p>Currently a student at Óbuda University</p>
      </div>
    ),
  },
  {
    className: "col-span-2 row-span-3",
    content: (
      <div className="p-5 flex flex-col gap-2">
        <h1>Hi I'm Attila Giczi - </h1>
        <p>Currently a student at Óbuda University</p>
      </div>
    ),
  },
  {
    className: "col-span-1 row-span-1 hover:bg-stone-900/20 duration-300 hover:scale-110",
    content: (
      <SocialLink href="https://x.com/attila_giczi" label="Follow me on X">
        <FaXTwitter />
      </SocialLink>
    )
  },
  {
    className: "col-span-1 row-span-1 hover:bg-stone-900/20 duration-300 hover:scale-110",
    content: (
      <SocialLink href="https://app.daily.dev/gicziattila" label="Follow me on daily.dev">
        <SiDailydotdev />
      </SocialLink>
    )
  },
  {
    className: "col-span-1 row-span-1 hover:bg-pink-500 duration-300 hover:scale-110",
    content: (
      <SocialLink href="https://www.instagram.com/giczi_attila/" label="Follow me on instagram">
        <FaInstagram />
      </SocialLink>
    )
  },
  {
    className: "col-span-1 row-span-1 hover:bg-blue-400 duration-300 hover:scale-110",
    content: (
      <SocialLink href="https://www.linkedin.com/in/attila-giczi-7445bb290/" label="Follow me on LinkedIn">
        <FiLinkedin />
      </SocialLink>
    )
  },
  {
    className: "col-span-1 row-span-1 hover:bg-blue-400 duration-300 hover:scale-110",
    content: (
      <SocialLink href="https://www.facebook.com/gicziattila12/" label="Follow me on Facebook">
        <LuFacebook />
      </SocialLink>
    )
  },
  {
    className: "col-span-1 row-span-1 hover:bg-red-500 duration-300 hover:scale-110",
    content: (
      <SocialLink href="mailto:gicziati@gmail.com" label="Send me a message">
        <IoMailUnreadOutline />
      </SocialLink>
    )
  },
  { className: "col-span-3 row-span-4", content: <div className="p-5 flex flex-col gap-2" /> },
  { className: "col-span-2 row-span-3", content: <div className="p-5 flex flex-col gap-2" /> },
  {
    className: "col-span-3 row-span-3 flex justify-center items-center",
    content: (
      <div className="">
        <AppleHelloEnglishEffect speed={1.1} />
      </div>
    )
  },
  { className: "col-span-3 row-span-3", content: <div className="p-5 flex flex-col gap-2" /> },
  { className: "col-span-4 row-span-3", content: <div className="p-5 flex flex-col gap-2" /> },
  { className: "col-span-3 row-span-3", content: <div className="p-5 flex flex-col gap-2" /> },
  {
    className: "col-span-1 row-span-1 hover:bg-stone-900/20 duration-300 hover:scale-110",
    content: (
      <SocialLink href="https://github.com/gicziAttila" label="Follow me on Github">
        <FiGithub />
      </SocialLink>
    )
  },
  { className: "col-span-3 row-span-3", content: <div className="p-5 flex flex-col gap-2" /> },
  {
    className: "col-span-1 row-span-1 hover:scale-110 duration-300 cursor-pointer",
    content: (
      <div className="p-5 flex flex-col gap-2">
        <div className="flex justify-center text-5xl">
          <FiMoon />
        </div>
      </div>
    )
  },
  {
    className: "col-span-1 row-span-1 hover:scale-110 duration-300 cursor-pointer", content: (
      <div className="p-5 flex flex-col gap-2">
        <div className="flex justify-center text-5xl">
          <FiSun />
        </div>
      </div>
    )
  },
];

export default function Home() {
  const { setTheme, mounted, theme } = useThemeSwitcher();
  if (!mounted) return null;
  const themedCards = [...cards];
  themedCards[themedCards.length - 2] = {
    ...themedCards[themedCards.length - 2],
    content: (
      <div className="p-5 flex flex-col gap-2 ">
        <button
          className="flex justify-center text-5xl w-full cursor-pointer"
          aria-label="Switch to dark mode"
          onClick={() => setTheme('dark')}
        >
          <div className="text-[#d4d4d4] cursor-pointer">
            <FiMoon />
          </div>
        </button>
      </div>
    )
  };
  themedCards[themedCards.length - 1] = {
    ...themedCards[themedCards.length - 1],
    content: (
      <div className="p-5 flex flex-col gap-2">
        <button
          className={"flex justify-center text-5xl w-full cursor-pointer"}
          aria-label="Switch to light mode"
          onClick={() => setTheme('light')}
        >
          <div className="text-stone-900 cursor-pointer">
            <FiSun />
          </div>
        </button>
      </div>
    )
  };
  return (
    <section className="grid grid-cols-11 grid-rows-9 gap-4 p-6 h-screen w-screen">
      {themedCards.map((card, idx) => (
        <Card key={idx} className={card.className}>
          <div className={theme === 'dark' ? 'text-[#d4d4d4]' : 'text-stone-900'}>
            {card.content}
          </div>
        </Card>
      ))}
    </section>
  );
}
