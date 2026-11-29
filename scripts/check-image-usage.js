/**
 * Check Image Usage in Components
 * Find all Image components and verify they're using optimized formats
 * 
 * Usage: node scripts/check-image-usage.js
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Checking Image Component Usage');
console.log('=====================================\n');

const srcDir = path.join(__dirname, '..', 'src');

function findComponents(dir, results = []) {
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      findComponents(filePath, results);
    } else if (stat.isFile() && (file.endsWith('.tsx') || file.endsWith('.jsx'))) {
      results.push(filePath);
    }
  }
  
  return results;
}

function checkImageUsage(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const relativePath = path.relative(srcDir, filePath);
  
  // Find Image components with non-WebP sources
  const imageRegex = /<Image[^>]*src=["']([^"']+\.(png|jpg|jpeg))["'][^>]*>/gi;
  const matches = [...content.matchAll(imageRegex)];
  
  if (matches.length > 0) {
    console.log(`📄 ${relativePath}`);
    matches.forEach(match => {
      console.log(`   ⚠️  ${match[1]} (should be .webp)`);
    });
    console.log('');
    return matches.length;
  }
  
  return 0;
}

const components = findComponents(srcDir);
let totalIssues = 0;

console.log(`Scanning ${components.length} components...\n`);

for (const component of components) {
  totalIssues += checkImageUsage(component);
}

console.log('=====================================');
if (totalIssues === 0) {
  console.log('✅ All images are using optimized formats!\n');
} else {
  console.log(`⚠️  Found ${totalIssues} images that should be converted to WebP\n`);
  console.log('💡 After running optimize-images-sharp.js:');
  console.log('   1. Find & replace .png with .webp in src/');
  console.log('   2. Find & replace .jpg with .webp in src/');
  console.log('   3. Test thoroughly before deploying\n');
}
