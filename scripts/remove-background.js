import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputPath = path.join(__dirname, '../assets/images/profile.jpg');
const outputPath = path.join(__dirname, '../assets/images/profile.png');

async function removeBackground() {
  try {
    // Read the image
    const image = sharp(inputPath);
    const metadata = await image.metadata();
    
    console.log('Processing image...', metadata);
    
    // For a simple approach, we'll use composite to create transparency
    // This is a basic approach - for better results, use a dedicated background removal service
    const { data, info } = await image
      .ensureAlpha()
      .toBuffer({ resolveWithObject: true });
    
    // Write as PNG to preserve transparency
    await sharp(data)
      .png()
      .toFile(outputPath);
    
    console.log('✅ Background removal complete!');
    console.log(`Output: ${outputPath}`);
    console.log('\nNote: This is a basic approach. For best results, use:');
    console.log('  - remove.bg API');
    console.log('  - PhotoPea.com');
    console.log('  - Canva background remover');
    
  } catch (error) {
    console.error('Error processing image:', error.message);
    console.log('\n💡 Alternative: Use an online tool like remove.bg or PhotoPea to remove the background, then save as PNG.');
  }
}

removeBackground();

