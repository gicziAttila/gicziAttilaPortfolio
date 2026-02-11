import Card from "@/components/Card";
import SocialLink from "@/components/SocialLink";
import ThemeToggle from "@/components/ThemeToggle";
import { AppleHelloEnglishEffect } from "@/components/ui/shadcn-io/apple-hello-effect";
import TechMarquee from "@/components/TechMarquee";
import { LuFacebook } from "react-icons/lu";
import { FaXTwitter, FaInstagram } from "react-icons/fa6";
import { SiDailydotdev } from "react-icons/si";
import { IoMailUnreadOutline } from "react-icons/io5";
import { FiLinkedin, FiGithub } from "react-icons/fi";

export default function Home() {
  const cards = [
    {
      className: "col-span-4 row-span-3",
      content: (
        <div className="p-5 h-full">
          <div className="flex justify-center rounded-2xl w-fit bg-stone-500/10 border border-stone-500/10 dark:border-white/10 p-1 m-3">
            <div className="bg-emerald-500 mt-1.5 me-3 w-3 h-3 rounded-full animate-pulse"></div>
            <p className="text-emerald-500 animate-pulse">Available for work</p>
          </div>
          <h1 className="text-2xl m-3">Hi, I'm <span className="font-bold text-3xl">Attila Giczi👋</span></h1>
          <h2 className="text-stone-500 dark:text-stone-400 opacity-80 m-3"><span className="uppercase tracking-wider">🎓Software engineer</span> student @ <span className="text-blue-500">Óbuda University</span></h2>
          <h2 className="text-stone-500 dark:text-stone-400 opacity-80 m-3">📍Based in <span className="uppercase tracking-wider">Hungary</span></h2>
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
      className:
        "col-span-1 row-span-1 hover:bg-stone-900/20 dark:hover:bg-white/10 duration-300 hover:scale-110",
      content: (
        <SocialLink href="https://x.com/attila_giczi" label="Follow me on X">
          <FaXTwitter />
        </SocialLink>
      ),
    },
    {
      className:
        "col-span-1 row-span-1 hover:bg-stone-900/20 dark:hover:bg-white/10 duration-300 hover:scale-110",
      content: (
        <SocialLink
          href="https://app.daily.dev/gicziattila"
          label="Follow me on daily.dev"
        >
          <SiDailydotdev />
        </SocialLink>
      ),
    },
    {
      className:
        "col-span-1 row-span-1 hover:bg-pink-500 duration-300 hover:scale-110",
      content: (
        <SocialLink
          href="https://www.instagram.com/giczi_attila/"
          label="Follow me on instagram"
        >
          <FaInstagram />
        </SocialLink>
      ),
    },
    {
      className:
        "col-span-1 row-span-1 hover:bg-blue-600 duration-300 hover:scale-110",
      content: (
        <SocialLink
          href="https://www.linkedin.com/in/attila-giczi-7445bb290/"
          label="Follow me on LinkedIn"
        >
          <FiLinkedin />
        </SocialLink>
      ),
    },
    {
      className:
        "col-span-1 row-span-1 hover:bg-blue-500 duration-300 hover:scale-110",
      content: (
        <SocialLink
          href="https://www.facebook.com/gicziattila12/"
          label="Follow me on Facebook"
        >
          <LuFacebook />
        </SocialLink>
      ),
    },
    {
      className:
        "col-span-1 row-span-1 hover:bg-red-500 duration-300 hover:scale-110",
      content: (
        <SocialLink href="mailto:gicziati@gmail.com" label="Send me a message">
          <IoMailUnreadOutline />
        </SocialLink>
      ),
    },
    {
      className: "col-span-3 row-span-4",
      content: <div className="p-5 flex flex-col gap-2"></div>,
    },
    {
      className: "col-span-2 row-span-3",
      content: <TechMarquee />,
    },

    {
      className:
        "col-span-3 row-span-3 flex justify-center items-center overflow-hidden",
      content: (
        <div className="">{/*<AppleHelloEnglishEffect speed={1.1} />*/}</div>
      ),
    },

    {
      className: "col-span-3 row-span-3",
      content: <div className="p-5 flex flex-col gap-2">
      </div>,
    },
    {
      className: "col-span-4 row-span-3",
      content: <div className="p-5 flex flex-col gap-2"></div>,
    },
    {
      className: "col-span-3 row-span-3",
      content: <div className="p-5 flex flex-col gap-2"></div>,
    },

    {
      className:
        "col-span-1 row-span-1 hover:bg-stone-900/20 dark:hover:bg-white/10 duration-300 hover:scale-110",
      content: (
        <SocialLink
          href="https://github.com/gicziAttila"
          label="Follow me on Github"
        >
          <FiGithub />
        </SocialLink>
      ),
    },

    {
      className: "col-span-3 row-span-3",
      content: <div className="p-5 flex flex-col gap-2" />,
    },

    {
      className: "col-span-1 row-span-1",
      content: (
        <div className="p-2 flex flex-col gap-2 h-full justify-center">
          <ThemeToggle mode="dark" />
        </div>
      ),
    },

    {
      className: "col-span-1 row-span-1",
      content: (
        <div className="p-2 flex flex-col gap-2 h-full justify-center">
          <ThemeToggle mode="light" />
        </div>
      ),
    },
  ];
  return (
    <section className="grid grid-cols-11 grid-rows-9 gap-4 p-6 min-h-screen w-full">
      {cards.map((card, idx) => (
        <Card key={idx} className={card.className}>
          {card.content}
        </Card>
      ))}
    </section>
  );
}
