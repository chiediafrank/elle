/* Elle For Women - versione di prova: account cliente di prova */
(function () {
  try {
    if (typeof TEST === "undefined" || !TEST || typeof db === "undefined") return;
    var st = document.createElement("style"); st.textContent = "#sgDemo{display:none!important}"; document.head.appendChild(st);
    var EMAIL = "cliente@elleforwomen.it";
    if (db.users.some(function (u) { return u.email === EMAIL })) return;
    var u = { id: "u-cliente", first: "Giulia", last: "Prova", email: EMAIL, phone: "+39 333 000 0000", ig: "elle.cliente.prova", city: "ROMA", birth: "1996-05-12", photo: "", tier: "none", wells: 150, favs: [], card: null, created: Date.now(), pushOk: true, interests: ["i-beauty", "i-brunch", "i-spa"], friend: { on: true, bio: "Account di prova" } };
    db.users.unshift(u); refCodeOf(u); u.lastDaily = Date.now(); u.streak = 1;
    ["privacy", "terms"].forEach(function (k) { var dd = legalDoc(k); if (dd && dd.pub) recordConsent(u.id, k, dd.pub.v) });
    persist();
  } catch (e) { console.warn("elle extra", e) }
})();
