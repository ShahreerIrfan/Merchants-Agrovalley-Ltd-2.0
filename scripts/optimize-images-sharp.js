/**
 * Automated Image Optimization with Sharp
 * Converts PNG/JPG to optimized WebP with quality control
 * 
 * Usage: 
 * 1. npm install -D sharp
 * 2. node scripts/optimize-images-sharp.js
 */

const fs = require('fs');
const path = require('path');

// Check if sharp is installed
let sharp;
try {
  sharp = require('sharp');
} catch (e) {
  console.error('❌ Sharp is not installed!');
  console.error('Run: npm install -D sharp');
  process.exit(1);
}

console.log('🚀 Automated Image Optimization');
console.log('=====================================\n');

const publicDir = path.join(__dirname, '..', 'public');
const QUALITY = 85; // WebP quality (1-100)
const MIN_SIZE = 500000; // Only optimize files > 500KB

// Find images to optimize
function findImages(dir, results = []) {
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      findImages(filePath, results);
    } else if (stat.isFile()) {
      const ext = path.extname(file).toLowerCase();
      if (['.png', '.jpg', '.jpeg'].includes(ext) && stat.size > MIN_SIZE) {
        results.push({
          path: filePath,
          name: file,
          size: stat.size,
          ext,
        });
      }
    }
  }
  
  return results;
}

async function optimizeImage(imgData) {
  const { path: imgPath, name, size, ext } = imgData;
  const outputPath = imgPath.replace(ext, '.webp');
  
  try {
    await sharp(imgPath)
      .webp({ quality: QUALITY, effort: 6 })
      .toFile(outputPath);
    
    const newStat = fs.statSync(outputPath);
    const savings = size - newStat.size;
    const savingsPercent = ((savings / size) * 100).toFixed(1);
    
    console.log(`✅ ${name}`);
    console.log(`   ${(size / 1024 / 1024).toFixed(2)} MB → ${(newStat.size / 1024 / 1024).toFixed(2)} MB`);
    console.log(`   Saved: ${(savings / 1024 / 1024).toFixed(2)} MB (${savingsPercent}%)\n`);
    
    return { original: size, optimized: newStat.size, savings };
  } catch (error) {
    console.error(`❌ Failed to optimize ${name}:`, error.message);
    return { original: size, optimized: size, savings: 0 };
  }
}

async function main() {
  console.log('🔍 Scanning for images to optimize...\n');
  
  const images = findImages(publicDir);
  
  if (images.length === 0) {
    console.log('✅ No large images found!');
    return;
  }
  
  console.log(`📊 Found ${images.length} images to optimize\n`);
  console.log('🔄 Starting optimization...\n');
  
  const results = [];
  
  for (const img of images) {
    const result = await optimizeImage(img);
    results.push(result);
  }
  
  // Summary
  const totalOriginal = results.reduce((sum, r) => sum + r.original, 0);
  const totalOptimized = results.reduce((sum, r) => sum + r.optimized, 0);
  const totalSavings = results.reduce((sum, r) => sum + r.savings, 0);
  
  console.log('\n=====================================');
  console.log('✨ OPTIMIZATION COMPLETE\n');
  console.log(`Original size:   ${(totalOriginal / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Optimized size:  ${(totalOptimized / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Total savings:   ${(totalSavings / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Reduction:       ${((totalSavings / totalOriginal) * 100).toFixed(1)}%\n`);
  
  console.log('📝 NEXT STEPS:');
  console.log('1. Update Image components to use .webp extensions');
  console.log('2. Test your website thoroughly');
  console.log('3. Delete original files if everything works');
  console.log('4. Commit and deploy to production\n');
}

main().catch(console.error);
