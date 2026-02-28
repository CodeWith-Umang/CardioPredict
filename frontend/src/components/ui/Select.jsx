import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '../../lib/utils';

export function CustomSelect({
    name,
    value,
    onChange,
    options,
    className,
    placeholder = "Select an option",
}) {
    const [isOpen, setIsOpen] = useState(false);
    const selectRef = useRef(null);

    // Handle clicking outside to close
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (selectRef.current && !selectRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const selectedOption = options.find((opt) => opt.value === value);

    const handleSelect = (optionValue) => {
        // Mock a standard event object so it works with the existing handleChange
        onChange({
            target: {
                name: name,
                value: optionValue
            }
        });
        setIsOpen(false);
    };

    return (
        <div className="relative w-full" ref={selectRef}>
            {/* Toggle Button */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "flex h-11 w-full items-center justify-between rounded-xl border border-border bg-background hover:bg-muted/50 px-4 py-2.5 text-sm font-medium ring-offset-background transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 cursor-pointer",
                    isOpen ? "ring-2 ring-primary/40 border-primary/40 shadow-primary/10" : "",
                    !selectedOption && "text-muted-foreground",
                    className
                )}
            >
                <span className="truncate">{selectedOption ? selectedOption.label : placeholder}</span>
                <ChevronDown
                    className={cn(
                        "h-4 w-4 opacity-50 text-muted-foreground transition-transform duration-200",
                        isOpen ? "transform rotate-180 text-primary opacity-100" : ""
                    )}
                />
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2, type: "spring", stiffness: 300, damping: 20 }}
                        className="absolute z-[100] mt-2 w-full overflow-hidden rounded-xl border border-border bg-card text-foreground shadow-xl dark:shadow-black p-1"
                    >
                        <div className="max-h-60 overflow-y-auto w-full scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent pr-1 space-y-0.5">
                            {options.map((option) => {
                                const isSelected = option.value === value;
                                return (
                                    <div
                                        key={option.value}
                                        onClick={() => handleSelect(option.value)}
                                        className={cn(
                                            "relative flex w-full cursor-pointer select-none items-center rounded-lg py-2.5 pl-3 pr-9 text-sm font-medium outline-none transition-colors hover:bg-primary/20 hover:text-primary data-[disabled]:pointer-events-none data-[disabled]:opacity-50 text-foreground",
                                            isSelected ? "bg-primary/20 text-primary font-bold" : ""
                                        )}
                                    >
                                        <span className="truncate">{option.label}</span>
                                        {isSelected && (
                                            <span className="absolute right-3 flex h-3.5 w-3.5 items-center justify-center">
                                                <Check className="h-4 w-4 text-primary" />
                                            </span>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
