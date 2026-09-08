// ========================================
// DATA BARANG DAN HARGA
// ========================================

// Kode ini digunakan untuk menyimpan daftar produk dan harga.
// Format: "Nama Barang": harga (dalam angka, tanpa titik/koma)
//
// Barang dikelompokkan dengan komentar per kategori supaya
// mudah dibaca. Pengelompokan ini HANYA untuk kerapian kode —
// secara data, semuanya tetap 1 objek `products` yang sama.
//
// Mau nambah barang baru? Tinggal tambah 1 baris baru di
// dalam objek ini, contoh:  "Nama Barang Baru": 7500,
// Barang itu akan otomatis muncul di saran (datalist) karena
// daftar saran dibuat otomatis dari objek ini (lihat fungsi
// populateProductDatalist() di bawah).
const products = {

    // ---------- Makanan Instan & Sembako ----------
    "Indomie Goreng": 3500,
    "Indomie Kuah Ayam Bawang": 3200,
    "Mie Sedaap Goreng": 3000,
    "Beras 1kg": 14000,
    "Minyak Goreng 1L": 18000,
    "Gula Pasir 1kg": 15000,
    "Tepung Terigu 1kg": 11000,
    "Telur Ayam 1kg": 28000,
    "Kecap Manis": 9000,
    "Saus Sambal": 8500,
    "Garam Dapur": 3000,

    // ---------- Roti & Camilan ----------
    "Roti Tawar": 12000,
    "Roti Coklat": 5000,
    "Biskuit Kaleng": 15000,
    "Keripik Kentang": 10000,
    "Wafer Coklat": 6000,
    "Kacang Atom": 7000,

    // ---------- Minuman ----------
    "Aqua Botol 600ml": 3000,
    "Aqua Galon": 20000,
    "Teh Botol": 4000,
    "Kopi Sachet": 2000,
    "Kopi Kaleng": 8000,
    "Susu UHT Kotak": 6000,
    "Susu Kental Manis": 10000,
    "Jus Buah Kotak": 5500,
    "Minuman Soda": 7000,

    // ---------- Kebutuhan Rumah Tangga ----------
    "Sabun Mandi": 4000,
    "Shampo Sachet": 1500,
    "Pasta Gigi": 9000,
    "Sabun Cuci Piring": 8000,
    "Deterjen Bubuk": 12000,
    "Tisu Gulung": 6000,
    "Tisu Basah": 7500,

    // ---------- Alat Tulis ----------
    "Pulpen": 2500,
    "Pensil": 2000,
    "Buku Tulis": 4000,
    "Penghapus": 1500
};


// ========================================
// LOCAL STORAGE
// ========================================

// HISTORY_KEY → nama penyimpanan riwayat pembayaran
// cart → isi keranjang saat ini
// paymentHistory → daftar transaksi yang sudah pernah dilakukan

// Nama yang digunakan untuk menyimpan riwayat pembayaran
const HISTORY_KEY = "riwayatPembayaran";

// Membuat keranjang yang awalnya kosong
let cart = [];

// Mengambil riwayat pembayaran yang sudah pernah disimpan
let paymentHistory = loadHistory();


// ========================================
// ELEMENT HTML
// ========================================

// Kode ini menghubungkan HTML dengan JavaScript
// supaya JavaScript bisa membaca atau mengubah elemen HTML

// Mengambil input nama pembeli
const buyerName = document.getElementById("buyerName");

// Mengambil input nama barang
const productInput = document.getElementById("productInput");

// Mengambil input jumlah barang
const quantityInput = document.getElementById("quantityInput");

// Mengambil tempat untuk menampilkan keranjang
const cartContainer = document.getElementById("cartContainer");

// Mengambil tempat untuk menampilkan total harga
const totalElement = document.getElementById("total");

// Mengambil input uang pelanggan
const customerMoney = document.getElementById("customerMoney");

// Mengambil tempat untuk menampilkan uang kembalian
const changeElement = document.getElementById("change");

// Mengambil tempat untuk menampilkan riwayat pembayaran
const historyContainer = document.getElementById("list-container");

// Mengambil input pencarian nama pembeli
const searchInput = document.getElementById("input-box");

