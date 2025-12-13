document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('back-btn').addEventListener('click', () => {
    // Kembali ke mode pemilihan (bisa AI atau PVP)
    window.history.back(); // otomatis kembali ke halaman sebelumnya
  });

  document.getElementById('home-btn').addEventListener('click', () => {
    window.location.href = '../../../index.html';
  });
});
