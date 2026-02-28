const fs = require('fs');
let code = fs.readFileSync('src/components/Dashboard.jsx', 'utf8');

// Replace the w-28 h-28 mx-auto mb-6 block containing the blur div and svg
const targetRegex = /<div className="w-28 h-28 mx-auto mb-6 relative group">[\s\S]*?<\/svg>\s*<\/div>/;
const replacement = `<div className="w-36 h-36 mx-auto mb-6 relative group">
                                         <AnatomicalHeart3D riskStatus={prediction.prediction_class === 1 ? 'high' : 'low'} />
                                    </div>`;

if (targetRegex.test(code)) {
    code = code.replace(targetRegex, replacement);
    fs.writeFileSync('src/components/Dashboard.jsx', code);
    console.log("Success");
} else {
    console.log("Failed to match regex");
}
