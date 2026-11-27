/* Défi d'essai : trois questions d'exemple, sans compte et sans stockage. */
(function () {
  var Q = [
    { q: "Quelle est la dérivée de f(x) = x² ?", o: ["x", "2x", "2", "x²/2"], a: 1,
      e: "La dérivée de xⁿ est n·xⁿ⁻¹. Pour n = 2, on obtient 2x." },
    { q: "En quelle année le Sénégal est-il devenu indépendant ?", o: ["1958", "1960", "1962", "1965"], a: 1,
      e: "Le Sénégal accède à l'indépendance en 1960, après la fin de la Fédération du Mali." },
    { q: "Quel organite de la cellule végétale réalise la photosynthèse ?", o: ["La mitochondrie", "Le chloroplaste", "Le noyau", "Le ribosome"], a: 1,
      e: "Les chloroplastes contiennent la chlorophylle, qui capte l'énergie de la lumière." }
  ];
  var L = ["A", "B", "C", "D"], XP_PER = 10, GOAL = 30;
  var i = 0, xp = 0, ok = 0, locked = false;

  var stage = document.getElementById("stage");
  if (!stage) return;
  var qn = document.getElementById("qn"), lvl = document.getElementById("lvl"),
      xpv = document.getElementById("xpv"), bar = document.getElementById("xpbar"),
      fill = bar.querySelector("i"), steps = document.querySelectorAll(".steps span");

  function el(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt) n.textContent = txt; return n; }

  function setXp() {
    xpv.textContent = xp;
    lvl.textContent = xp >= GOAL ? 2 : 1;
    bar.setAttribute("aria-valuenow", Math.min(xp, GOAL));
    fill.style.transform = "scaleX(" + Math.min(xp / GOAL, 1) + ")";
  }
  function setSteps() { steps.forEach(function (s, k) { s.classList.toggle("on", k <= i); }); }

  function render() {
    stage.textContent = "";
    var d = Q[i]; locked = false;
    qn.textContent = i + 1; setSteps();
    stage.appendChild(el("p", "q-title", d.q));
    var list = el("div", "opts"); list.setAttribute("role", "group"); list.setAttribute("aria-label", "Réponses possibles");
    d.o.forEach(function (t, k) {
      var b = el("button", "opt"); b.type = "button";
      b.appendChild(el("kbd", "", L[k])); b.appendChild(el("span", "", t));
      b.addEventListener("click", function () { pick(k, list); });
      list.appendChild(b);
    });
    stage.appendChild(list);
    var fb = el("p", "feedback"); fb.id = "fb"; fb.setAttribute("aria-live", "polite"); stage.appendChild(fb);
    var foot = el("div", "q-foot");
    foot.appendChild(el("span", "hint", "+" + XP_PER + " XP par bonne réponse"));
    stage.appendChild(foot);
  }

  function pick(k, list) {
    if (locked) return; locked = true;
    var d = Q[i], btns = list.querySelectorAll(".opt"), good = k === d.a, fb = document.getElementById("fb");
    btns.forEach(function (b, n) {
      b.disabled = true;
      if (n === d.a) b.classList.add("right");
      else if (n === k) b.classList.add("wrong");
    });
    if (good) { xp += XP_PER; ok++; setXp(); }
    fb.textContent = "";
    var s = el("strong", "", good ? "Bonne réponse. " : "Pas tout à fait. ");
    fb.appendChild(s); fb.appendChild(document.createTextNode(d.e));
    var foot = stage.querySelector(".q-foot"); foot.textContent = "";
    var next = el("button", "btn btn-primary btn-sm", i < Q.length - 1 ? "Question suivante" : "Voir le résultat");
    next.type = "button";
    next.addEventListener("click", function () { if (i < Q.length - 1) { i++; render(); } else { done(); } });
    foot.appendChild(next); next.focus();
  }

  function done() {
    stage.textContent = ""; qn.textContent = 3; steps.forEach(function (s) { s.classList.add("on"); });
    var r = el("div", "result");
    var sc = el("p", "score", ok + " sur " + Q.length);
    sc.appendChild(el("small", "", "+" + xp + " XP"));
    r.appendChild(sc);
    var u = el("div", "unlock");
    u.innerHTML = '<svg width="40" height="48" viewBox="0 0 120 148" aria-hidden="true"><path d="M34 84 22 140l38-16 38 16-12-56z" fill="#17133C"/><circle cx="60" cy="56" r="46" fill="#0E7C4A"/><circle cx="60" cy="56" r="35" fill="#FFFAF1"/><path d="m44 57 11 11 22-24" fill="none" stroke="#17133C" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var p = el("p", "", ok === Q.length ? "Badge « Sans faute » débloqué" : xp >= GOAL ? "Niveau 2 atteint" : "Encore " + (GOAL - xp) + " XP pour le niveau 2");
    p.appendChild(el("span", "", ok === Q.length ? "Le niveau 2 est atteint. Dans l'espace personnel, ces repères suivent chaque chapitre." : "Un nouvel essai permet de viser le sans-faute."));
    u.appendChild(p); r.appendChild(u);
    var row = el("div", "q-foot");
    var again = el("button", "btn btn-quiet btn-sm", "Rejouer"); again.type = "button";
    again.addEventListener("click", function () { i = 0; xp = 0; ok = 0; setXp(); render(); });
    var go = el("a", "btn btn-primary btn-sm", "Créer mon espace"); go.href = "https://monpassbac.online/auth";
    row.appendChild(again); row.appendChild(go); r.appendChild(row);
    stage.appendChild(r);
  }

  setXp(); render();
})();
