// "What's your AI brew?" — static solo quiz. No server, no tracking, no email.
(function () {
  "use strict";

  var QUESTIONS = window.BREW_QUESTIONS;
  var LEVELS = window.BREW_LEVELS;
  var MAX = QUESTIONS.length * 3;
  var FOUND_KEY = "ai-brew-found";
  var BASIC_URL = "https://aiespresso.gumroad.com/l/basic/XMAS";
  var SAMPLE_URL = "https://aiespresso.gumroad.com/l/free-sample";

  // A sandboxed frame without allow-same-origin (for example the Gumroad web build player)
  // has an opaque origin. There, pop-ups, the share sheet and the clipboard are blocked.
  // Add ?sandbox=1 to the URL to test this mode in a normal tab.
  var SANDBOXED = (window.origin === "null" && location.protocol !== "file:") || /[?&]sandbox=1/.test(location.search);
  var QUIZ_URL = /^https?:$/.test(location.protocol) && !SANDBOXED
    ? location.origin + location.pathname.replace(/index\.html$/, "")
    : "";

  var VERDICTS = ["Spilled shot", "Weak shot", "Good shot", "Strong shot"];
  var TAGS = ["0 points", "1 point", "2 points", "3 points"];

  var $ = function (id) { return document.getElementById(id); };
  var screens = { start: $("screen-start"), question: $("screen-question"), result: $("screen-result") };

  var state = { index: 0, answers: [] };

  function show(name) {
    Object.keys(screens).forEach(function (k) { screens[k].hidden = k !== name; });
    document.body.setAttribute("data-screen", name);
    window.scrollTo(0, 0);
  }

  // ---------- Storage (works in a normal page and in the Gumroad player) ----------
  function readFound() {
    try { return JSON.parse(localStorage.getItem(FOUND_KEY) || "[]"); } catch (e) { return []; }
  }
  function saveFound(list) {
    try { localStorage.setItem(FOUND_KEY, JSON.stringify(list)); } catch (e) { /* private mode */ }
  }

  // ---------- Start ----------
  function start() {
    state = { index: 0, answers: [] };
    buildProgress();
    renderQuestion();
    show("question");
  }
  $("btn-start").addEventListener("click", start);
  $("btn-again").addEventListener("click", start);

  function buildProgress() {
    var bar = $("progress-bar");
    bar.innerHTML = "";
    for (var i = 0; i < QUESTIONS.length; i++) bar.appendChild(document.createElement("li"));
  }

  // ---------- Question ----------
  function renderQuestion() {
    var q = QUESTIONS[state.index];
    $("progress-text").textContent = "Shot " + (state.index + 1) + " of " + QUESTIONS.length;
    Array.prototype.forEach.call($("progress-bar").children, function (li, i) {
      li.className = i < state.index ? "done" : i === state.index ? "now" : "";
    });
    $("q-text").textContent = q.text;
    var box = $("q-options");
    box.innerHTML = "";
    q.options.forEach(function (opt, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "option";
      var key = document.createElement("span");
      key.className = "key";
      key.textContent = String(i + 1);
      var body = document.createElement("span");
      body.textContent = opt.text;
      b.appendChild(key);
      b.appendChild(body);
      b.addEventListener("click", function () { pick(i); });
      box.appendChild(b);
    });
    $("q-feedback").hidden = true;
    $("q-next").innerHTML = (state.index === QUESTIONS.length - 1 ? "See my brew" : "Next shot") + ' <span aria-hidden="true">→</span>';
    var first = box.querySelector(".option");
    if (first) first.focus({ preventScroll: true });
  }

  function pick(i) {
    if (state.answers.length > state.index) return; // already answered
    var q = QUESTIONS[state.index];
    var pts = q.options[i].points;
    state.answers.push(pts);
    var best = Math.max.apply(null, q.options.map(function (o) { return o.points; }));
    Array.prototype.forEach.call($("q-options").children, function (b, j) {
      b.disabled = true;
      var p = q.options[j].points;
      if (p === best) b.classList.add("best");
      if (j === i) b.classList.add("picked");
      if (p === best || j === i) {
        var tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = (p === best ? "Best choice · " : "Your choice · ") + TAGS[p];
        b.lastChild.appendChild(tag);
      }
    });
    $("q-verdict").textContent = VERDICTS[pts];
    $("q-tip").textContent = q.tip;
    $("q-feedback").hidden = false;
    $("q-next").focus({ preventScroll: true });
    $("q-feedback").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  $("q-next").addEventListener("click", function () {
    state.index++;
    if (state.index < QUESTIONS.length) renderQuestion();
    else finish();
  });

  document.addEventListener("keydown", function (e) {
    if (screens.question.hidden || e.altKey || e.ctrlKey || e.metaKey) return;
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= 4 && state.answers.length === state.index) { e.preventDefault(); pick(n - 1); }
  });

  // ---------- Result ----------
  function levelFor(score) {
    var lv = LEVELS[0];
    LEVELS.forEach(function (l) { if (score >= l.min) lv = l; });
    return lv;
  }

  function finish() {
    var score = state.answers.reduce(function (a, b) { return a + b; }, 0);
    var lv = levelFor(score);
    state.score = score;
    state.level = lv;

    $("r-title").textContent = "You are " + (/^[AEIOU]/.test(lv.name) ? "an " : "a ") + lv.name;
    $("r-score").textContent = score + " of " + MAX + " points";
    $("r-text").textContent = lv.text;

    // The cup shows the real drink: colour, crema or foam, and how full it is.
    var surface = Math.round(101 - lv.fill * 64);
    $("cup-fill").setAttribute("y", String(surface));
    $("cup-fill").setAttribute("fill", lv.liquid);
    $("cup-top").setAttribute("y", String(surface));
    $("cup-top").setAttribute("height", String(lv.topH));
    $("cup-top").setAttribute("fill", lv.top);
    // A cold brew has ice and no steam. (SVG elements have no .hidden property: use the attribute.)
    var ice = $("cup-ice"), steam = $("cup-steam");
    if (lv.ice) { ice.removeAttribute("hidden"); steam.setAttribute("hidden", ""); }
    else { ice.setAttribute("hidden", ""); steam.removeAttribute("hidden"); }
    ice.setAttribute("transform", "translate(0 " + (surface - 4) + ")");

    // Found brews: only the brews this player has reached are named.
    var found = readFound();
    if (found.indexOf(lv.name) < 0) found.push(lv.name);
    saveFound(found);
    var list = $("r-found");
    list.innerHTML = "";
    LEVELS.forEach(function (l) {
      var li = document.createElement("li");
      var got = found.indexOf(l.name) >= 0;
      li.textContent = got ? l.name : "???";
      if (got) li.className = "got" + (l.name === lv.name ? " now" : "");
      list.appendChild(li);
    });
    $("r-found-title").textContent = "Brews found: " + found.length + " of " + LEVELS.length;

    // Next chapter: the first question with the lowest points.
    var low = Math.min.apply(null, state.answers);
    var qi = state.answers.indexOf(low);
    $("r-chapter").textContent = low === 3
      ? "08 Testing AI output (evals). Every shot was strong. This chapter helps you prove it to your team."
      : QUESTIONS[qi].chapter + ". It matches your weakest shot.";

    $("share-note").textContent = SANDBOXED
      ? "To share your brew, take a screenshot of this card."
      : "You can also take a screenshot of this card.";
    setupSandbox();
    show("result");
  }

  // ---------- Share ----------
  function shareText() {
    return "My AI brew is " + state.level.name + " (" + state.score + "/" + MAX + "). What's yours?";
  }

  $("btn-share").addEventListener("click", function () {
    var note = $("share-note");
    var text = shareText();
    var full = text + (QUIZ_URL ? " " + QUIZ_URL : "");
    var done = function (msg) { note.textContent = msg; };
    var fallback = function () { done("Copy this text for your post: " + full); };

    if (navigator.share) {
      var data = { title: "What's your AI brew?", text: text };
      if (QUIZ_URL) data.url = QUIZ_URL;
      navigator.share(data).catch(function (err) { if (!err || err.name !== "AbortError") fallback(); });
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      // Show the text at once: the clipboard can wait for a permission that never comes.
      fallback();
      navigator.clipboard.writeText(full).then(function () {
        done("Copied: " + full + " Paste it in your post, with a screenshot of this card.");
      }, function () {});
    } else {
      fallback();
    }
  });

  // In a sandboxed player, the page cannot share or open new tabs.
  // Show manual steps instead of buttons that do nothing.
  function setupSandbox() {
    if (!SANDBOXED) return;
    $("btn-share").hidden = true;
    $("link-basic").hidden = true;
    $("link-sample").hidden = true;
    var n = $("link-note");
    n.hidden = false;
    n.textContent = "Open these links in your browser: " + BASIC_URL.replace("https://", "") + " (Basic guide) and " + SAMPLE_URL.replace("https://", "") + " (first two chapters).";
  }
})();
