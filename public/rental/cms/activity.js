/* What the other two admins change, kept for the main admin (localStorage "gogo_activity", newest last).
   Load it right after access.js on every admin page. It compares the saved data before and after each save,
   so every button on those pages is covered without extra code. Changes by the main admin are not recorded.
   Entry: { id, at, by, area, ref, title, what, from, to }   area: notes | leads | bookings | calendar | pricing | events */
(function () {
  var A = window.GogoAccess, KEY = "gogo_activity", SEEN = "gogo_activity_seen", BACKFILL = "gogo_activity_notes_v1", MAX = 2000;
  var rawSet = Storage.prototype.setItem, rawRemove = Storage.prototype.removeItem;
  var me = A.current();

  function parse(raw, fallback) { try { var v = JSON.parse(raw); return v == null ? fallback : v; } catch (e) { return fallback; } }
  function arr(raw) { var v = parse(raw, []); return Array.isArray(v) ? v : []; }
  function list() { return arr(localStorage.getItem(KEY)); }
  function write(entries) { rawSet.call(localStorage, KEY, JSON.stringify(entries.slice(-MAX))); }
  function day(iso) { var p = String(iso).split("-"); return p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : ""; }
  function inr(n) { return "₹" + Number(n).toLocaleString("en-IN"); }
  function byId(items) { var o = {}; items.forEach(function (x) { if (x && x.id) o[x.id] = x; }); return o; }
  function newId() { return "A" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  // ---- What changed, per kind of saved data. Each returns [{ area, ref, title, what, from, to }] ----
  var DIFF = {
    gogo_leads_db: function (a, b) {
      var out = [], old = byId(arr(a));
      arr(b).forEach(function (l) {
        var o = old[l.id], title = l.name || l.email || l.phone || "Lead";
        var add = function (area, what, from, to) { out.push({ area: area, ref: l.id, title: title, what: what, from: from || "", to: to || "" }); };
        if (!o) { if (l.source !== "Website login" && l.source !== "Newsletter") add("leads", "Lead added", "", [l.phone, l.source, l.message].filter(Boolean).join(" · ")); return; }
        // "Lost" was renamed and "Booked" is set by itself when a lead books: nobody did that by hand
        if (o.status !== l.status && o.status !== "Lost" && !(l.bookedSeen && !o.bookedSeen)) add("leads", "Status", o.status, l.status);
        if ((o.followUp || "") !== (l.followUp || "")) add("leads", "Follow up on", day(o.followUp), l.followUp ? day(l.followUp) : "removed");
        (l.notes || []).slice((o.notes || []).length).forEach(function (n) { add("notes", "Note", "", n.text); });
      });
      return out;
    },
    gogo_bookings_db: function (a, b) {
      var out = [], old = byId(arr(a)), now = byId(arr(b));
      var add = function (x, what, from, to) { out.push({ area: "bookings", ref: x.id, title: (x.leadName || "Booking") + " " + x.id, what: what, from: from || "", to: to || "" }); };
      Object.keys(now).forEach(function (id) {
        var x = now[id], o = old[id];
        if (!o) return add(x, "Booking added", "", [x.packageName, x.tripDate && "trip " + day(x.tripDate)].filter(Boolean).join(" · "));
        if (o.status !== x.status) add(x, "Status", o.status, x.status);
        if ((o.tripDate || "") !== (x.tripDate || "")) add(x, "Trip date", day(o.tripDate), day(x.tripDate));
        (x.campers || []).forEach(function (c, i) { var p = (o.campers || [])[i]; if (c.reminderSentAt && (!p || p.reminderSentAt !== c.reminderSentAt)) add(x, "ID link sent", "", c.name || "Camper " + (c.no || i + 1)); });
      });
      Object.keys(old).forEach(function (id) { if (!now[id]) add(old[id], "Booking deleted", "", [old[id].packageName, old[id].tripDate && "trip " + day(old[id].tripDate)].filter(Boolean).join(" · ")); });
      return out;
    },
    gogo_calendar: function (a, b) {
      var out = [], base = { dailyCapacity: 50, weekdayMode: "open", weekdayMinGroup: 25, overrides: {} };
      var o = Object.assign({}, base, parse(a, {})), n = Object.assign({}, base, parse(b, {})), was = o.overrides || {}, is = n.overrides || {};
      var word = { blocked: "Closed", open: "Open for everyone" }, mode = { open: "Open for everyone", min: "Big groups only", blocked: "Closed" };
      Object.keys(Object.assign({}, was, is)).sort().forEach(function (d) {
        if (was[d] !== is[d]) out.push({ area: "calendar", ref: d, title: day(d), what: "Date", from: word[was[d]] || "Normal", to: word[is[d]] || "Normal" });
      });
      if (+o.dailyCapacity !== +n.dailyCapacity) out.push({ area: "calendar", ref: "capacity", title: "Slot rules", what: "Max campers per day", from: String(o.dailyCapacity), to: String(n.dailyCapacity) });
      if (o.weekdayMode !== n.weekdayMode) out.push({ area: "calendar", ref: "weekday", title: "Slot rules", what: "Weekdays", from: mode[o.weekdayMode] || "", to: mode[n.weekdayMode] || "" });
      if (n.weekdayMode === "min" && +o.weekdayMinGroup !== +n.weekdayMinGroup) out.push({ area: "calendar", ref: "group", title: "Slot rules", what: "Smallest weekday group", from: String(o.weekdayMinGroup), to: String(n.weekdayMinGroup) });
      return out;
    },
    gogo_pricing_incl: function (a, b) {
      var P = window.GogoPricing; if (!P) return [];
      var o = parse(a, null) || P.DEFAULTS, n = parse(b, null) || P.DEFAULTS, out = [];
      (n.tiers || []).forEach(function (t, i) {
        var p = o.tiers[i]; if (p && +p.rate !== +t.rate) out.push({ area: "pricing", ref: "tier" + i, title: t.max ? t.min + "–" + t.max + " people" : t.min + "+ people", what: "Price per person", from: inr(p.rate), to: inr(t.rate) });
      });
      if (+o.gstPct !== +n.gstPct) out.push({ area: "pricing", ref: "gst", title: "GST", what: "GST", from: o.gstPct + "%", to: n.gstPct + "%" });
      return out;
    },
    gogo_inventory_stock: function (a, b) {
      var I = window.GogoInventory, o = parse(a, {}), n = parse(b, {});
      return (I && I.ITEMS || []).filter(function (it) { return (it.id in n) && +(it.id in o ? o[it.id] : it.defaultStock) !== +n[it.id]; }).map(function (it) {
        return { area: "bookings", ref: "stock-" + it.id, title: it.name, what: "Stock", from: String(it.id in o ? o[it.id] : it.defaultStock), to: String(n[it.id]) };
      });
    },
    gogo_events: function (a, b) { return a == null ? [] : items(a, b, "Event", { name: "Name", status: "Status", startDate: "Start date", endDate: "End date", seats: "Seats", ratePerPerson: "Price", booking: "Button", category: "Category", featured: "Homepage banner" }); },
    gogo_activities: function (a, b) { return a == null ? [] : items(a, b, "Activity", { name: "Name", desc: "Description", icon: "Icon" }); }
  };
  function items(a, b, kind, fields) {
    var out = [], old = byId(arr(a)), now = byId(arr(b)), show = function (v) { return v === true ? "Yes" : v === false || v == null || v === "" ? "None" : String(v); };
    var add = function (x, what, from, to) { out.push({ area: "events", ref: x.id, title: x.name || x.title || kind, what: what, from: from || "", to: to || "" }); };
    Object.keys(now).forEach(function (id) {
      var x = now[id], o = old[id], n = out.length; if (!o) return add(x, kind + " added");
      Object.keys(fields).forEach(function (f) { if (show(o[f]) !== show(x[f])) add(x, fields[f], show(o[f]), show(x[f])); });
      var bare = function (v) { var c = Object.assign({}, v); delete c.updatedAt; return JSON.stringify(c); };
      if (out.length === n && bare(o) !== bare(x)) add(x, kind + " details changed");
    });
    Object.keys(old).forEach(function (id) { if (!now[id]) add(old[id], kind + " deleted"); });
    return out;
  }

  function record(changes) {
    if (!changes.length) return;
    var all = list(), now = new Date();
    changes.forEach(function (c) {
      // The same setting changed again within a minute (typing a date, tapping + + +): keep one line
      var last = all[all.length - 1];
      if (c.from && last && last.by === me.id && last.area === c.area && last.ref === c.ref && last.what === c.what && last.from && now - new Date(last.at) < 60000) {
        last.to = c.to; last.at = now.toISOString();
        if (last.from === last.to) all.pop();
        return;
      }
      all.push(Object.assign({ id: newId(), at: now.toISOString(), by: me.id }, c));
    });
    write(all);
  }

  if (me && !A.isMain()) {
    // Sample data and one-time switches run on the first visit; those are not changes by an admin
    var ready = { gogo_leads_db: "gogo_demo_five_v1", gogo_bookings_db: "gogo_demo_five_v1", gogo_calendar: "gogo_calendar_weekdays_open_v1" };
    var watch = function (store, key, before) {
      if (store !== localStorage || !DIFF[key] || (ready[key] && !localStorage.getItem(ready[key]))) return;
      try { record(DIFF[key](before, localStorage.getItem(key))); } catch (e) { console.warn("Activity was not recorded", e); }
    };
    Storage.prototype.setItem = function (key, value) { var before = this === localStorage && DIFF[key] ? this.getItem(key) : null; rawSet.call(this, key, value); watch(this, key, before); };
    Storage.prototype.removeItem = function (key) { var before = this === localStorage && DIFF[key] ? this.getItem(key) : null; rawRemove.call(this, key); watch(this, key, before); };
  }

  // Notes written before this page existed are brought in once
  try {
    if (!localStorage.getItem(BACKFILL)) {
      var s = A.settings(), have = list(), older = [];
      arr(localStorage.getItem("gogo_leads_db")).forEach(function (l) {
        (l.notes || []).forEach(function (n) {
          var by = ["gopal", "leads"].filter(function (id) { return s.admins[id].name === n.by; })[0];
          if (by) older.push({ id: newId(), at: n.at, by: by, area: "notes", ref: l.id, title: l.name || l.email || l.phone || "Lead", what: "Note", from: "", to: n.text });
        });
      });
      if (older.length) write(older.concat(have).sort(function (x, y) { return x.at < y.at ? -1 : 1; }));
      rawSet.call(localStorage, BACKFILL, "1");
    }
  } catch (e) {}

  function seen() { return localStorage.getItem(SEEN) || ""; }
  function unread() { var t = seen(); return list().filter(function (x) { return x.at > t; }).length; }
  function markSeen() { rawSet.call(localStorage, SEEN, new Date().toISOString()); badge(); }

  // Number of new changes: on the main admin's Activity link, and on the ☰ button on phones
  function badge() {
    var n = unread();
    document.querySelectorAll('#adminNav a[href="activity.html"], #adminMenu a[href="activity.html"], #adminMenuBtn').forEach(function (el) {
      var b = el.querySelector("[data-badge]");
      if (!b) { b = document.createElement("span"); b.dataset.badge = ""; b.className = "ad-nav__badge"; el.appendChild(b); }
      b.textContent = n > 99 ? "99+" : n; b.hidden = !n;
      b.setAttribute("aria-label", n + " new");
    });
  }
  if (A.isMain()) {
    document.addEventListener("DOMContentLoaded", badge);
    window.addEventListener("storage", function (e) { if (e.key === KEY || e.key === SEEN || e.key === null) badge(); });
  }

  window.GogoActivity = { KEY: KEY, list: list, seen: seen, unread: unread, markSeen: markSeen };
})();
