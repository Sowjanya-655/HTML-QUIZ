import { GraduationCap } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-3 group", className)} aria-label="QuizMaster Pro Home">
        <div className="p-2 bg-primary rounded-lg group-hover:bg-accent transition-colors">
            <GraduationCap className="h-6 w-6 text-primary-foreground" />
        </div>
        <h1 className="text-2xl font-bold text-primary font-headline tracking-tight">
            QuizMaster Pro
        </h1>
    </Link>
  );
}
