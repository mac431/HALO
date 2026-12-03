/* HALO access gate.
   To change the code: replace CODE_HASH with the SHA-256 of the new code
   (anyone who already entered the old code is asked again). */
(function () {
  var CODE_HASH = '6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b';
  var KEY = 'halo_gate';
  var ok = false;
  try { ok = localStorage.getItem(KEY) === CODE_HASH; } catch (e) {}
  if (ok) return;

  var css = document.createElement('style');
  css.id = 'halo-gate-css';
  css.textContent =
    'html.halo-locked body>*:not(#halo-gate){display:none!important}' +
    '#halo-gate{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;' +
    'background:radial-gradient(ellipse 900px 380px at 50% -80px,#5a141d 0%,#2a0f13 45%,#141416 75%),#141416;' +
    'font-family:"Roboto Condensed",sans-serif;color:#ecebe8}' +
    '#halo-gate form{background:#232327;border:1px solid #3a3a40;border-radius:12px;padding:24px;width:min(320px,90vw);text-align:center}' +
    '#halo-gate h1{font-family:Oswald,sans-serif;letter-spacing:2px;font-size:24px;margin:0 0 4px}' +
    '#halo-gate p{color:#9a9aa2;font-size:14px;margin:0 0 16px}' +
    '#halo-gate input{width:100%;font-size:18px;padding:10px 12px;border-radius:8px;border:1px solid #3a3a40;background:#141416;color:#ecebe8;text-align:center;letter-spacing:4px}' +
    '#halo-gate button{margin-top:12px;width:100%;font-family:Oswald,sans-serif;font-size:16px;letter-spacing:1px;padding:10px;border-radius:8px;border:0;background:#A32734;color:#fff;cursor:pointer}' +
    '#halo-gate .err{color:#ff8a95;font-size:13px;min-height:18px;margin-top:8px}';
  document.head.appendChild(css);
  document.documentElement.classList.add('halo-locked');

  function sha256(text) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)).then(function (buf) {
      return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    });
  }

  function mount() {
    var box = document.createElement('div');
    box.id = 'halo-gate';
    box.innerHTML =
      '<form autocomplete="off"><h1>[HALO] AMPS</h1><p>Enter the access code</p>' +
      '<input type="password" inputmode="numeric" aria-label="Access code" autofocus>' +
      '<button type="submit">ENTER</button><div class="err"></div></form>';
    document.body.appendChild(box);
    var form = box.querySelector('form'), input = box.querySelector('input'), err = box.querySelector('.err');
    input.focus();
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      sha256(input.value.trim()).then(function (h) {
        if (h === CODE_HASH) {
          try { localStorage.setItem(KEY, CODE_HASH); } catch (e) {}
          box.remove();
          document.documentElement.classList.remove('halo-locked');
          window.dispatchEvent(new Event('resize'));
        } else {
          err.textContent = 'Wrong code';
          input.select();
        }
      });
    });
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
