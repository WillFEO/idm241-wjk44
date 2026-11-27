/*
  AI Use Disclosure
  The Save toggle, "Saved!" pop, burst lines, and smooth resizing come from my Beta Build pin.js. Claude (Anthropic's AI assistant) added the modal logic: opening and closing the board selector, Share, and "..." modals next to the control that opened them, and flipping above it when there's no room below. All content was reviewed and edited by me.
  Revision after my professor's review: Claude made clicking the card open the pin on Pinterest in a new tab.
  Final Build: Claude added markClicked() so changes a click causes take 400ms while hovers take 300ms.
*/

// ------------------- Settings (match the Final Description) -------------------
const SAVED_HOLD = 1000; // "Saved!" shows for 1 second before settling to "Saved"
const MODAL_GAP = 8; // space between a control and its modal, in pixels
const SCREEN_MARGIN = 8; // modals never get closer than this to the screen edge
const CLICK_FADE = 400; // matches --pin-fade in css/pin.css

// The six burst lines
const BURST_LINES = [
  { x: 0, y: 0.15, angle: 217 },
  { x: 0, y: 0.5, angle: 180 },
  { x: 0, y: 0.85, angle: 143 },
  { x: 0.2, y: 1, angle: 104 },
  { x: 0.55, y: 1, angle: 90 },
  { x: 0.9, y: 1, angle: 73 },
];

// ------------------- Set up every pin on the page -------------------
document.querySelectorAll(".pin").forEach(setUpPin);

function setUpPin(pin) {
  setUpSave(pin);

  // The card shows the pointing hand, so clicking it (anywhere but one of its
  // buttons) opens the pin on Pinterest in a new tab. If a menu is open, the
  // click only closes that menu.
  pin.querySelector(".pin-card").addEventListener("click", (event) => {
    if (event.target.closest("button, a")) return;
    if (current) return;
    window.open(pin.dataset.pinUrl, "_blank", "noopener");
  });

  // Board selector, Share, and "..." each open their own modal
  pin.querySelectorAll("[data-modal]").forEach((control) => {
    control.addEventListener("click", () => {
      const modal = document.getElementById("modal-" + control.dataset.modal);
      if (current && current.control === control) {
        closeModal(); // clicking the open control again closes its modal
      } else {
        openModal(modal, control, pin);
      }
    });
  });
}

// ------------------- Save (unchanged from the beta) -------------------
function setUpSave(pin) {
  const button = pin.querySelector(".pin-save");
  const label = pin.querySelector(".pin-save-label");

  let saved = false;
  let holdTimer = null;

  button.addEventListener("click", () => {
    clearTimeout(holdTimer);
    markClicked(button);

    saved = !saved;
    button.classList.toggle("is-saved", saved);
    button.setAttribute("aria-pressed", saved);

    if (saved) {
      // Toggle ON Click
      changeText(button, label, "Saved!", { fade: false });
      popLabel(label);
      burst(button);
      holdTimer = setTimeout(() => {
        changeText(button, label, "Saved", { fade: true });
      }, SAVED_HOLD);
      // Hypothetical backend: add the pin to the board named in the selector
    } else {
      // Toggle OFF Click
      label.classList.remove("is-popping");
      changeText(button, label, "Save", { fade: true });
      // Hypothetical backend: remove the pin from that board
    }
  });
}

// ------------------- Modals -------------------
// Only one modal can be open at a time. "current" remembers which one,
// which control opened it, and which pin it belongs to.
let current = null;

function openModal(modal, control, pin) {
  if (current) closeModal({ instant: current.modal === modal });

  placeModal(modal, control);

  current = { modal, control, pin };
  markClicked(control);
  control.classList.add("is-open");
  control.setAttribute("aria-expanded", "true");
  // The board selector and Share live on the overlay, so keep the overlay
  // showing while their menu is open. "..." sits under the card, so it doesn't.
  if (control.closest(".pin-overlay")) pin.classList.add("is-active");
  modal.classList.add("is-open"); // CSS springs it open
}

