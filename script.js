const toggleBtn = document.getElementById("toggleBtn");
const formTitle = document.getElementById("form-title");
const infoText = document.getElementById("info-text");
const forgotText = document.getElementById("forgot-text");
const namaField = document.getElementById("nama-field");
const submitBtn = document.getElementById("submit-btn");
const form = document.getElementById("form");

let isLogin = true;

// Animasi ganti form
toggleBtn.addEventListener("click", () => {
  form.classList.remove("fade-in");
  form.classList.add("fade-out");

  setTimeout(() => {
    if (isLogin) {
      // Ubah ke Registrasi
      formTitle.innerText = "REGISTRASI";
      infoText.innerText = "Sudah punya akun?, kuy login";
      toggleBtn.innerText = "Balik Login";
      namaField.style.display = "block";
      submitBtn.innerText = "DAFTAR";
      forgotText.style.display = "none";
      isLogin = false;
    } else {
      // Ubah ke Login
      formTitle.innerText = "LOGIN";
      infoText.innerText = "Belum punya akun nih?, kuy daftar";                 
      toggleBtn.innerText = "Gass Daftar!";
      namaField.style.display = "none";
      submitBtn.innerText = "LOGIN";
      forgotText.style.display = "block";
      isLogin = true;
    }

    form.classList.remove("fade-out");
    form.classList.add("fade-in");
  }, 400);
});

// 🔹 Saat submit form
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nama = document.querySelector("#nama-field input")?.value || "";
  const email = form.querySelector("input[placeholder='NO / EMAIL']").value;
  const password = form.querySelector("input[placeholder='PASSWORD']").value;

  if (!email || !password || (!isLogin && !nama)) {
    alert("⚠️ Harap isi semua field!");
    return;
  }

  if (isLogin) {
    // LOGIN
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser && savedUser.email === email && savedUser.password === password) {
      alert("✅ Login berhasil! Selamat datang " + savedUser.nama);
      window.location.href = "halaman.html";
    } else {
      alert("❌ Login gagal! Email atau password salah.");
    }
  } else {
    // REGISTRASI
    const newUser = { nama, email, password };
    localStorage.setItem("user", JSON.stringify(newUser));
    alert("✅ Registrasi berhasil! Silakan login.");
    // Balik ke mode login
    toggleBtn.click();
  }
});
