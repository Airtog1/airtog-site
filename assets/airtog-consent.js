/* AirTog analytics consent and enquiry-intent tracking. Framework-free.
 *
 * Consent behaviour is unchanged from production (analytics-consent-Dlmhz8Ss.js):
 *   - storage key "airtog-analytics-consent" holds "accepted" or "declined"
 *   - GA4 G-FTKN09ERP9 loads only after acceptance
 *   - Consent Mode v2 defaults to denied; Google signals and ad personalisation stay off
 *   - declining (including withdrawal after accepting) sets ga-disable and deletes _ga / _ga_* cookies
 *   - the "Cookie settings" button reopens the choice
 * Changes from production:
 *   - the banner is in the server HTML and an inline script reveals it before first paint,
 *     so it no longer waits for the JavaScript framework (this was the mobile LCP problem)
 *   - outside the production hosts the banner still shows (so it can be reviewed) but GA never loads
 *   - email and phone clicks send a GA4 "enquiry_intent" event only when consent is "accepted"
 */
(function () {
  "use strict";
  var GA_ID = "G-FTKN09ERP9";
  var KEY = "airtog-analytics-consent";
  var PROD_HOSTS = ["airtog.co.uk", "www.airtog.co.uk"];
  var isProd = PROD_HOSTS.indexOf(location.hostname) !== -1;
  var w = window;
  var log = (w.airtogEventLog = w.airtogEventLog || []);

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function write(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }

  function clearGaCookies() {
    document.cookie.split(";").forEach(function (c) {
      var name = c.trim().split("=")[0];
      if (name === "_ga" || name.indexOf("_ga_") === 0) {
        var base = name + "=; Max-Age=0; path=/; SameSite=Lax";
        document.cookie = base;
        document.cookie = base + "; domain=" + location.hostname;
        document.cookie = base + "; domain=.airtog.co.uk";
      }
    });
  }

  function apply(accepted) {
    w["ga-disable-" + GA_ID] = !accepted;
    if (!accepted) {
      if (w.gtag) w.gtag("consent", "update", { analytics_storage: "denied" });
      clearGaCookies();
      log.push({ type: "consent", value: "declined", gaLoaded: !!document.getElementById("airtog-ga4") });
      return;
    }
    if (document.getElementById("airtog-ga4")) {
      if (w.gtag) w.gtag("consent", "update", { analytics_storage: "granted" });
      log.push({ type: "consent", value: "accepted", gaLoaded: true });
      return;
    }
    if (!isProd) {
      log.push({ type: "consent", value: "accepted", gaLoaded: false, note: "preview host: GA not loaded" });
      return;
    }
    w.dataLayer = w.dataLayer || [];
    w.gtag = w.gtag || function () { w.dataLayer.push(arguments); };
    w.gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    w.gtag("consent", "update", { analytics_storage: "granted" });
    w.gtag("js", new Date());
    w.gtag("config", GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement("script");
    s.id = "airtog-ga4";
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    log.push({ type: "consent", value: "accepted", gaLoaded: true });
  }

  function setOpen(open) {
    // Visibility is driven by the class only, which the inline head script sets before first paint.
    document.documentElement.classList.toggle("consent-open", open);
    document.documentElement.classList.add("consent-ready");
  }

  function choose(value) {
    write(value);
    setOpen(false);
    apply(value === "accepted");
    var settings = document.getElementById("analytics-settings");
    if (settings) settings.focus({ preventScroll: true });
  }

  // Enquiry intent: email/phone clicks. Not a confirmed lead (reserved for future form submissions).
  function enquiryType(href) {
    var m = /[?&]subject=([^&]*)/.exec(href);
    var subject = m ? decodeURIComponent(m[1]).toLowerCase() : "";
    if (subject.indexOf("booking") !== -1) return "booking_2027_28";
    if (subject.indexOf("proposal") !== -1) return "proposal_request";
    if (subject.indexOf("commission") !== -1) return "commission_enquiry";
    if (subject.indexOf("enquiry") !== -1) return "project_enquiry";
    return href.indexOf("tel:") === 0 ? "phone_call" : "general";
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="mailto:"], a[href^="tel:"]');
    if (!a) return;
    var href = a.getAttribute("href");
    var section = a.closest("section[id], header, footer");
    var params = {
      method: href.indexOf("tel:") === 0 ? "phone" : "email",
      enquiry_type: enquiryType(href),
      link_location: section ? (section.id || section.tagName.toLowerCase()) : "page"
    };
    var consented = read() === "accepted";
    var sent = !!(consented && isProd && w.gtag && !w["ga-disable-" + GA_ID]);
    if (sent) w.gtag("event", "enquiry_intent", params);
    log.push({ type: "event", name: "enquiry_intent", params: params, consent: consented ? "accepted" : (read() || "none"), sent: sent });
  });

  function init() {
    var banner = document.getElementById("analytics-consent");
    if (!banner) return;
    banner.querySelector("[data-consent=declined]").addEventListener("click", function () { choose("declined"); });
    banner.querySelector("[data-consent=accepted]").addEventListener("click", function () { choose("accepted"); });
    document.getElementById("analytics-settings").addEventListener("click", function () {
      setOpen(true);
      var first = banner.querySelector("button");
      if (first) first.focus({ preventScroll: true });
    });
    var v = read();
    if (v === "accepted" || v === "declined") {
      setOpen(false);
      apply(v === "accepted");
    } else {
      setOpen(true);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
