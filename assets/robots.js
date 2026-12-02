/* Robots de la portada (index.html).
 * - El de Rentabilidad (rojo) se asoma sobre el formulario: su cabeza llega rodando, sigue con los ojos lo que escribes,
 *   se pone feliz cuando el correo está completo y brinca al enviarlo.
 * - Alrededor del formulario, los 6 agentes chiquitos juegan y hacen su trabajo (como en la plataforma de cursos):
 *   Diseño toma fotos, Contenido escribe, Merca está de cabeza con su megáfono, Nuevos Clientes busca con la lupa,
 *   Almacén empuja una caja y al Estratega se le prende el foco.
 * Todo es dibujo (SVG) y animación CSS: no carga imágenes ni afecta el registro. Con "reducir movimiento" se quedan quietos.
 */
(function () {
  "use strict";
  var OJO = "#ff9900", CARA = "#0f1b2d";

  // Robot chiquito (mismo estilo que la plataforma de cursos): cabeza redonda con visor oscuro, cuerpo cápsula, brazos y piernas delgados.
  // c = color, o = color oscuro, mano = lo que trae en la mano derecha, fuera = cosas alrededor
  function mini(c, o, mano, fuera) {
    return '<svg viewBox="0 0 60 80" aria-hidden="true" focusable="false">'
      + '<ellipse class="mr-sombra" cx="30" cy="76" rx="12" ry="2.6"/>'
      + '<g class="mr-todo">'
      + '<g stroke="' + o + '" stroke-width="4" stroke-linecap="round"><path class="mr-pi" d="M25 58 v12"/><path class="mr-pd" d="M35 58 v12"/></g>'
      + '<g class="mr-bi"><path d="M20 41 l-7 11" stroke="' + o + '" stroke-width="4" stroke-linecap="round"/></g>'
      + '<rect x="19" y="35" width="22" height="25" rx="10" fill="' + c + '"/><rect x="24" y="41" width="12" height="11" rx="5" fill="rgba(255,255,255,.32)"/>'
      + '<g class="mr-cabeza"><rect x="11" y="5" width="38" height="31" rx="15.5" fill="' + c + '"/>'
      + '<rect x="15" y="11" width="30" height="19" rx="9.5" fill="#111827"/>'
      + '<g class="mr-ojos" fill="#fff"><ellipse cx="25" cy="19" rx="2.4" ry="3"/><ellipse cx="35" cy="19" rx="2.4" ry="3"/></g>'
      + '<path d="M26 24.5 q4 3 8 0" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>'
      + '<g class="mr-bd"><path d="M40 41 l7 11" stroke="' + o + '" stroke-width="4" stroke-linecap="round"/>' + (mano || '') + '</g>'
      + '</g>' + (fuera || '') + '</svg>';
  }
  var MINIS = [
    { k: "diseno", c: "#f06bb0", o: "#c2448a", t: "La de Diseño",   // toma fotos
      mano: '<g class="mr-camara"><rect x="43" y="44" width="14" height="10" rx="2" fill="#2b3a55" stroke="#f2f5fa" stroke-width="1.2"/><circle cx="50" cy="49" r="3" fill="#f06bb0" stroke="#f2f5fa" stroke-width="1"/></g>',
      fuera: '<circle class="mr-flash" cx="54" cy="46" r="9" fill="#fff"/>' },
    { k: "contenido", c: "#8b6cf0", o: "#5f45c4", t: "El de Contenido",   // escribe
      mano: '<g><rect x="45" y="40" width="3" height="14" rx="1.5" transform="rotate(25 46 47)" fill="#ffd166"/></g>',
      fuera: '<g class="mr-hoja"><rect x="40" y="58" width="18" height="14" rx="2" fill="#f2f5fa"/><g stroke="#8b6cf0" stroke-width="1.6" stroke-linecap="round"><path class="l1" d="M43 62 h12"/><path class="l2" d="M43 66 h9"/></g></g>' },
    { k: "merca", c: "#ff9900", o: "#c46f00", t: "El de Merca",   // de cabeza, con megáfono
      mano: '<g><path d="M45 50 l10 -5 v12 l-10 -3z" fill="#f2f5fa"/></g>',
      fuera: '<g class="mr-ondas" fill="none" stroke="#ffb347" stroke-width="1.8" stroke-linecap="round"><path class="o1" d="M58 46 q3 4 0 8"/></g>' },
    { k: "clientes", c: "#22c3d6", o: "#138a98", t: "El de Nuevos Clientes",   // busca con la lupa
      mano: '<g class="mr-lupa"><circle cx="51" cy="50" r="5" fill="rgba(255,255,255,.18)" stroke="#f2f5fa" stroke-width="2"/><path d="M47 54 l-3 4" stroke="#f2f5fa" stroke-width="2.4" stroke-linecap="round"/></g>' },
    { k: "almacen", c: "#f5c242", o: "#c9951c", t: "El del Almacén",   // empuja una caja
      mano: '',
      fuera: '' },
    { k: "estratega", c: "#3b82f6", o: "#2563c9", t: "El Estratega",   // se le prende el foco
      mano: '',
      fuera: '<g class="mr-foco"><circle cx="48" cy="6" r="5" fill="#ffd166"/><rect x="45.5" y="10" width="5" height="3" rx="1" fill="#b3bfd2"/></g>' }
  ];
  var CAJA = '<svg class="mr-caja" viewBox="0 0 40 36" aria-hidden="true" focusable="false"><rect x="1" y="3" width="38" height="32" rx="4" fill="#d9b48a"/><rect x="1" y="3" width="38" height="32" rx="4" fill="none" stroke="#b88a5a" stroke-width="1.5"/><rect x="16" y="3" width="8" height="32" fill="#efd6b4"/></svg>';
  var caja = document.querySelector("[data-robot-jefe]");
  var zona = caja && caja.parentNode;   // .ih-form-box
  if (zona) {
    MINIS.forEach(function (m, i) {
      var el = document.createElement("div");
      el.className = "mr mr-" + m.k;
      el.setAttribute("aria-hidden", "true");
      el.style.setProperty("--d", (1.6 + i * 0.25).toFixed(2) + "s");
      var robotHtml = '<div class="mr-in">' + mini(m.c, m.o, m.mano, m.fuera) + '</div>';
      el.innerHTML = m.k === "almacen" ? '<div class="mr-empuja">' + robotHtml + CAJA + '</div>' : robotHtml;
      zona.appendChild(el);
    });
  }
  var escena = zona;
  // En celular no caben todos alrededor del formulario: tres se van a jugar con las letras de arriba.
  // Nuevos Clientes busca con la lupa y Contenido escribe junto al título; el Estratega se sienta en la cápsula de privacidad.
  if (zona) {
    var titulo = document.querySelector(".ih h1"), capsula = document.querySelector(".ih .privado");
    var celular = window.matchMedia("(max-width:767px)");
    var acomodar = function () {
      [["clientes", titulo], ["contenido", titulo], ["estratega", capsula]].forEach(function (x) {
        var el = zona.parentNode.querySelector(".mr-" + x[0]) || (x[1] && x[1].querySelector(".mr-" + x[0]));
        if (!el) return;
        var destino = celular.matches && x[1] ? x[1] : zona;
        if (el.parentNode !== destino) destino.appendChild(el);
      });
    };
    acomodar();
    if (celular.addEventListener) celular.addEventListener("change", acomodar); else if (celular.addListener) celular.addListener(acomodar);
  }

  // ---- El de Rentabilidad, asomado sobre el formulario ----
  var jefe = document.querySelector("[data-robot-jefe]");
  var input = document.getElementById("email-hero");
  if (jefe) {
    var R = "#ff4d5e", RO = "#b81f35";
    jefe.innerHTML = '<div class="rj-rueda"><svg viewBox="0 0 140 96" aria-hidden="true" focusable="false">'
      + '<g class="rj-cabeza">'
      + '<rect x="67" y="0" width="6" height="16" rx="3" fill="' + RO + '"/><circle class="rb-luz" cx="70" cy="6" r="6.5" fill="' + OJO + '"/>'
      + '<rect x="22" y="30" width="12" height="26" rx="6" fill="' + RO + '"/><rect x="106" y="30" width="12" height="26" rx="6" fill="' + RO + '"/>'
      + '<rect x="28" y="14" width="84" height="64" rx="26" fill="' + R + '"/>'
      + '<rect x="38" y="24" width="64" height="44" rx="17" fill="' + CARA + '"/>'
      + '<g class="rj-ojos"><g class="rj-normal"><rect x="53" y="34" width="11" height="16" rx="5.5" fill="' + OJO + '"/><rect x="77" y="34" width="11" height="16" rx="5.5" fill="' + OJO + '"/>'
      + '<circle cx="60" cy="38" r="2.4" fill="#fff" opacity=".85"/><circle cx="84" cy="38" r="2.4" fill="#fff" opacity=".85"/></g>'
      + '<g class="rj-feliz" fill="none" stroke="' + OJO + '" stroke-width="4" stroke-linecap="round"><path d="M52 44 q6 -9 12 0"/><path d="M76 44 q6 -9 12 0"/></g></g>'
      + '<path class="rj-boca" d="M62 57 q8 6 16 0" stroke="' + OJO + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
      + '<text class="rj-signo" x="70" y="62" text-anchor="middle" font-family="Arial" font-weight="800" font-size="12" fill="#ffd166">$</text>'
      + '</g></svg></div>'
      + '<svg class="rj-manos" viewBox="0 0 140 20" aria-hidden="true" focusable="false"><rect x="30" y="4" width="22" height="14" rx="7" fill="' + RO + '"/><rect x="88" y="4" width="22" height="14" rx="7" fill="' + RO + '"/></svg>'
      + '<span class="rj-globo" role="presentation">¡Hola! Escribe tu correo 👇</span>';
    var globo = jefe.querySelector(".rj-globo");
    var decir = function (t) { if (globo.textContent !== t) { globo.textContent = t; globo.classList.remove("rj-pop"); void globo.offsetWidth; globo.classList.add("rj-pop"); } };
    if (input) {
      var valido = function (v) { return /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v); };
      var mirar = function () {   // los ojos siguen lo que escribes, de izquierda a derecha
        var v = input.value, ancho = input.clientWidth || 300;
        var x = Math.min(1, (v.length * 9.5) / ancho) * 2 - 1;   // -1 (izquierda) a 1 (derecha)
        jefe.style.setProperty("--mx", x.toFixed(2));
        jefe.classList.toggle("rj-contento", valido(v.trim()));
        if (valido(v.trim())) decir("¡Listo! Dale al botón 🎉");
        else if (v.length) decir("Te estoy leyendo… 👀");
        else decir("¡Hola! Escribe tu correo 👇");
      };
      input.addEventListener("input", mirar);
      input.addEventListener("focus", function () { jefe.classList.add("rj-atento"); mirar(); });
      input.addEventListener("blur", function () { jefe.classList.remove("rj-atento"); jefe.style.setProperty("--mx", "0"); });
      var form = input.closest("form");
      if (form) form.addEventListener("submit", function () {
        if (!valido(input.value.trim())) return;
        jefe.classList.remove("rj-salta"); void jefe.offsetWidth; jefe.classList.add("rj-salta");
        decir("¡Va a tu correo! 🚀");
      });
    }
  }

  // Pausa las animaciones cuando no se ven (ahorra batería en celular)
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle("rb-pausa", !e.isIntersecting); }); });
    [escena, jefe].forEach(function (el) { if (el) io.observe(el); });
  }
})();
