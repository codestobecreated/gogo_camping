/* Leads page of the admin panels. Data: leads-data.js, access: access.js */
(function () {
  var A = window.GogoAccess, L = window.GogoLeads;
  if (!A.can("leads")) return;
  var $ = function (id) { return document.getElementById(id); };
  var esc = A.esc, me = A.current(), main = A.isMain();
  var status = "all", owner = "all", picked = {}, openId = null, shown = [], lastFocus = null;
  var TONE = {
    New: "bg-sky-50 text-sky-800 border-sky-200", Contacted: "bg-amber-50 text-amber-900 border-amber-200",
    Interested: "bg-emerald-50 text-emerald-800 border-emerald-200", Booked: "bg-[#164e3f] text-white border-[#164e3f]",
    "Not interested": "bg-gray-100 text-gray-600 border-gray-200"
  };

  function toast(msg) { var t = $("toast"); t.textContent = msg; t.classList.remove("hidden"); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.add("hidden"); }, 2400); }
  function day(v) { var d = new Date(v); return isNaN(d) ? "" : d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); }
  function mine() { return A.visible("leads", L.all()); }
  function title(l) { return l.name || l.email || l.phone || "Lead"; }
  function digits(p) { return String(p || "").replace(/\D/g, "").slice(-10); }

  function render() {
    var list = mine();
    var count = function (fn) { return list.filter(fn).length; };
    $("leadsIntro").textContent = main ? "Everyone who asked but has not booked. Assign them to an admin to call."
      : me.scope.leads === "assigned" ? "Leads assigned to you." : "All leads.";

    var tile = function (label, value, sub, tone) {
      return '<div class="bg-white rounded-2xl border border-gray-200 shadow-2xs p-4"><div class="text-[11px] font-extrabold uppercase tracking-wide text-gray-500">' + label +
        '</div><div class="text-2xl font-black mt-1 ' + (tone || "text-gray-900") + '">' + value + '</div><div class="text-xs text-gray-500 font-semibold mt-0.5">' + sub + "</div></div>";
    };
    $("leadKpis").innerHTML = tile("Leads", list.length, main ? count(function (l) { return !l.assignedTo; }) + " not assigned" : "on your list") +
      tile("New", count(function (l) { return l.status === "New"; }), "not contacted yet", "text-sky-700") +
      tile("Booked", count(function (l) { return l.status === "Booked"; }), "became a booking", "text-[#164e3f]");

    $("statusFilters").innerHTML = ["all"].concat(L.STATUSES).map(function (s) {
      var on = s === status, n = s === "all" ? list.length : count(function (l) { return l.status === s; });
      return '<button type="button" data-status="' + s + '" aria-pressed="' + on + '" class="px-3 py-1.5 rounded-xl text-xs font-bold ' + (on ? "bg-[#164e3f] text-white" : "bg-slate-100 text-gray-600 hover:bg-gray-200") + '">' + (s === "all" ? "All" : s) + " " + n + "</button>";
    }).join("");

    var q = $("leadSearch").value.trim().toLowerCase();
    shown = list.filter(function (l) {
      return (status === "all" || l.status === status) && (!main || owner === "all" || (l.assignedTo || "") === owner) &&
        (!q || [l.name, l.phone, l.email, l.message, l.source].join(" ").toLowerCase().indexOf(q) >= 0);
    });
    Object.keys(picked).forEach(function (id) { if (!shown.some(function (l) { return l.id === id; })) delete picked[id]; });
    $("leadList").innerHTML = shown.map(row).join("") ||
      '<p class="py-12 px-4 text-center text-sm text-gray-500">' + (list.length ? "No leads match this filter." : main ? "No leads yet. Add one, or wait for a login on the booking site." : "No leads assigned to you yet.") + "</p>";
    renderPicked();
    if (window.lucide) lucide.createIcons();
  }

  function row(l) {
    var p = digits(l.phone), last = l.notes[l.notes.length - 1];
    var wa = "https://wa.me/91" + p + "?text=" + encodeURIComponent("Hi " + (l.name || "there") + ", this is GOGOCamping. ");
    var small = "px-2.5 py-1.5 rounded-lg border text-xs font-bold focus:outline-none focus:border-[#164e3f]";
    return '<div data-id="' + l.id + '" class="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4 lg:items-center ' + (main ? "lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1.3fr)_150px_150px_112px]" : "lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1.3fr)_150px_112px]") + '">' +
      '<div class="flex items-start gap-3 min-w-0">' +
        (main ? '<input type="checkbox" data-pick aria-label="Select ' + esc(title(l)) + '" class="mt-1 w-4 h-4 shrink-0 accent-[#164e3f]"' + (picked[l.id] ? " checked" : "") + ">" : "") +
        '<div class="min-w-0"><div class="text-sm font-extrabold text-gray-900 break-words">' + esc(title(l)) + "</div>" +
        '<div class="text-[11px] text-gray-500 font-semibold">' + esc(l.source) + " · " + day(l.createdAt) + "</div>" +
        (l.message ? '<div class="text-xs text-gray-600 mt-1 break-words">' + esc(l.message) + "</div>" : "") +
        (last ? '<div class="text-xs text-gray-600 mt-1 line-clamp-2 break-words"><b class="text-gray-800">' + esc(last.by) + ":</b> " + esc(last.text) + "</div>" : "") + "</div></div>" +
      '<div class="min-w-0 text-xs text-gray-600"><div class="font-bold text-gray-800">' + (p ? "+91 " + esc(p) : "No phone") + '</div><div class="truncate">' + (esc(l.email) || "No email") + "</div>" +
        (p.length === 10 ? '<div class="flex gap-2 mt-1.5"><a href="tel:+91' + p + '" class="px-2.5 py-1 rounded-lg border border-gray-300 font-bold text-gray-700 hover:bg-gray-50">Call</a><a href="' + esc(wa) + '" target="_blank" rel="noopener" class="px-2.5 py-1 rounded-lg bg-[#25D366] hover:bg-[#1ebe5b] text-[#0b3d20] font-extrabold">WhatsApp</a></div>' : "") + "</div>" +
      '<label class="block"><span class="block lg:sr-only text-[10px] font-extrabold uppercase text-gray-500 mb-1">Status</span><select data-field="status" class="w-full cursor-pointer ' + small + " " + (TONE[l.status] || TONE.New) + '">' +
        L.STATUSES.map(function (s) { return '<option class="bg-white text-gray-900"' + (s === l.status ? " selected" : "") + ">" + s + "</option>"; }).join("") + "</select></label>" +
      (main ? '<label class="block"><span class="block text-[10px] font-extrabold uppercase text-gray-500 mb-1">Assigned to</span><select data-field="assignedTo" class="w-full cursor-pointer bg-white ' + small + " " + (l.assignedTo ? "border-[#164e3f]/40 text-[#164e3f]" : "border-gray-300 text-gray-500") + '">' + A.assignOptions(l.assignedTo) + "</select></label>" : "") +
      '<button type="button" data-notes class="justify-self-start lg:justify-self-end px-3 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 text-xs font-bold text-gray-700 flex items-center gap-1.5"><i data-lucide="message-square-text" class="w-4 h-4"></i> Notes' + (l.notes.length ? " (" + l.notes.length + ")" : "") + "</button></div>";
  }

  function renderPicked() {
    var n = Object.keys(picked).length;
    $("pickCount").textContent = n ? n + " selected" : "None selected";
    $("bulkAssign").disabled = !n;
    $("pickAll").checked = !!n && n === shown.length;
  }

  // ---- list ----
  $("statusFilters").addEventListener("click", function (e) { var b = e.target.closest("[data-status]"); if (b) { status = b.dataset.status; render(); } });
  $("leadSearch").addEventListener("input", render);
  $("leadList").addEventListener("change", function (e) {
    var id = e.target.closest("[data-id]").dataset.id, field = e.target.dataset.field;
    if (e.target.hasAttribute("data-pick")) { if (e.target.checked) picked[id] = true; else delete picked[id]; renderPicked(); return; }
    if (!field || (field === "assignedTo" && !main)) return;
    var value = e.target.value;
    L.update([id], function (l) { l[field] = value; });
    toast(field === "assignedTo" ? (value ? "Assigned to " + A.adminName(value) : "Lead is unassigned") : "Status: " + value);
    render();
  });
  $("leadList").addEventListener("click", function (e) { if (e.target.closest("[data-notes]")) { openId = e.target.closest("[data-id]").dataset.id; $("noteText").value = ""; renderQuick(); renderNotes(); open("notesModal", "noteText"); } });

  if (main) {
    $("ownerFilter").innerHTML = '<option value="all">All admins</option>' + A.assignOptions("none");
    $("bulkOwner").innerHTML = A.assignOptions("leads");
    $("ownerFilter").addEventListener("change", function () { owner = this.value; render(); });
    $("pickAll").addEventListener("change", function () { picked = {}; if (this.checked) shown.forEach(function (l) { picked[l.id] = true; }); render(); });
    $("bulkAssign").addEventListener("click", function () {
      var ids = Object.keys(picked), to = $("bulkOwner").value;
      L.update(ids, function (l) { l.assignedTo = to; });
      picked = {}; render();
      toast(ids.length + (ids.length === 1 ? " lead " : " leads ") + (to ? "assigned to " + A.adminName(to) : "unassigned"));
    });
  }

  // ---- windows ----
  function open(id, focus) { lastFocus = document.activeElement; $(id).classList.remove("hidden"); $(focus).focus(); }
  function close() { ["notesModal", "addModal"].forEach(function (id) { $(id).classList.add("hidden"); }); openId = null; if (lastFocus && lastFocus.isConnected) lastFocus.focus(); }
  ["notesModal", "addModal"].forEach(function (id) { $(id).addEventListener("click", function (e) { if (e.target === this || e.target.closest("[data-close]")) close(); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

  function renderNotes() {
    var l = mine().filter(function (x) { return x.id === openId; })[0]; if (!l) return close();
    $("notesTitle").textContent = title(l);
    $("notesSub").textContent = [l.phone, l.email].filter(Boolean).join(" · ");
    $("notesList").innerHTML = l.notes.slice().reverse().map(function (n) {
      return '<div class="bg-gray-50 border border-gray-100 rounded-xl p-3"><p class="text-sm text-gray-800 whitespace-pre-line break-words">' + esc(n.text) + '</p><p class="text-[11px] text-gray-500 font-semibold mt-1">' + esc(n.by) + " · " + new Date(n.at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) + "</p></div>";
    }).join("") || '<p class="text-sm text-gray-500">No notes yet.</p>';
  }
  // Words used often in notes. Edit this list to change the buttons.
  var QUICK_NOTES = ["No answer", "Phone busy", "Call back later", "Asked for price", "Checking dates", "Will confirm soon", "Group booking", "Family trip",
    "Asked about food", "Asked for location", "Details sent on WhatsApp", "Price is high", "Wrong number"];
  function noteParts() { return $("noteText").value.split(",").map(function (x) { return x.trim(); }).filter(Boolean); }
  function renderQuick() {
    var parts = noteParts();
    $("quickNotes").innerHTML = QUICK_NOTES.map(function (q, i) {
      var on = parts.indexOf(q) >= 0;
      return '<button type="button" data-quick="' + i + '" aria-pressed="' + on + '" class="px-3 py-2 rounded-xl border text-xs font-bold ' + (on ? "bg-[#164e3f] border-[#164e3f] text-white" : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50") + '">' + esc(q) + "</button>";
    }).join("");
  }
  $("quickNotes").addEventListener("click", function (e) {
    var b = e.target.closest("[data-quick]"); if (!b) return;
    var word = QUICK_NOTES[b.dataset.quick], parts = noteParts(), at = parts.indexOf(word), box = $("noteText"), text = box.value.trim();
    var next = at >= 0 ? parts.filter(function (x) { return x !== word; }).join(", ") : text ? text.replace(/,$/, "") + ", " + word : word;
    if (next.length > box.maxLength) return toast("The note is full");
    box.value = next; renderQuick();
    $("quickNotes").children[b.dataset.quick].focus({ preventScroll: true });
  });
  $("noteText").addEventListener("input", renderQuick);
  $("noteForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var text = $("noteText").value.trim(); if (!text || !openId) return;
    L.update([openId], function (l) { l.notes.push({ text: text, by: me.name, at: new Date().toISOString() }); });
    $("noteText").value = ""; renderQuick(); renderNotes(); render(); toast("Note saved");
  });

  $("addLeadBtn").addEventListener("click", function () {
    $("addForm").reset(); $("addError").classList.add("hidden");
    if (main) $("aOwner").innerHTML = A.assignOptions(A.settings().newLeadsTo);
    open("addModal", "aName");
  });
  $("addForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var fail = function (m) { $("addError").textContent = m; $("addError").classList.remove("hidden"); };
    var phone = digits($("aPhone").value);
    if (!$("aName").value.trim()) return fail("Enter the name.");
    if (phone.length !== 10) return fail("Enter a 10-digit mobile number.");
    var res = L.add({
      name: $("aName").value.trim(), phone: phone, email: $("aEmail").value.trim(), source: $("aSource").value,
      message: $("aMessage").value.trim(), assignedTo: main ? $("aOwner").value : me.id
    });
    if (res.duplicate) return fail(!main && !mine().some(function (l) { return l.id === res.duplicate.id; })
      ? "This person is already with another admin. Ask the main admin."
      : (digits(res.duplicate.phone) === phone ? "This mobile number is already a lead: " : "This email is already a lead: ") + title(res.duplicate) + ".");
    close(); status = "all"; render(); toast("Lead added");
  });

  // Changes made in another open panel show up here
  window.addEventListener("storage", function (e) { if ([L.KEY, "gogo_members_db", "gogo_bookings_db", "gogo_newsletter", null].indexOf(e.key) >= 0) render(); });
  render();
})();
