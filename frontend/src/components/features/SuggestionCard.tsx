import React from 'react';
import { Card } from '@/components/ui/Card';
import { ArrowRight } from 'lucide-react';

interface SuggestionCardProps {
    originalItem: string;
    originalCarbon: number;
    suggestedItem: string;
    suggestedCarbon: number;
}

export function SuggestionCard({
    originalItem,
    originalCarbon,
    suggestedItem,
    suggestedCarbon
}: SuggestionCardProps) {
    const savings = originalCarbon - suggestedCarbon;
    const percentage = Math.round((savings / originalCarbon) * 100);

    return (
        <Card className="flex items-center justify-between p-4 bg-zinc-950/30">
            <div className="flex-1 flex items-center justify-between">
                <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-zinc-500 line-through decoration-zinc-700">{originalItem}</span>
                        <span className="text-xs text-zinc-500 font-mono">{originalCarbon.toFixed(1)}kg</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-medium text-emerald-400">
                        <span>{suggestedItem}</span>
                        <span className="font-mono text-emerald-500/70">{suggestedCarbon.toFixed(1)}kg</span>
                    </div>
                </div>

                <div className="px-4 text-zinc-700 hidden sm:block">
                    <ArrowRight className="w-4 h-4" />
                </div>

                <div className="text-right flex flex-col items-end">
                    <div className="text-[10px] font-mono font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                        -{percentage}%
                    </div>
                    <span className="text-[10px] text-zinc-500 font-mono mt-1">
                        -{savings.toFixed(1)}kg
                    </span>
                </div>
            </div>
        </Card>
    );
}
