// Abrir menú lateral
function openSidebar() {
  document.getElementById("sidebar").classList.add("open");
  document.getElementById("overlay")?.classList.add("show");
}

// Cerrar menú lateral
function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("overlay")?.classList.remove("show");
}