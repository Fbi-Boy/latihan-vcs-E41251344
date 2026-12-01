// Menghitung poin tabungan sampah berdasarkan berat (kg) dan jenis sampah.
const TARIF_POIN = { plastik: 10, kertas: 6, logam: 15 };

function hitungPoin(jenis, beratKg) {
  if (!(jenis in TARIF_POIN)) throw new Error(`Jenis sampah tidak dikenal: ${jenis}`);
  if (beratKg <= 0) throw new Error('Berat harus lebih dari 0');
  return Math.round(TARIF_POIN[jenis] * beratKg);
}

module.exports = { hitungPoin, TARIF_POIN };

if (require.main === module) {
  console.log('Poin 2.5 kg plastik =', hitungPoin('plastik', 2.5));
}
