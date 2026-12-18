// Projekt-Galerien: "Projekt ansehen" öffnet ein Overlay (<dialog>) mit Screenshots.
// Es ist immer genau ein Screenshot zu sehen. Pfeile schalten weiter (am Ende geht es
// von vorne los), auf dem Handy kann man zusätzlich wischen.
// Schließen per X, Esc oder Klick neben das Fenster.

document.querySelectorAll('.gallery-modal').forEach(function (dialog) {
  const track = dialog.querySelector('.gallery__track');
  const items = dialog.querySelectorAll('.gallery__item');
  const counter = dialog.querySelector('.gallery__counter');
  let current = 0; // Nummer des sichtbaren Screenshots (beginnt bei 0)

  // Zeigt den Screenshot mit der Nummer "index" an
  function show(index, smooth) {
    current = (index + items.length) % items.length;
    track.scrollTo({ left: current * track.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
    updateCounter();
  }

  // Zähler, z. B. "2 / 3"
  function updateCounter() {
    counter.textContent = (current + 1) + ' / ' + items.length;
  }

  // Öffnen über den passenden "Projekt ansehen"-Button
  document.querySelectorAll('[data-gallery="' + dialog.id + '"]').forEach(function (button) {
    button.addEventListener('click', function () {
      dialog.showModal();
      show(0, false);   // immer beim ersten Screenshot starten
    });
  });

  // Pfeile
  dialog.querySelector('.gallery__prev').addEventListener('click', function () { show(current - 1, true); });
  dialog.querySelector('.gallery__next').addEventListener('click', function () { show(current + 1, true); });

  // Pfeiltasten der Tastatur
  dialog.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') show(current - 1, true);
    if (event.key === 'ArrowRight') show(current + 1, true);
  });

  // Nach dem Wischen den Zähler nachziehen
  track.addEventListener('scroll', function () {
    current = Math.round(track.scrollLeft / track.clientWidth);
    updateCounter();
  });

  // Fenstergröße geändert: wieder genau auf den aktuellen Screenshot ausrichten
  window.addEventListener('resize', function () {
    if (dialog.open) show(current, false);
  });

  // Schließen: X-Button und Klick auf den abgedunkelten Hintergrund
  dialog.querySelector('.gallery-modal__close').addEventListener('click', function () {
    dialog.close();
  });
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) dialog.close();
  });
});
