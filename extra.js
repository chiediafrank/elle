/* Elle For Women - versione di prova: ritocchi pubblicati senza ricaricare lo zip */
(function () {
  try {
    var st = document.createElement("style");
    st.textContent = "#sgDemo{display:none!important}html:has(body.surf-landing),body.surf-landing{background:#452530 linear-gradient(90deg,#451722 0%,#42141f 17%,#471c26 34%,#491b26 50%,#5c2835 67%,#6b3543 84%,#733d4b 100%)}@media(max-width:600px){html:has(body.surf-app),body.surf-app{background:#fbf8f1}}html:has(body.surf-admin),body.surf-admin{background:#fff}html:has(body.surf-partner),body.surf-partner{background:#fbf8f1}.landing:before{top:calc(var(--st,0px) + 10px);bottom:calc(var(--safe,0px) + 10px);left:12px;right:12px;border-radius:26px;border-color:rgba(248,229,228,.24)}.l-spark{position:absolute;inset:0;z-index:2;pointer-events:none;overflow:hidden}.l-spark i{position:absolute;left:var(--x);top:var(--y);width:var(--s);height:var(--s);border-radius:50%;background:radial-gradient(circle,#fff 0 28%,rgba(255,226,214,.85) 42%,rgba(255,200,190,0) 70%);opacity:0;animation:lspk var(--d) ease-in-out var(--dl) infinite,lsdrift calc(var(--d) * 3) linear var(--dl) infinite;will-change:opacity,transform}.l-spark i.st{border-radius:0;background:none;filter:drop-shadow(0 0 4px rgba(255,214,200,.9))}.l-spark i.st:before,.l-spark i.st:after{content:\"\";position:absolute;left:50%;top:50%;width:100%;height:1.6px;transform:translate(-50%,-50%);border-radius:2px;background:linear-gradient(90deg,transparent,#fff 50%,transparent)}.l-spark i.st:after{transform:translate(-50%,-50%) rotate(90deg)}@keyframes lspk{0%,100%{opacity:0;transform:scale(.25) rotate(0deg)}45%,55%{opacity:var(--o);transform:scale(1) rotate(45deg)}}@keyframes lsdrift{from{translate:0 0}to{translate:0 var(--dy)}}@media(prefers-reduced-motion:reduce){.l-spark i{animation:none;opacity:calc(var(--o) * .5)}}";
    document.head.appendChild(st);
    var L0 = document.getElementById("landing");
    if (L0 && !document.getElementById("lsp")) {
      var w = document.createElement("div"); w.id = "lsp"; w.className = "l-spark"; w.setAttribute("aria-hidden", "true");
      var R = function (a, b) { return a + Math.random() * (b - a) }, h = "";
      for (var i = 0; i < 48; i++) {
        var star = i % 3 === 0, s = star ? R(9, 17) : R(2.2, 6);
        h += '<i class="' + (star ? "st" : "") + '" style="--x:' + R(3, 97).toFixed(1) + '%;--y:' + R(4, 96).toFixed(1) + '%;--s:' + s.toFixed(1) + 'px;--d:' + R(2.6, 6.2).toFixed(2) + 's;--dl:-' + R(0, 6).toFixed(2) + 's;--o:' + R(.45, 1).toFixed(2) + ';--dy:' + R(-46, -14).toFixed(0) + 'px"></i>';
      }
      w.innerHTML = h; L0.insertBefore(w, L0.firstChild);
    }
    if (typeof TEST === "undefined" || !TEST || typeof db === "undefined") return;
    var EMAIL = "cliente@elleforwomen.it";
    if (db.users.some(function (u) { return u.email === EMAIL })) return;
    var u = { id: "u-cliente", first: "Giulia", last: "Prova", email: EMAIL, phone: "+39 333 000 0000", ig: "elle.cliente.prova", city: "ROMA", birth: "1996-05-12", photo: "", tier: "none", wells: 150, favs: [], card: null, created: Date.now(), pushOk: true, interests: ["i-beauty", "i-brunch", "i-spa"], friend: { on: true, bio: "Account di prova" } };
    db.users.unshift(u); refCodeOf(u); u.lastDaily = Date.now(); u.streak = 1;
    ["privacy", "terms"].forEach(function (k) { var dd = legalDoc(k); if (dd && dd.pub) recordConsent(u.id, k, dd.pub.v) });
    persist();
  } catch (e) { console.warn("elle extra", e) }
})();
