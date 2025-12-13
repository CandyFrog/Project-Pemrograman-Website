document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("back-btn").addEventListener("click", () => {
    window.history.back();
  });

  document.getElementById("home-btn").addEventListener("click", () => {
    window.location.href = "../../../index.html";
  });
});
