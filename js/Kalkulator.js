
// Mengambil elemen HTML
const nilaiTugas = document.getElementById("nilaiTugas");
const nilaiUts = document.getElementById("nilaiUts");
const nilaiUas = document.getElementById("nilaiUas");
const hitungButton = document.getElementById("hitungButton");
const hasil = document.getElementById("hasil");

// Membuat fungsi untuk menghitung
function hitungNilai() {

    // Mengambil nilai dari input
    const tugas = Number(nilaiTugas.value);
    const uts = Number(nilaiUts.value);
    const uas = Number(nilaiUas.value);

    // Memeriksa apakah input sudah diisi
    if (
        nilaiTugas.value === "" ||
        nilaiUts.value === "" ||
        nilaiUas.value === ""
    ) {
        hasil.innerHTML = "Silakan isi semua nilai terlebih dahulu!";
        return;
    }

    // Memeriksa nilai tidak boleh kurang dari 0 atau lebih dari 100
    if (
        tugas < 0 || tugas > 100 ||
        uts < 0 || uts > 100 ||
        uas < 0 || uas > 100
    ) {
        hasil.innerHTML = "Nilai harus berada antara 0 sampai 100!";
        return;
    }

    // Menjumlahkan semua nilai
    const total = tugas + uts + uas;

    // Menghitung rata-rata
    const rataRata = total / 3;

    // Menampilkan hasil
    hasil.innerHTML = `
        <h2>Hasil Perhitungan</h2>
        <p>Nilai Tugas: ${tugas}</p>
        <p>Nilai UTS: ${uts}</p>
        <p>Nilai UAS: ${uas}</p>
        <hr>
        <h3>Total Nilai: ${total}</h3>
        <h3>Rata-rata: ${rataRata.toFixed(2)}</h3>
    `;
}

// Menjalankan fungsi ketika tombol diklik
hitungButton.addEventListener("click", hitungNilai);
