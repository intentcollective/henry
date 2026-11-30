/* ============================================
   gate.js
   A simple password screen, the same one the Gromit
   portfolio uses. It loads in the <head> so the page
   never shows before the password is in.

   This only keeps casual visitors out. The files are
   still public, so never use it to hide anything private.
   Search engines are kept out by the noindex tag in
   index.html, not by this screen.

   To change the password, put the SHA-256 of the new
   password (lowercase) in HASH. Everyone is asked again.
   To turn the screen off, set HASH to "".
   ============================================ */
(function () {
  const HASH = "927a3aed189d610b2e151c4208913b3ed0cb38f6be613756819b1513c8924d7f";
  // Its own key, so changing the Gromit password does not
  // lock this site again (both live on the same domain).
  const KEY = "henry-unlocked";

  if (!HASH) return;
  let open = false;
  try { open = localStorage.getItem(KEY) === HASH; } catch (e) {}
  if (open) return;

  const root = document.documentElement;
  root.classList.add("is-locked");

  const sha = async (text) => {
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
  };

  document.addEventListener("DOMContentLoaded", () => {
    const gate = document.createElement("form");
    gate.className = "gate";
    gate.innerHTML = `
      <label for="gate-input">Henry Kim</label>
      <input id="gate-input" type="password" placeholder="Password" autocomplete="current-password" autofocus>
      <p class="gate-error" aria-live="polite"></p>`;
    document.body.appendChild(gate);

    gate.addEventListener("submit", async (event) => {
      event.preventDefault();
      const input = gate.querySelector("input");
      if (await sha(input.value.trim().toLowerCase()) === HASH) {
        try { localStorage.setItem(KEY, HASH); } catch (e) {}
        gate.remove();
        root.classList.remove("is-locked");
      } else {
        gate.querySelector(".gate-error").textContent = "Try again.";
        input.select();
      }
    });
  });
})();
