/* Activity page (main admin): everything the other two admins changed. Data: activity.js */
(function () {
  var A = window.GogoAccess, G = window.GogoActivity;
  if (!A.isMain()) return;
  var $ = function (id) { return document.getElementById(id); }, esc = A.esc;
  var who = "all", area = "all", limit = 100;
  var seenBefore = G.seen(); // rows newer than this get a "New" mark during this visit
  var AREAS = [["all", "All"], ["notes", "Notes"], ["leads", "Leads"], ["bookings", "Bookings"], ["calendar", "Calendar"], ["pricing", "Pricing"], ["events", "Events"]];
  var ICON = { notes: "message-square-text", leads: "contact", bookings: "book-open-check", calendar: "calendar-range", pricing: "indian-rupee", events: "party-popper" };
  var TONE = { gopal: "bg-amber-400 text-[#164e3f]", leads: "bg-sky-600 text-white" };

  function dayLabel(at) {
    var d = new Date(at), t = new Date(), y = new Date(t.getFullYear(), t.getMonth(), t.getDate() - 1);
    return d.toDateString() === t.toDateString() ? "Today" : d.toDateString() === y.toDateString() ? "Yesterday" : d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  }

  function render() {
    var all = G.list().sort(function (a, b) { return a.at < b.at ? 1 : -1; }), s = A.settings();
    var mine = all.filter(function (x) { return who === "all" || x.by === who; });
    $("whoFilters").innerHTML = [["all", "Both admins"], ["gopal", s.admins.gopal.name], ["leads", s.admins.leads.name]].map(function (w) {
      var on = w[0] === who, n = w[0] === "all" ? all.length : all.filter(function (x) { return x.by === w[0]; }).length;
      return '<button type="button" data-who="' + w[0] + '" aria-pressed="' + on + '" class="px-3.5 py-2 rounded-xl text-sm font-extrabold border ' + (on ? "bg-[#164e3f] border-[#164e3f] text-white" : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50") + '">' + esc(w[1]) + " " + n + "</button>";
    }).join("");
    $("areaFilters").innerHTML = AREAS.map(function (a) {
      var on = a[0] === area, n = a[0] === "all" ? mine.length : mine.filter(function (x) { return x.area === a[0]; }).length;
      return '<button type="button" data-area="' + a[0] + '" aria-pressed="' + on + '" class="px-3 py-1.5 rounded-xl text-xs font-bold ' + (on ? "bg-[#164e3f] text-white" : "bg-slate-100 text-gray-600 hover:bg-gray-200") + '">' + a[1] + " " + n + "</button>";
    }).join("");

    var q = $("activitySearch").value.trim().toLowerCase();
    var rows = mine.filter(function (x) { return (area === "all" || x.area === area) && (!q || [x.title, x.what, x.from, x.to].join(" ").toLowerCase().indexOf(q) >= 0); });
    var last = "";
    $("activityList").innerHTML = rows.slice(0, limit).map(function (x) {
      var d = dayLabel(x.at), head = d !== last ? '<h2 class="px-4 pt-4 pb-1.5 text-sm font-extrabold text-gray-900">' + d + "</h2>" : ""; last = d;
      var a = s.admins[x.by] || { name: "Admin" };
      var change = x.area === "notes" ? '<p class="text-sm text-gray-800 mt-0.5 whitespace-pre-line break-words">' + esc(x.to) + "</p>"
        : '<p class="text-sm text-gray-700 mt-0.5 break-words">' + esc(x.what) + (x.from ? ': <span class="text-gray-500">' + esc(x.from) + '</span> → <b class="text-gray-900">' + esc(x.to) + "</b>" : x.to ? ': <b class="text-gray-900">' + esc(x.to) + "</b>" : "") + "</p>";
      return head + '<div data-entry class="px-4 py-3 flex items-start gap-3 border-b border-gray-100">' +
        '<span class="w-9 h-9 rounded-xl flex items-center justify-center font-black shrink-0 ' + (TONE[x.by] || "bg-gray-200 text-gray-700") + '" aria-hidden="true">' + esc(a.name.trim().charAt(0).toUpperCase()) + "</span>" +
        '<div class="min-w-0 flex-1"><p class="text-sm font-extrabold text-gray-900 break-words">' + esc(x.title) + (x.at > seenBefore ? ' <span class="ml-1 px-1.5 py-0.5 rounded-md bg-red-600 text-white text-[10px] font-black align-middle">New</span>' : "") + "</p>" + change +
        '<p class="text-xs text-gray-500 font-semibold mt-1 flex flex-wrap items-center gap-x-1.5"><i data-lucide="' + (ICON[x.area] || "history") + '" class="w-3.5 h-3.5"></i>' + esc(a.name) + " · " + new Date(x.at).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" }) + "</p></div></div>";
    }).join("") || '<p class="py-12 px-4 text-center text-sm text-gray-500">' + (all.length ? "Nothing matches this filter." : "No changes yet. When the other two admins change something or write a note, it shows here.") + "</p>";
    $("moreBtn").classList.toggle("hidden", rows.length <= limit);
    if (window.lucide) lucide.createIcons();
  }

  $("whoFilters").addEventListener("click", function (e) { var b = e.target.closest("[data-who]"); if (b) { who = b.dataset.who; limit = 100; render(); } });
  $("areaFilters").addEventListener("click", function (e) { var b = e.target.closest("[data-area]"); if (b) { area = b.dataset.area; limit = 100; render(); } });
  $("activitySearch").addEventListener("input", render);
  $("moreBtn").addEventListener("click", function () { limit += 100; render(); });
  var look = function () { if (!document.hidden) G.markSeen(); };
  window.addEventListener("storage", function (e) { if (e.key === G.KEY || e.key === A.KEY || e.key === null) { render(); look(); } });
  document.addEventListener("visibilitychange", look);
  document.addEventListener("DOMContentLoaded", look);
  render();
})();
