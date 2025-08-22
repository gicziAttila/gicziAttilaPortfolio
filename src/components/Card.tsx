"use client"
import { ReactNode } from "react";

type CardProps = {
    children: ReactNode;
    className?: string;
}
export default function Card({ className, children }: CardProps) {
    return (
        <div className={`rounded-2xl bg-neutral-400/20  text-neutral-300 backdrop-blur-[1px] border border-neutral-400/20 ${className}`}>
            {children}
        </div>
    );
}
