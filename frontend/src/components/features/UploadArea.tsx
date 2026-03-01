"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Upload, Camera, FileText } from 'lucide-react';
import { cn } from '@/utils/cn';

export function UploadArea() {
    const [isDragging, setIsDragging] = useState(false);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card
                className={cn(
                    "md:col-span-2 min-h-[240px] flex flex-col items-center justify-center border-dashed border-2 bg-zinc-950/20 hover:bg-zinc-900/40 cursor-pointer transition-colors duration-200",
                    isDragging ? "border-emerald-500/50 bg-emerald-500/5" : "border-zinc-800"
                )}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => { e.preventDefault(); setIsDragging(false); }}
            >
                <div className="text-center space-y-3">
                    <div className="w-12 h-12 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 mx-auto flex items-center justify-center">
                        <Upload className="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className="text-sm font-medium text-zinc-200">Upload Receipt</h3>
                        <p className="text-xs text-zinc-500 mt-1">
                            Drag & drop image or click to browse
                        </p>
                    </div>
                </div>
            </Card>

            <div className="flex flex-col gap-4">
                <Card className="flex-1 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-zinc-900/40 border-zinc-800">
                    <Camera className="w-5 h-5 text-zinc-400" />
                    <span className="text-sm font-medium text-zinc-300">Take Photo</span>
                </Card>

                <Card className="flex-1 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-zinc-900/40 border-zinc-800">
                    <FileText className="w-5 h-5 text-zinc-400" />
                    <span className="text-sm font-medium text-zinc-300">Manual Entry</span>
                </Card>
            </div>
        </div>
    );
}
