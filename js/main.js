/* Leesh site — builds the pieces that come from settings.js.
   You shouldn't need to edit this file. */
(function () {
  "use strict";
  var S = window.LEESH || {};
  var links = S.links || {};

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "html") n.innerHTML = attrs[k];
      else if (k.indexOf("on") === 0) n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function fmt(t) {
    if (!isFinite(t) || t < 0) t = 0;
    var m = Math.floor(t / 60), s = Math.floor(t % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  /* ---------- menu (mobile) ---------- */
  var toggle = $(".menu-toggle"), nav = $(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- photo ---------- */
  $all("[data-photo]").forEach(function (img) { if (S.photo) img.src = S.photo; });

  /* ---------- social links ---------- */
  var ICONS = {
    spotify: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.6 14.4a.62.62 0 0 1-.86.2c-2.35-1.43-5.3-1.76-8.79-.96a.62.62 0 1 1-.28-1.21c3.81-.87 7.08-.5 9.72 1.12.3.18.39.56.2.85Zm1.22-2.73a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.17a.78.78 0 1 1-.45-1.49c3.63-1.1 8.15-.57 11.23 1.33.37.22.48.7.26 1.07Zm.1-2.84C14.7 8.92 9.38 8.74 6.3 9.68a.94.94 0 1 1-.54-1.8c3.53-1.07 9.4-.86 13.12 1.34a.94.94 0 0 1-.96 1.61Z"/>',
    instagram: '<path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.8a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm6-8a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM12 3.6c2.7 0 3 0 4.1.06 2.75.12 4.03 1.43 4.15 4.15.05 1.06.06 1.38.06 4.08s0 3.03-.06 4.08c-.12 2.72-1.4 4.03-4.15 4.15-1.06.05-1.38.06-4.1.06s-3.03 0-4.09-.06c-2.76-.12-4.03-1.44-4.15-4.15C3.6 15 3.6 14.7 3.6 12s0-3.02.06-4.08C3.78 5.2 5.06 3.9 7.8 3.78 8.97 3.61 9.29 3.6 12 3.6ZM12 2c-2.72 0-3.06 0-4.12.06C4.24 2.23 2.23 4.24 2.06 7.88 2 8.94 2 9.28 2 12s0 3.06.06 4.12c.17 3.63 2.18 5.65 5.82 5.82C8.94 22 9.28 22 12 22s3.06 0 4.12-.06c3.63-.17 5.65-2.18 5.82-5.82.05-1.06.06-1.4.06-4.12s0-3.06-.06-4.12c-.16-3.63-2.18-5.65-5.82-5.82C15.06 2 14.72 2 12 2Z"/>',
    tiktok: '<path d="M16.6 2h-3.3v13.2a2.86 2.86 0 1 1-2.02-2.73V9.1a6.2 6.2 0 1 0 5.32 6.13V8.6a7.9 7.9 0 0 0 4.4 1.34V6.62A4.43 4.43 0 0 1 16.6 2Z"/>',
    threads: '<path d="M16.9 11.2c-.1-.05-.2-.1-.3-.14-.18-3.2-1.93-5.04-4.87-5.06h-.04c-1.76 0-3.22.75-4.12 2.11l1.62 1.1c.67-1.02 1.73-1.24 2.5-1.24h.03c.97 0 1.7.29 2.17.84.35.4.58.95.7 1.65a12.5 12.5 0 0 0-2.81-.14c-2.83.17-4.65 1.82-4.53 4.1.06 1.16.64 2.15 1.62 2.8.83.55 1.9.82 3.01.76 1.47-.08 2.62-.64 3.42-1.66.61-.78 1-1.78 1.16-3.04.7.42 1.22.98 1.5 1.65.5 1.14.52 3.02-1.01 4.55-1.34 1.34-2.96 1.92-5.4 1.94-2.7-.02-4.75-.89-6.08-2.58-1.25-1.59-1.9-3.88-1.92-6.81.02-2.93.67-5.22 1.92-6.81 1.33-1.7 3.38-2.56 6.08-2.58 2.73.02 4.81.89 6.19 2.6.67.83 1.18 1.88 1.52 3.1l1.9-.5c-.4-1.5-1.04-2.79-1.92-3.87C17.47 2.17 14.9 1.02 11.6 1h-.01C8.29 1.02 5.76 2.18 4.07 4.33 2.56 6.25 1.79 8.92 1.76 12.27v.02c.03 3.35.8 6.02 2.31 7.94 1.69 2.15 4.22 3.31 7.51 3.33h.01c2.93-.02 4.99-.79 6.7-2.49 2.23-2.23 2.16-5.02 1.43-6.73-.53-1.22-1.53-2.22-2.9-2.88h.08Zm-5.06 4.76c-1.23.07-2.5-.48-2.57-1.66-.05-.87.62-1.85 2.65-1.96l.7-.02c.73 0 1.42.07 2.04.2-.23 2.9-1.6 3.37-2.82 3.44Z"/>',
    youtube: '<path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2C.5 9.1.5 12 .5 12s0 2.9.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8ZM9.7 15.5v-7l6 3.5-6 3.5Z"/>',
    email: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 2.2V17h16V7.2l-8 5.3-8-5.3ZM5.6 7 12 11.2 18.4 7H5.6Z"/>'
  };
  var NAMES = { spotify: "Spotify", instagram: "Instagram", tiktok: "TikTok", threads: "Threads", youtube: "YouTube", email: "Email" };

  function socialLink(key, href) {
    var a = el("a", { href: href, class: "social", "aria-label": NAMES[key] });
    if (key !== "email") { a.target = "_blank"; a.rel = "noopener"; }
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[key] + '</svg><span>' + NAMES[key] + '</span>';
    return a;
  }

  /* ---------- the player (lives at the bottom, stays while you browse) ---------- */
  var audio = null, bar = null, currentFile = "", currentTitle = "", rows = [], sleeveCount = 0;

  function buildBar() {
    if (bar) return;
    audio = new Audio();
    audio.preload = "none";
    bar = el("div", { class: "player", role: "region", "aria-label": "music player", hidden: "" });
    bar.innerHTML =
      '<button class="pbtn" type="button" aria-label="play"><span class="ico-play"></span></button>' +
      '<div class="pmeta"><div class="ptitle"></div>' +
      '<div class="ptrack"><span class="ptime">0:00</span>' +
      '<input class="pseek" type="range" min="0" max="100" step="0.1" value="0" aria-label="seek">' +
      '<span class="pdur">0:00</span></div></div>';
    document.body.appendChild(bar);
    var btn = $(".pbtn", bar), seek = $(".pseek", bar);
    btn.addEventListener("click", function () { audio.paused ? audio.play() : audio.pause(); });
    seek.addEventListener("input", function () {
      if (audio.duration) audio.currentTime = (seek.value / 100) * audio.duration;
    });
    audio.addEventListener("timeupdate", function () {
      $(".ptime", bar).textContent = fmt(audio.currentTime);
      if (audio.duration) seek.value = (audio.currentTime / audio.duration) * 100;
      seek.style.setProperty("--p", seek.value + "%");
    });
    audio.addEventListener("loadedmetadata", function () { $(".pdur", bar).textContent = fmt(audio.duration); });
    audio.addEventListener("play", sync);
    audio.addEventListener("play", pauseVideos);
    audio.addEventListener("pause", sync);
    audio.addEventListener("ended", function () {
      var i = -1;
      rows.forEach(function (r, n) { if (r.file === currentFile) i = n; });
      var next = rows.slice(i + 1).filter(function (r) { return r.ready; })[0];
      if (i > -1 && next) start(next); else sync();
    });
    audio.addEventListener("error", function () {
      rows.forEach(function (r) { if (r.file === currentFile) markMissing(r); });
      sync();
    });
  }

  function sync() {
    var playing = audio && !audio.paused;
    if (bar) {
      $(".pbtn", bar).setAttribute("aria-label", playing ? "pause" : "play");
      $(".pbtn span", bar).className = playing ? "ico-pause" : "ico-play";
    }
    rows.forEach(function (r) {
      var on = r.file === currentFile && playing;
      r.node.classList.toggle("is-playing", on);
      r.btn.setAttribute("aria-label", (on ? "pause " : "play ") + r.title);
      $("span", r.btn).className = on ? "ico-pause" : "ico-play";
    });
  }

  function start(r) {
    buildBar();
    if (currentFile !== r.file) {
      currentFile = r.file;
      currentTitle = r.title;
      audio.src = r.file;
      $(".ptitle", bar).textContent = r.title;
      $(".pdur", bar).textContent = "0:00";
    }
    bar.hidden = false;
    document.body.classList.add("has-player");
    var p = audio.play();
    if (p && p.catch) p.catch(function () { sync(); });
  }

  function markMissing(r) {
    r.ready = false;
    r.node.classList.add("is-missing");
    r.btn.disabled = true;
    var note = $(".track-note", r.node);
    if (note) note.textContent = "audio coming soon";
  }

  function trackRow(song, n) {
    var btn = el("button", { class: "tbtn", type: "button", "aria-label": "play " + song.title }, [el("span", { class: "ico-play" })]);
    /* the record sleeve: a square cover with a vinyl peeking out */
    var COLORS = [["#3f1d5a", "#1a0b22"], ["#6e1426", "#2a0a14"], ["#1f3a4a", "#0d1820"], ["#5a3a14", "#21140a"]];
    var pair = COLORS[sleeveCount++ % COLORS.length];
    var sleeve = el("div", { class: "sleeve", "aria-hidden": "true", style: "--c1:" + pair[0] + ";--c2:" + pair[1] }, [
      el("span", { class: "vinyl" }),
      el("span", { class: "cover" }, [el("b", { text: song.title }), el("small", { text: "LEESH" })])
    ]);
    sleeve.addEventListener("click", function () { if (!btn.disabled) btn.click(); });
    var node = el("li", { class: "track" }, [
      sleeve,
      btn,
      el("div", { class: "track-info" }, [
        el("div", { class: "track-title", text: song.title }),
        el("div", { class: "track-note", text: n ? "single · free to stream" : "" })
      ])
    ]);
    var r = { title: song.title, file: song.file, node: node, btn: btn, ready: true };
    btn.addEventListener("click", function () {
      if (currentFile === r.file && audio && !audio.paused) audio.pause(); else start(r);
    });
    rows.push(r);
    // check the file is really there, so empty spots don't look broken
    if (!song.file) markMissing(r);
    else if (location.protocol !== "file:" && window.fetch) {
      fetch(song.file, { method: "HEAD", cache: "no-store" }).then(function (res) { if (!res.ok) markMissing(r); }).catch(function () {});
    }
    return node;
  }

  function ytId(url) {
    if (!url) return "";
    var m = url.match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : "";
  }

  /* ---------- fill in a page from settings.js ---------- */
  function render(root) {
    rows = []; sleeveCount = 0;

    $all("[data-photo]", root).forEach(function (img) { if (S.photo) img.src = S.photo; });

    $all("[data-socials]", root).forEach(function (box) {
      box.innerHTML = "";
      ["spotify", "instagram", "tiktok", "threads", "youtube"].forEach(function (k) {
        if (links[k]) box.appendChild(socialLink(k, links[k]));
      });
      if (box.hasAttribute("data-with-email") && S.email) box.appendChild(socialLink("email", "mailto:" + S.email));
    });
    $all("[data-email]", root).forEach(function (a) { a.href = "mailto:" + S.email; a.textContent = S.email; });
    $all("[data-link]", root).forEach(function (a) {
      var k = a.getAttribute("data-link");
      if (links[k]) a.href = links[k]; else a.hidden = true;
    });
    $all("[data-year]", root).forEach(function (n) { n.textContent = new Date().getFullYear(); });

    /* photo wall on the about page */
    var wallBox = $("[data-photo-wall]", root), wall = $("[data-wall]", root);
    var shots = (S.wall || []).filter(function (w) { return w && w.file; });
    if (wallBox && wall && shots.length) {
      wall.innerHTML = "";
      shots.forEach(function (w, i) {
        var img = el("img", { src: w.file, alt: w.alt || w.caption || "Leesh with a guest", loading: "lazy" });
        var fig = el("figure", { class: "snap", style: "--tilt:" + ((i % 2 ? 1 : -1) * (1.2 + (i % 3) * .7)) + "deg" }, [
          el("button", { type: "button", class: "snap-open", "aria-label": "see this photo bigger" + (w.caption ? ": " + w.caption : "") }, [img]),
          w.caption ? el("figcaption", { text: w.caption }) : null
        ]);
        $(".snap-open", fig).addEventListener("click", function () { openPhoto(w); });
        wall.appendChild(fig);
      });
      wallBox.hidden = false;
    }

    /* songs list on the music page */
    var list = $("[data-singles]", root);
    if (list) {
      (S.singles || []).forEach(function (s) { list.appendChild(trackRow(s, true)); });
      if (!(S.singles || []).length) list.appendChild(el("li", { class: "empty", text: "songs coming soon" }));
    }

    /* newest release on the home page */
    var nr = $("[data-newest]", root);
    if (nr) {
      var song = (S.singles || []).filter(function (s) { return s.title === S.newestRelease; })[0] || (S.singles || [])[0];
      if (song) {
        $(".release-title", nr).textContent = song.title;
        var ul = $(".release-play", nr);
        ul.appendChild(trackRow(song, false));
        $(".track-note", ul).textContent = "tap to listen";
      } else nr.hidden = true;
    }

    /* the EP */
    var ep = S.ep || {};
    $all("[data-ep-title]", root).forEach(function (n) { n.textContent = ep.title || ""; });
    $all("[data-ep-status]", root).forEach(function (n) { n.textContent = ep.status || ""; });
    var tl = $("[data-ep-tracks]", root);
    if (tl) (ep.tracks || []).forEach(function (t, i) {
      tl.appendChild(el("li", { class: t.title ? "" : "tbd" }, [
        el("span", { class: "num", text: String(i + 1).padStart(2, "0") }),
        el("span", { text: t.title || "title coming soon" })
      ]));
    });
    var buy = $("[data-ep-buy]", root);
    if (buy) {
      if (ep.stripeLink) {
        buy.href = ep.stripeLink;
        buy.textContent = "buy the EP" + (ep.price ? " · " + ep.price : "");
        buy.classList.remove("is-disabled");
        buy.removeAttribute("aria-disabled");
      } else {
        buy.removeAttribute("href");
        buy.textContent = "buy the EP · coming soon";
        buy.classList.add("is-disabled");
        buy.setAttribute("aria-disabled", "true");
      }
    }

    /* videos */
    var vg = $("[data-videos]", root);
    if (vg) (S.videos || []).forEach(function (v) {
      var id = ytId(v.url);
      var frame = el("div", { class: "video-frame" });
      if (id) {
        frame.appendChild(el("iframe", {
          onload: listenToVideo,
          src: "https://www.youtube-nocookie.com/embed/" + id + "?enablejsapi=1&rel=0&origin=" + encodeURIComponent(location.origin),
          title: v.title || "Leesh video",
          loading: "lazy",
          allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
          allowfullscreen: ""
        }));
      } else {
        frame.classList.add("is-empty");
        frame.appendChild(el("span", { text: "video coming soon" }));
      }
      vg.appendChild(el("figure", { class: "video" }, [frame, v.title ? el("figcaption", { text: v.title }) : null]));
    });

    sync();
    reveal(root);
  }

  /* ---------- a photo, bigger ---------- */
  function openPhoto(w) {
    var d = el("dialog", { class: "photo-big", "aria-label": w.caption || "photo" }, [
      el("img", { src: w.file, alt: w.alt || w.caption || "Leesh with a guest" }),
      w.caption ? el("p", { text: w.caption }) : null,
      el("button", { type: "button", class: "btn ghost", text: "close" })
    ]);
    document.body.appendChild(d);
    var shut = function () { d.close(); };
    $("button", d).addEventListener("click", shut);
    d.addEventListener("click", function (e) { if (e.target === d) shut(); });
    d.addEventListener("close", function () { d.remove(); });
    if (d.showModal) d.showModal(); else d.setAttribute("open", "");
  }

  /* ---------- things drift up into place as you scroll ---------- */
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var io = (!calm && "IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -5% 0px", threshold: 0.06 }) : null;
  function reveal(root) {
    if (!io) return;
    document.documentElement.classList.add("rv");
    var list = $all("main .wrap > *, main .tracks > li, main .hero-name > *, main .release > *", root.tagName === "MAIN" ? root.parentNode : root);
    list.forEach(function (n) {
      if (n.classList.contains("reveal")) return;
      n.classList.add("reveal");
      n.style.transitionDelay = (Array.prototype.indexOf.call(n.parentNode.children, n) % 4) * 90 + "ms";
      io.observe(n);
    });
  }

  /* ---------- slow gold specks floating over the page ---------- */
  if (!calm && window.requestAnimationFrame) {
    var cv = document.createElement("canvas"); cv.id = "sparkle"; cv.setAttribute("aria-hidden", "true"); document.body.appendChild(cv);
    var cx = cv.getContext("2d"), W = 0, H = 0, dots = [];
    var make = function () { return { x: Math.random() * W, y: Math.random() * H, r: .6 + Math.random() * 1.7, vy: .08 + Math.random() * .22, sw: Math.random() * 6.28, tw: Math.random() * 6.28 }; };
    var size = function () {
      var dpr = Math.min(window.devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = []; for (var i = 0, n = W < 700 ? 16 : 30; i < n; i++) dots.push(make());
    };
    size(); window.addEventListener("resize", size);
    (function frame() {
      cx.clearRect(0, 0, W, H);
      dots.forEach(function (d) {
        d.y -= d.vy; d.sw += .01; d.tw += .03;
        if (d.y < -10) { d.y = H + 10; d.x = Math.random() * W; }
        var x = d.x + Math.sin(d.sw) * 14, a = .25 + .45 * (0.5 + 0.5 * Math.sin(d.tw));
        var g = cx.createRadialGradient(x, d.y, 0, x, d.y, d.r * 4);
        g.addColorStop(0, "rgba(236,213,159," + a + ")"); g.addColorStop(.35, "rgba(201,164,94," + (a * .5) + ")"); g.addColorStop(1, "rgba(201,164,94,0)");
        cx.fillStyle = g; cx.beginPath(); cx.arc(x, d.y, d.r * 4, 0, 6.283); cx.fill();
      });
      requestAnimationFrame(frame);
    })();
  }

  /* ---------- song and videos take turns ----------
     When a YouTube video starts, the song pauses.
     When the song starts, any playing video pauses.                    */
  function listenToVideo(e) {
    var f = e.target;
    function hello() {
      try { f.contentWindow.postMessage(JSON.stringify({ event: "listening", id: "leesh", channel: "widget" }), "*"); } catch (err) {}
    }
    hello(); setTimeout(hello, 1000); setTimeout(hello, 3000);
  }
  window.addEventListener("message", function (e) {
    if (!/^https:\/\/(www\.)?youtube(-nocookie)?\.com$/.test(e.origin)) return;
    var d = e.data;
    if (typeof d === "string") { try { d = JSON.parse(d); } catch (err) { return; } }
    if (!d) return;
    var state = d.event === "onStateChange" ? d.info : (d.event === "infoDelivery" && d.info ? d.info.playerState : null);
    if ((state === 1 || state === 3) && audio && !audio.paused) audio.pause();   // 1 = playing, 3 = buffering
  });
  function pauseVideos() {
    $all(".video-frame iframe").forEach(function (f) {
      try { f.contentWindow.postMessage(JSON.stringify({ event: "command", func: "pauseVideo", args: [] }), "*"); } catch (err) {}
    });
  }

  render(document);

  /* ---------- keep the music playing between pages ----------
     Links inside the site swap just the middle of the page instead of
     loading a whole new page, so the player at the bottom never stops.
     If anything goes wrong, the link just opens the normal way.        */
  var supported = window.fetch && window.history && history.pushState && window.DOMParser && location.protocol !== "file:";

  function sameSitePage(a) {
    if (!a || a.target === "_blank" || a.hasAttribute("download")) return false;
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#" || /^(mailto:|tel:)/.test(href)) return false;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return false;
    var here = location.pathname.replace(/[^/]*$/, "");
    if (url.pathname.indexOf(here) !== 0) return false;          // stay inside this site's folder
    if (!/(\/|\.html)$/.test(url.pathname)) return false;       // only pages, not files
    if (/ep-download/.test(url.pathname)) return false;         // download page always opens fully
    return url;
  }

  function closeMenu() {
    if (nav) nav.classList.remove("open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  function setCurrentNav(url) {
    var file = url.pathname.split("/").pop() || "index.html";
    $all(".site-nav a").forEach(function (a) {
      var h = a.getAttribute("href");
      if (h === file) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  function go(url, push) {
    var target = url.href;
    fetch(url.pathname + url.search, { cache: "no-cache" }).then(function (res) {
      if (!res.ok) throw new Error("bad");
      return res.text();
    }).then(function (html) {
      var doc = new DOMParser().parseFromString(html, "text/html");
      var newMain = doc.querySelector("main"), oldMain = $("main");
      if (!newMain || !oldMain) throw new Error("no main");
      oldMain.replaceWith(newMain);
      document.title = doc.title;
      if (push) history.pushState({}, "", target);
      setCurrentNav(url);
      closeMenu();
      render(newMain);
      var spot = url.hash && document.getElementById(url.hash.slice(1));
      if (spot) spot.scrollIntoView(); else window.scrollTo(0, 0);
    }).catch(function () { location.href = target; });
  }

  if (supported) {
    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest && e.target.closest("a");
      var url = sameSitePage(a);
      if (!url) return;
      e.preventDefault();
      if (url.pathname === location.pathname && url.search === location.search) {
        closeMenu();
        var spot = url.hash && document.getElementById(url.hash.slice(1));
        if (spot) { history.pushState({}, "", url.href); spot.scrollIntoView(); } else window.scrollTo(0, 0);
        return;
      }
      go(url, true);
    });
    window.addEventListener("popstate", function () { go(new URL(location.href), false); });
  }
})();
