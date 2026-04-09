const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public', 'PcGithub');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.png'));

const items = files.map(f => {
    const match = f.match(/\d+/);
    return {
        file: f,
        num: match ? parseInt(match[0], 10) : 0
    };
}).filter(i => i.num > 0);

items.sort((a, b) => a.num - b.num);

// First rename to temp to avoid collisions
items.forEach((item, index) => {
    const count = index + 1;
    const tempName = `temp_${String(count).padStart(3, '0')}.png`;
    fs.renameSync(path.join(dir, item.file), path.join(dir, tempName));
});

// Then rename to final frame_XXX.png
const tempFiles = fs.readdirSync(dir).filter(f => f.startsWith('temp_') && f.endsWith('.png'));
tempFiles.forEach(f => {
    const finalName = f.replace('temp_', 'frame_');
    fs.renameSync(path.join(dir, f), path.join(dir, finalName));
});

console.log(`Successfully renamed ${items.length} files in ${dir}`);
