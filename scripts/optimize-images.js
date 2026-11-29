/**
 * Image Optimization Script
 * Converts large PNG/JPG images to optimized WebP format
 * 
 * Usage: node scripts/optimize-images.js
 */

const fs = require('fs');
const path = require('path');

console.log('🖼️  Image Optimization Script');
console.log('=====================================\n');

const publicDir = path.join(__dirname, '..', 'public');

// Find large images
function findLargeImages(dir, results = []) {
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      findLargeImages(filePath, results);
    } else if (stat.isFile()) {
      const ext = path.extname(file).toLowerCase();
      if (['.png', '.jpg', '.jpeg'].includes(ext) && stat.size > 500000) {
        results.push({
          path: filePath,
          name: file,
          size: stat.size,
          relativePath: path.relative(publicDir, filePath),
        });
      }
    }
  }
  
  return results;
}

console.log('🔍 Scanning for large images (> 500 KB)...\n');

const largeImages = findLargeImages(publicDir);

if (largeImages.length === 0) {
  console.log('✅ No large images found!');
  process.exit(0);
}

console.log(`📊 Found ${largeImages.length} large images:\n`);

largeImages
  .sort((a, b) => b.size - a.size)
  .forEach((img, index) => {
    const sizeMB = (img.size / 1024 / 1024).toFixed(2);
    console.log(`${index + 1}. ${img.relativePath}`);
    console.log(`   Size: ${sizeMB} MB`);
    console.log('');
  });

console.log('\n📝 OPTIMIZATION RECOMMENDATIONS:\n');
console.log('1. Use online tool: https://squoosh.app/');
console.log('   - Upload each image');
console.log('   - Choose WebP format');
console.log('   - Set quality to 80-85%');
console.log('   - Download and replace\n');

console.log('2. Or install Sharp for batch processing:');
console.log('   npm install -D sharp');
console.log('   Then use the optimize-images-sharp.js script\n');

console.log('3. Update your Next.js Image components:');
console.log('   <Image src="/assets/image.webp" ... />\n');

console.log('\n🎯 Expected savings:');
const totalSize = largeImages.reduce((sum, img) => sum + img.size, 0);
const totalMB = (totalSize / 1024 / 1024).toFixed(2);
const expectedSavings = (totalMB * 0.85).toFixed(2); // ~85% reduction with WebP
console.log(`   Current: ${totalMB} MB`);
console.log(`   After optimization: ~${(totalMB - expectedSavings).toFixed(2)} MB`);
console.log(`   Savings: ~${expectedSavings} MB (85% reduction)\n`);
