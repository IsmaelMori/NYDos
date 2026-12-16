/* =========================================================
   clanes.js · NYDo Wiki
   Genera los linajes desde una sola lista de datos y enlaza
   cada naturaleza / Kekkei Genkai / técnica a su página.
   ========================================================= */
(() => {
    "use strict";
    const $ = (s, r = document) => r.querySelector(s);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---- enlaces a otras páginas ---- */
    const N = {
        katon:  { t: "Katon · Fuego",  i: "fa-fire",   c: "#ff6b4a", h: "katon.html" },
        futon:  { t: "Fūton · Viento", i: "fa-wind",   c: "#7fe0a8", h: "futon.html" },
        raiton: { t: "Raiton · Rayo",  i: "fa-bolt",   c: "#ffd23f", h: "raiton.html" },
        doton:  { t: "Doton · Tierra", i: "fa-mountain", c: "#c49a6c", h: "doton.html" },
        suiton: { t: "Suiton · Agua",  i: "fa-droplet", c: "#4aa8ff", h: "suiton.html" }
    };
    const L = (txt, href) => ({ t: txt, h: href });
    const FUIN = "jutsus.html#fuinjutsu", TAI = "jutsus.html#taijutsu";

    const GATES = [["Apertura","Kaimon","Omote Renge (Loto Inicial)"],["Descanso","Kyūmon","Reanimación muscular"],["Vida","Seimon","Ura Renge (Loto Oculto)"],["Dolor","Shōmon","Velocidad de impacto"],["Límite","Tōmon","Fuerza sónica"],["Visión","Keimon","Asajaku (Pavo Real)"],["Miedo","Kyōmon","Hirudora (Tigre del Mediodía)"],["Muerte","Shimon","Sekizō y Yagai (Guy Nocturno)"]];

    const C = [
      { id:"comun", s:"凡", c:"#fb923c", name:"Linaje común (sin clan)", k:"Linaje básico", d:"El linaje de reserva del sistema.", r:"44,44", w:100, ico:"fa-person-running",
        kg:null, nat:[], jut:[], spec:"No tiene una especialización de clan definida.",
        extra:'Es el linaje de reserva del sistema. Los ninjas sin clan compensan con entrenamiento físico: son los únicos capaces de abrir las <a class="cn-a" href="ocho-puertas.html">Ocho Puertas Internas</a> (Hachimon Tonkō).', gates:true, best:"Entrenamiento físico" },
      { id:"uchiha", s:"写", c:"#ef4444", name:"Clan Uchiha", k:"Especialista en combate", d:"Habilidades oculares y combate ofensivo.", r:"3,70", w:8.3, ico:"fa-eye",
        kg:L("Sharingan","dojutsus.html#sharingan"), nat:["katon"], jut:[L("Gran Bola de Fuego (Gōkakyū no Jutsu)","katon.html")],
        spec:"Habilidades oculares y combate ofensivo.", extra:"Cuenta con un sistema de progresión ocular y técnicas relacionadas con el Sharingan.",
        buff:[["fa-khanda","Ataque"],["fa-gauge-high","Velocidad de ataque"]], bt:"Ataque y velocidad de ataque", best:"Combate ocular" },
      { id:"uzumaki", s:"渦", c:"#eab308", name:"Clan Uzumaki", k:"Sellado y control", d:"Técnicas de sellado y control del enemigo.", r:"7,41", w:16.7, ico:"fa-stamp",
        kg:"No tiene uno registrado en este sistema", nat:["futon"], jut:[L("Sellado de cuatro símbolos",FUIN),L("Cadenas de sellado",FUIN)],
        spec:"Técnicas de sellado y control del enemigo.", extra:'Acceso a técnicas de cadenas, una de sus características más importantes. Más sobre sellos en <a class="cn-a" href="'+FUIN+'">Fūinjutsu</a>.', best:"Sellado y control" },
      { id:"hyuga", s:"日", c:"#cbd5e1", name:"Clan Hyūga", k:"Combate cuerpo a cuerpo", d:"Visión ocular y combate Jūken.", r:"3,70", w:8.3, ico:"fa-circle-dot",
        kg:L("Byakugan","dojutsus.html#byakugan"), nat:null, natTxt:"Ninguna registrada como inicial", jut:null, jutTxt:"Ninguno registrado en la lista general del clan",
        spec:"Visión ocular y combate Jūken.", extra:'Sistema de combate propio, con los 64 golpes y control de los puntos de chakra (tenketsu). Mira el <a class="cn-a" href="'+TAI+'">Taijutsu</a>.',
        buff:[["fa-khanda","Ataque"],["fa-person-running","Velocidad"],["fa-shield-halved","Armadura"],["fa-gauge-high","Velocidad de ataque"]], bt:"Ataque, velocidad, armadura y velocidad de ataque", best:"Combate cuerpo a cuerpo" },
      { id:"kaguya", s:"輝", c:"#f43f5e", name:"Clan Kaguya", k:"Combate físico", d:"Manipulación de los huesos.", r:"3,70", w:8.3, ico:"fa-bone",
        kg:L("Shikotsumyaku","kekkei-genkai.html#shikotsumyaku"), nat:null, natTxt:"Ninguna registrada como inicial", jut:null, jutTxt:"Ninguno registrado en la lista general",
        spec:"Manipulación de los huesos.", extra:"Tiene un sistema de bonificaciones propio cuando pertenece a un miniclán de sangre pura.",
        buff:[["fa-khanda","Ataque"],["fa-gauge-high","Velocidad de ataque"]], bt:"Ataque y velocidad de ataque", best:"Combate físico" },
      { id:"yuki", s:"雪", c:"#38bdf8", name:"Clan Yuki", k:"Control elemental", d:"Técnicas de hielo y ataques a distancia.", r:"4,94", w:11.1, ico:"fa-snowflake",
        kg:L("Hyōton · Hielo","kekkei-genkai.html#hyoton"), nat:["suiton","futon"], jut:[L("Agujas de hielo (Ice Senbon)","kekkei-genkai.html#hyoton")],
        spec:"Técnicas de hielo y ataques a distancia.", extra:"Combina dos naturalezas elementales (Agua y Viento) para formar el elemento hielo.", best:"Daño elemental a distancia" },
      { id:"hatake", s:"畑", c:"#8ab4f8", name:"Clan Hatake", k:"Velocidad y ofensiva", d:"Ataques eléctricos y combate ofensivo.", r:"8,64", w:19.4, ico:"fa-bolt",
        kg:"Ninguno registrado", nat:["raiton","doton"], jut:[L("Chidori","raiton.html")],
        spec:"Ataques eléctricos y combate ofensivo.", extra:"Bonificaciones de combate si se cumplen las condiciones de sangre pura y compañeros del mismo clan.",
        buff:[["fa-khanda","Ataque"],["fa-person-running","Bono de velocidad"]], bt:"Ataque y una bonificación de velocidad", best:"Ataques rápidos" },
      { id:"sarutobi", s:"猿", c:"#f97316", name:"Clan Sarutobi", k:"Versatilidad elemental", d:"Ataque y defensa elemental.", r:"9,88", w:22.2, ico:"fa-fire",
        kg:"Ninguno registrado", nat:["katon","doton"], jut:[L("Gran Bola de Fuego","katon.html"),L("Muro de Tierra","doton.html")],
        spec:"Ataque y defensa elemental.", extra:"Permite acceder a dos técnicas de naturaleza diferente.", best:"Versatilidad elemental" },
      { id:"hozuki", s:"鬼", c:"#06b6d4", name:"Clan Hōzuki", k:"Control de agua", d:"Técnicas acuáticas y control del adversario.", r:"7,41", w:16.7, ico:"fa-droplet",
        kg:"Ninguno registrado", nat:["suiton"], jut:[L("Prisión de Agua","suiton.html")],
        spec:"Técnicas acuáticas y control del adversario.", extra:"Tiene acceso a técnicas de agua, pero el archivo de definición no registra una transformación corporal especial como habilidad del clan.", best:"Control acuático" },
      { id:"yotsuki", s:"雷", c:"#facc15", name:"Clan Yotsuki", k:"Velocidad y electricidad", d:"Combate con chakra eléctrico.", r:"6,17", w:13.9, ico:"fa-bolt-lightning",
        kg:"Ninguno registrado", nat:["raiton"], jut:[L("Modo de Chakra de Rayo","raiton.html")],
        spec:"Combate con chakra eléctrico.", extra:"Su sistema de bonificaciones favorece el ataque, la velocidad y la velocidad de ataque.",
        buff:[["fa-khanda","Ataque"],["fa-plus","Bonificaciones adicionales"]], bt:"Ataque y bonificaciones adicionales", best:"Ataques eléctricos" }
    ];

    /* ---- helpers de pintado ---- */
    const ext = '<i class="fa-solid fa-arrow-up-right-from-square cn-ext"></i>';
    const plain = (t) => '<span class="cn-plain">' + t + "</span>";
    const natChip = (k) => { const n = N[k]; return '<a class="cn-chip cn-jelly" href="' + n.h + '" style="--nc:' + n.c + '"><i class="fa-solid ' + n.i + '"></i>' + n.t + ext + "</a>"; };
    const row = (ico, lab, html, wide) => '<div class="cn-row' + (wide ? " wide" : "") + '"><dt><i class="fa-solid ' + ico + '"></i>' + lab + "</dt><dd>" + html + "</dd></div>";

    function clanHTML(c) {
        const kg = !c.kg ? plain("Ninguno")
            : typeof c.kg === "string" ? plain(c.kg)
            : '<a class="cn-chip kg cn-jelly" href="' + c.kg.h + '"><i class="fa-solid fa-eye"></i>' + c.kg.t + ext + "</a>";
        const nat = c.nat && c.nat.length ? c.nat.map(natChip).join("") : plain(c.natTxt || "Ninguna");
        const jut = c.jut && c.jut.length
            ? '<ul class="cn-jut">' + c.jut.map((j) => '<li><a class="cn-a" href="' + j.h + '">' + j.t + "</a></li>").join("") + "</ul>"
            : plain(c.jutTxt || "Ninguno");
        const buff = c.buff ? '<div class="cn-buff">' + c.buff.map((b) => '<span><i class="fa-solid ' + b[0] + '"></i>' + b[1] + "</span>").join("") + "</div>" : "";
        const gates = c.gates
            ? '<div class="cn-gates"><span class="cn-gates-t"><i class="fa-solid fa-door-open"></i>Las Ocho Puertas Internas</span><div>' +
              GATES.map((g, i) => '<a class="cn-gate cn-jelly" href="ocho-puertas.html" title="' + g[2] + '"><b>' + (i + 1) + "</b><span>" + g[0] + "</span><small>" + g[1] + "</small></a>").join("") +
              "</div></div>" : "";

        return '<article class="cn-clan" id="' + c.id + '" style="--c:' + c.c + '">' +
            '<span class="cn-kanji" aria-hidden="true" translate="no">' + c.s + "</span>" +
            '<header class="cn-head"><span class="cn-seal cn-jelly" translate="no">' + c.s + "</span>" +
            '<div><span class="cn-kicker">' + c.k + "</span><h2>" + c.name + "</h2><p>" + c.d + "</p></div>" +
            '<div class="cn-rare"><b>' + c.r + '%</b><small>probabilidad</small><span class="cn-meter"><i style="--w:' + c.w + '%"></i></span></div></header>' +
            '<dl class="cn-plate">' +
            row("fa-dna", "Kekkei Genkai", kg) +
            row("fa-fire-flame-curved", "Naturaleza", nat) +
            row("fa-scroll", "Jutsus desbloqueables", jut) +
            row("fa-star", "Especialidad", c.spec) +
            row("fa-circle-info", "Extra", c.extra, true) +
            (buff ? row("fa-handshake-angle", "Bono de miniclán", buff, true) : "") +
            "</dl>" + gates + "</article>";
    }

    $("#cnClans").innerHTML = C.map(clanHTML).join("");
    document.querySelector(".cn-wrap").classList.add("js-on");

    /* Dock */
    $("#cnDock").innerHTML = C.map((c) =>
        '<a href="#' + c.id + '" data-id="' + c.id + '" class="cn-d cn-jelly" style="--c:' + c.c + '"><i translate="no">' + c.s + "</i><span>" + c.name.replace("Clan ", "").replace("Linaje común (sin clan)", "Común") + "</span></a>").join("");

    /* Bonos */
    $("#cnBuffs").innerHTML = C.filter((c) => c.bt).map((c) =>
        '<a class="cn-trow cn-jelly" href="#' + c.id + '" style="--c:' + c.c + '"><i></i><b>' + c.name.replace("Clan ", "") + "</b><span>" + c.bt + "</span></a>").join("");

    /* Rareza */
    const num = (c) => parseFloat(c.r.replace(",", "."));
    $("#cnRarity").innerHTML = C.slice().sort((a, b) => num(b) - num(a)).map((c) =>
        '<a class="cn-rrow" href="#' + c.id + '" style="--c:' + c.c + '"><span>' + c.name.replace("Clan ", "").replace("Linaje común (sin clan)", "Común") + '</span><span class="cn-meter"><i style="--w:' + c.w + '%"></i></span><b>' + c.r + "%</b></a>").join("");

    /* Mejor clan */
    $("#cnBest").innerHTML = C.filter((c) => c.id !== "comun").map((c) =>
        '<a class="cn-brow cn-jelly" href="#' + c.id + '" style="--c:' + c.c + '"><small>' + c.best + "</small><b><i translate=\"no\">" + c.s + "</i>" + c.name.replace("Clan ", "") + "</b></a>").join("");

    /* Pétalos que caen de fondo */
    const pet = $("#cnPetals");
    if (pet && !reduce) {
        const n = innerWidth < 700 ? 4 : 9;
        for (let i = 0; i < n; i++) {
            const p = document.createElement("i");
            p.style.left = (Math.random() * 100) + "%";
            p.style.setProperty("--s", (8 + Math.random() * 14) + "px");
            p.style.setProperty("--d", (12 + Math.random() * 14) + "s");
            p.style.setProperty("--l", (-Math.random() * 20) + "s");
            p.style.setProperty("--x", ((Math.random() < .5 ? -1 : 1) * (40 + Math.random() * 120)) + "px");
            pet.appendChild(p);
        }
    }

    /* Comando: copiar */
    const copy = $("#cnCopy");
    if (copy) copy.addEventListener("click", () => {
        const t = $("#cnCmd").textContent;
        (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).catch(() => {});
        copy.classList.add("ok");
        copy.firstElementChild.className = "fa-solid fa-check";
        setTimeout(() => { copy.classList.remove("ok"); copy.firstElementChild.className = "fa-regular fa-copy"; }, 1400);
    });

    /* Aparición + clan activo (dock y color de fondo) */
    const dock = $("#cnDock"), bg = $("#cnBg");
    const items = Array.from(dock.querySelectorAll(".cn-d"));
    const clans = Array.from(document.querySelectorAll(".cn-clan"));

    /* Cambio de color de fondo por fundido de dos capas (solo opacidad: no repinta) */
    const tl = Array.from(document.querySelectorAll(".cn-tint"));
    let cur = 0, last = "#e0452f";
    function tinte(color) {
        if (color === last || tl.length < 2) return;
        last = color;
        const nx = tl[1 - cur];
        nx.style.setProperty("--t", color);
        nx.classList.add("on");
        tl[cur].classList.remove("on");
        cur = 1 - cur;
    }

    function activo(id) {
        const c = C.find((x) => x.id === id);
        items.forEach((a) => {
            const on = a.dataset.id === id;
            a.classList.toggle("on", on);
            if (on && dock.scrollWidth > dock.clientWidth)
                dock.scrollTo({ left: a.offsetLeft - (dock.clientWidth - a.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
        });
        if (c) tinte(c.c);
    }

    if ("IntersectionObserver" in window) {
        const ioIn = new IntersectionObserver((es) => es.forEach((e) => {
            if (e.isIntersecting) { e.target.classList.add("in"); ioIn.unobserve(e.target); }
        }), { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });
        document.querySelectorAll(".cn-clan,.cn-sec,.cn-hero-plate,.cn-intro").forEach((el) => ioIn.observe(el));

        const vis = new Map();
        const io = new IntersectionObserver((es) => {
            es.forEach((e) => vis.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
            let best = null, max = 0;
            vis.forEach((v, id) => { if (v > max) { max = v; best = id; } });
            if (best) { dock.classList.add("show"); activo(best); }
            else dock.classList.remove("show");
        }, { rootMargin: "-25% 0px -45% 0px", threshold: [0, .15, .4, .7] });
        clans.forEach((c) => io.observe(c));
    } else {
        document.querySelectorAll(".cn-clan,.cn-sec,.cn-hero-plate,.cn-intro").forEach((el) => el.classList.add("in"));
        dock.classList.add("show");
    }

    /* Enlaces profundos (#uchiha) */
    function irHash() {
        const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (el && el.classList.contains("cn-clan")) el.classList.add("in");
    }
    window.addEventListener("hashchange", irHash);
    irHash();
})();