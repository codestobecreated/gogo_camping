/* Team & Access page: the main admin decides what the other two admins see (access.js reads it) */
(function () {
  var A = window.GogoAccess;
  if (!A.isMain()) return;
  var $ = function (id) { return document.getElementById(id); }, esc = A.esc;
  var FIELD = "w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:border-[#164e3f] text-sm";

  function toast(msg) { var t = $("toast"); t.textContent = msg; t.classList.remove("hidden"); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.add("hidden"); }, 2400); }
  function change(fn, msg) { var s = A.settings(); fn(s); A.save(s); toast(msg); }
  function link(id) { return location.origin + "/rental/cms/" + (A.pagesFor(A.settings().admins[id])[0] || { href: "./" }).href.replace("./", "") + "?as=" + id; }
  function counts(id) {
    var bookings = []; try { bookings = JSON.parse(localStorage.getItem("gogo_bookings_db") || "[]"); } catch (e) {}
    var n = function (list) { return list.filter(function (x) { return x.assignedTo === id; }).length; };
    return { leads: n(window.GogoLeads.all()), bookings: n(bookings) };
  }

  function card(a) {
    var c = counts(a.id);
    var scope = function (kind, label) {
      if (!A.can(kind, a)) return "";
      return '<fieldset class="pt-3"><legend class="text-xs font-extrabold text-gray-800 mb-1.5">' + label + '</legend><div class="flex flex-wrap gap-x-5 gap-y-2">' +
        [["all", "All of them"], ["assigned", "Only assigned to " + a.name]].map(function (o) {
          return '<label class="flex items-center gap-2 text-sm text-gray-700 cursor-pointer"><input type="radio" name="' + a.id + "-" + kind + '" data-scope="' + kind + '" value="' + o[0] + '" class="w-4 h-4 accent-[#164e3f]"' + (a.scope[kind] === o[0] ? " checked" : "") + ">" + esc(o[1]) + "</label>";
        }).join("") + "</div></fieldset>";
    };
    return '<section data-admin="' + a.id + '" class="bg-white rounded-2xl border border-gray-200 shadow-2xs p-5 space-y-4">' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
        '<label class="block"><span class="block text-xs font-extrabold text-gray-800 mb-1">Name</span><input data-text="name" maxlength="40" value="' + esc(a.name) + '" class="' + FIELD + '"></label>' +
        '<label class="block"><span class="block text-xs font-extrabold text-gray-800 mb-1">Role</span><input data-text="role" maxlength="40" value="' + esc(a.role) + '" class="' + FIELD + '"></label></div>' +
      '<p class="text-xs font-semibold text-gray-600">Assigned now: ' + c.leads + (c.leads === 1 ? " lead" : " leads") + ", " + c.bookings + (c.bookings === 1 ? " booking" : " bookings") + "</p>" +
      '<div class="border border-gray-200 rounded-xl divide-y divide-gray-100">' + A.PERMS.map(function (p) {
        var off = p.needs && a.perms.indexOf(p.needs) < 0, on = A.can(p.id, a);
        return '<label class="flex items-center justify-between gap-4 px-3.5 py-2.5 ' + (p.needs ? "pl-7 " : "") + (off ? "opacity-45" : "cursor-pointer hover:bg-gray-50") + '"><span><span class="block text-sm font-bold text-gray-900">' + esc(p.label) + '</span><span class="block text-xs text-gray-500">' + esc(p.hint) + "</span></span>" +
          '<span class="relative shrink-0"><input type="checkbox" role="switch" data-perm-id="' + p.id + '" class="peer sr-only"' + (on ? " checked" : "") + (off ? " disabled" : "") + '><span class="block w-10 h-6 rounded-full bg-gray-300 peer-checked:bg-[#164e3f] peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-[#164e3f] transition"></span><span class="absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition peer-checked:translate-x-4"></span></span></label>';
      }).join("") + "</div>" + scope("bookings", "Which bookings") + scope("leads", "Which leads") +
      '<div class="flex flex-wrap gap-2 pt-1"><a href="' + link(a.id) + '" target="_blank" rel="noopener" class="px-4 py-2.5 rounded-xl bg-[#164e3f] hover:bg-[#0f382d] text-white text-xs font-extrabold">Open this panel</a>' +
      '<button type="button" data-copy class="px-4 py-2.5 rounded-xl border border-gray-300 hover:bg-gray-50 text-xs font-bold text-gray-700">Copy panel link</button></div></section>';
  }

  function render() {
    var s = A.settings();
    if (document.activeElement !== $("mainName")) $("mainName").value = s.admins.main.name;
    $("newLeadsTo").innerHTML = A.assignOptions(s.newLeadsTo).replace(">Unassigned<", ">Nobody (I assign them)<");
    $("teamCards").innerHTML = card(s.admins.gopal) + card(s.admins.leads);
    if (window.lucide) lucide.createIcons();
  }

  $("mainName").addEventListener("change", function () { var v = this.value.trim(); if (!v) { render(); return; } change(function (s) { s.admins.main.name = v; }, "Name saved"); render(); });
  $("newLeadsTo").addEventListener("change", function () { var v = this.value; change(function (s) { s.newLeadsTo = v; }, v ? "New leads go to " + A.adminName(v) : "New leads stay unassigned"); });
  $("teamCards").addEventListener("change", function (e) {
    var id = e.target.closest("[data-admin]").dataset.admin, t = e.target, name = A.adminName(id);
    if (t.dataset.permId) {
      var p = A.PERMS.filter(function (x) { return x.id === t.dataset.permId; })[0];
      change(function (s) { var a = s.admins[id]; a.perms = a.perms.filter(function (x) { return x !== p.id; }); if (t.checked) a.perms.push(p.id); }, p.label + (t.checked ? " is on for " : " is off for ") + name);
    } else if (t.dataset.scope) {
      change(function (s) { s.admins[id].scope[t.dataset.scope] = t.value; }, name + " sees " + (t.value === "all" ? "all " : "only assigned ") + t.dataset.scope);
    } else if (t.dataset.text) {
      var v = t.value.trim();
      if (v) change(function (s) { s.admins[id][t.dataset.text] = v; }, "Saved");
    }
    var focus = t.dataset.permId ? '[data-admin="' + id + '"] [data-perm-id="' + t.dataset.permId + '"]' : null;
    render();
    if (focus) document.querySelector(focus).focus({ preventScroll: true });
  });
  $("teamCards").addEventListener("click", function (e) {
    if (!e.target.closest("[data-copy]")) return;
    var url = link(e.target.closest("[data-admin]").dataset.admin);
    (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { toast("Link copied"); }, function () { window.prompt("Copy this link", url); });
  });
  window.addEventListener("storage", function (e) { if ([window.GogoLeads.KEY, "gogo_bookings_db", A.KEY].indexOf(e.key) >= 0) render(); });
  render();
})();
