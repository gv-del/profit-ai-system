/* Robots de la portada (index.html).
 * - El de Rentabilidad (rojo) se asoma sobre el formulario: su cabeza llega rodando, sigue con los ojos lo que escribes,
 *   se pone feliz cuando el correo está completo y brinca al enviarlo.
 * - Abajo del formulario, los 6 agentes caen y hacen su trabajo (cada uno con su color y su herramienta).
 * Todo es dibujo (SVG) y animación CSS: no carga imágenes ni afecta el registro. Con "reducir movimiento" se quedan quietos.
 */
(function () {
  "use strict";
  var OJO = "#ff9900", CARA = "#0f1b2d";

  // Robot base. c = color, o = color oscuro, extra = lo que lleva en la mano derecha, pecho = dibujo de su pantalla
  function robot(c, o, extra, pecho, delante) {
    return '<svg viewBox="0 0 120 132" aria-hidden="true" focusable="false">'
      + '<ellipse class="rb-sombra" cx="60" cy="126" rx="30" ry="4.5"/>'
      + '<g class="rb-todo">'
      + '<g class="rb-piernas"><rect class="rb-pi" x="44" y="108" width="11" height="14" rx="5" fill="' + o + '"/><rect class="rb-pd" x="65" y="108" width="11" height="14" rx="5" fill="' + o + '"/></g>'
      + '<g class="rb-bi"><rect x="23" y="78" width="11" height="28" rx="5.5" fill="' + o + '"/></g>'
      + '<rect x="35" y="74" width="50" height="40" rx="15" fill="' + c + '"/>'
      + '<rect x="45" y="82" width="30" height="20" rx="6" fill="' + CARA + '"/>' + (pecho || "")
      + '<g class="rb-cabeza">'
      + '<rect x="57" y="8" width="6" height="16" rx="3" fill="' + o + '"/><circle class="rb-luz" cx="60" cy="8" r="6" fill="' + OJO + '"/>'
      + '<rect x="21" y="34" width="10" height="20" rx="5" fill="' + o + '"/><rect x="89" y="34" width="10" height="20" rx="5" fill="' + o + '"/>'
      + '<rect x="27" y="21" width="66" height="50" rx="19" fill="' + c + '"/>'
      + '<rect x="35" y="29" width="50" height="34" rx="13" fill="' + CARA + '"/>'
      + '<g class="rb-ojos"><rect x="46" y="37" width="9" height="13" rx="4.5" fill="' + OJO + '"/><rect x="65" y="37" width="9" height="13" rx="4.5" fill="' + OJO + '"/></g>'
      + '<path d="M53 55 q7 5 14 0" stroke="' + OJO + '" stroke-width="3" fill="none" stroke-linecap="round"/>'
      + '</g>'
      + '<g class="rb-bd"><rect x="86" y="78" width="11" height="28" rx="5.5" fill="' + o + '"/>' + (extra || "") + '</g>'
      + (delante || "")
      + '</g></svg>';
  }
  var barras = function (col) { return '<rect x="50" y="93" width="5" height="5" rx="1" fill="' + col + '"/><rect x="57.5" y="89" width="5" height="9" rx="1" fill="' + col + '"/><rect x="65" y="85" width="5" height="13" rx="1" fill="' + col + '"/>'; };

  var AGENTES = [
    { k: "merca", n: "El de Merca", r: "PPC", c: "#ff9900", o: "#c46f00",
      extra: '<g class="rb-herr"><path d="M92 88 l20 -10 v22 l-20 -6 z" fill="#f2f5fa"/><rect x="88" y="86" width="7" height="10" rx="2" fill="#b3bfd2"/>'
        + '<g class="rb-ondas" fill="none" stroke="#ffb347" stroke-width="2.5" stroke-linecap="round"><path class="o1" d="M116 82 q5 7 0 14"/><path class="o2" d="M121 78 q8 11 0 22"/></g></g>',
      pecho: '<text x="60" y="97" text-anchor="middle" font-family="Arial" font-weight="800" font-size="11" fill="#ffb347">AD</text>' },
    { k: "clientes", n: "El de Nuevos Clientes", r: "Keywords", c: "#22c3d6", o: "#138a98",
      extra: '<g class="rb-herr"><circle cx="104" cy="74" r="10" fill="rgba(255,255,255,.15)" stroke="#f2f5fa" stroke-width="4"/><rect x="95" y="83" width="5" height="14" rx="2.5" transform="rotate(35 97 90)" fill="#f2f5fa"/></g>'
        + '<g class="rb-chispa" fill="#ffd166"><path d="M110 52 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/></g>',
      pecho: '<circle cx="58" cy="91" r="5" fill="none" stroke="#7ee6f2" stroke-width="2"/><path d="M62 95 l5 4" stroke="#7ee6f2" stroke-width="2.5" stroke-linecap="round"/>' },
    { k: "estratega", n: "El Estratega", r: "Campañas nuevas", c: "#9b7bf5", o: "#6b4fd0",
      extra: '<g class="rb-herr"><rect x="95" y="70" width="4" height="12" rx="2" fill="#f2f5fa"/></g>',
      pecho: '<path d="M50 98 l8 -6 5 3 8 -9" stroke="#c9b8ff" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M67 86 h4 v4" stroke="#c9b8ff" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
      delante: '<g class="rb-foco"><circle cx="100" cy="16" r="9" fill="#ffd166"/><rect x="96" y="24" width="8" height="5" rx="1.5" fill="#b3bfd2"/><g stroke="#ffd166" stroke-width="2" stroke-linecap="round"><path d="M100 2 v-0"/><path d="M86 10 l-3 -2"/><path d="M114 10 l3 -2"/></g></g>' },
    { k: "contenido", n: "El de Contenido", r: "Listings", c: "#4f9cf7", o: "#2a6fd0",
      extra: '<g class="rb-herr"><rect x="94" y="62" width="5" height="22" rx="2" transform="rotate(25 96 73)" fill="#ffd166"/><path d="M99 82 l-3 6 6 -3z" fill="#f2f5fa"/></g>',
      pecho: '<g stroke="#a9cdfb" stroke-width="2" stroke-linecap="round"><path d="M50 88 h20"/><path d="M50 93 h14"/><path d="M50 98 h17"/></g>',
      delante: '<g class="rb-hoja"><rect x="86" y="100" width="30" height="24" rx="3" fill="#f2f5fa"/><g stroke="#4f9cf7" stroke-width="2.5" stroke-linecap="round"><path class="l1" d="M91 107 h20"/><path class="l2" d="M91 113 h16"/><path class="l3" d="M91 119 h18"/></g></g>' },
    { k: "diseno", n: "La de Diseño", r: "Imágenes y A+", c: "#f06bb0", o: "#c2448a",
      extra: '',
      pecho: '<rect x="51" y="86" width="18" height="12" rx="2" fill="none" stroke="#f9b6d8" stroke-width="2"/><path d="M53 96 l5 -5 4 3 5 -4" stroke="#f9b6d8" stroke-width="2" fill="none" stroke-linejoin="round"/>',
      delante: '<g class="rb-camara"><rect x="38" y="40" width="44" height="28" rx="6" fill="#2b3a55" stroke="#f2f5fa" stroke-width="2"/><rect x="44" y="35" width="12" height="7" rx="2" fill="#2b3a55" stroke="#f2f5fa" stroke-width="2"/>'
        + '<circle cx="60" cy="54" r="9" fill="#0f1b2d" stroke="#f2f5fa" stroke-width="2.5"/><circle cx="60" cy="54" r="4" fill="#f06bb0"/><circle class="rb-flash" cx="74" cy="44" r="3.5" fill="#fff"/></g>'
        + '<g class="rb-destello"><circle cx="74" cy="44" r="22" fill="rgba(255,255,255,.9)"/></g>'
        + '<g class="rb-foto"><rect x="88" y="58" width="22" height="26" rx="2" fill="#f2f5fa"/><rect x="91" y="61" width="16" height="15" fill="#f06bb0"/><circle cx="99" cy="67" r="3" fill="#ffd166"/></g>' },
    { k: "almacen", n: "El del Almacén", r: "Inventario", c: "#2fc98a", o: "#1b9566",
      extra: '',
      pecho: '<rect x="53" y="86" width="14" height="12" rx="1.5" fill="none" stroke="#9eeccb" stroke-width="2"/><path d="M53 90 h14 M60 86 v4" stroke="#9eeccb" stroke-width="2"/>',
      delante: '<g class="rb-caja"><rect x="36" y="80" width="48" height="34" rx="3" fill="#c98b4a" stroke="#8a5a2b" stroke-width="2"/><path d="M36 92 h48" stroke="#8a5a2b" stroke-width="2"/><rect x="54" y="80" width="12" height="12" fill="#e6b77e"/><text x="60" y="108" text-anchor="middle" font-family="Arial" font-weight="800" font-size="10" fill="#8a5a2b">FBA</text></g>' }
  ];

  // ---- Los 6 agentes abajo del formulario ----
  var escena = document.querySelector("[data-robots-escena]");
  if (escena) {
    escena.innerHTML = AGENTES.map(function (a, i) {
      return '<figure class="rb-agente rb-' + a.k + '" style="--d:' + (0.35 + i * 0.16).toFixed(2) + 's">'
        + '<div class="rb-caer">' + robot(a.c, a.o, a.extra, a.pecho, a.delante) + '</div>'
        + '<figcaption><b style="color:' + a.c + '">' + a.n + '</b><span>' + a.r + '</span></figcaption></figure>';
    }).join("");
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