// Mengambil elemen <datalist> tempat saran nama barang ditampilkan
const productDatalist = document.getElementById("productDatalist");

// Mengambil tempat menampilkan nama user yang sedang login
// (elemen ini ada di dalam .account-bar pada index.html)
const loggedInAsElement = document.getElementById("loggedInAs");


// ========================================
// FORMAT RUPIAH
// ========================================

// Kode ini digunakan untuk mengubah angka menjadi format Rupiah
function formatRupiah(number) {

    // Mengubah nilai menjadi angka,
    // kemudian menggunakan format angka Indonesia
    // dan menambahkan "Rp" di depannya
    return "Rp" + Number(number).toLocaleString("id-ID");
}


// ========================================
// MENGUBAH INPUT UANG MENJADI ANGKA
// ========================================

// Kode ini digunakan untuk membersihkan input uang pelanggan
// supaya bisa digunakan dalam perhitungan
function parseMoney(value) {

    // Jika input kosong, kembalikan nilai 0
    if (!value) {
        return 0;
    }

    // Mengubah input menjadi teks,
    // lalu menghapus semua karakter yang bukan angka
    const cleaned = String(value).replace(/[^\d]/g, "");

    // Jika setelah dibersihkan tidak ada angka,
    // kembalikan nilai 0
    if (cleaned === "") {
        return 0;
    }

    // Mengubah hasil menjadi angka
    return Number(cleaned);
}


// ========================================
// LOAD HISTORY
// ========================================

// Kode ini digunakan untuk mengambil
// riwayat pembayaran dari localStorage
function loadHistory() {

    // Mencoba menjalankan kode dan menangani kemungkinan error
    try {

        // Mengambil data riwayat dari localStorage
        // menggunakan nama penyimpanan HISTORY_KEY
        const saved = localStorage.getItem(HISTORY_KEY);

        // Jika tidak ada data yang tersimpan,
        // kembalikan array kosong
        if (!saved) {
            return [];
        }

        // Mengubah data JSON menjadi data JavaScript
        const data = JSON.parse(saved);

        // Mengecek apakah data berbentuk array
        if (Array.isArray(data)) {

            // Jika benar array, kembalikan datanya
            return data;
        }

        // Jika data bukan array,
        // kembalikan array kosong
        return [];

    } catch (error) {

        // Menampilkan pesan error di Console
        console.error("Gagal membaca riwayat:", error);

        // Jika terjadi error, kembalikan array kosong
        return [];
    }
}


// ========================================
// SAVE HISTORY
// ========================================

// Kode ini digunakan untuk menyimpan
// riwayat pembayaran ke localStorage
function saveHistory() {

    // Menyimpan data riwayat ke localStorage
    localStorage.setItem(

        // Nama penyimpanan
        HISTORY_KEY,

        // Mengubah data JavaScript menjadi JSON
        JSON.stringify(paymentHistory)
    );
}


// ========================================
// TAMBAH BARANG
// ========================================

// Fungsi ini digunakan untuk menambahkan barang ke keranjang
function addProduct() {

    // Mengambil nama barang dari input
    // dan menghapus spasi di awal dan akhir
    const productName = productInput.value.trim();

    // Mengambil jumlah barang dan mengubahnya menjadi angka
    const quantity = Number(quantityInput.value);


    // Mengecek apakah nama barang kosong
    if (productName === "") {

        // Menampilkan pesan jika nama barang belum diisi
        alert("Silakan masukkan nama barang!");

        // Menghentikan fungsi
        return;
    }


    // Mengecek apakah barang tersedia di daftar products
    if (!products[productName]) {

        // Menampilkan pesan jika barang tidak tersedia
        alert("Barang tidak tersedia!");

        // Menghentikan fungsi
        return;
    }


    // Mengecek apakah jumlah barang 0 atau kurang
    if (quantity <= 0) {

        // Menampilkan pesan jika jumlah tidak valid
        alert("Jumlah barang harus lebih dari 0!");

        // Menghentikan fungsi
        return;
    }


    // Menambahkan barang ke dalam keranjang
    cart.push({

        // Menyimpan nama barang
        name: productName,

        // Mengambil harga barang dari products
        price: products[productName],

        // Menyimpan jumlah barang
        quantity: quantity
    });


    // Menampilkan keranjang yang sudah diperbarui
    displayCart();


    // Mengosongkan input nama barang
    productInput.value = "";

    // Mengembalikan jumlah barang menjadi 1
    quantityInput.value = 1;
}


