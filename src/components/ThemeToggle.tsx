"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

type Props = {
  mode: 'light' | 'dark'; // Megmondjuk neki, hogy ő a Nap vagy a Hold gomb
};

export default function ThemeButton({ mode }: Props) {
  const { setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Amíg nem töltött be a böngésző, egy üres div-et mutatunk, hogy ne legyen hiba
  if (!mounted) {
    return <div className="flex justify-center text-5xl opacity-0">Wait</div>;
  }

  return (
    <button
      onClick={() => setTheme(mode)}
      className="flex justify-center text-5xl w-full cursor-pointer hover:scale-110 duration-300"
      aria-label={`Switch to ${mode} mode`}
    >
      {mode === 'dark' ? (
        // Ez a Hold gomb
        <FiMoon className="text-stone-900 dark:text-[#d4d4d4]" />
      ) : (
        // Ez a Nap gomb
        <FiSun className="text-stone-900 dark:text-[#d4d4d4]" />
      )}
    </button>
  );
}