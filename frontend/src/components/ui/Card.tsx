import React from 'react';
import { cn } from '@/utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    glass?: boolean;
}

export function Card({ className, glass = false, children, ...props }: CardProps) {
    return (
        <div
            className={cn(
                "rounded-lg p-5 transition-colors duration-200",
                glass ? "glass-card hover:border-zinc-700" : "bg-zinc-950/40 border border-zinc-800/80 hover:border-zinc-700/80",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
