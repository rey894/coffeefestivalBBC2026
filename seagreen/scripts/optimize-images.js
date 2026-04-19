/**
 * Image optimization script for Seagreens Ticketing
 * Run once: node scripts/optimize-images.js
 *
 * - Compresses JPEGs to 80 quality
 * - Resizes hero to max 1920px wide, cards to max 900px wide
 * - Generates .webp versions alongside each JPEG
 */
const sharp = require('sharp');
const path  = require('path');
const fs    = require('fs');

const IMG_DIR = path.join(__dirname, '../public/assets/img');

const jobs = [
  // Hero: large but displayed full-width, keep 1920 max
  {
    input:  'herosectionbackground.jpg',
    output: 'herosectionbackground.jpg',
    width:  1920,
    quality: 78,
  },
  // Event card / modal images: displayed ~900px max on desktop
  {
    input:  'LatteArt.jpg',
    output: 'LatteArt.jpg',
    width:  900,
    quality: 80,
  },
  {
    input:  'brewdown.jpg',
    output: 'brewdown.jpg',
    width:  900,
    quality: 80,
  },
  {
    input:  'brewingWorkshop.jpg',
    output: 'brewingWorkshop.jpg',
    width:  900,
    quality: 80,
  },
  {
    input:  'roastingworkshop.jpg',
    output: 'roastingworkshop.jpg',
    width:  900,
    quality: 80,
  },
];

async function run() {
  for (const job of jobs) {
    const inputPath  = path.join(IMG_DIR, job.input);
    const outputPath = path.join(IMG_DIR, job.output);
    const webpPath   = outputPath.replace(/\.jpe?g$/i, '.webp');

    const before = fs.statSync(inputPath).size;

    // Overwrite JPEG with compressed + resized version
    await sharp(inputPath)
      .resize({ width: job.width, withoutEnlargement: true })
      .jpeg({ quality: job.quality, mozjpeg: true, progressive: true })
      .toFile(outputPath + '.tmp');

    fs.renameSync(outputPath + '.tmp', outputPath);

    // Generate WebP version
    await sharp(outputPath)
      .webp({ quality: job.quality, effort: 6 })
      .toFile(webpPath);

    const afterJpeg = fs.statSync(outputPath).size;
    const afterWebp = fs.statSync(webpPath).size;

    console.log(
      `${job.input}: ${kb(before)} → JPEG ${kb(afterJpeg)} | WebP ${kb(afterWebp)}`
    );
  }
  console.log('\nDone! Update HTML to use <picture> with .webp sources.');
}

function kb(bytes) {
  return bytes >= 1024 * 1024
    ? (bytes / 1024 / 1024).toFixed(1) + 'MB'
    : Math.round(bytes / 1024) + 'KB';
}

run().catch(err => { console.error(err); process.exit(1); });
