// Projekt-Slider: zeigt immer genau eine Folie.
// Pfeile schalten weiter (am Ende geht es von vorne los), Punkte springen direkt zur Folie.

const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const counter = document.getElementById('counter');
let current = 0; // Nummer der sichtbaren Folie (beginnt bei 0)

// Zeigt die Folie mit der Nummer "index" an
function showSlide(index) {
  // Rechnet über das Ende hinaus wieder von vorne (und vom Anfang nach hinten)
  current = (index + slides.length) % slides.length;

  // Nur die aktuelle Folie sichtbar machen
  slides.forEach(function (slide, i) {
    slide.hidden = i !== current;
  });

  // Den passenden Punkt hervorheben
  dots.forEach(function (dot, i) {
    dot.classList.toggle('active', i === current);
  });

  // Zähler aktualisieren, z. B. "01 / 03"
  const nr = String(current + 1).padStart(2, '0');
  const total = String(slides.length).padStart(2, '0');
  counter.textContent = nr + ' / ' + total;
}

// Pfeile
document.getElementById('prev').addEventListener('click', function () {
  showSlide(current - 1);
});

document.getElementById('next').addEventListener('click', function () {
  showSlide(current + 1);
});

// Punkte
dots.forEach(function (dot, i) {
  dot.addEventListener('click', function () {
    showSlide(i);
  });
});

// Beim Laden mit der ersten Folie starten
showSlide(0);
