/* The only sample data on the site: the same 5 people in Bookings, Logged-in members, Leads and the Calendar.
   Added once per browser. On that first run the older sample data is taken out; real bookings, logins and
   leads are never touched. Sample records have demo: true and can be deleted from the CMS.
   Load it before calendar.js, leads-data.js and cms.js. */
(function () {
  var FLAG = "gogo_demo_five_v1";
  // day = trip date, counted from today; booked = days before today the booking was made
  var PEOPLE = [
    { name: "Anitha Ramesh", phone: "9000000001", email: "anitha@example.com", campers: 2, veg: 2, day: 1, booked: 2, status: "Confirmed", pay: "UPI / GPay", login: "Google", logins: 3 },
    { name: "Karthik Raja", phone: "9000000002", email: "karthik@example.com", campers: 4, veg: 1, day: 3, booked: 3, status: "Confirmed", pay: "Card / ATM", login: "Mobile", logins: 2 },
    { name: "Priya Sundaram", phone: "9000000003", email: "priya@example.com", campers: 1, veg: 1, day: 5, booked: 4, status: "Confirmed", pay: "QR Code Pay", login: "Google", logins: 1 },
    { name: "Suresh Babu", phone: "9000000004", email: "suresh@example.com", campers: 12, veg: 5, day: -4, booked: 9, status: "Completed", pay: "Net Banking", login: "Mobile", logins: 5 },
    { name: "Meena Nathan", phone: "9000000005", email: "meena@example.com", campers: 3, veg: 0, day: 8, booked: 6, status: "Cancelled", pay: "UPI / GPay", login: "Mobile", logins: 1 }
  ];
  // Older sample data, removed once
  var OLD_BOOKINGS = ["89412", "77321", "65109", "54890", "43218", "32109", "21045"].map(function (n) { return "#GOGO-2026-" + n; });
  var OLD_MEMBERS = ["9840011223", "9003344556", "9884455667", "9566778899", "9442233445", "9176655443"];

  function read(key) { var v = JSON.parse(localStorage.getItem(key) || "[]"); return Array.isArray(v) ? v : []; }
  function write(key, v) { localStorage.setItem(key, JSON.stringify(v)); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function day(offset) { var t = new Date(), d = new Date(t.getFullYear(), t.getMonth(), t.getDate() + offset); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }

  function booking(p, i) {
    var total = p.campers * 2900, taxable = Math.round(total / 1.18);
    return {
      id: "#GOGO-DEMO-" + (i + 1), demo: true, leadName: p.name, phone: p.phone, email: p.email, isLoggedInUser: true,
      packageName: p.campers + " Person Camping Tent", camperCount: p.campers, addons: [],
      food: p.veg === p.campers ? "Veg" : p.veg ? "Veg + Non-Veg" : "Non-Veg", vegCount: p.veg, nonVegCount: p.campers - p.veg,
      camperSubtotal: taxable, addonsSubtotal: 0, ratePerPerson: 2900, gstRate: 18, gstAmount: total - taxable, grandTotal: total,
      paymentMethod: p.pay, status: p.status, date: day(-p.booked), tripDate: day(p.day)
    };
  }
  function member(p) {
    return { demo: true, name: p.name, phone: p.phone, email: p.email, loginMethod: p.login, firstLogin: day(-p.booked - 1) + "T10:00:00", lastLogin: day(-p.booked) + "T18:30:00", loginCount: p.logins };
  }

  try {
    if (localStorage.getItem(FLAG)) return;
    var bookings = read("gogo_bookings_db").filter(function (b) { return !b.demo && OLD_BOOKINGS.indexOf(b.id) < 0; });
    var members = read("gogo_members_db").filter(function (m) { return !m.demo && OLD_MEMBERS.indexOf(m.phone) < 0; });
    var leads = read("gogo_leads_db").filter(function (l) { return !(l.source === "Website login" && OLD_MEMBERS.indexOf(l.phone) >= 0); });
    write("gogo_bookings_db", bookings.concat(PEOPLE.map(booking)));
    write("gogo_members_db", members.concat(PEOPLE.map(member))); // leads-data.js turns these 5 into the 5 leads
    write("gogo_leads_db", leads);
    localStorage.setItem(FLAG, new Date().toISOString());
  } catch (e) {} // unreadable saved data: leave it as it is
})();
