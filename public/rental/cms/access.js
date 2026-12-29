/* GOGOCamping admin panels: who is using the CMS and what they may see.
   Three admins: the main admin sees everything and decides what the other two see (Team & Access page).
   Load it at the top of an admin page:  <script src="access.js" data-page="bookings"></script>
     data-perm="revenue"  on an element: hidden unless this admin has that permission
     data-main            on an element: hidden for everyone but the main admin
   Settings live in localStorage "gogo_admin_access".
   NOTE: this is a static site without real logins. This only decides what each panel SHOWS;
   it does not protect the data. Real logins need a server and a database. */
(function () {
  var KEY = "gogo_admin_access";
  var SESSION = "gogo_admin_session";

  var PERMS = [
    { id: "bookings", label: "Bookings", hint: "Bookings list and details" },
    { id: "bookingsEdit", label: "Change bookings", hint: "Add, change status, delete", needs: "bookings" },
    { id: "revenue", label: "Amounts & revenue", hint: "Prices paid, revenue charts, CSV export", needs: "bookings" },
    { id: "members", label: "Logged-in members", hint: "Members list on the bookings page", needs: "bookings" },
    { id: "pricing", label: "Pricing & GST", hint: "Change prices on the booking page", needs: "bookings" },
    { id: "calendar", label: "Calendar Control", hint: "Open / close dates, daily capacity" },
    { id: "events", label: "Events", hint: "Add and edit events" },
    { id: "leads", label: "Leads", hint: "Leads, status and notes" }
  ];
  var PAGES = [
    { id: "bookings", label: "Bookings", href: "./", perm: "bookings" },
    { id: "leads", label: "Leads", href: "leads.html", perm: "leads" },
    { id: "calendar", label: "Calendar", href: "calendar.html", perm: "calendar" },
    { id: "events", label: "Events", href: "events.html", perm: "events" },
    { id: "activity", label: "Activity", href: "activity.html", main: true },
    { id: "team", label: "Team & Access", href: "team.html", main: true }
  ];
  var DEFAULTS = {
    newLeadsTo: "leads",
    admins: {
      main: { name: "Admin", role: "Main admin" },
      gopal: { name: "Gopal", role: "Bookings & Calendar", perms: ["bookings", "bookingsEdit", "revenue", "members", "pricing", "calendar"], scope: { bookings: "all", leads: "assigned" } },
      leads: { name: "Lead Admin", role: "Leads", perms: ["leads"], scope: { bookings: "assigned", leads: "assigned" } }
    }
  };
  var IDS = ["main", "gopal", "leads"];

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  function settings() {
    var out = clone(DEFAULTS), saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    if (saved && saved.admins) {
      IDS.forEach(function (id) {
        var s = saved.admins[id]; if (!s) return;
        var a = out.admins[id];
        if (s.name) a.name = String(s.name);
        if (s.role) a.role = String(s.role);
        if (id !== "main") {
          if (Array.isArray(s.perms)) a.perms = s.perms.filter(function (p) { return PERMS.some(function (x) { return x.id === p; }); });
          if (s.scope) ["bookings", "leads"].forEach(function (k) { if (s.scope[k] === "all" || s.scope[k] === "assigned") a.scope[k] = s.scope[k]; });
        }
      });
      if (saved.newLeadsTo === "" || IDS.indexOf(saved.newLeadsTo) >= 0) out.newLeadsTo = saved.newLeadsTo;
    }
    IDS.forEach(function (id) { out.admins[id].id = id; });
    return out;
  }
  function save(next) { localStorage.setItem(KEY, JSON.stringify(next)); }

  // ---- Who is here: ?as=main|gopal|leads, then this tab, then the last panel used on this device ----
  function readSession() {
    var as = (new URLSearchParams(location.search).get("as") || "").toLowerCase();
    if (IDS.indexOf(as) >= 0) { setSession(as); return as; }
    var id = null;
    try { id = sessionStorage.getItem(SESSION) || localStorage.getItem(SESSION); } catch (e) {}
    return IDS.indexOf(id) >= 0 ? id : null;
  }
  function setSession(id) { try { sessionStorage.setItem(SESSION, id); localStorage.setItem(SESSION, id); } catch (e) {} }
  var userId = readSession();
  if (userId) { try { sessionStorage.setItem(SESSION, userId); } catch (e) {} }

  function current() { return userId ? settings().admins[userId] : null; }
  function isMain() { return userId === "main"; }
  function can(perm, admin) {
    var a = admin || current();
    if (!a) return false;
    if (a.id === "main") return true;
    var p = PERMS.filter(function (x) { return x.id === perm; })[0];
    return a.perms.indexOf(perm) >= 0 && (!p || !p.needs || a.perms.indexOf(p.needs) >= 0);
  }
  function pagesFor(a) { return PAGES.filter(function (p) { return p.main ? a.id === "main" : can(p.perm, a); }); }
  // Which records this admin sees: all of them, or only the ones assigned to them ("bookings" | "leads")
  function visible(kind, list) {
    var a = current();
    if (!a || !can(kind)) return [];
    if (a.id === "main" || a.scope[kind] === "all") return list.slice();
    return list.filter(function (x) { return x.assignedTo === a.id; });
  }
  function assignOptions(value) {
    var s = settings();
    return '<option value="">Unassigned</option>' + IDS.map(function (id) {
      return '<option value="' + id + '"' + (id === value ? " selected" : "") + ">" + esc(s.admins[id].name) + "</option>";
    }).join("");
  }
  function adminName(id) { var a = settings().admins[id]; return a ? a.name : "Unassigned"; }

  // ---- Page guard (runs before the page below it is drawn) ----
  var script = document.currentScript;
  var pageId = script && script.dataset.page;
  var me = current();
  var css = "";
  if (!me) css += "body{visibility:hidden}#adminChooser{visibility:visible}";
  else {
    PERMS.forEach(function (p) { if (!can(p.id)) css += '[data-perm="' + p.id + '"]{display:none!important}'; });
    if (!isMain()) css += "[data-main]{display:none!important}";
    var allowed = pagesFor(me);
    if (pageId && !allowed.some(function (p) { return p.id === pageId; })) {
      css += "body{visibility:hidden}";
      if (allowed.length) location.replace(allowed[0].href);
      else css += "#adminChooser{visibility:visible}";
    }
  }
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  function initial(name) { return esc((name || "?").trim().charAt(0).toUpperCase()); }

  function chooser(closable) {
    var old = document.getElementById("adminChooser"); if (old) old.remove();
    var s = settings(), host = document.getElementById("adminNav"), box = document.createElement("div");
    var tones = { main: "bg-[#164e3f] text-white", gopal: "bg-amber-400 text-[#164e3f]", leads: "bg-sky-600 text-white" };
    box.id = "adminChooser";
    box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Choose your admin panel");
    box.className = "fixed inset-0 z-[90] overflow-y-auto bg-[#F0EADD] text-gray-800 flex items-start sm:items-center justify-center p-4";
    box.innerHTML = '<div class="w-full max-w-3xl py-8">' +
      '<div class="text-center mb-7"><div class="text-xl font-black text-[#164e3f]">GOGOCamping</div>' +
      '<h1 class="text-2xl sm:text-3xl text-gray-900 mt-1">Choose your panel</h1></div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-3 gap-4">' + IDS.map(function (id) {
        var a = s.admins[id], pages = pagesFor(a).map(function (p) { return p.label; });
        return '<button type="button" data-choose="' + id + '" class="text-left bg-white border border-gray-200 hover:border-[#164e3f] rounded-2xl p-5 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-[#164e3f]">' +
          '<span class="w-11 h-11 rounded-xl flex items-center justify-center text-lg font-black ' + tones[id] + '">' + initial(a.name) + "</span>" +
          '<span class="block text-base font-extrabold text-gray-900 mt-3 break-words">' + esc(a.name) + "</span>" +
          '<span class="block text-xs font-semibold text-gray-500">' + esc(a.role) + "</span>" +
          '<span class="block text-xs text-gray-600 mt-3">' + (pages.length ? pages.map(esc).join(" · ") : "No access yet") + "</span></button>";
      }).join("") + "</div>" +
      (closable ? '<div class="text-center mt-6"><button type="button" data-close-chooser class="text-sm font-bold text-gray-600 underline">Stay on this panel</button></div>' : "") + "</div>";
    (host ? host.closest("header").parentNode : document.body).appendChild(box);
    var first = box.querySelector("[data-choose]"); if (first) first.focus();
  }

  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-choose]");
    if (c) {
      var a = settings().admins[c.dataset.choose], pages = pagesFor(a);
      if (!pages.length) { c.querySelector("span:last-child").textContent = "No access yet. Ask the main admin."; return; }
      setSession(a.id);
      // Leave out any old ?as= so the new choice counts
      var target = new URL(pages[0].href, location.origin + "/rental/cms/");
      if (target.pathname === location.pathname && !location.search) location.reload(); else location.href = target.href;
      return;
    }
    if (e.target.closest("[data-close-chooser]")) { document.getElementById("adminChooser").remove(); return; }
    if (e.target.closest("[data-switch-panel]")) chooser(true);
  });

  document.addEventListener("DOMContentLoaded", function () {
    var a = current();
    if (!a || !pagesFor(a).length) { chooser(false); return; }
    var nav = document.getElementById("adminNav"), menu = document.getElementById("adminMenu"), user = document.getElementById("adminUser"), menuBtn = document.getElementById("adminMenuBtn");
    if (nav && menu && user && menuBtn) {
      var pages = pagesFor(a);
      var links = pages.map(function (p) { return '<a href="' + p.href + '"' + (p.id === pageId ? ' aria-current="page"' : "") + ">" + esc(p.label) + "</a>"; }).join("");
      var avatar = '<span class="ad-nav__avatar" aria-hidden="true">' + initial(a.name) + "</span>";
      document.getElementById("adminLogo").href = pages[0].href;
      nav.innerHTML = links;
      user.innerHTML = '<button type="button" id="adminUserBtn" class="ad-nav__user-btn" aria-expanded="false" aria-controls="adminDrop">' + avatar + "<span>" + esc(a.name) + '</span><i data-lucide="chevron-down"></i></button>' +
        '<div id="adminDrop" class="ad-nav__drop" hidden><div class="ad-nav__who">' + esc(a.name) + "<small>" + esc(a.role) + "</small></div>" +
        '<button type="button" data-switch-panel><i data-lucide="users"></i>Switch panel</button><a href="/rental/"><i data-lucide="external-link"></i>Booking site</a></div>';
      menu.innerHTML = '<div class="ad-nav__menu-user">' + avatar + "<span>" + esc(a.name) + "<small>" + esc(a.role) + "</small></span></div>" + links +
        '<button type="button" data-switch-panel>Switch panel</button><a href="/rental/">Booking site</a>';

      var drop = document.getElementById("adminDrop"), userBtn = document.getElementById("adminUserBtn");
      var openDrop = function (on) { drop.hidden = !on; userBtn.setAttribute("aria-expanded", on); };
      var openMenu = function (on) { menu.hidden = !on; menuBtn.setAttribute("aria-expanded", on); menuBtn.setAttribute("aria-label", on ? "Close menu" : "Open menu"); };
      userBtn.addEventListener("click", function () { openDrop(drop.hidden); });
      menuBtn.addEventListener("click", function () { openMenu(menu.hidden); });
      document.addEventListener("click", function (e) {
        if (!user.contains(e.target) || e.target.closest("[data-switch-panel]")) openDrop(false);
        if (!e.target.closest(".ad-nav") || e.target.closest("[data-switch-panel]")) openMenu(false);
      });
      document.addEventListener("keydown", function (e) {
        if (e.key !== "Escape") return;
        if (!drop.hidden) { openDrop(false); userBtn.focus(); }
        if (!menu.hidden) { openMenu(false); menuBtn.focus(); }
      });
    }
    if (window.lucide) lucide.createIcons();
  });

  // The main admin changed the access in another tab: open panels follow at once
  window.addEventListener("storage", function (e) { if (e.key === KEY && !isMain()) location.reload(); });

  window.GogoAccess = {
    KEY: KEY, IDS: IDS, PERMS: PERMS, PAGES: PAGES, DEFAULTS: clone(DEFAULTS),
    settings: settings, save: save, current: current, isMain: isMain, can: can, pagesFor: pagesFor,
    visible: visible, assignOptions: assignOptions, adminName: adminName, esc: esc
  };
})();
