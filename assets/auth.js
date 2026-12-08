// Simple login gate. Deterrent only — see README. Users are listed in config.js as username -> hash.
(function () {
  const users = (window.SITE && window.SITE.users) || {};
  const names = Object.keys(users);
  const KEY = "pdflib_auth";

  const sha256 = async (text) => {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  };
  const get = () => { try { return localStorage.getItem(KEY) || sessionStorage.getItem(KEY); } catch (e) { return null; } };
  const set = (v) => { try { localStorage.setItem(KEY, v); } catch (e) { try { sessionStorage.setItem(KEY, v); } catch (e2) {} } };
  const clear = () => { try { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); } catch (e) {} };

  // No users configured = site is open to everyone
  if (!names.length) { window.authReady = Promise.resolve(); return; }

  function valid(token) {
    if (!token) return false;
    const i = token.indexOf(":");
    const u = token.slice(0, i), h = token.slice(i + 1);
    return Object.prototype.hasOwnProperty.call(users, u) && users[u] === h;
  }

  function addLogout() {
    const btn = document.createElement("button");
    btn.textContent = "Log out";
    btn.className = "logout";
    btn.onclick = () => { clear(); location.reload(); };
    document.body.appendChild(btn);
  }

  window.authReady = new Promise((resolve) => {
    if (valid(get())) { window.currentUser = get().split(":")[0]; document.addEventListener("DOMContentLoaded", addLogout); resolve(); return; }
    clear();
    document.addEventListener("DOMContentLoaded", () => {
      document.body.classList.add("locked");
      const box = document.createElement("div");
      box.className = "login-overlay";
      box.innerHTML =
        '<form class="login-box" autocomplete="on">' +
        '<h2>Sign in</h2><p>Enter your login details to view the documents.</p>' +
        '<input name="u" placeholder="Username" autocomplete="username" autocapitalize="none" required>' +
        '<input name="p" type="password" placeholder="Password" autocomplete="current-password" required>' +
        '<div class="err" id="loginErr"></div>' +
        '<button type="submit">Sign in</button></form>';
      document.body.appendChild(box);
      box.querySelector("form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const u = e.target.u.value.trim().toLowerCase();
        const h = await sha256(u + ":" + e.target.p.value);
        if (Object.prototype.hasOwnProperty.call(users, u) && users[u] === h) {
          set(u + ":" + h);
          window.currentUser = u;
          box.remove();
          document.body.classList.remove("locked");
          addLogout();
          resolve();
        } else {
          box.querySelector("#loginErr").textContent = "Wrong username or password.";
          e.target.p.value = "";
        }
      });
    });
  });
})();
