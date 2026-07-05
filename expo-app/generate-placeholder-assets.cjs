const fs = require('fs');
const path = require('path');

const assetsDir = path.join(__dirname, 'assets');

// Create assets directory if it doesn't exist
if (!fs.existsSync(assetsDir)){
    fs.mkdirSync(assetsDir, { recursive: true });
}

// 1x1 pixel PNGs (transparent/white placeholders that are valid image formats)
const iconBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

// Write the files
const assets = ['icon.png', 'adaptive-icon.png', 'splash-icon.png', 'favicon.png'];

assets.forEach(asset => {
  const filePath = path.join(assetsDir, asset);
  fs.writeFileSync(filePath, Buffer.from(iconBase64, 'base64'));
  console.log(`Generated placeholder asset: ${asset}`);
});

console.log('All Expo placeholder assets generated successfully!');
