/* Elle For Women - versione di prova: ritocchi pubblicati senza ricaricare lo zip */
(function () {
  try {
    var st = document.createElement("style");
    st.textContent = "#sgDemo{display:none!important}"
      + "html:has(body.surf-landing),body.surf-landing{background:#4a2330}"
      + "@media(max-width:600px){html:has(body.surf-app),body.surf-app{background:#fbf8f1}}"
      + ".landing{bottom:calc(0px - env(safe-area-inset-bottom,0px))}";
    document.head.appendChild(st);
    if (typeof TEST === "undefined" || !TEST || typeof db === "undefined") return;
    var EMAIL = "cliente@elleforwomen.it";
    if (db.users.some(function (u) { return u.email === EMAIL })) return;
    var u = { id: "u-cliente", first: "Giulia", last: "Prova", email: EMAIL, phone: "+39 333 000 0000", ig: "elle.cliente.prova", city: "ROMA", birth: "1996-05-12", photo: "", tier: "none", wells: 150, favs: [], card: null, created: Date.now(), pushOk: true, interests: ["i-beauty", "i-brunch", "i-spa"], friend: { on: true, bio: "Account di prova" } };
    db.users.unshift(u); refCodeOf(u); u.lastDaily = Date.now(); u.streak = 1;
    ["privacy", "terms"].forEach(function (k) { var dd = legalDoc(k); if (dd && dd.pub) recordConsent(u.id, k, dd.pub.v) });
    persist();
  } catch (e) { console.warn("elle extra", e) }
})();
