import React from 'react';
import { cn } from '../../lib/utils';

const Input = React.forwardRef(({ className, type, error, ...props }, ref) => {
    return (
        <div className="relative w-full">
            <input
                type={type}
                className={cn(
                    "flex h-11 w-full rounded-xl border border-white/10 dark:border-white/5 bg-background/50 hover:bg-background/80 px-4 py-2.5 text-sm font-medium ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:cursor-not-allowed disabled:opacity-50 transition-all shadow-sm",
                    error && "border-destructive focus-visible:ring-destructive/50",
                    className
                )}
                ref={ref}
                {...props}
            />
            {error && (
                <p className="absolute -bottom-5 left-0 text-[11px] font-medium text-destructive">
                    {error}
                </p>
            )}
        </div>
    );
});

Input.displayName = "Input";

export { Input };
