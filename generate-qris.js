const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

// String QRIS sederhana untuk Dana (bisa disesuaikan dengan QRIS asli dari Dana)
// Format: dana://username atau link pembayaran
const danaNumber = '082141945168';
const qrisData = `dana://${danaNumber}`;

// Output path
const outputDir = path.join(__dirname, 'frontend', 'public');
const outputFile = path.join(outputDir, 'qris-dana.png');

// Buat folder jika belum ada
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Generate QR code
QRCode.toFile(outputFile, qrisData, {
  errorCorrectionLevel: 'H',
  type: 'image/png',
  width: 300,
  margin: 1,
  color: {
    dark: '#000000',
    light: '#FFFFFF'
  }
}, (err) => {
  if (err) {
    console.error('❌ Error generating QRIS:', err);
    process.exit(1);
  }
  console.log('✅ QRIS generated successfully!');
  console.log(`📍 File saved at: ${outputFile}`);
  console.log(`📱 Dana Number: ${danaNumber}`);
  console.log(`🔗 QRIS Data: ${qrisData}`);
});
