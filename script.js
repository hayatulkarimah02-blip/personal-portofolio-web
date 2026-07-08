const tombol = document.getElementById("btnInteraktif");
const pesan = document.getElementById("pesanRahasia");

tombol.addEventListener("click", function () {
  pesan.classList.remove("hidden");

  tombol.innerText = "Execute: Success (Memang Sulit!)";
  tombol.style.backgroundColor = "#27c93f";
  tombol.style.borderColor = "#27c93f";
  tombol.style.color = "#000";
  tombol.style.cursor = "default";

  tombol.disabled = true;
});
