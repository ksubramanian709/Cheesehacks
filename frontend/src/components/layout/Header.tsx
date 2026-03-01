import React from 'react';
import { Fingerprint } from 'lucide-react';
import Link from 'next/link';

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm">
            <div className="container mx-auto px-6 h-14 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <Fingerprint className="w-4 h-4 text-zinc-400 group-hover:text-zinc-100 transition-colors" />
                    <span className="font-medium text-sm tracking-tight text-zinc-100">
                        Carbon<span className="text-zinc-500">Receipt</span>
                    </span>
                </Link>
                <nav className="flex items-center gap-5">
                    <Link href="/" className="text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors">
                        Dashboard
                    </Link>
                    <Link href="/history" className="text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors">
                        History
                    </Link>
                    <div className="w-6 h-6 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[10px] font-mono text-zinc-400">
                        U
                    </div>
                </nav>
            </div>
        </header>
    );
}
