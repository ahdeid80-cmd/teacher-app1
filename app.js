let language = "ar";
const div = document.getElementById("private-summary");
div.innerHTML = "";
const grouped = {};
sessions.filter(s => s.type === "private").forEach(s => {
if (!grouped[s.instituteId]) grouped[s.instituteId] = { count: 0, total: 0, currency: s.currency };
grouped[s.instituteId].count += s.count;
grouped[s.instituteId].total += s.amount;
});


let grandTotal = 0;
for (let id in grouped) {
const inst = institutes.find(i => i.id == id);
const g = grouped[id];
div.innerHTML += `<p>${inst.name}: ${g.count} حصص - ${g.total} ${g.currency}</p>`;
if (g.currency === "USD") grandTotal += g.total;
}
div.innerHTML += `<h3>المجموع بالدولار: ${grandTotal} USD</h3>`;
}


// ملخص الرسمي
function renderPublicSummary() {
const div = document.getElementById("public-summary");
div.innerHTML = "";
const grouped = {};
sessions.filter(s => s.type === "public").forEach(s => {
if (!grouped[s.instituteId]) grouped[s.instituteId] = { count: 0 };
grouped[s.instituteId].count += s.count;
});


for (let id in grouped) {
const inst = institutes.find(i => i.id == id);
const g = grouped[id];
div.innerHTML += `<p>${inst.name}: ${g.count} حصص</p>`;
}
}


// تحميل أولي
renderInstitutes();


// تفعيل Service Worker
if ("serviceWorker" in navigator) {
navigator.serviceWorker.register("sw.js");
}