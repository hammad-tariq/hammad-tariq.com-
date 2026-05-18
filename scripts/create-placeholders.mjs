import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projects = [
  { name: 'mock-first', color: '#FFD700', title: 'MOCK FIRST' },
  { name: 'zain', color: '#0066CC', title: 'ZAIN' },
  { name: 'telenor', color: '#FF6600', title: 'TELENOR' },
  { name: 'farm-to-home', color: '#228B22', title: 'FARM TO HOME' },
  { name: 'dukaantek', color: '#8B4513', title: 'DUKAANTEK' },
  { name: 'easypaisa', color: '#4169E1', title: 'EASYPaisa' },
  { name: 'korek', color: '#1E90FF', title: 'KOREK' },
  { name: 'zand-bank', color: '#000080', title: 'ZAND BANK' },
];

const imagesDir = path.join(__dirname, '../assets/images');

// Create simple SVG placeholders
projects.forEach(project => {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="600" fill="${project.color}"/>
  <text x="400" y="300" font-family="Arial, sans-serif" font-size="48" font-weight="bold" 
        fill="white" text-anchor="middle" dominant-baseline="middle">${project.title}</text>
</svg>`;
  
  const svgPath = path.join(imagesDir, `${project.name}.svg`);
  fs.writeFileSync(svgPath, svg);
  console.log(`✅ Created ${project.name}.svg`);
});

console.log('\n📝 Note: SVG placeholders created. For better results:');
console.log('   • Convert SVG to JPG using an online tool');
console.log('   • Or add your actual project screenshots');
console.log('   • Or use app store screenshots');

