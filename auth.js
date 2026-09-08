// ========================================================
// AUTH.JS — SISTEM LOGIN SEDERHANA (TANPA REGISTER)
// ========================================================
//
// File ini isinya cuma 3 hal:
// 1. Cek username & password saat login
// 2. Simpan status "sedang login" di localStorage
// 3. Logout & proteksi halaman kasir
//
// CATATAN: project ini belum punya server/database asli,
// jadi akun login masih HARDCODE (ditulis langsung di kode
// di bawah ini). Ini cukup untuk belajar, tapi kalau nanti
// mau dipakai serius, sebaiknya akun & password dicek lewat
// server, bukan ditulis langsung di file JavaScript seperti ini.


// ========================================================
// DAFTAR AKUN (HARDCODE)
// ========================================================

// Ini daftar akun yang boleh login ke sistem kasir.
// Mau tambah akun baru? Tinggal tambah 1 baris object baru
// di dalam array ini, contoh:
// { username: "budi", password: "budi123", role: "Kasir" }
const ACCOUNTS = [
    { username: "admin", password: "admin123", role: "Admin" },
    { username: "kasir", password: "kasir123", role: "Kasir" }
];

// Nama key untuk menyimpan data sesi login di localStorage
const SESSION_KEY = "kasirSession";


// ========================================================
// LOGIN
// ========================================================

// Fungsi ini mengecek apakah username & password yang
// dimasukkan cocok dengan salah satu akun di ACCOUNTS.
// Mengembalikan { success: true } jika berhasil,
// atau { success: false, message: "..." } jika gagal.
function loginUser(username, password) {

    // Membersihkan spasi di awal/akhir username
    const cleanUsername = String(username).trim();

    // Mencari akun yang username & password-nya cocok
    // (huruf besar/kecil pada username dianggap sama)
    const found = ACCOUNTS.find(function (akun) {
        return (
            akun.username.toLowerCase() === cleanUsername.toLowerCase() &&
            akun.password === password
        );
    });

    // Jika tidak ditemukan, berarti username/password salah
    if (!found) {
        return { success: false, message: "Username atau password salah!" };
    }

    // Jika ditemukan, simpan data sesi ke localStorage
    // supaya browser "ingat" bahwa user ini sedang login
    localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({
            username: found.username,
            role: found.role,
            loginAt: new Date().toISOString()
        })
    );

    // Memberi tahu bahwa login berhasil
    return { success: true };
}


// ========================================================
// AMBIL SESI YANG SEDANG LOGIN
// ========================================================

// Fungsi ini mengembalikan data user yang sedang login,
// atau null jika belum ada yang login
function getSession() {

    try {

        // Mengambil data sesi dari localStorage
        const saved = localStorage.getItem(SESSION_KEY);

        // Jika tidak ada sesi tersimpan, kembalikan null
        if (!saved) {
            return null;
        }

        // Mengubah data JSON menjadi objek JavaScript
        return JSON.parse(saved);

    } catch (error) {

        // Jika data rusak/error, anggap belum login
        return null;
    }
}


// ========================================================
// LOGOUT
// ========================================================

// Fungsi ini menghapus sesi login,
// lalu mengarahkan kembali ke halaman login
function logoutUser() {

    // Menghapus data sesi dari localStorage
    localStorage.removeItem(SESSION_KEY);

    // Mengarahkan kembali ke halaman login
    window.location.href = "login.html";
}


// ========================================================
// PROTEKSI HALAMAN (WAJIB LOGIN)
// ========================================================

// Fungsi ini dipanggil di HALAMAN KASIR (index.html).
// Jika belum ada sesi login, user otomatis dilempar
// kembali ke halaman login, supaya kasir tidak bisa
// diakses sembarangan tanpa login dulu.
function requireLogin() {

    // Mengambil sesi yang sedang aktif
    const session = getSession();

    // Jika belum login, arahkan ke halaman login
    if (!session) {
        window.location.href = "login.html";
    }

    // Mengembalikan data session (dipakai untuk menampilkan
    // nama user yang sedang login di halaman kasir)
    return session;
}
