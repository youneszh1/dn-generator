const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'src', 'data', 'niches-services.json');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const out = ['['];
data.forEach((n, i) => {
    out.push('    {');
    out.push('        "id": ' + n.id + ',');
    out.push('        "niche": "' + String(n.niche).replace(/"/g, '\\"') + '",');
    out.push('        "services": [');
    out.push(n.services.map(s => '            { "id": ' + s.id + ', "name": "' + String(s.name).replace(/"/g, '\\"') + '" }').join('\n'));
    out.push('        ]');
    out.push('    }' + (i === data.length - 1 ? '' : ','));
});
out.push(']');
fs.writeFileSync(file, out.join('\n'));
