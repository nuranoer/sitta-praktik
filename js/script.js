// LOGIN
function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let user = dataPengguna.find(u => u.email === email && u.password === password);

    if (user) {
        alert("Login berhasil! " + user.nama);
        window.location = "dashboard.html";
    } else {
        alert("Email / Password salah!");
    }
}

// GREETING DASHBOARD
if (document.getElementById("greeting")) {
    let jam = new Date().getHours();
    let teks = "";

    if (jam < 12) teks = "Selamat pagi ☀️";
    else if (jam < 18) teks = "Selamat siang 🌤️";
    else teks = "Selamat malam 🌙";

    document.getElementById("greeting").innerText = teks;
}

// TRACKING
function cariDO() {
    let no = document.getElementById("noDO").value;
    let hasil = document.getElementById("hasil");

    let data = dataTracking[no];

    if (data) {
        hasil.innerHTML = `
            <div class="result-card">
                <h3>${data.nama}</h3>
                <p>${data.status}</p>

                <div class="progress-bar">
                    <div class="progress-fill"></div>
                </div>

                <div class="detail">
                    <p>Ekspedisi: ${data.ekspedisi}</p>
                    <p>Tanggal: ${data.tanggalKirim}</p>
                    <p>Paket: ${data.paket}</p>
                    <p>Total: ${data.total}</p>
                </div>
            </div>

            <div class="timeline">
                ${data.perjalanan ? data.perjalanan.map(p => `
                    <div class="timeline-item">
                        <strong>${p.waktu}</strong><br>
                        ${p.keterangan}
                    </div>
                `).join("") : "<p>Tidak ada detail perjalanan</p>"}
            </div>
        `;
    } else {
        hasil.innerHTML = "<p style='color:red'>Data tidak ditemukan</p>";
    }
}
// LOAD STOK (CARD STYLE)
if (document.getElementById("listStok")) {
    tampilkanStok();
}

function tampilkanStok() {
    let container = document.getElementById("listStok");
    container.innerHTML = "";

    dataBahanAjar.forEach(d => {
        let statusClass = "stok-banyak";

        if (d.stok < 100) statusClass = "stok-sedikit";
        if (d.stok < 20) statusClass = "stok-habis";

        container.innerHTML += `
            <div class="card-stok">
                <h3>${d.namaBarang}</h3>
                <p>Kode: ${d.kodeBarang}</p>
                <span class="badge ${statusClass}">
                    Stok: ${d.stok}
                </span>
            </div>
        `;
    });
}

// TAMBAH DATA
function tambahData() {
    let kode = document.getElementById("kode").value;
    let nama = document.getElementById("nama").value;
    let stok = parseInt(document.getElementById("stok").value);

    if (!kode || !nama || !stok) {
        alert("Isi semua data!");
        return;
    }

    dataBahanAjar.push({
        kodeBarang: kode,
        namaBarang: nama,
        stok: stok
    });

    tampilkanStok();

    document.getElementById("kode").value = "";
    document.getElementById("nama").value = "";
    document.getElementById("stok").value = "";
}