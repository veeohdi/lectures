const fs = require('fs');

const INDEX_FILE = 'search-index.json';
if (!fs.existsSync(INDEX_FILE)) {
  console.log(`${INDEX_FILE} not found. Run "node build-index.js" first.`);
  process.exit(0);
}

const entries = JSON.parse(fs.readFileSync(INDEX_FILE, 'utf8'));

for (const entry of entries) {
  if (entry.content) {
    const lines = entry.content.split('\n').map(l => l.trim()).filter(l => l.length > 30);
    let summary = 'No summary available.';
    for (const line of lines) {
      const l = line.toLowerCase();
      if (
        l.includes('tab 1') ||
        l.includes('____') ||
        l.startsWith('title:') ||
        l.includes('image of school supplies') ||
        l.includes('listen to this tab') ||
        l.startsWith('owner') ||
        l.startsWith('instructor') ||
        l.startsWith('subject')
      ) {
        continue;
      }
      summary = line;
      break;
    }
    if (summary.length > 180) {
      summary = summary.substring(0, 177) + '...';
    }
    entry.summary = summary;
  }
}

fs.writeFileSync(INDEX_FILE, JSON.stringify(entries, null, 2));
console.log(`Fixed summaries in ${INDEX_FILE}!`);
