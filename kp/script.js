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
    var r = [["23:42", "Мастер · Россия", "База 7, хочу 9, что взять?", "ok"], ["23:15", "Мастер · Казахстан", "Чем нейтрализовать желтизну после осветления?", "ok"], ["22:58", "Дистрибьютор", "Есть ли сертификат на новую серию ухода?", "tech"], ["18:20", "Продавец · магазин", "Что предложить к шампуню для окрашенных?", "ok"], ["16:05", "Мастер · Беларусь", "Можно ли смешивать оттенки двух разных серий?", "tech"]];
    return '<div class="cab__top"><h4>Вопросы</h4><span class="cab__sync"><i></i>Отвечено сразу: 3 из 5</span></div><div class="qs"><div class="qs__row qs__head"><span>Время</span><span>Кто</span><span>Вопрос</span><span>Статус</span></div>' + r.map(function (x) {
      return '<div class="qs__row"><span>' + x[0] + '</span><b>' + x[1] + '</b><span>' + x[2] + '</span>' + (x[3] === "ok" ? '<span class="st-ok">ответил помощник</span>' : '<span class="st-tech">передан технологу</span>') + '</div>';
    }).join("") + '</div>';
  },
  kb: function () {
    var f = [["Техкарты", "свой бренд"], ["Палитры красителей", "4 бренда"], ["Таблицы смешивания", "оксиды и пропорции"], ["Уход и стайлинг", "каталоги серий"], ["Одноразовые изделия", "каталог"], ["Частые вопросы", "ответы технолога"]];
    return '<div class="cab__top"><h4>База знаний</h4><span class="cab__btn">+ Добавить файл</span></div><div class="kb">' + f.map(function (x) {
      return '<div class="kb__card"><i></i><b>' + x[0] + '</b><small>' + x[1] + '</small><span>в базе</span></div>';
    }).join("") + '</div><p class="cab__hint">Помощник отвечает только по этим файлам. Добавили техкарту новинки, и он уже знает о ней.</p>';
  },
  learn: function () {
    var r = [["Продавец 1", 100, "10/10"], ["Продавец 2", 70, "7/10"], ["Продавец 3", 40, "4/10"], ["Продавец 4", 10, "1/10"]];
    return '<div class="cab__top"><h4>Обучение продавцов</h4><span class="cab__sync"><i></i>10 вопросов по ассортименту</span></div>' + r.map(function (x) {
      return '<div class="lr__row"><b>' + x[0] + '<small>магазин</small></b><div class="lr__bar"><b style="width:' + x[1] + '%"></b></div><span>' + x[2] + '</span></div>';
    }).join("") + '<p class="cab__hint">Видно, кто из новых продавцов прошёл ассортимент и на каких вопросах ошибся.</p>';
  },
  check: function () {
    var c = [["Чем нейтрализовать желтизну после осветления?", "Тонирование с фиолетовым пигментом. Оттенок и время — по техкарте тонирующей серии."], ["Что предложить к шампуню для окрашенных?", "Маску и несмываемый уход из той же серии."]];
    return '<div class="cab__top"><h4>Проверка технологом</h4><span class="cab__sync cab__sync--warn"><i></i>2 ответа ждут проверки</span></div><div class="ck">' + c.map(function (x) {
      return '<div class="ck__card"><div class="ck__q">' + x[0] + '</div><div class="ck__a">' + x[1] + '</div><div class="ck__btns"><span>Верно</span><span>Поправить</span></div></div>';
    }).join("") + '</div>';
  }
};
function cab(el, key) {
  el.innerHTML = '<div class="cab__bar"><i></i><i></i><i></i><span>Кабинет технолога</span></div><div class="cab__body"><aside class="cab__side"><img src="logo.png" alt="">' + NAV.map(function (n) { return '<span class="' + (n[0] === key ? "is-on" : "") + '">' + n[1] + '</span>'; }).join("") + '</aside><div class="cab__main">' + PANELS[key]() + '</div></div>';
}
cab(document.getElementById("heroCab"), "q");
(function () {
  var tabs = document.getElementById("cabTabs"), box = document.getElementById("mainCab"), cur = "q";
  function draw() {
    tabs.innerHTML = NAV.map(function (n) { return '<button type="button" role="tab" aria-selected="' + (n[0] === cur) + '" data-k="' + n[0] + '" class="' + (n[0] === cur ? "is-on" : "") + '">' + n[1] + '</button>'; }).join("");
    cab(box, cur);
  }
  tabs.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; cur = b.dataset.k; draw(); });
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
  var bg = document.querySelector(".zh__photo > img"), top = document.querySelector(".hx .soma__top"), st = document.querySelector(".hx .stage");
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
