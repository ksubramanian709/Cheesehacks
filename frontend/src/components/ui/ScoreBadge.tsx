import React from 'react';
import { cn } from '@/utils/cn';

interface ScoreBadgeProps {
    score: number; // 0 to 100
    size?: 'sm' | 'md' | 'lg';
}

export function ScoreBadge({ score, size = 'md' }: ScoreBadgeProps) {
    const getColor = (s: number) => {
        if (s >= 80) return 'text-emerald-500 border-emerald-500/30 bg-emerald-500/10';
        if (s >= 50) return 'text-yellow-500 border-yellow-500/30 bg-yellow-500/10';
        return 'text-red-500 border-red-500/30 bg-red-500/10';
    };

    const getLabel = (s: number) => {
        if (s >= 80) return 'Optimal';
        if (s >= 50) return 'Average';
        return 'Critical';
    };

    const sizeClasses = {
        sm: 'w-12 h-12 text-sm',
        md: 'w-16 h-16 text-xl',
        lg: 'w-24 h-24 text-3xl'
    };

    const colorClass = getColor(score);

    return (
        <div className="flex flex-col items-center gap-3">
            <div className={cn(
                "rounded-full flex items-center justify-center font-bold border-2 font-mono",
                sizeClasses[size],
                colorClass
            )}>
                {score}
            </div>
            <div className="text-[10px] font-semibold text-zinc-500 uppercase tracking-widest">
                {getLabel(score)}
            </div>
        </div>
    );
}