// instant: used when the same modal jumps straight to another pin, so it
// snaps shut first and then springs open again at the new spot
function closeModal({ instant = false } = {}) {
  if (!current) return;
  const { modal, control, pin } = current;

  if (instant) modal.style.transition = "none";
  modal.classList.remove("is-open");
  if (instant) {
    modal.offsetWidth; // apply the closed state right now
    modal.style.transition = "";
  }

  if (!instant) {
    markClicked(control);
    markClicked(pin); // the overlay fades out at the click speed too
  }
  control.classList.remove("is-open");
  control.setAttribute("aria-expanded", "false");
  pin.classList.remove("is-active");
  current = null;
}

// Put the modal under the control (or above it if it doesn't fit below),
// centered on the control but kept inside the screen. Then set
// transform-origin to the control's center, so the spring grows out of it.
function placeModal(modal, control) {
  const box = control.getBoundingClientRect();
  const width = modal.offsetWidth; // scale doesn't change offsetWidth/Height
  const height = modal.offsetHeight;
  const screenWidth = document.documentElement.clientWidth;
  const screenHeight = window.innerHeight;

  const centerX = box.left + box.width / 2;
  let left = centerX - width / 2;
  left = Math.max(
    SCREEN_MARGIN,
    Math.min(left, screenWidth - width - SCREEN_MARGIN),
  );

  const spaceBelow = screenHeight - box.bottom - MODAL_GAP;
  const spaceAbove = box.top - MODAL_GAP;
  const above = height > spaceBelow && spaceAbove > spaceBelow;
  const top = above ? box.top - MODAL_GAP - height : box.bottom + MODAL_GAP;

  // left/top are page coordinates, so the modal scrolls with the page
  modal.style.left = left + window.scrollX + "px";
  modal.style.top = top + window.scrollY + "px";
  modal.style.transformOrigin = `${centerX - left}px ${above ? "100%" : "0%"}`;
}

// Clicking anywhere outside the open modal and its control closes it
document.addEventListener("click", (event) => {
  if (!current) return;
  if (current.modal.contains(event.target)) return;
  if (current.control.contains(event.target)) return;
  closeModal();
});

// If the window is resized, the modal would be in the wrong place, so close it
window.addEventListener("resize", () => closeModal({ instant: true }));

// ------------------- Click speed vs. hover speed -------------------
// Hovers take 300ms, but changes a click causes (opening, closing, saving)
// take 400ms. .is-clicked switches an element to the 400ms timing in
// css/pin.css, then comes off once the change has finished.
function markClicked(el) {
  el.classList.add("is-clicked");
  clearTimeout(el.clickTimer);
  el.clickTimer = setTimeout(
    () => el.classList.remove("is-clicked"),
    CLICK_FADE,
  );
}

// ------------------- Change a button's text and width -------------------
// (from the beta) Measure the width the button WILL be, then animate to it
function changeText(button, label, newText, { fade }) {
  const startWidth = button.offsetWidth;
  const endWidth = measureWidth(button, label, newText);

  button.style.width = startWidth + "px";
  button.offsetWidth;
  button.style.width = endWidth + "px";

  if (fade) {
    const ghost = document.createElement("span");
    ghost.className = "pin-ghost";
    ghost.textContent = label.textContent;
    ghost.addEventListener("animationend", () => ghost.remove());
    button.appendChild(ghost);
  }

  label.textContent = newText;
}

function measureWidth(button, label, text) {
  const oldText = label.textContent;
  const oldWidth = button.style.width;

  label.textContent = text;
  button.style.width = "auto";
  const width = button.offsetWidth;

  label.textContent = oldText;
  button.style.width = oldWidth;
  return width;
}

// ------------------- "Saved!" pop -------------------
function popLabel(label) {
  label.classList.remove("is-popping");
  label.offsetWidth;
  label.classList.add("is-popping");
}

// ------------------- Burst lines -------------------
function burst(button) {
  BURST_LINES.forEach((line) => {
    const el = document.createElement("span");
    el.className = "pin-burst-line";
    el.style.left = line.x * 100 + "%";
    el.style.top = line.y * 100 + "%";
    el.style.setProperty("--angle", line.angle + "deg");
    el.addEventListener("animationend", () => el.remove());
    button.appendChild(el);
  });
}
