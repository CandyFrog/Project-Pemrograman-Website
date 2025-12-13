// tetris-instruction.js

document.addEventListener("DOMContentLoaded", () => {
  const backBtn = document.getElementById("back-btn");
  const homeBtn = document.getElementById("home-btn");

  // tombol kembali ke halaman tetris game
  backBtn.addEventListener("click", () => {
    window.history.back();
  });

  // tombol kembali ke halaman utama
  homeBtn.addEventListener("click", () => {
    window.location.href = "../../../index.html";
  });
});
