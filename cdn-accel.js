/* ==========================================================================
   Hybrid EdgeOne CDN Media Accelerator + WeChat Stale-HTML Cache Buster
   - Build version: 20261225c
   - On github.io (WeChat zero-ICP-popup entry), rewrites embedded media
     subresources (images, tactile icons, posters, MP4 videos) to Tencent Cloud
     EdgeOne (`https://lizhaojin.site/assets/...`) for ~0.3–0.4s domestic load
     without VPN.
   - Keeps top-level `.pdf` navigations same-origin so tapping Resume PDF inside
     WeChat never triggers an ICP interstitial.
   - Capture-phase error listener automatically falls back to `./assets/...` if
     any single CDN media request ever fails.
   ========================================================================== */
(function () {
  var BUILD_VER = "20261225d";
  window.__BUILD_VER = BUILD_VER;

  var CDN_ORIGIN = "https://lizhaojin.site";
  var host = (window.location && window.location.hostname) || "";
  var search = (window.location && window.location.search) || "";
  var params = null;
  var forceMode = "";
  try {
    params = new URLSearchParams(search);
    forceMode = params.get("cdn") || "";
  } catch (_) {}

  var USE_EDGEONE_CDN =
    forceMode !== "off" &&
    (forceMode === "edgeone" || /\.github\.io$/i.test(host));

  var MEDIA_RE = /^assets\/.+\.(?:webp|png|jpe?g|svg|gif|mp4|webm)(?:\?.*)?$/i;

  function assetUrl(path) {
    if (!USE_EDGEONE_CDN || typeof path !== "string") return path;
    if (MEDIA_RE.test(path)) {
      return CDN_ORIGIN + "/" + path;
    }
    return path;
  }

  window.__USE_EDGEONE_CDN = USE_EDGEONE_CDN;
  window.__assetUrl = assetUrl;

  function rewriteDataNode(node) {
    if (!node) return node;
    if (typeof node === "string") {
      return assetUrl(node);
    }
    if (Array.isArray(node)) {
      for (var i = 0; i < node.length; i++) {
        node[i] = rewriteDataNode(node[i]);
      }
      return node;
    }
    if (typeof node === "object") {
      var keys = Object.keys(node);
      for (var k = 0; k < keys.length; k++) {
        var key = keys[k];
        node[key] = rewriteDataNode(node[key]);
      }
      return node;
    }
    return node;
  }

  if (USE_EDGEONE_CDN) {
    if (window.PORTFOLIO_DATA) {
      rewriteDataNode(window.PORTFOLIO_DATA);
    }

    var bannerStyle = document.createElement("style");
    bannerStyle.id = "edgeone-banner-cdn";
    bannerStyle.textContent =
      '.m-home-banner{background-image:linear-gradient(180deg,rgba(15,20,30,0.56) 0%,rgba(22,28,40,0.25) 55%,rgba(29,36,50,0.65) 100%),url("' +
      CDN_ORIGIN +
      '/assets/m-hero-banner.webp") !important;}';
    (document.head || document.documentElement).appendChild(bannerStyle);

    var probe = new Image();
    probe.onerror = function () {
      if (bannerStyle.parentNode) bannerStyle.parentNode.removeChild(bannerStyle);
    };
    probe.src = CDN_ORIGIN + "/assets/m-hero-banner.webp";

    var imgs = document.querySelectorAll('img[src^="assets/"]');
    for (var j = 0; j < imgs.length; j++) {
      var rawSrc = imgs[j].getAttribute("src");
      var nextSrc = assetUrl(rawSrc);
      if (nextSrc !== rawSrc) {
        imgs[j].setAttribute("data-local-src", rawSrc);
        imgs[j].setAttribute("src", nextSrc);
      }
    }

    window.addEventListener(
      "error",
      function (ev) {
        var el = ev && ev.target;
        if (!el || !el.tagName || !el.getAttribute) return;
        var tag = el.tagName.toUpperCase();
        if (tag !== "IMG" && tag !== "VIDEO" && tag !== "SOURCE") return;
        if (el.getAttribute("data-cdn-fallback") === "1") return;

        var prefix = CDN_ORIGIN + "/assets/";
        var attrSrc = el.getAttribute("src") || "";
        if (attrSrc.indexOf(prefix) === 0) {
          el.setAttribute("data-cdn-fallback", "1");
          el.setAttribute("src", "assets/" + attrSrc.slice(prefix.length));
          if (tag === "SOURCE" && el.parentElement && el.parentElement.load) {
            el.parentElement.load();
          } else if (tag === "VIDEO" && el.load) {
            el.load();
          }
        }
      },
      true
    );
  }

  // Silent stale-cache buster for iOS WeChat WKWebView
  if (typeof fetch === "function" && /\.github\.io$|^lizhaojin\.site$/i.test(host)) {
    var verUrl = (USE_EDGEONE_CDN ? CDN_ORIGIN + "/" : "") + "version.json?t=" + Math.floor(Date.now() / 60000);
    fetch(verUrl, { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (d && d.v && d.v !== BUILD_VER && params && params.get("v") !== d.v) {
          params.set("v", d.v);
          var nextUrl = window.location.pathname + "?" + params.toString() + (window.location.hash || "");
          window.location.replace(nextUrl);
        }
      })
      .catch(function () {});
  }

  // Defer Google Fonts strictly to desktop (>820px) after load
  if (typeof window !== "undefined" && window.innerWidth > 820) {
    window.addEventListener("load", function () {
      setTimeout(function () {
        var link = document.createElement("link");
        link.rel = "stylesheet";
        link.href =
          "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap";
        document.head.appendChild(link);
      }, 400);
    });
  }
})();