// ========================================
// TAMPILKAN KERANJANG
// ========================================

// Fungsi ini digunakan untuk menampilkan isi keranjang
function displayCart() {

    // Mengosongkan tampilan keranjang terlebih dahulu
    cartContainer.innerHTML = "";


    // Mengulang semua barang yang ada di dalam cart
    cart.forEach(function(item, index) {

        // Menghitung subtotal:
        // harga barang × jumlah barang
        const subtotal = item.price * item.quantity;


        // Membuat elemen div baru
        const cartItem = document.createElement("div");


        // Memberikan class "cart-item" pada div
        cartItem.classList.add("cart-item");


        // Mengisi div dengan tampilan HTML
        cartItem.innerHTML = `

            <div class="product-info">

                <div class="product-name">

                    // Mengamankan nama barang sebelum ditampilkan
                    ${escapeHTML(item.name)}

                </div>


                <div class="product-detail">

                    // Menampilkan jumlah × harga
                    ${item.quantity} x ${formatRupiah(item.price)}

                </div>

            </div>


            <div class="subtotal">

                // Menampilkan subtotal dalam Rupiah
                ${formatRupiah(subtotal)}

            </div>


            <div class="actions">

                // Tombol untuk mengedit barang
                <button
                    class="edit-btn"
                    onclick="editProduct(${index})"
                >
                    ✏️
                </button>


                // Tombol untuk menghapus barang
                <button
                    class="delete-btn"
                    onclick="deleteProduct(${index})"
                >
                    ❌
                </button>

            </div>
        `;


        // Memasukkan cartItem ke dalam halaman HTML
        cartContainer.appendChild(cartItem);
    });


    // Menghitung total belanja
    calculateTotal();

    // Menghitung kembalian
    calculateChange();
}


// ========================================
// HITUNG TOTAL
// ========================================

// Fungsi ini digunakan untuk menghitung total belanja
function calculateTotal() {

    // Nilai total dimulai dari 0
    let total = 0;


    // Mengulang semua barang yang ada di keranjang
    cart.forEach(function(item) {

        // Harga × jumlah barang
        // kemudian ditambahkan ke total
        total += item.price * item.quantity;
    });


    // Menampilkan total dalam format Rupiah
    totalElement.textContent = formatRupiah(total);


    // Mengembalikan nilai total
    return total;
}


// ========================================
// HAPUS BARANG
// ========================================

// Fungsi ini digunakan untuk menghapus barang dari keranjang
function deleteProduct(index) {

    // Menghapus 1 barang berdasarkan posisi/index
    cart.splice(index, 1);


    // Menampilkan kembali keranjang setelah dihapus
    displayCart();
}


// ========================================
// EDIT BARANG
// ========================================

// Fungsi ini digunakan untuk mengedit barang
function editProduct(index) {

    // Mengambil barang berdasarkan index
    const item = cart[index];


    // Meminta nama barang baru
    const newName = prompt(
        "Masukkan nama barang:",
        item.name
    );


    // Jika pengguna menekan Cancel,
    // fungsi dihentikan
    if (newName === null) {
        return;
    }


    // Membersihkan spasi pada nama barang
    const cleanName = newName.trim();


    // Mengecek apakah nama barang kosong
    if (cleanName === "") {

        // Menampilkan pesan error
        alert("Nama barang tidak boleh kosong!");

        // Menghentikan fungsi
        return;
    }


    // Mengecek apakah barang tersedia
    if (!products[cleanName]) {

        // Menampilkan pesan jika barang tidak tersedia
        alert("Barang tidak tersedia!");

        // Menghentikan fungsi
        return;
    }


    // Meminta jumlah barang baru
    const newQuantity = prompt(
        "Masukkan jumlah:",
        item.quantity
    );


    // Jika pengguna menekan Cancel,
    // fungsi dihentikan
    if (newQuantity === null) {
        return;
    }


    // Mengubah jumlah menjadi angka
    const quantity = Number(newQuantity);


    // Mengecek apakah jumlah tidak valid
    if (quantity <= 0) {

        // Menampilkan pesan error
        alert("Jumlah harus lebih dari 0!");

        // Menghentikan fungsi
        return;
    }


    // Mengubah nama barang
    item.name = cleanName;

    // Mengubah harga sesuai barang baru
    item.price = products[cleanName];

    // Mengubah jumlah barang
    item.quantity = quantity;


    // Menampilkan kembali keranjang
    displayCart();
}


