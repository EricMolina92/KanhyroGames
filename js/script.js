// ---------------------
// MENÚ DESPLEGABLE (mouseover / mouseout)
// ---------------------
document.querySelectorAll('#primary-menu ul li').forEach(item => {
  const submenu = item.querySelector('ul');

  if (submenu) {
    item.addEventListener('mouseover', () => submenu.style.display = 'block');
    item.addEventListener('mouseout', () => submenu.style.display = 'none');
  }
});

// ---------------------
// SLIDER AUTOMÁTICO + MANUAL
// ---------------------
const imagenes = ["img/gal1.jpeg", "img/gal2.jpeg", "img/gal3.jpeg"];
let index = 0;

function cambiarImagen() {
  index = (index + 1) % imagenes.length;
  document.getElementById("slide").src = imagenes[index];
}

setInterval(cambiarImagen, 3000);

document.getElementById("prev").onclick = () => {
  index = (index - 1 + imagenes.length) % imagenes.length;
  document.getElementById("slide").src = imagenes[index];
};

document.getElementById("next").onclick = () => cambiarImagen();

// ---------------------
// MENSAJE PERSONALIZADO
// ---------------------
const mensaje = document.getElementById("mensaje-dinamico");
const hora = new Date().getHours();
let texto = "";

if (hora < 12) texto = "🌅 ¡Buenos días, amantes del anime y del mundo geek!";
else if (hora < 18) texto = "☀️ ¡Buenas tardes! ¿Listo para explorar todo lo hermoso que tiene Japón?";
else texto = "🌙 ¡Buenas noches! Hora de ver anime o jugar hasta el amanecer.";

mensaje.textContent = texto;