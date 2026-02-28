const fs = require('fs');
let code = fs.readFileSync('src/components/Dashboard.jsx', 'utf8');

const classStrToReplace = 'className="flex h-10 w-full rounded-md border border-border/60 bg-background/80 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"';
const newClassStr = 'className="appearance-none flex h-11 w-full rounded-xl border border-white/10 dark:border-white/5 bg-background/50 hover:bg-background/80 px-4 py-2.5 text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 transition-all shadow-sm cursor-pointer"';

const regex = /<select\s+name="([^"]+)"\s+value=\{formData\.[^}]+\}\s+onChange=\{handleChange\}\s+className="flex h-10 w-full rounded-md border border-border\/60 bg-background\/80 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">([\s\S]*?)<\/select>/g;

let count = 0;
code = code.replace(regex, (match, name, innerOptions) => {
    count++;
    return `<div className="relative group">
                                            <select name="${name}" value={formData.${name}} onChange={handleChange} ${newClassStr}>${innerOptions}</select>
                                            <ChevronDown className="absolute right-4 top-3.5 h-4 w-4 opacity-50 text-muted-foreground pointer-events-none group-hover:text-primary transition-colors" />
                                        </div>`;
});

fs.writeFileSync('src/components/Dashboard.jsx', code);
console.log("Replaced selections:", count);
