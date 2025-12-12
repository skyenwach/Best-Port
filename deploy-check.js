// Simple deployment check script
const fs = require('fs');
const path = require('path');

console.log('🔍 Portfolio Deployment Check\n');

// Check required files
const requiredFiles = [
  'package.json',
  'next.config.js',
  'tailwind.config.js',
  'tsconfig.json',
  'postcss.config.js',
  'app/page.tsx',
  'app/layout.tsx',
  'app/globals.css'
];

const requiredImages = [
  'public/images/hero.webp',
  'public/images/profile.webp',
  'public/favicon.ico'
];

let allGood = true;

console.log('📁 Checking required files...');
requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MISSING`);
    allGood = false;
  }
});

console.log('\n🖼️  Checking required images...');
requiredImages.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MISSING`);
    allGood = false;
  }
});

console.log('\n📦 Checking package.json...');
try {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  if (packageJson.dependencies.next && packageJson.dependencies.gsap) {
    console.log('✅ Next.js and GSAP dependencies found');
  } else {
    console.log('❌ Missing required dependencies');
    allGood = false;
  }
} catch (error) {
  console.log('❌ Error reading package.json');
  allGood = false;
}

console.log('\n🎯 Checking Next.js config...');
try {
  const nextConfig = fs.readFileSync('next.config.js', 'utf8');
  if (nextConfig.includes('output: \'export\'') && nextConfig.includes('unoptimized: true')) {
    console.log('✅ Next.js export config is correct');
  } else {
    console.log('⚠️  Next.js config may need review');
  }
} catch (error) {
  console.log('❌ Error reading next.config.js');
  allGood = false;
}

if (allGood) {
  console.log('\n🎉 All checks passed! Ready for deployment.');
  console.log('\n📋 Deployment steps:');
  console.log('1. npm install');
  console.log('2. npm run build');
  console.log('3. npm run export');
  console.log('4. npx vercel --prod');
} else {
  console.log('\n⚠️  Some issues found. Please review the checklist above.');
}