// Menampilkan tahun saat ini secara otomatis di footer
document.getElementById("year").textContent = new Date().getFullYear();

// Fitur ganti tema gelap / terang
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  themeBtn.textContent = isLight ? "Mode Gelap" : "Mode Terang";
});
