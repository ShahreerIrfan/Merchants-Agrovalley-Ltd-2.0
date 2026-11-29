/**
 * Performance Report Generator
 * Checks website performance and generates a report
 * 
 * Usage: node scripts/performance-report.js [url]
 * Example: node scripts/performance-report.js https://merchantsagrovalley.com
 */

const https = require('https');
const http = require('http');

const url = process.argv[2] || 'http://localhost:3000';

console.log('📊 Performance Report Generator');
console.log('=====================================\n');
console.log(`Testing URL: ${url}\n`);

// Parse URL
const parsedUrl = new URL(url);
const protocol = parsedUrl.protocol === 'https:' ? https : http;

// Test pages
const pages = [
  { name: 'Homepage', path: '/' },
  { name: 'Products', path: '/products-services' },
  { name: 'Management', path: '/management' },
  { name: 'Who We Are', path: '/who-we-are' },
];

// Measure page load
function measurePage(pagePath) {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();
    
    const options = {
      hostname: parsedUrl.hostname,
      port: parsedUrl.port || (parsedUrl.protocol === 'https:' ? 443 : 80),
      path: pagePath,
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Performance Test)',
      },
    };

    const req = protocol.request(options, (res) => {
      let data = '';
      let firstByteTime = null;

      res.on('data', (chunk) => {
        if (!firstByteTime) {
          firstByteTime = Date.now() - startTime;
        }
        data += chunk;
      });

      res.on('end', () => {
        const totalTime = Date.now() - startTime;
        const contentLength = Buffer.byteLength(data);
        
        resolve({
          statusCode: res.statusCode,
          ttfb: firstByteTime,
          totalTime,
          contentLength,
          headers: res.headers,
        });
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.setTimeout(30000, () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });

    req.end();
  });
}

// Check if Cloudflare is active
function checkCloudflare(headers) {
  const cfRay = headers['cf-ray'];
  const cfCacheStatus = headers['cf-cache-status'];
  const server = headers['server'];
  
  return {
    active: !!cfRay || server === 'cloudflare',
    cfRay,
    cfCacheStatus,
    server,
  };
}

// Format bytes
function formatBytes(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
  return (bytes / 1024 / 1024).toFixed(2) + ' MB';
}

// Generate report
async function generateReport() {
  console.log('🔍 Testing pages...\n');

  const results = [];

  for (const page of pages) {
    try {
      console.log(`Testing ${page.name}...`);
      const result = await measurePage(page.path);
      results.push({ ...page, ...result, success: true });
      console.log(`  ✅ ${result.statusCode} - ${result.totalTime}ms\n`);
    } catch (error) {
      console.log(`  ❌ Error: ${error.message}\n`);
      results.push({ ...page, success: false, error: error.message });
    }
  }

  // Print report
  console.log('\n=====================================');
  console.log('📊 PERFORMANCE REPORT');
  console.log('=====================================\n');

  // Check Cloudflare
  if (results[0]?.success) {
    const cf = checkCloudflare(results[0].headers);
    
    if (cf.active) {
      console.log('☁️  CLOUDFLARE STATUS: ✅ ACTIVE');
      console.log(`   Server: ${cf.server || 'N/A'}`);
      console.log(`   CF-Ray: ${cf.cfRay || 'N/A'}`);
      console.log(`   Cache Status: ${cf.cfCacheStatus || 'MISS (first request)'}`);
    } else {
      console.log('☁️  CLOUDFLARE STATUS: ❌ NOT ACTIVE');
      console.log('   Consider setting up Cloudflare CDN');
      console.log('   See: CLOUDFLARE_SETUP_GUIDE.md');
    }
    console.log('');
  }

  // Page results
  console.log('📄 PAGE PERFORMANCE:\n');
  
  const successResults = results.filter(r => r.success);
  
  if (successResults.length === 0) {
    console.log('❌ No successful page loads. Check if server is running.\n');
    return;
  }

  successResults.forEach((result) => {
    console.log(`${result.name}:`);
    console.log(`   Status: ${result.statusCode}`);
    console.log(`   TTFB: ${result.ttfb}ms`);
    console.log(`   Total Time: ${result.totalTime}ms`);
    console.log(`   HTML Size: ${formatBytes(result.contentLength)}`);
    
    // Performance rating
    let rating = '🔴 Slow';
    if (result.totalTime < 1000) rating = '🟢 Excellent';
    else if (result.totalTime < 2000) rating = '🟡 Good';
    else if (result.totalTime < 3000) rating = '🟠 Fair';
    
    console.log(`   Rating: ${rating}`);
    console.log('');
  });

  // Average metrics
  const avgTTFB = Math.round(
    successResults.reduce((sum, r) => sum + r.ttfb, 0) / successResults.length
  );
  const avgTotal = Math.round(
    successResults.reduce((sum, r) => sum + r.totalTime, 0) / successResults.length
  );
  const totalSize = successResults.reduce((sum, r) => sum + r.contentLength, 0);

  console.log('📈 AVERAGE METRICS:\n');
  console.log(`   Average TTFB: ${avgTTFB}ms`);
  console.log(`   Average Load Time: ${avgTotal}ms`);
  console.log(`   Total HTML Size: ${formatBytes(totalSize)}`);
  console.log('');

  // Recommendations
  console.log('💡 RECOMMENDATIONS:\n');

  if (avgTTFB > 500) {
    console.log('   ⚠️  High TTFB - Consider:');
    console.log('      • Setup Cloudflare CDN');
    console.log('      • Optimize database queries');
    console.log('      • Upgrade VPS resources\n');
  }

  if (avgTotal > 3000) {
    console.log('   ⚠️  Slow page load - Consider:');
    console.log('      • Run image optimization: npm run optimize:run');
    console.log('      • Setup Cloudflare CDN');
    console.log('      • Enable compression\n');
  }

  if (!checkCloudflare(successResults[0].headers).active) {
    console.log('   💡 Setup Cloudflare for 20-30% speed improvement');
    console.log('      See: CLOUDFLARE_SETUP_GUIDE.md\n');
  }

  // Check compression
  const encoding = successResults[0].headers['content-encoding'];
  if (!encoding) {
    console.log('   ⚠️  No compression detected');
    console.log('      • Enable gzip/brotli on server\n');
  } else {
    console.log(`   ✅ Compression enabled: ${encoding}\n`);
  }

  // Target scores
  console.log('🎯 TARGET METRICS:\n');
  console.log('   TTFB: < 300ms (Bangladesh), < 500ms (Global)');
  console.log('   Load Time: < 2000ms');
  console.log('   PageSpeed: 85+ (Mobile), 95+ (Desktop)');
  console.log('   Cache Hit Ratio: 80%+ (with Cloudflare)\n');

  console.log('=====================================');
  console.log('✨ Report Complete\n');
  console.log('📚 For detailed optimization guide, see:');
  console.log('   • OPTIMIZATION_SUMMARY.md');
  console.log('   • QUICK_START_OPTIMIZATION.md');
  console.log('   • CLOUDFLARE_SETUP_GUIDE.md\n');
}

// Run report
generateReport().catch((error) => {
  console.error('❌ Error generating report:', error.message);
  process.exit(1);
});
