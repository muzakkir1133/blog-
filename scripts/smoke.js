const urls = [
  'http://localhost:3000/',
  'http://localhost:3000/dashboard'
];

async function fetchUrl(u) {
  try {
    const res = await fetch(u, { method: 'GET' });
    const text = await res.text();
    const snippet = text.slice(0, 800).replace(/\n/g, ' ');
    console.log(`URL: ${u}`);
    console.log(`STATUS: ${res.status}`);
    console.log('---BODY-SNIPPET---');
    console.log(snippet);
    console.log('\n');
  } catch (err) {
    console.log(`URL: ${u}`);
    console.log('ERROR:', err.message || err);
    console.log('\n');
  }
}

(async () => {
  for (const u of urls) {
    await fetchUrl(u);
  }
})();
