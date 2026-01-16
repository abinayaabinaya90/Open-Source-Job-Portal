let historyStack = [];
let applications = [];
let contacts = [];

function showPage(id) {
document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
document.getElementById(id).classList.add('active');
historyStack.push(id);
}

function goBack() {
historyStack.pop();
let last = historyStack.pop() || 'home';
showPage(last);
}

function applyJob(job) {
applications.push({
name: "Abi",
job: job,
status: "Applied"
});
alert("Applied successfully!");
loadAppliedJobs();
loadApplications();
}

function loadAppliedJobs() {
let box = document.getElementById("appliedJobs");
box.innerHTML = "";
applications.forEach(a => {
box.innerHTML += `<p>${a.job} - ${a.status}</p>`;
});
}

function loadApplications() {
let box = document.getElementById("applications");
box.innerHTML = "";
applications.forEach(a => {
box.innerHTML += `<div class="card">${a.name} applied for ${a.job}</div>`;
});
}

function submitContact() {
contacts.push({
name: cname.value,
email: cemail.value,
msg: cmsg.value
});
cname.value = cemail.value = cmsg.value = "";
alert("Message sent");
loadContacts();
}

function loadContacts() {
let box = document.getElementById("contactList");
box.innerHTML = "";
contacts.forEach(c => {
box.innerHTML += `<div class="card">${c.name} - ${c.email}</div>`;
});
}

```
```
