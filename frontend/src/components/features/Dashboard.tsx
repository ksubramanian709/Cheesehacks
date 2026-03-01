"use client";

import React from 'react';
import { Card } from '@/components/ui/Card';
import { ScoreBadge } from '@/components/ui/ScoreBadge';
import { SuggestionCard } from '@/components/features/SuggestionCard';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { Activity } from 'lucide-react';

const mockData = [
    { name: 'Meat', value: 45, color: '#ef4444' }, // Red
    { name: 'Dairy', value: 25, color: '#f59e0b' }, // Yellow
    { name: 'Transport', value: 15, color: '#8b5cf6' }, // Purple
    { name: 'Vegetables', value: 10, color: '#10b981' }, // Emerald
    { name: 'Grains', value: 5, color: '#3b82f6' }, // Blue
];

const mockItems = [
    { id: 1, name: 'Ground Beef (1kg)', category: 'Meat', emissions: 27.0 },
    { id: 2, name: 'Cheddar Cheese (0.5kg)', category: 'Dairy', emissions: 6.8 },
    { id: 3, name: 'Milk (2L)', category: 'Dairy', emissions: 3.8 },
    { id: 4, name: 'Rice (1kg)', category: 'Grains', emissions: 2.7 },
    { id: 5, name: 'Tomatoes (1kg)', category: 'Vegetables', emissions: 1.4 },
];

export function Dashboard() {
    const totalEmissions = mockItems.reduce((acc, curr) => acc + curr.emissions, 0);
    const score = 62; // Example score calculated from formula

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">

            {/* Top Banner & Score */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="md:col-span-2 flex flex-col justify-center bg-zinc-950/60 p-6">
                    <div className="flex items-center gap-2 text-zinc-400 mb-3">
                        <Activity className="w-4 h-4" />
                        <h2 className="text-xs font-semibold tracking-wide uppercase">Analysis Complete</h2>
                    </div>
                    <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-3xl font-mono text-zinc-100">{totalEmissions.toFixed(1)}</span>
                        <span className="text-sm text-zinc-500 font-mono">kg CO₂</span>
                    </div>
                    <p className="text-sm text-zinc-400">
                        Footprint is <span className="text-amber-500/90 font-medium">15% higher</span> than average baseline.
                        Primary contributor: <span className="text-zinc-300">Meat</span>.
                    </p>
                </Card>

                <Card className="flex items-center justify-center p-6 bg-zinc-950/60">
                    <ScoreBadge score={score} size="md" />
                </Card>
            </div>

            {/* Visualizations & Item Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Charts */}
                <Card className="flex flex-col h-[400px]">
                    <h3 className="text-xl font-bold mb-6">Emissions by Category</h3>
                    <div className="flex-1 w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={mockData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {mockData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0c0c0c', borderColor: '#27272a', borderRadius: '12px' }}
                                    itemStyle={{ color: '#fafafa' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Custom Legend */}
                        <div className="absolute top-0 right-0 flex flex-col gap-2">
                            {mockData.map((item, i) => (
                                <div key={i} className="flex items-center gap-2 text-xs">
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                                    <span className="text-muted-foreground">{item.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>

                {/* Breakdown List */}
                <Card className="flex flex-col h-[320px]">
                    <h3 className="text-sm font-medium text-zinc-300 mb-4">Item Breakdown</h3>
                    <div className="flex-1 overflow-y-auto space-y-1.5 pr-2 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
                        {mockItems.map((item) => (
                            <div key={item.id} className="flex items-center justify-between p-2.5 rounded-lg bg-zinc-900/30 border border-zinc-800/50 hover:bg-zinc-900/60 transition-colors">
                                <div>
                                    <p className="text-sm text-zinc-300 font-medium">{item.name}</p>
                                    <p className="text-[10px] text-zinc-500 uppercase tracking-wider mt-0.5">{item.category}</p>
                                </div>
                                <div className="text-right">
                                    <span className="font-mono text-sm text-zinc-300">{item.emissions.toFixed(1)}</span>
                                    <span className="text-[10px] text-zinc-600 font-mono ml-1">kg</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Alternatives Section */}
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-emerald-400">Optimization Suggestions</h3>
                    <span className="text-[10px] text-zinc-500 font-mono uppercase">2 Swap Rules Found</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <SuggestionCard
                        originalItem="Ground Beef"
                        originalCarbon={27.0}
                        suggestedItem="Beyond Meat / Tofu"
                        suggestedCarbon={2.0}
                    />
                    <SuggestionCard
                        originalItem="Cow's Milk (2L)"
                        originalCarbon={3.8}
                        suggestedItem="Oat Milk (2L)"
                        suggestedCarbon={1.8}
                    />
                </div>
            </div>

        </div>
    );
}
