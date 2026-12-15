var POINTS = [
  { title: "Собираем базу знаний", icon: "book", now: "",
    ideas: [
      { mary: "Вместе с технологом собираем техкарты, палитры, таблицы смешивания и каталоги четырёх брендов и изделий.", gain: "Одна база знаний, где есть всё по ассортименту." },
      { mary: "Записываем частые вопросы мастеров и продавцов с ответами технолога.", gain: "Помощник отвечает так, как ответил бы ваш технолог." } ] },
  { title: "Настраиваем помощника", icon: "chat", now: "",
    ideas: [
      { mary: "Учим отвечать только по базе: сначала уточнить уровень, седину и результат, потом советовать со ссылкой на техкарту.", gain: "Ответы по вашим продуктам, без выдумок." },
      { mary: "Делаем режим «обучение» для новых продавцов магазинов.", gain: "Новый продавец проходит ассортимент вопросами и сразу видит ошибки." } ] },
  { title: "Технолог проверяет", icon: "target", now: "",
    ideas: [
      { mary: "Технолог проверяет первые ответы в кабинете: «верно» или «поправить».", gain: "Помощник выходит к мастерам только после проверки." },
      { mary: "Где не хватило данных, дописываем базу.", gain: "С каждой неделей вопросов к технологу меньше." } ] },
  { title: "Запуск в Telegram", icon: "users", now: "",
    ideas: [
      { mary: "Открываем помощника мастерам, продавцам магазинов и дистрибьюторам.", gain: "Ответ в любое время, даже в полночь." },
      { mary: "Вопросы, на которые в базе нет ответа, уходят технологу в кабинет.", gain: "Технолог видит только то, что действительно требует его." } ] }
];
var STEPS = [
  { t: "Аудит", d: "Встреча и запись. Сделано." },
  { t: "Карта процессов", d: "Все процессы и места для автоматизации. Сделано." },
  { t: "Предложение", d: "Первая автоматизация. Вы его читаете." },
  { t: "Созвон", d: "Знакомимся с технологом, обсуждаем запуск." },
  { t: "Сбор базы", d: "Техкарты, палитры, частые вопросы." },
  { t: "Проверка", d: "Технолог смотрит первые ответы." },
  { t: "Запуск", d: "Помощник в Telegram для мастеров и продавцов." }
];
var ICONS = {
  users: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M10.5 18h3"/>',
  chat: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z"/><path d="M8.5 9h7M8.5 12h4.5"/>',
  book: '<path d="M5 4.5h9.5A2.5 2.5 0 0 1 17 7v12.5H7.5A2.5 2.5 0 0 1 5 17z"/><path d="M5 17a2.5 2.5 0 0 1 2.5-2.5H17M8.5 8h5"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.2 2.4 2.4 4.6-5"/>'
};
function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
document.getElementById("pointsList").innerHTML = POINTS.map(function (p, i) {
  return '<li class="point" data-r><div class="point__head"><span class="ico"><svg viewBox="0 0 24 24">' + ICONS[p.icon] + '</svg></span><div><small>Шаг ' + (i + 1) + '</small><h3>' + esc(p.title) + '</h3>' +
    (p.now ? '<p><b>Сейчас:</b> ' + esc(p.now) + '</p>' : '') + '</div></div><div class="point__ideas">' +
    p.ideas.map(function (x) { return '<div class="idea"><div><small>Что делаем</small><p>' + esc(x.mary) + '</p></div><div class="is-acc"><small>Что будет готово</small><p>' + esc(x.gain) + '</p></div></div>'; }).join("") + '</div></li>';
}).join("");
document.getElementById("stepsList").innerHTML = STEPS.map(function (s, i) {
  return '<li data-r><span>' + String(i + 1).padStart(2, "0") + '</span><b>' + esc(s.t) + '</b><p>' + esc(s.d) + '</p></li>';
}).join("");

