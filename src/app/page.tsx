import Card from "@/components/Card";
import { LuFacebook } from "react-icons/lu";
import { FaXTwitter } from "react-icons/fa6";
import SocialLink from "@/components/SocialLink";
import { SiDailydotdev } from "react-icons/si";
import { FaInstagram } from "react-icons/fa";
import { IoMailUnreadOutline } from "react-icons/io5";
import { FiLinkedin, FiGithub } from "react-icons/fi";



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
    className: "col-span-1 row-span-1 hover:bg-stone-900/20 duration-300",
    content: (
      <SocialLink href="https://x.com/attila_giczi" label="Follow me on X">
        <FaXTwitter />
      </SocialLink>
    )
  },
  {
    className: "col-span-1 row-span-1 hover:bg-stone-900/20 duration-300",
    content: (
      <SocialLink href="https://app.daily.dev/gicziattila" label="Follow me on daily.dev">
        <SiDailydotdev />
      </SocialLink>
    )
  },
  {
    className: "col-span-1 row-span-1 hover:bg-pink-500 duration-300",
    content: (
      <SocialLink href="https://www.instagram.com/giczi_attila/" label="Follow me on instagram">
        <FaInstagram />
      </SocialLink>
    )
  },
  {
    className: "col-span-1 row-span-1 hover:bg-blue-400 duration-300",
    content: (
      <SocialLink href="https://www.linkedin.com/in/attila-giczi-7445bb290/" label="Follow me on LinkedIn">
        <FiLinkedin />
      </SocialLink>
    )
  },
  {
    className: "col-span-1 row-span-1 hover:bg-blue-400 duration-300",
    content: (
      <SocialLink href="https://www.facebook.com/gicziattila12/" label="Follow me on Facebook">
        <LuFacebook />
      </SocialLink>
    )
  },
  { className: "col-span-1 row-span-1 hover:bg-red-500 duration-300",
     content: (
      <SocialLink href="mailto:gicziati@gmail.com" label="Send me a message">
        <IoMailUnreadOutline />
      </SocialLink>
    )
    },
  { className: "col-span-3 row-span-4", content: <div className="p-5 flex flex-col gap-2" /> },
  { className: "col-span-2 row-span-3", content: <div className="p-5 flex flex-col gap-2" /> },
  { className: "col-span-3 row-span-3", content: <div className="p-5 flex flex-col gap-2" /> },
  { className: "col-span-3 row-span-3", content: <div className="p-5 flex flex-col gap-2" /> },
  { className: "col-span-4 row-span-3", content: <div className="p-5 flex flex-col gap-2" /> },
  { className: "col-span-3 row-span-3", content: <div className="p-5 flex flex-col gap-2" /> },
  { className: "col-span-1 row-span-1 hover:bg-stone-900/20 duration-300",
     content: (
      <SocialLink href="https://github.com/gicziAttila" label="Follow me on Github">
        <FiGithub />
      </SocialLink>
    ) },
  { className: "col-span-3 row-span-3", content: <div className="p-5 flex flex-col gap-2" /> },
  { className: "col-span-1 row-span-1", content: <div className="p-5 flex flex-col gap-2" /> },
  { className: "col-span-1 row-span-1", content: <div className="p-5 flex flex-col gap-2" /> },
];

export default function Home() {
  return (
    <section className="grid grid-cols-11 grid-rows-9 gap-4 p-6 h-screen w-screen">
      {cards.map((card, idx) => (
        <Card key={idx} className={card.className}>
          {card.content}
        </Card>
      ))}
    </section>
  );
}