// ========================================
// HITUNG KEMBALIAN
// ========================================

// Fungsi ini digunakan untuk menghitung kembalian pelanggan
function calculateChange() {

    // Mengambil total belanja
    const total = calculateTotal();


    // Mengambil uang pelanggan
    // lalu mengubahnya menjadi angka
    const money = parseMoney(
        customerMoney.value
    );


    // Jika uang pelanggan masih 0
    if (money === 0) {

        // Tampilkan Rp0
        changeElement.textContent = "Rp0";


        // Menghapus tanda "uang kurang"
        changeElement.classList.remove(
            "insufficient"
        );


        // Menghentikan fungsi
        return;
    }


    // Menghitung kembalian
    // uang pelanggan - total belanja
    const change = money - total;


    // Jika hasilnya kurang dari 0,
    // berarti uang pelanggan tidak cukup
    if (change < 0) {

        // Menampilkan tulisan "Uang kurang"
        changeElement.textContent = "Uang kurang";


        // Menambahkan class untuk kondisi uang kurang
        changeElement.classList.add(
            "insufficient"
        );


        // Menghentikan fungsi
        return;
    }


    // Menampilkan kembalian dalam format Rupiah
    changeElement.textContent =
        formatRupiah(change);


    // Menghapus tanda "uang kurang"
    changeElement.classList.remove(
        "insufficient"
    );
}


// ========================================
// BAYAR
// ========================================

// Fungsi ini digunakan untuk memproses pembayaran
function pay() {

    // Mengambil nama pembeli
    const name = buyerName.value.trim();


    // Menghitung total belanja
    const total = calculateTotal();


    // Mengambil uang pelanggan
    const money = parseMoney(
        customerMoney.value
    );


    // ====================================
    // CEK NAMA PEMBELI
    // ====================================

    // Nama pembeli wajib diisi
    if (name === "") {

        // Menampilkan pesan
        alert(
            "Silakan masukkan nama pembeli!"
        );

        // Menghentikan fungsi
        return;
    }


    // ====================================
    // CEK KERANJANG
    // ====================================

    // Keranjang harus memiliki isi
    if (cart.length === 0) {

        // Menampilkan pesan
        alert(
            "Belum ada barang yang dibeli!"
        );

        // Menghentikan fungsi
        return;
    }


    // ====================================
    // CEK UANG PELANGGAN
    // ====================================

    // Mengecek apakah uang pelanggan kurang
    if (money < total) {

        // Menampilkan pesan
        alert(
            "Uang pelanggan tidak cukup!"
        );

        // Menghentikan fungsi
        return;
    }


    // ====================================
    // HITUNG KEMBALIAN
    // ====================================

    // Menghitung uang kembalian
    const change = money - total;


    // ====================================
    // BUAT TRANSAKSI
    // ====================================

    // Membuat objek transaksi baru
    const transaction = {

        // Membuat ID berdasarkan waktu
        id: Date.now(),

        // Menyimpan nama pembeli
        buyerName: name,

        // Menyimpan total belanja
        total: total,

        // Menyimpan uang pelanggan
        money: money,

        // Menyimpan uang kembalian
        change: change,

        // Menyimpan tanggal dan waktu transaksi
        date: new Date().toLocaleString("id-ID")
    };


    // ====================================
    // MASUKKAN KE RIWAYAT
    // ====================================

    // Memasukkan transaksi baru ke awal riwayat
    paymentHistory.unshift(transaction);


    // ====================================
    // SIMPAN KE LOCAL STORAGE
    // ====================================

    // Menyimpan riwayat ke localStorage
    saveHistory();


    // ====================================
    // TAMPILKAN RIWAYAT
    // ====================================

    // Menampilkan riwayat pembayaran
    displayHistory();


    // ====================================
    // RESET KASIR
    // ====================================

    // Mengosongkan keranjang
    cart = [];


    // Mengosongkan nama pembeli
    buyerName.value = "";


    // Mengosongkan input uang pelanggan
    customerMoney.value = "";


    // Mengosongkan input nama barang
    productInput.value = "";


    // Mengembalikan jumlah menjadi 1
    quantityInput.value = 1;


    // Menampilkan keranjang yang sudah kosong
    displayCart();


    // Mengembalikan tampilan kembalian menjadi Rp0
    changeElement.textContent = "Rp0";


    // Menghapus status uang kurang
    changeElement.classList.remove(
        "insufficient"
    );
}


