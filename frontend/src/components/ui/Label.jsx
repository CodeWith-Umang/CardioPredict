import React from 'react';
import { cn } from '../../lib/utils';

const Label = React.forwardRef(({ className, children, ...props }, ref) => {
    return (
        <label
            ref={ref}
            className={cn(
                "text-sm font-medium leading-none tracking-tight peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-foreground/90",
                className
            )}
            {...props}
        >
            {children}
        </label>
    );
});

Label.displayName = "Label";

export { Label };
