import { ReactNode } from "react";

type CardProps = {
    children: ReactNode;
    className?: string;
}

export default function Card({ className, children }: CardProps) {
    return (
        <div className={`
            rounded-2xl 
            backdrop-blur-[1px] 
            border 
            bg-white/40 border-stone-200
            dark:bg-neutral-900/50 dark:border-neutral-800
            ${className}
        `}>
            {children}
        </div>
    );
}