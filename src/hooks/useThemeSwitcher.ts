import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

export function useThemeSwitcher() {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();

    useEffect(() => setMounted(true), []);

    return {
        theme,
        setTheme,
        mounted
    };
}
