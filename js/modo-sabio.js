/* =========================================================
   modo-sabio.js · NYDo Wiki
   1) Sapitos de fondo   2) Aparición   3) Chip activo
   4) Progreso de biomas 5) Videos      6) Cronómetro 6 s
   ========================================================= */
(() => {
    "use strict";
    const $  = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasIO = "IntersectionObserver" in window;

    /* ---------- 1) Sapitos saltando de fondo ---------- */
    const box = $("#frogs");
    if (box && !reduce) {
        const n = innerWidth < 600 ? 3 : 6;
        for (let i = 0; i < n; i++) {
            const f = document.createElement("span");
            f.className = "frog";
            f.textContent = "🐸";
            f.style.left = (Math.random() * 94) + "%";
            f.style.setProperty("--s", (20 + Math.random() * 26) + "px");
            f.style.setProperty("--d", (6 + Math.random() * 6) + "s");
            f.style.setProperty("--l", (-Math.random() * 8) + "s");
            f.style.setProperty("--x", ((Math.random() < .5 ? -1 : 1) * (30 + Math.random() * 70)) + "px");
            box.appendChild(f);
        }
    }

    /* ---------- 2) Aparición ---------- */
    const rev = $$(".reveal");
    if (hasIO && !reduce) {
        const io = new IntersectionObserver((es) => es.forEach((e) => {
            if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        }), { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
        rev.forEach((el) => io.observe(el));
    } else rev.forEach((el) => el.classList.add("in"));

    /* ---------- 3) Chip activo ---------- */
    const chipsBox = $("#chips");
    const chips = $$("a[data-s]", chipsBox);
    const secs = chips.map((c) => document.getElementById(c.dataset.s)).filter(Boolean);

    function marcar(id) {
        chips.forEach((c) => {
            const on = c.dataset.s === id;
            c.classList.toggle("on", on);
            on ? c.setAttribute("aria-current", "true") : c.removeAttribute("aria-current");
            if (on && chipsBox.scrollWidth > chipsBox.clientWidth) {
                chipsBox.scrollTo({ left: c.offsetLeft - (chipsBox.clientWidth - c.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
            }
        });
    }
    if (hasIO && secs.length) {
        const vis = new Map();
        const io2 = new IntersectionObserver((es) => {
            es.forEach((e) => vis.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
            let best = null, max = 0;
            vis.forEach((v, id) => { if (v > max) { max = v; best = id; } });
            if (best) marcar(best);
        }, { rootMargin: "-130px 0px -45% 0px", threshold: [0, .1, .25, .5] });
        secs.forEach((s) => io2.observe(s));
    }

    /* ---------- 4) Progreso de biomas ---------- */
    const KEY = "nydo-modo-sabio-biomas";
    const cajas = $$(".biome input");
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { saved = {}; }
    const guardar = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} };

    function pintar() {
        const h = cajas.filter((c) => c.checked).length;
        $("#done").textContent = h;
        $("#barFill").style.transform = "scaleX(" + (cajas.length ? h / cajas.length : 0) + ")";
    }
    cajas.forEach((c) => {
        c.checked = !!saved[c.dataset.k];
        c.addEventListener("change", () => {
            c.checked ? (saved[c.dataset.k] = 1) : delete saved[c.dataset.k];
            guardar(); pintar();
        });
    });
    const reset = $("#reset");
    if (reset) reset.addEventListener("click", () => {
        if (!cajas.some((c) => c.checked) || !confirm("¿Reiniciar tu progreso?")) return;
        cajas.forEach((c) => { c.checked = false; });
        saved = {}; guardar(); pintar();
    });
    pintar();

    /* ---------- 5) Videos (MP4 propio o YouTube), sin audio ---------- */
    const icono = (cls) => { const i = document.createElement("i"); i.className = cls; return i; };
    const idYT = (u) => { const m = String(u).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/); return m ? m[1] : null; };

    function vacio(slot) {
        const d = document.createElement("div");
        d.className = "vid-empty";
        d.append(icono("fa-solid fa-film"), document.createTextNode("El video estará disponible pronto."));
        slot.replaceChildren(d);
    }

    function cargar(slot, src, titulo) {
        const yt = idYT(src);
        if (yt) {
            const f = document.createElement("iframe");
            f.src = "https://www.youtube-nocookie.com/embed/" + yt + "?autoplay=1&mute=1&loop=1&playlist=" + yt + "&rel=0&playsinline=1";
            f.title = titulo; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
            slot.replaceChildren(f);
            return null;
        }
        const v = document.createElement("video");
        v.muted = v.defaultMuted = v.loop = v.autoplay = v.controls = v.playsInline = true;
        v.volume = 0; v.preload = "metadata";
        v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
        v.setAttribute("controlslist", "nodownload noremoteplayback");
        if (slot.dataset.poster) v.poster = slot.dataset.poster;
        v.addEventListener("volumechange", () => { if (!v.muted || v.volume > 0) { v.muted = true; v.volume = 0; } });
        const s = document.createElement("source");
        s.src = src; s.type = "video/mp4";
        s.addEventListener("error", () => vacio(slot));
        v.appendChild(s);
        slot.replaceChildren(v);
        v.play().catch(() => {});
        return v;
    }

    const slots = $$(".vid");
    slots.forEach((s) => { if (!(s.dataset.video || "").trim()) vacio(s); });
    const pend = slots.filter((s) => (s.dataset.video || "").trim());

    function activar(slot) {
        const v = cargar(slot, slot.dataset.video.trim(), slot.dataset.title || "Video");
        if (!v || !hasIO) return;
        new IntersectionObserver((es) => es.forEach((e) => {
            if (!v.isConnected) return;
            e.isIntersecting ? v.play().catch(() => {}) : v.pause();
        }), { threshold: 0.25 }).observe(slot);
    }
    if (hasIO) {
        const carga = new IntersectionObserver((es) => es.forEach((e) => {
            if (!e.isIntersecting) return;
            carga.unobserve(e.target); activar(e.target);
        }), { rootMargin: "250px 0px" });
        pend.forEach((s) => carga.observe(s));
    } else pend.forEach(activar);

    /* ---------- 6) Cronómetro de contraataque (6 s) ---------- */
    const btn = $("#timerBtn"), out = $("#timerOut"), fill = $("#timerFill");
    if (btn) {
        const caja = btn.closest(".timer");
        let tick = null;
        btn.addEventListener("click", () => {
            clearInterval(tick);
            fill.classList.remove("run");
            fill.style.transition = "none"; void fill.offsetWidth; fill.style.transition = "";
            caja.classList.remove("done");
            const fin = performance.now() + 6000;
            requestAnimationFrame(() => fill.classList.add("run"));
            btn.textContent = "Reiniciar";
            tick = setInterval(() => {
                const r = Math.max(0, fin - performance.now());
                out.textContent = (r / 1000).toFixed(1) + " s";
                if (r <= 0) {
                    clearInterval(tick);
                    caja.classList.add("done");
                    out.textContent = "¡Tiempo!";
                    btn.textContent = "Esquivé";
                }
            }, 100);
        });
    }
})();