// ========================================
// TAMPILKAN RIWAYAT
// ========================================

// Fungsi ini digunakan untuk menampilkan riwayat pembayaran
function displayHistory(keyword = "") {

    // Mengosongkan tampilan riwayat terlebih dahulu
    historyContainer.innerHTML = "";


    // ====================================
    // SEARCH
    // ====================================

    // Mengubah kata pencarian menjadi teks,
    // menghapus spasi, dan mengubahnya menjadi huruf kecil
    const search = String(keyword)
        .trim()
        .toLowerCase();


    // ====================================
    // FILTER NAMA PEMBELI
    // ====================================

    // Menyaring riwayat berdasarkan nama pembeli
    const filtered = paymentHistory.filter(
        function(transaction) {

            // Mengecek apakah nama pembeli
            // mengandung kata yang dicari
            return String(transaction.buyerName)
                .toLowerCase()
                .includes(search);

        }
    );


    // ====================================
    // KALAU TIDAK ADA DATA
    // ====================================

    // Mengecek apakah hasil pencarian kosong
    if (filtered.length === 0) {

        // Jika pengguna sedang melakukan pencarian
        if (search !== "") {

            // Menampilkan pesan bahwa nama tidak ditemukan
            historyContainer.innerHTML =
                '<div class="empty-history">' +
                'Nama pembeli tidak ditemukan.' +
                '</div>';

        } else {

            // Jika memang belum ada riwayat
            historyContainer.innerHTML =
                '<div class="empty-history">' +
                'Belum ada riwayat pembayaran.' +
                '</div>';
        }


        // Menghentikan fungsi
        return;
    }


    // ====================================
    // TAMPILKAN DATA RIWAYAT
    // ====================================

    // Mengulang semua transaksi yang sudah difilter
    filtered.forEach(function(transaction) {

        // Membuat elemen div baru
        const item =
            document.createElement("div");


        // Memberikan class "history-item"
        item.classList.add(
            "history-item"
        );


        // =================================
        // BARIS UTAMA
        // =================================

        // Mengisi elemen dengan tampilan HTML
        item.innerHTML = `

            <div class="history-main">

                <div class="buyer-info">

                    <div class="buyer-name">

                        ${escapeHTML(transaction.buyerName)}

                    </div>


                    <div class="purchase-total">

                        Total belanja:

                        <strong>

                            ${formatRupiah(transaction.total)}

                        </strong>

                    </div>

                </div>


                <div class="payment-info">

                    <span>
                        Uang pelanggan
                    </span>


                    <strong>

                        ${formatRupiah(transaction.money)}

                    </strong>


                    <small>

                        ${
                            Number(transaction.change) === 0
                                ? "Uang pas"
                                : "Kembalian " +
                                  formatRupiah(transaction.change)
                        }

                    </small>

                </div>

            </div>


            <div class="history-footer">

                <small>

                    ${escapeHTML(transaction.date)}

                </small>

                <button
                    class="history-delete"
                    onclick="deleteHistory(${transaction.id})"
                    title="Hapus riwayat"
                >
                    ✕
                </button>

            </div>
        `;


        // Memasukkan item riwayat ke halaman HTML
        historyContainer.appendChild(item);

    });
}


