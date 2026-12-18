const SERVICES = [
  ["🪥", "Teeth Cleaning", "Remove plaque and keep gums healthy."],
  ["✨", "Teeth Whitening", "Brighten your smile in a single visit."],
  ["😁", "Braces & Aligners", "Straighten teeth with modern options."],
  ["🦷", "Root Canal", "Gentle, pain-free treatment to save your tooth."],
  ["🔩", "Dental Implants", "Long-lasting replacement for missing teeth."],
  ["🧒", "Kids Dentistry", "Friendly care that children enjoy."]
];
document.getElementById("services-grid").innerHTML = SERVICES.map(s => `<div class="card"><i>${s[0]}</i><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join("");
document.getElementById("service").innerHTML = '<option value="">Choose a service</option>' + SERVICES.map(s => `<option>${s[1]}</option>`).join("");

document.querySelector(".burger").onclick = () => document.querySelector(".links").classList.toggle("open");
document.querySelectorAll(".links a").forEach(a => a.onclick = () => document.querySelector(".links").classList.remove("open"));

document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const msg = document.getElementById("msg");
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;
  if (name.length < 2 || !/^\d{10}$/.test(phone) || !service || !date) {
    msg.className = "bad";
    msg.textContent = "Please fill every field. The phone number must have 10 digits.";
    return;
  }
  msg.className = "ok";
  msg.textContent = "Thank you " + name + "! We will call you to confirm. (Demo form: nothing is sent.)";
  e.target.reset();
});