/* кабинет технолога: макеты, данные условные */
var NAV = [["q", "Вопросы"], ["kb", "База знаний"], ["learn", "Обучение"], ["check", "Проверка"]];
var PANELS = {
  q: function () {
    var r = [["23:42", "Мастер · Россия", "База 7, хочу 9, что взять?", "ok", 0], ["23:15", "Мастер · Казахстан", "Чем нейтрализовать желтизну после осветления?", "ok", 1], ["22:58", "Дистрибьютор", "Есть ли сертификат на новую серию ухода?", "tech", 2], ["18:20", "Продавец · магазин", "Что предложить к шампуню для окрашенных?", "ok", 3], ["16:05", "Мастер · Беларусь", "Можно ли смешивать оттенки двух разных серий?", "tech", 1]];
    return '<div class="cab__top"><h4>Вопросы</h4><span class="cab__sync"><i></i>Отвечено сразу: 3 из 5</span></div>' +
      '<div class="qwrap"><div class="qleft"><div class="qstats"><div><b>5</b><span>вопросов за сутки</span></div><div><b>3</b><span>ответил помощник</span></div><div><b>2</b><span>ждут технолога</span></div></div>' +
      '<div class="qs"><div class="qs__row qs__head"><span>Время</span><span>Кто</span><span>Вопрос</span><span>Статус</span></div>' + r.map(function (x, i) { return qrow(x, i === 0 ? "is-sel" : ""); }).join("") + '</div></div>' +
      '<aside class="qd"><img src="img/g-coral.jpg" alt=""><div class="qd__in"><small>23:42 · Мастер · Россия</small><b>База 7, хочу 9, что взять?</b><p>Осветление на два тона: краситель уровня 9 и оксид для осветления. Пропорция и время в техкарте серии.</p><span class="qd__file"><i></i>Техкарта серии.pdf</span><div class="qd__btns"><span>Диалог</span><span>Поправить</span></div></div></aside></div>';
  },
  kb: function () {
    var f = [["Техкарты", "свой бренд", "img/g-coral.jpg"], ["Палитры красителей", "4 бренда", "img/g-flat.jpg"], ["Таблицы смешивания", "оксиды и пропорции", "img/g-h1w.jpg"], ["Уход и стайлинг", "каталоги серий", "img/g-glass.jpg"], ["Одноразовые изделия", "каталог", "img/g-salon.jpg"], ["Частые вопросы", "ответы технолога", "img/g-h2w.jpg"]];
    return '<div class="cab__top"><h4>База знаний</h4><span class="cab__btn">+ Добавить файл</span></div>' +
      '<div class="kbdrop"><i></i><div><b>Перетащите техкарту или каталог</b><span>PDF, Word, Excel. Помощник начнёт отвечать по файлу сразу после загрузки</span></div></div>' +
      '<div class="kb kb--ph">' + f.map(function (x) {
      return '<div class="kb__card"><img src="' + x[2] + '" alt=""><div><b>' + x[0] + '</b><small>' + x[1] + '</small></div><span><i></i>в базе</span></div>';
    }).join("") + '</div>';
  },
  learn: function () {
    var blocks = [["Красители и палитры", "12 вопросов", 86, "img/g-coral.jpg"], ["Оксиды и смешивание", "8 вопросов", 71, "img/g-h1w.jpg"], ["Уход и стайлинг", "10 вопросов", 64, "img/g-glass.jpg"], ["Одноразовые изделия", "6 вопросов", 40, "img/g-flat.jpg"]];
    var r = [["Анна", "Магазин 1", 100, 94, "прошла", "a"], ["Мария", "Магазин 3", 70, 81, "учится", "b"], ["Ольга", "Магазин 5", 40, 75, "учится", "c"], ["Дарья", "Магазин 7", 10, 60, "начала", "d"]];
    return '<div class="cab__top"><h4>Обучение продавцов</h4><span class="cab__sync"><i></i>4 блока по ассортименту</span></div>' +
      '<div class="qstats lstats"><div><b>4</b><span>продавца учатся</span></div><div><b>78%</b><span>верных ответов</span></div><div><b>1</b><span>прошла все блоки</span></div></div>' +
      '<div class="lblocks">' + blocks.map(function (x) { return '<div class="lblock"><img src="' + x[3] + '" alt=""><div><b>' + x[0] + '</b><small>' + x[1] + '</small><span class="lbar"><i style="width:' + x[2] + '%"></i></span><em>' + x[2] + '% продавцов прошли</em></div></div>'; }).join("") + '</div>' +
      '<div class="lrn"><div class="lrn__list"><div class="lrow lrow--head"><span>Продавец</span><span>Блоки</span><span>Верных</span><span>Статус</span></div>' + r.map(function (x, n) {
      var done = Math.round(x[2] / 25), seg = ""; for (var k = 0; k < 4; k++) seg += '<i class="' + (k < done ? "on" : (k === done && x[2] % 25 ? "half" : "")) + '"></i>';
      return '<div class="lrow' + (n === 1 ? " is-sel" : "") + '"><div class="lrow__who"><span class="ava ava--' + x[5] + '" style="--p:' + x[2] + '"><b>' + x[0].charAt(0) + '</b></span><b>' + x[0] + '<small>' + x[1] + '</small></b></div><div class="lrow__seg">' + seg + '</div><span class="lrow__pc">' + x[3] + '%</span><span class="lrow__st lrow__st--' + x[5] + '">' + x[4] + '</span></div>';
    }).join("") + '</div>' +
      '<aside class="lrn__card"><div><small>Мария · блок «Уход и стайлинг»</small><b>Что предложить к шампуню для окрашенных волос?</b><p>Ответила: только маску. Помощник подсказал несмываемый уход из той же серии.</p><span class="lrn__tag">ошибка разобрана</span></div></aside></div>';
  },
  check: function () {
    var c = [["23:15 · Мастер · Казахстан", "Чем нейтрализовать желтизну после осветления?", "Тонирование с фиолетовым пигментом. Оттенок и время есть в техкарте тонирующей серии.", "Техкарта серии.pdf", "img/g-flat.jpg"], ["18:20 · Продавец · магазин", "Что предложить к шампуню для окрашенных?", "Маску и несмываемый уход из той же серии.", "Каталог ухода.pdf", "img/g-coral.jpg"]];
    return '<div class="cab__top"><h4>Проверка технологом</h4><span class="cab__sync cab__sync--warn"><i></i>2 ответа ждут проверки</span></div><div class="ck ck--v2">' + c.map(function (x) {
      return '<div class="ck__card"><img src="' + x[4] + '" alt=""><div class="ck__body"><small>' + x[0] + '</small><div class="ck__q">' + x[1] + '</div><div class="ck__a"><em>Ответ помощника</em>' + x[2] + '</div><div class="ck__foot"><span class="qd__file"><i></i>' + x[3] + '</span><div class="ck__btns"><span>Верно</span><span>Поправить</span></div></div></div></div>';
    }).join("") + '</div>';
  }
};
var QTH = ["img/g-coral.jpg", "img/g-flat.jpg", "img/g-glass.jpg", "img/g-h1w.jpg"];
var QST = { ok: '<span class="st-ok">ответил помощник</span>', tech: '<span class="st-tech">передан технологу</span>', wait: '<span class="st-wait"><em class="dots"><i></i><i></i><i></i></em>помощник отвечает</span>' };
function qrow(x, cls) { return '<div class="qs__row ' + (cls || "") + '"><span>' + x[0] + '</span><b>' + x[1] + '</b><span class="qs__q"><img src="' + QTH[x[4] || 0] + '" alt="">' + x[2] + '</span>' + QST[x[3]] + '</div>'; }
function cab(el, key) {
  el.innerHTML = '<div class="cab__bar"><i></i><i></i><i></i><span>Кабинет технолога</span></div><div class="cab__body"><aside class="cab__side"><img src="logo.png" alt="">' + NAV.map(function (n) { return '<span data-k="' + n[0] + '" class="' + (n[0] === key ? "is-on" : "") + '">' + n[1] + '</span>'; }).join("") + '</aside><div class="cab__main">' + PANELS[key]() + '</div></div>';
}
cab(document.getElementById("heroCab"), "q");
(function () {
  var tabs = document.getElementById("cabTabs"), box = document.getElementById("mainCab"), cur = "q";
  function draw() {
    tabs.innerHTML = NAV.map(function (n) { return '<button type="button" role="tab" aria-selected="' + (n[0] === cur) + '" data-k="' + n[0] + '" class="' + (n[0] === cur ? "is-on" : "") + '">' + n[1] + '</button>'; }).join("");
    cab(box, cur);
  }
  tabs.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; cur = b.dataset.k; draw(); });
  box.addEventListener("click", function (e) { var b = e.target.closest(".cab__side [data-k]"); if (!b) return; cur = b.dataset.k; draw(); });
  draw();
})();
(function () {
  var els = document.querySelectorAll("[data-r]");
  if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle("in", e.isIntersecting); }); }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  els.forEach(function (e) { io.observe(e); });
})();

