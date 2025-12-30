const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, '..', 'src', 'data', 'services-wellchosen.json');
const dest = path.join(__dirname, '..', 'src', 'data', 'niches-services.json');

// Parse with eval to tolerate the source file formatting.
const raw = fs.readFileSync(src, 'utf8');
const all = (0, eval)('(' + raw + ')');

// Drop prefixed variants and renumber services sequentially.
const bad = /^(Top|Elite|Vip|Pro|Trusted)/;
const filtered = all.map(n => {
    const trimmed = n.services.filter(s => !bad.test(s.name));
    const renumbered = trimmed.map((s, idx) => ({ ...s, id: idx + 1 }));
    return { ...n, services: renumbered };
});

const out = ['['];
filtered.forEach((n, i) => {
    out.push('    {');
    out.push('        "id": ' + n.id + ',');
    out.push('        "niche": "' + String(n.niche).replace(/"/g, '\\"') + '",');
    out.push('        "services": [');
    out.push(
        n.services
            .map(s => '            { "id": ' + s.id + ', "name": "' + String(s.name).replace(/"/g, '\\"') + '" }')
            .join(',\n')
    );
    out.push('        ]');
    out.push('    }' + (i === filtered.length - 1 ? '' : ','));
});
out.push(']');
fs.writeFileSync(dest, out.join('\n'));
