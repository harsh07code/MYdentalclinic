const fs = require('fs');
const path = require('path');

const PWA_TAGS = `
  <!-- Mobile App / PWA Meta Tags -->
  <link rel="manifest" href="manifest.json">
  <meta name="theme-color" content="#0F3B25">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <meta name="mobile-web-app-capable" content="yes">
`;

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (file !== 'backend' && file !== 'node_modules' && file !== '.git') {
        processDir(fullPath);
      }
    } else if (fullPath.endsWith('.html')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Inject PWA tags if not present
      if (!content.includes('apple-mobile-web-app-capable')) {
        content = content.replace('</head>', `${PWA_TAGS}\n</head>`);
      }

      // Update Viewport Tag to be strictly mobile-app-like
      if (content.includes('width=device-width, initial-scale=1.0"')) {
        content = content.replace(
          'width=device-width, initial-scale=1.0"',
          'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0"'
        );
      } else if (!content.includes('maximum-scale=1.0')) {
        // If they have a different viewport tag, try to replace it
        content = content.replace(
          /<meta name="viewport"[^>]*>/i, 
          '<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0">'
        );
      }

      fs.writeFileSync(fullPath, content);
      console.log(`Updated ${fullPath}`);
    }
  }
}

processDir(__dirname);
console.log('PWA injection complete.');
