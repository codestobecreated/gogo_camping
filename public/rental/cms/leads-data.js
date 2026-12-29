/* Leads for the admin panels (localStorage "gogo_leads_db").
   A lead comes from: a login on the booking site with no booking yet, a newsletter sign-up,
   or an admin adding one by hand. New leads go to the admin chosen on Team & Access. */
(function () {
  var KEY = "gogo_leads_db";
  var STATUSES = ["New", "Contacted", "Interested", "Booked", "Not interested"];

  function read(key, fallback) { try { var v = JSON.parse(localStorage.getItem(key) || "null"); return v == null ? fallback : v; } catch (e) { return fallback; } }
  function phoneKey(p) { return String(p || "").replace(/\D/g, "").slice(-10); }
  function mailKey(m) { return String(m || "").trim().toLowerCase(); }
  function same(a, b) {
    var p = phoneKey(a.phone), m = mailKey(a.email);
    return (p.length === 10 && p === phoneKey(b.phone)) || (!!m && m === mailKey(b.email));
  }
  // Two different mobile numbers are two people, even with one shared email (family, office)
  function samePerson(a, b) {
    var p = phoneKey(a.phone), q = phoneKey(b.phone);
    return p.length === 10 && q.length === 10 ? p === q : same(a, b);
  }
  function newId() { return "L" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function save(list) { localStorage.setItem(KEY, JSON.stringify(list)); }

  function make(data) {
    var now = new Date().toISOString();
    return Object.assign({
      id: newId(), name: "", phone: "", email: "", source: "Added by admin", message: "",
      status: "New", assignedTo: window.GogoAccess ? window.GogoAccess.settings().newLeadsTo : "",
      followUp: "", notes: [], createdAt: now, updatedAt: now
    }, data);
  }

  // (the 5 sample people have a sample booking too; that one does not count, so they show as leads)
  // Reads the leads and brings in new logins / sign-ups; a lead who has booked moves to "Booked" once
  function all() {
    var leads = read(KEY, []), bookings = read("gogo_bookings_db", []), changed = false;
    var hasBooked = function (x) { return bookings.some(function (b) { return !b.demo && b.status !== "Cancelled" && same(x, b); }); };
    read("gogo_members_db", []).forEach(function (m) {
      var lead = leads.filter(function (l) { return same(l, m); })[0];
      if (lead) {
        ["name", "phone", "email"].forEach(function (k) { if (!lead[k] && m[k]) { lead[k] = m[k]; changed = true; } });
      } else if (!hasBooked(m)) {
        leads.push(make({ name: m.name || "", phone: m.phone || "", email: m.email || "", source: "Website login", createdAt: m.firstLogin || new Date().toISOString() }));
        changed = true;
      }
    });
    read("gogo_newsletter", []).forEach(function (mail) {
      var x = { email: mail };
      if (!mail || leads.some(function (l) { return same(l, x); }) || hasBooked(x)) return;
      leads.push(make({ email: mail, source: "Newsletter" })); changed = true;
    });
    leads.forEach(function (l) {
      if (l.status === "Lost") { l.status = "Not interested"; changed = true; } // earlier name of this status
      l.notes.forEach(function (n) { if (/ \(No answer\)$/.test(n.text)) { n.text = "No answer"; changed = true; } }); // earlier wording
      if (!l.bookedSeen && bookings.some(function (b) { return !b.demo && b.status !== "Cancelled" && samePerson(l, b); })) { l.bookedSeen = true; l.status = "Booked"; changed = true; }
    });
    if (changed) save(leads);
    return leads.sort(function (a, b) { return String(b.createdAt).localeCompare(String(a.createdAt)); });
  }
  // Always change the saved copy, so two open panels do not overwrite each other
  function update(ids, change) {
    var leads = all();
    leads.forEach(function (l) { if (ids.indexOf(l.id) >= 0) { change(l); l.updatedAt = new Date().toISOString(); } });
    save(leads);
  }
  function add(data) {
    var leads = all(), lead = make(data);
    var dup = leads.filter(function (l) { return samePerson(l, lead); })[0];
    if (dup) return { duplicate: dup };
    leads.push(lead); save(leads);
    return { lead: lead };
  }

  window.GogoLeads = { KEY: KEY, STATUSES: STATUSES, all: all, update: update, add: add };
})();
