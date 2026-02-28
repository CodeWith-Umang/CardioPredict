const fs = require('fs');
let code = fs.readFileSync('src/components/Dashboard.jsx', 'utf8');

// 1. Add the import if it's not already there
if (!code.includes('import { CustomSelect }')) {
    code = code.replace("import AnatomicalHeart3D from './ui/AnatomicalHeart3D';", "import AnatomicalHeart3D from './ui/AnatomicalHeart3D';\nimport { CustomSelect } from './ui/Select';");
}

// 2. Regex to find the 6 relative group select blocks
const blockRegex = /<div className="relative group">\s*<select name="([^"]+)" value=\{formData\.[^}]+\} onChange=\{handleChange\}[^>]*>([\s\S]*?)<\/select>\s*<ChevronDown[^>]*\/>\s*<\/div>/g;

let count = 0;
code = code.replace(blockRegex, (match, name, optionsHtml) => {
    count++;

    // Parse options: <option value="1">Female</option>
    const optionRegex = /<option value="([^"]+)">([^<]+)<\/option>/g;
    const options = [];
    let optMatch;
    while ((optMatch = optionRegex.exec(optionsHtml)) !== null) {
        options.push(`{ label: "${optMatch[2].trim()}", value: "${optMatch[1]}" }`);
    }

    return `<CustomSelect
                                            name="${name}"
                                            value={formData.${name}}
                                            onChange={handleChange}
                                            options={[
                                                ${options.join(',\n                                                ')}
                                            ]}
                                        />`;
});

fs.writeFileSync('src/components/Dashboard.jsx', code);
console.log("Upgraded Selects:", count);
