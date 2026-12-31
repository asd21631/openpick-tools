/* OpenPick 3호(tools.openpick.kr) 통합 방문·클릭·페이지 이동 트래킹 스크립트 */
(function () {
  if (window.__openpickTrackingInit) return;
  window.__openpickTrackingInit = true;

  var path = location.pathname || "/";
  if (path.indexOf("/admin") === 0) return;

  var API_BASE = "https://openpick.kr/api/track";

  function send(endpoint, payload) {
    var body = JSON.stringify(payload);
    try {
      if (navigator.sendBeacon) {
        if (navigator.sendBeacon(API_BASE + endpoint, new Blob([body], { type: "text/plain" }))) {
          return;
        }
      }
      if (window.fetch) {
        fetch(API_BASE + endpoint, {
          method: "POST",
          mode: "cors",
          keepalive: true,
          headers: { "Content-Type": "text/plain" },
          body: body,
        }).catch(function () {});
      }
    } catch (_) {}
  }

  function cleanReferrerUrl() {
    if (!document.referrer) return "";
    try {
      var u = new URL(document.referrer);
      return u.origin + u.pathname;
    } catch (_) {
      return "";
    }
  }

  function cleanText(el) {
    var t = (el.getAttribute("data-track-label") || el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim();
    return t.slice(0, 48);
  }

  // 1. 페이지뷰 + 이전 페이지(referrer origin+pathname) 전송 → 서버에서 페이지 이동 흐름 자동 집계
  send("/pageview", {
    site: "tools",
    path: path,
    referrer: cleanReferrerUrl(),
  });

  // 2. 페이지 내 모든 의미 있는 클릭(제휴 · 외부 링크 · 내부 페이지 이동 · 버튼/탭/기능) 추적
  var lastKey = "";
  var lastTs = 0;

  document.addEventListener("click", function (e) {
    var target = e.target && e.target.closest
      ? e.target.closest("[data-track-type], a[href], button, [role='tab'], summary")
      : null;
    if (!target) return;

    var type = target.getAttribute("data-track-type") || "";
    var label = cleanText(target);

    if (!type && target.tagName === "A") {
      var href = target.href || "";
      if (!href || href.indexOf("javascript:") === 0) return;
      if (href.indexOf("coupang.com") !== -1 || href.indexOf("coupa.ng") !== -1) {
        type = "coupang";
      } else if (href.indexOf("gumroad.com") !== -1) {
        type = "gumroad";
      } else if (href.indexOf("vultr.com") !== -1) {
        type = "vultr";
      } else {
        try {
          var dest = new URL(href, location.href);
          var isOwn = dest.hostname === location.hostname ||
            dest.hostname === "openpick.kr" ||
            dest.hostname === "www.openpick.kr" ||
            dest.hostname === "food.openpick.kr" ||
            dest.hostname === "tools.openpick.kr";
          if (isOwn) {
            if (dest.hostname === location.hostname && dest.pathname === path) return;
            type = "nav";
            var destLabel = dest.hostname === location.hostname ? dest.pathname : (dest.hostname + dest.pathname);
            label = ("→ " + destLabel + (label ? " (" + label.slice(0, 24) + ")" : "")).slice(0, 80);
          } else {
            type = "external";
            label = (dest.hostname + (label ? " · " + label.slice(0, 30) : "")).slice(0, 80);
          }
        } catch (_) {
          return;
        }
      }
    } else if (!type) {
      type = "ui";
      if (!label) label = target.id || target.tagName.toLowerCase();
    }

    var now = Date.now();
    var dedupKey = type + "|" + label;
    if (dedupKey === lastKey && now - lastTs < 900) return;
    lastKey = dedupKey;
    lastTs = now;

    send("/click", {
      site: "tools",
      target_type: type,
      label: "tools:" + label,
      path: path,
    });
  }, true);
})();

// Coupang Partners affiliate card (auto-injected on non-/calc/ Korean pages with FTC disclosure)
(function(){
  if (typeof window === 'undefined' || location.pathname.startsWith('/calc/')) return;
  function mountCoupang(){
    if (document.getElementById('op-coupang-partner')) return;
    var box = document.createElement('div');
    box.id = 'op-coupang-partner';
    box.style.cssText = 'max-width:960px;margin:20px auto;padding:16px 20px;background:#fff7ed;border:1px solid #fed7aa;border-radius:12px;font-family:-apple-system,BlinkMacSystemFont,"Noto Sans KR",sans-serif;color:#0f172a;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px';
    box.innerHTML = '<div><div style="font-weight:700;font-size:15px">추천 실무 장비 · 사무용품 최저가 확인</div><div style="font-size:11px;color:#64748b;margin-top:4px">이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</div></div><a href="https://link.coupang.com/a/jVDbk0p9B6" target="_blank" rel="noopener noreferrer sponsored" style="background:#ea580c;color:#fff;text-decoration:none;padding:9px 16px;border-radius:9px;font-weight:700;font-size:13px;white-space:nowrap">쿠팡 바로가기 →</a>';
    var anchor = document.querySelector('footer') || document.body.lastElementChild;
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor);
    else document.body.appendChild(box);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountCoupang);
  else mountCoupang();
})();
