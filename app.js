/* ============================================================
   app.js — Sitenin çizim ve çalışma mantığı
   Bu dosyayı değiştirmene gerek yok.
   ============================================================ */
(function () {
  "use strict";

  var D = window.SITE;
  var ICONS = window.SITE_ICONS || {};
  var $ = function (s) { return document.querySelector(s); };

  /* ---------- Tema renkleri ---------- */
  if (D.theme) {
    var r = document.documentElement.style;
    if (D.theme.accent)  r.setProperty("--accent",  D.theme.accent);
    if (D.theme.accent2) r.setProperty("--accent2", D.theme.accent2);
  }

  /* ---------- Yardımcılar ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function iconSvg(name) {
    var ic = ICONS[name] || ICONS.link;
    if (!ic) return "";
    return '<svg viewBox="0 0 ' + (ic.box || 24) + ' ' + (ic.box || 24) +
           '" aria-hidden="true"><path d="' + ic.d + '"/></svg>';
  }

  /* Blog için tam URL al (http yoksa ekle) */
  function absUrl(u) {
    if (!u) return "";
    if (/^(https?:)?\/\//i.test(u) || u.indexOf("mailto:") === 0) return u;
    if (u.indexOf("www.") === 0) return "https://" + u;
    return "https://" + u;
  }

  /* YouTube oynatma listesinden embed adresi */
  function ytEmbed(listId) {
    if (!listId) return "";
    if (/^(PL|UU|OL|RD|FL)/.test(listId)) {
      return "https://www.youtube.com/embed/videoseries?list=" + encodeURIComponent(listId);
    }
    return "https://www.youtube.com/embed/" + encodeURIComponent(listId);
  }

  /* Tarih → "12 Kasım 2026" */
  function trDate(d) {
    try {
      return d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
    } catch (e) { return d.toISOString().slice(0, 10); }
  }

  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  /* ============================================================
     HERO
     ============================================================ */
  function renderHero() {
    var p = D.profile || {};

    document.title = D.docTitle || (p.name || "Kişisel Sayfa") + (p.title ? " — " + p.title : "");

    $("#name").textContent = p.name || "";

    var av = $("#avatar");
    av.src = p.avatar || "";
    av.alt = (p.name || "") + " profil fotoğrafı";
    av.onerror = function () { av.style.display = "none"; };

    var t = $("#title");
    if (p.title && p.title.trim()) { t.textContent = p.title; t.hidden = false; }

    var b = $("#bio");
    if (p.bio && p.bio.trim()) { b.textContent = p.bio; b.hidden = false; }

    /* Rozetler */
    var hs = D.highlights || [];
    if (hs.length) {
      var wrap = $("#highlights");
      wrap.hidden = false;
      wrap.innerHTML = hs
        .filter(function (h) { return h && h.text; })
        .map(function (h) { return '<span class="chip">' + esc(h.text) + "</span>"; })
        .join("");
    }

    /* Birincil düğme: e-posta varsa o, yoksa blog */
    var cta = $("#primaryCta");
    if (p.email) {
      cta.href = "mailto:" + p.email;
      cta.textContent = "İletişime Geç";
    } else {
      cta.href = "https://gokhanuzen.blogspot.com";
      cta.textContent = "Bloga Git";
    }

    /* Alt bilgi */
    var f = D.footer || {};
    $("#footerText").textContent = p.name ? "© " + new Date().getFullYear() + " " + p.name + ". " + (f.text || "") : (f.text || "");
    $("#footerNote").textContent = f.note || "";
  }

  /* ============================================================
     BAĞLANTILAR
     ============================================================ */
  function renderLinks() {
    var main = $("#main");
    var groups = D.groups || [];
    var links = D.links || [];
    var pages = D.pages || [];
    var html = "";

    groups.forEach(function (g) {
      var items = links.filter(function (l) { return l.group === g.id && l.url && l.label; });

      /* Bu bölüme ait sayfa kartları */
      var pageItems = pages.filter(function (p) {
        if (!p || !p.slug || !p.title) return false;
        if (p.showHome === false) return false;
        return p.group === g.id || (!p.group && g.id === groups[0].id);
      });

      if (!items.length && !pageItems.length) return;

      html += '<section class="group reveal">';
      html += '<div class="group-head">' +
                '<h2 class="group-title">' + esc(g.title) + "</h2>" +
                (g.subtitle ? '<span class="group-sub">' + esc(g.subtitle) + "</span>" : "") +
              "</div>";
      html += '<div class="group-line"></div>';
      html += '<div class="cards">';

      items.forEach(function (l) {
        var color = l.color || "var(--accent)";
        html += '<a class="card" href="' + esc(absUrl(l.url)) + '" target="_blank" rel="noopener noreferrer" ' +
                'style="--brand:' + esc(color) + '">' +
                  '<span class="card-icon">' + iconSvg(l.icon) + "</span>" +
                  '<span class="card-body">' +
                    '<span class="card-label">' + esc(l.label) + "</span>" +
                    (l.note ? '<span class="card-note">' + esc(l.note) + "</span>" : "") +
                  "</span>" +
                  '<span class="card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span>' +
                "</a>";
      });

      /* Sayfa kartları — aynı sekmede açılır */
      pageItems.forEach(function (p) {
        var color = p.color || "var(--accent2)";
        html += '<a class="card" href="page.html?p=' + encodeURIComponent(p.slug) + '" ' +
                'style="--brand:' + esc(color) + '">' +
                  '<span class="card-icon">' + iconSvg(p.icon || "file") + "</span>" +
                  '<span class="card-body">' +
                    '<span class="card-label">' + esc(p.title) + "</span>" +
                    (p.desc ? '<span class="card-note">' + esc(p.desc) + "</span>" : "") +
                  "</span>" +
                  '<span class="card-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span>' +
                "</a>";
      });

      html += "</div></section>";
    });

    main.innerHTML = html;
  }

  /* ============================================================
     YOUTUBE
     ============================================================ */
  function renderYoutube() {
    var yt = D.youtube;
    if (!yt || !yt.enabled || !yt.playlist) return;

    var url = ytEmbed(yt.playlist);
    var sec = document.createElement("section");
    sec.className = "group reveal";
    sec.innerHTML =
      '<div class="group-head">' +
        '<h2 class="group-title">Videolar</h2>' +
        '<span class="group-sub">YouTube kanalımdan</span>' +
      "</div>" +
      '<div class="group-line"></div>' +
      '<div class="video-frame">' +
        '<iframe src="' + esc(url) + '" title="YouTube videoları" ' +
        'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" ' +
        'allowfullscreen loading="lazy"></iframe>' +
      "</div>";
    $("#main").appendChild(sec);
  }

  /* ============================================================
     BLOG SON YAZILAR  (JSONP — CORS sorunu olmadan)
     ============================================================ */
  function renderBlog() {
    var bl = D.blog;
    if (!bl || !bl.enabled || !bl.feed) return;

    var sec = document.createElement("section");
    sec.className = "group reveal";
    sec.innerHTML =
      '<div class="group-head">' +
        '<h2 class="group-title">Blog</h2>' +
        '<span class="group-sub">Son yazılarım</span>' +
      "</div>" +
      '<div class="group-line"></div>' +
      '<div class="blog-list" id="blogList"><div class="empty">Yazılar yükleniyor…</div></div>';
    $("#main").appendChild(sec);

    var cbName = "__blogcb_" + Date.now();
    var count = Math.min(bl.count || 6, 25);
    var sep = bl.feed.indexOf("?") > -1 ? "&" : "?";

    window[cbName] = function (data) {
      try {
        var entries = (data.feed && data.feed.entry) || [];
        var list = $("#blogList");
        if (!list) return;

        if (!entries.length) {
          list.innerHTML = '<div class="empty">Henüz yazı yok.</div>';
          return;
        }

        list.innerHTML = entries.slice(0, count).map(function (e) {
          var link = "";
          (e.link || []).forEach(function (l) { if (l.rel === "alternate") link = l.href; });
          var title = (e.title && e.title.$t) || "Başlıksız";
          var date  = e.published && e.published.$t ? new Date(e.published.$t) : null;
          var media = (e.media$thumbnail && e.media$thumbnail.url) || "";

          return '<a class="post" href="' + esc(link) + '" target="_blank" rel="noopener noreferrer">' +
                   '<div class="post-title">' + esc(title) + "</div>" +
                   (date ? '<div class="post-meta">' + trDate(date) + "</div>" : "") +
                 "</a>";
        }).join("");
      } catch (err) {
        var l = document.getElementById("blogList");
        if (l) l.innerHTML = '<div class="empty">Yazılar getirilemedi.</div>';
      }
      cleanup();
    };

    var s = document.createElement("script");
    s.src = bl.feed + sep + "alt=json&max-results=" + count + "&callback=" + cbName;
    s.onerror = function () {
      var l = document.getElementById("blogList");
      if (l) l.innerHTML = '<div class="empty">Blog yüklenemedi. <a href="' + esc(absUrl(bl.feed.replace(/\/feeds\/.*$/, ""))) + '" target="_blank" rel="noopener">Bloga git →</a></div>';
      cleanup();
    };
    document.head.appendChild(s);

    function cleanup() {
      delete window[cbName];
      if (s.parentNode) s.parentNode.removeChild(s);
    }
  }

  /* ============================================================
     PAYLAŞ
     ============================================================ */
  function initShare() {
    $("#shareBtn").addEventListener("click", function () {
      var data = {
        title: document.title,
        text: (D.profile && D.profile.name) ? D.profile.name + " — kişisel sayfa" : "Kişisel sayfa",
        url: location.href
      };

      if (navigator.share) {
        navigator.share(data).catch(function () {});
        return;
      }
      navigator.clipboard.writeText(location.href).then(function () {
        toast("Bağlantı kopyalandı ✓");
      }).catch(function () {
        toast(location.href);
      });
    });
  }

  /* ============================================================
     DÜZENLEME KISAYOLU
     ============================================================ */
  function initEdit() {
    var fab = $("#editFab");

    /* ?edit ile gelindiyse veya daha önce düzenlendiyse düğmeyi göster */
    var wanted = /[?&]edit\b/.test(location.search) || localStorage.getItem("gu_owner") === "1";
    if (wanted) fab.hidden = false;

    /* "e" tuşu (form alanındayken çalışmaz) */
    document.addEventListener("keydown", function (ev) {
      if (ev.key !== "e" && ev.key !== "E") return;
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var tag = (ev.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      localStorage.setItem("gu_owner", "1");
      location.href = "admin.html";
    });

    fab.addEventListener("click", function () {
      localStorage.setItem("gu_owner", "1");
      location.href = "admin.html";
    });
  }

  /* ============================================================
     GÖRÜNÜRLİK ANİMASYONU
     ============================================================ */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: .08, rootMargin: "0px 0px -40px 0px" });

    els.forEach(function (el) { io.observe(el); });
  }

  /* ============================================================
     BAŞLAT
     ============================================================ */
  function start() {
    if (!D) { document.body.innerHTML = '<p style="padding:40px;text-align:center">İçerik dosyası bulunamadı.</p>'; return; }
    renderHero();
    renderLinks();
    renderYoutube();
    renderBlog();
    initShare();
    initEdit();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
