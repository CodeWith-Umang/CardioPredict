const fs = require('fs');
let code = fs.readFileSync('src/components/Dashboard.jsx', 'utf8');

// Replace the custom hardcoded generic classes on Input with nothing or empty so Input.jsx handles styling
code = code.replace(/className="bg-background\/80 border-border\/60 focus:ring-primary focus:border-primary"/g, '');

fs.writeFileSync('src/components/Dashboard.jsx', code);
console.log("Updated Dashboard inputs");