/* параллакс первого экрана: фон медленнее, прототип наезжает на фон */
(function () {
  var bg = document.querySelector(".zh__photo > img, .zh__photo > video"), top = document.querySelector(".hx .soma__top"), st = document.querySelector(".hx .stage");
  if (!bg || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var tick = false;
  function upd() {
    tick = false; var y = window.scrollY, h = innerHeight;
    bg.style.transform = "scale(" + (1.06 - Math.min(y / (h * 1.5), 1) * 0.06) + ")";
    var tx = document.querySelector(".zh__txt"); if (tx) { var tr = tx.getBoundingClientRect(), sr = st.getBoundingClientRect(); var ov = (tr.top + tr.height * 0.85 - sr.top) / Math.max(tr.height * 0.5, 1); tx.style.opacity = Math.max(0, Math.min(1, 1 - ov)); tx.style.pointerEvents = ov > .6 ? "none" : ""; }
    var r = st.getBoundingClientRect(), k = Math.min(Math.max((h - r.top) / h, 0), 1);
  }
  window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  upd();
})();

/* «видео» на экране прототипа: живой сценарий работы помощника */
(function () {
  var stage = document.querySelector(".zh .stage"); if (!stage) return;
  var body = stage.querySelector(".tgc__body"), cabEl = document.getElementById("heroCab"), steps = [].slice.call(document.querySelectorAll("#demoSteps li"));
  if (!body || !cabEl) return;
  var qs = cabEl.querySelector(".qs"), sync = cabEl.querySelector(".cab__sync");
  var head = qs.querySelector(".qs__head").outerHTML;
  qs.style.minHeight = qs.offsetHeight + "px";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var BASE = [["23:15", "Мастер · Казахстан", "Чем нейтрализовать желтизну после осветления?", "ok", 1], ["18:20", "Продавец · магазин", "Что предложить к шампуню для окрашенных?", "ok", 3], ["16:05", "Мастер · Беларусь", "Можно ли смешивать оттенки двух разных серий?", "tech", 1]];
  var ST = QST, row = qrow;
  var run = 0, timers = [];
  function at(ms, fn) { var id = run; timers.push(setTimeout(function () { if (id === run) fn(); }, ms)); }
  function step(n) { steps.forEach(function (li, i) { li.className = i === n ? "is-on" : (i < n ? "is-done" : ""); }); }
  function msg(html, me) { var d = document.createElement("div"); d.className = "tgc__m pop" + (me ? " me" : ""); d.innerHTML = html; body.appendChild(d); while (body.scrollHeight > body.clientHeight + 2 && body.firstChild !== d) body.removeChild(body.firstChild); return d; }
  function typing() { return msg('<em class="dots"><i></i><i></i><i></i></em>', false); }
  function counter(a, b) { sync.innerHTML = "<i></i>Отвечено сразу: " + a + " из " + b; sync.classList.remove("bump"); void sync.offsetWidth; sync.classList.add("bump"); }
  function addRow(x) { var t = document.createElement("div"); t.innerHTML = row(x, "is-new"); var el = t.firstChild; qs.insertBefore(el, qs.children[1]); return el; }
  function play() {
    run++; timers.forEach(clearTimeout); timers = [];
    body.innerHTML = ""; qs.innerHTML = head + BASE.map(function (x) { return row(x); }).join(""); sync.innerHTML = "<i></i>Отвечено сразу: 2 из 3"; step(0);
    var r1, r2, t;
    at(700, function () { msg("Натуральная база 7, хочу 9. Что взять?<small>23:41</small>", true); });
    at(1500, function () { step(2); r1 = addRow(["23:41", "Мастер · Россия", "База 7, хочу 9, что взять?", "wait", 0]); });
    at(2200, function () { step(1); t = typing(); });
    at(3400, function () { t.remove(); msg("Сколько седины и&nbsp;окрашивались&nbsp;ли раньше?<small>23:41</small>"); });
    at(5000, function () { step(0); msg("Седины нет, волосы не&nbsp;окрашены<small>23:42</small>", true); });
    at(5800, function () { step(1); t = typing(); });
    at(7300, function () { t.remove(); msg('Осветление на&nbsp;два тона: краситель уровня&nbsp;9 и&nbsp;оксид для осветления. Пропорция и&nbsp;время в&nbsp;техкарте серии<div class="tgc__file"><i></i>Техкарта серии.pdf</div><small>23:42</small>'); });
    at(8200, function () { step(2); r1.lastChild.outerHTML = ST.ok; r1.classList.add("flash"); counter(3, 4); });
    at(11200, function () { step(0); msg("Есть&nbsp;ли сертификат на&nbsp;новую серию ухода?<small>23:58</small>", true); });
    at(12000, function () { step(2); r2 = addRow(["23:58", "Дистрибьютор", "Есть ли сертификат на новую серию ухода?", "wait", 2]); });
    at(12700, function () { step(1); t = typing(); });
    at(14000, function () { t.remove(); msg("Этого нет в&nbsp;базе, не&nbsp;буду придумывать. Передал вопрос технологу, ответ придёт сюда&nbsp;же<small>23:58</small>"); });
    at(14900, function () { step(2); r2.lastChild.outerHTML = ST.tech; r2.classList.add("flash"); counter(3, 5); });
    at(19000, play);
  }
  var on = false;
  new IntersectionObserver(function (es) { var v = es[0].isIntersecting; if (v && !on) { on = true; play(); } else if (!v && on) { on = false; run++; } }, { threshold: 0.25 }).observe(stage.querySelector(".stage__in"));
})();

/* превью блока карты при наведении: стоит на месте, по нему можно кликнуть */
(function () {
  var box = document.querySelector(".nb"); if (!box || !matchMedia("(hover: hover)").matches) return;
  var tip = document.createElement("a"); tip.className = "ntip"; document.body.appendChild(tip);
  var cur = null, hideT = 0;
  function hide() { hideT = setTimeout(function () { tip.classList.remove("is-on"); if (cur) cur.classList.remove("is-hot"); cur = null; }, 160); }
  function show(a) {
    clearTimeout(hideT); if (a === cur) return; if (cur) cur.classList.remove("is-hot"); cur = a; a.classList.add("is-hot");
    tip.href = a.href;
    tip.innerHTML = '<span class="ntip__map"><img src="img/z/' + a.dataset.z + '.jpg" alt=""></span><span class="ntip__in"><span>' + esc(a.dataset.ch) + '</span><b>Открыть на карте →</b></span>';
    var r = a.getBoundingClientRect(), w = 340, h = 290, x = Math.min(Math.max(12, r.left), document.documentElement.clientWidth - w - 12), below = r.bottom + 8 + h < innerHeight;
    tip.style.left = (x + scrollX) + "px"; tip.style.top = ((below ? r.bottom + 8 : r.top - 8 - h) + scrollY) + "px"; tip.classList.add("is-on");
  }
  box.addEventListener("mouseover", function (e) { var a = e.target.closest(".nb__c"); if (a) show(a); });
  box.addEventListener("mouseleave", hide);
  tip.addEventListener("mouseenter", function () { clearTimeout(hideT); });
  tip.addEventListener("mouseleave", hide);
})();

/* телефон: чат, в котором можно нажимать ответы */
(function () {
  var body = document.getElementById("chatBody"), kb = document.getElementById("chatKb"), modes = document.getElementById("chatModes"), sub = document.getElementById("chatSub");
  if (!body) return;
  var FILE = function (n) { return '<div class="tgc__file"><i></i>' + n + '</div>'; };
  var FLOW = {
    master: { sub: "бот · отвечает по техкартам", start: "m0", steps: {
      m0: { bot: "Здравствуйте! Я помощник-технолог «Милонды». Что подобрать?", opts: [["Натуральная база 7, хочу 9. Что взять?", "m1"], ["Есть ли сертификат на новую серию?", "m4"]] },
      m1: { bot: "Сколько седины и окрашивались ли волосы раньше?", opts: [["Седины нет, волосы не окрашены", "m2"], ["Седины много, волосы окрашены", "m3"]] },
      m2: { bot: "Осветление на два тона: краситель уровня 9 и оксид для осветления. Пропорция и время в техкарте серии" + FILE("Техкарта серии.pdf"), opts: [["Спасибо!", "m5"], ["Спросить технолога", "m6"]] },
      m3: { bot: "Здесь нужен взгляд технолога: седина и прежнее окрашивание меняют рецепт. Передал ему вопрос и переписку, ответ придёт сюда же.", opts: [["Начать заново", "m0"]] },
      m4: { bot: "Этого нет в базе, не буду придумывать. Передал вопрос технологу, ответ придёт сюда же.", opts: [["Начать заново", "m0"]] },
      m5: { bot: "Хорошего окрашивания! Пишите в любое время.", opts: [["Начать заново", "m0"]] },
      m6: { bot: "Передал технологу вопрос и всю переписку. Он ответит в рабочее время.", opts: [["Начать заново", "m0"]] } } },
    learn: { sub: "бот · режим «обучение»", start: "l0", steps: {
      l0: { bot: "Вопрос 3 из 10. Покупательница с сухими окрашенными волосами просит шампунь. Что предложите?", opts: [["Шампунь для окрашенных волос и маску", "l1"], ["Любой шампунь по акции", "l2"]] },
      l1: { bot: "Верно. И предложите спрей-уход без смывания: в каталоге он идёт в той же серии.", opts: [["Дальше", "l3"], ["Объясни подробнее", "l4"]] },
      l2: { bot: "Не совсем. Окрашенным волосам нужен уход из серии для окрашенных, посмотрите её в каталоге" + FILE("Каталог ухода.pdf"), opts: [["Попробовать ещё раз", "l0"]] },
      l4: { bot: "Шампунь, маска и несмываемый уход в серии дополняют друг друга. Покупательнице проще взять всё сразу, чем подбирать по одному.", opts: [["Дальше", "l3"]] },
      l3: { bot: "Вопрос 4 из 10. Мастер просит оксид для осветления на два тона. Где посмотрите пропорцию?", opts: [["В техкарте серии", "l5"], ["Спрошу у коллеги", "l6"]] },
      l5: { bot: "Верно. Техкарта всегда под рукой: напишите мне название серии, и я её пришлю. 4 из 4 без ошибок!", opts: [["Начать заново", "l0"]] },
      l6: { bot: "Можно быстрее: пропорции есть в техкарте серии, я пришлю её по названию" + FILE("Техкарта серии.pdf"), opts: [["Понятно, дальше", "l5"]] } } }
  };
  var mode = "master", run = 0;
  function now() { var d = new Date(); return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); }
  function add(html, me) { var d = document.createElement("div"); d.className = "tgx__m pop" + (me ? " me" : ""); d.innerHTML = html; body.appendChild(d); body.scrollTop = body.scrollHeight; return d; }
  function keys(opts) { kb.innerHTML = opts.map(function (o) { return '<button type="button" data-go="' + o[1] + '">' + esc(o[0]) + '</button>'; }).join(""); kb.classList.add("is-on"); }
  function bot(id, delay) {
    var my = ++run, st = FLOW[mode].steps[id]; kb.classList.remove("is-on");
    setTimeout(function () { if (my !== run) return; var t = add('<em class="dots"><i></i><i></i><i></i></em>');
      setTimeout(function () { if (my !== run) return; t.remove(); add(st.bot + "<small>" + now() + "</small>"); keys(st.opts); }, 900); }, delay);
  }
  function start(m) {
    mode = m; body.innerHTML = '<span class="tgx__day">Сегодня</span>'; kb.innerHTML = ""; sub.textContent = FLOW[m].sub;
    [].forEach.call(modes.children, function (b) { var on = b.dataset.m === m; b.classList.toggle("is-on", on); b.setAttribute("aria-selected", on); });
    bot(FLOW[m].start, 250);
  }
  kb.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.go === FLOW[mode].start && /заново/i.test(b.textContent)) { start(mode); return; }
    add(esc(b.textContent) + "<small>" + now() + " <em></em></small>", true); bot(b.dataset.go, 450);
  });
  modes.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b && b.dataset.m !== mode) start(b.dataset.m); });
  start("master");
})();
