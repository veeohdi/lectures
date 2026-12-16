const fs = require('fs');
const vm = require('vm');

function loadLectureData(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const sandbox = {};
  vm.runInNewContext(`${content}\nthis.__initialData = initialData;`, sandbox);
  return sandbox.__initialData;
}

function extractSummary(cleaned) {
  const lines = cleaned.split('\n').map(l => l.trim()).filter(l => l.length > 20);
  let summary = 'No summary available.';
  for (const line of lines) {
    const l = line.toLowerCase();
    if (
      line.length > 50 &&
      !l.includes('tab 1') &&
      !line.includes('____') &&
      !l.startsWith('title:')
    ) {
      summary = line;
      break;
    }
  }
  if (summary.length > 180) {
    summary = summary.substring(0, 177) + '...';
  }
  return summary;
}

async function run() {
  const initialData = loadLectureData('data.js');
  const index = [];

  console.log('Fetching Google Docs content...');
  for (const subject of initialData) {
    for (const section of subject.sections) {
      for (const topic of section.topics) {
        if (topic.gdoc && topic.gdoc.includes('docs.google.com/document/d/')) {
          const match = topic.gdoc.match(/\/d\/([a-zA-Z0-9-_]+)/);
          if (!match) continue;
          const docId = match[1];
          const exportUrl = `https://docs.google.com/document/d/${docId}/export?format=txt`;

          try {
            console.log(`Fetching: ${topic.title}...`);
            const res = await fetch(exportUrl, { signal: AbortSignal.timeout(10000) });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const contentType = res.headers.get('content-type') || '';
            if (!contentType.includes('text/plain')) {
              throw new Error(`Unexpected content-type: ${contentType || 'unknown'} (document may be private)`);
            }
            const text = await res.text();
            const cleaned = text.replace(/\r\n/g, '\n').trim();
            index.push({
              id: topic.id,
              subject: subject.subject,
              instructor: section.instructor,
              title: topic.title,
              summary: extractSummary(cleaned),
              content: cleaned
            });
          } catch (e) {
            console.error(`Failed to fetch ${topic.title}: ${e.message}`);
          }
        }
      }
    }
  }

  fs.writeFileSync('search-index.json', JSON.stringify(index, null, 2));
  console.log(`Successfully wrote ${index.length} entries to search-index.json without modifying data.js.`);
}

run();