// ========================================
// SEARCH NAMA PEMBELI
// ========================================

// Fungsi ini digunakan untuk mencari nama pembeli
function searchTasks() {

    // Mengambil teks yang diketik pada input pencarian
    // lalu mengirimkannya ke displayHistory()
    displayHistory(
        searchInput.value
    );
}


// ========================================
// HAPUS RIWAYAT
// ========================================

// Fungsi ini digunakan untuk menghapus riwayat pembayaran
function deleteHistory(id) {

    // Filter digunakan untuk menyaring data riwayat
    paymentHistory =
        paymentHistory.filter(
            function(transaction) {

                // Menyimpan transaksi yang ID-nya berbeda
                // dari ID yang ingin dihapus
                return Number(transaction.id) !== Number(id);

            }
        );


    // ====================================
    // SIMPAN SETELAH DIHAPUS
    // ====================================

    // Menyimpan perubahan ke localStorage
    saveHistory();


    // ====================================
    // TAMPILKAN ULANG
    // ====================================

    // Menampilkan kembali riwayat
    // sesuai kata pencarian yang sedang digunakan
    displayHistory(
        searchInput.value
    );
}


// ========================================
// ISI SARAN NAMA BARANG (DATALIST)
// ========================================

// Fungsi ini mengisi <datalist id="productDatalist"> di HTML
// dengan semua nama barang yang ada di objek `products`.
// Tujuannya supaya saat mengetik di kolom "Nama Barang",
// browser otomatis menampilkan saran nama barang yang tersedia.
function populateProductDatalist() {

    // Mengosongkan isi datalist dulu (jaga-jaga kalau dipanggil ulang)
    productDatalist.innerHTML = "";

    // Mengambil semua nama barang dari objek products,
    // lalu membuat 1 <option> untuk setiap nama barang
    Object.keys(products).forEach(function (productName) {

        // Membuat elemen <option> baru
        const option = document.createElement("option");

        // Mengisi nilai option dengan nama barang
        option.value = productName;

        // Memasukkan option ke dalam datalist
        productDatalist.appendChild(option);
    });
}


// ========================================
// TAMPILKAN NAMA USER YANG SEDANG LOGIN
// ========================================

// Fungsi ini menampilkan "Login sebagai: <username>" di
// bagian atas halaman kasir, menggunakan data sesi yang
// didapat dari requireLogin() (dipanggil di index.html,
// disimpan ke variabel global `currentSession`)
function displayLoggedInUser() {

    // Jika karena suatu hal sesi tidak ada (seharusnya jarang
    // terjadi karena requireLogin() sudah redirect duluan),
    // hentikan fungsi supaya tidak error
    if (typeof currentSession === "undefined" || !currentSession) {
        return;
    }

    // Menampilkan nama user dan perannya (role) di halaman kasir
    loggedInAsElement.textContent =
        "Login sebagai: " + currentSession.username + " (" + currentSession.role + ")";
}


// ========================================
// AMANKAN TEXT HTML
// ========================================

// Fungsi ini digunakan untuk mengamankan teks
// sebelum dimasukkan ke dalam HTML
function escapeHTML(value) {

    // Mengubah nilai menjadi teks
    return String(value)

        // Mengubah & menjadi kode HTML
        .replace(/&/g, "&amp;")

        // Mengubah < menjadi kode HTML
        .replace(/</g, "&lt;")

        // Mengubah > menjadi kode HTML
        .replace(/>/g, "&gt;")

        // Mengubah tanda kutip menjadi kode HTML
        .replace(/"/g, "&quot;")

        // Mengubah tanda kutip satu menjadi kode HTML
        .replace(/'/g, "&#039;");
}


// ========================================
// JALANKAN SAAT HALAMAN DIBUKA
// ========================================

// Menampilkan keranjang saat halaman pertama kali dibuka
displayCart();

// Menampilkan riwayat pembayaran saat halaman pertama kali dibuka
displayHistory();

// Mengisi saran nama barang (datalist) berdasarkan daftar products
populateProductDatalist();

// Menampilkan nama user yang sedang login di bagian atas halaman
displayLoggedInUser();