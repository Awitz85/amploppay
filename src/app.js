// AmplopPay demo mode.
// Everything here is simulated locally in the browser: NO wallet is connected,
// NO on-chain transfer happens. The live path (Anoma App SDK shielded
// multi-receiver transfer) lives in src/anomapay/ and activates once AnomaPay
// backend credentials are available.

const tbody = document.querySelector("#recipients tbody");
const totalEl = document.getElementById("total");
const tokenEl = document.getElementById("token");

const seed = [
  ["Sari (designer)", 1200],
  ["Budi (developer)", 1800],
  ["Rina (community)", 900],
  ["Agus (support)", 750],
];

function addRow(name = "", amount = "") {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td><input class="r-name" value="${name}" placeholder="Name or Pay Address"></td>
    <td><input class="r-amount" type="number" min="0" step="any" value="${amount}"></td>
    <td><button class="ghost r-remove" title="Remove">✕</button></td>`;
  tr.querySelector(".r-remove").onclick = () => { tr.remove(); updateTotal(); };
  tr.querySelectorAll("input").forEach(i => i.oninput = updateTotal);
  tbody.appendChild(tr);
  updateTotal();
}

function recipients() {
  return [...tbody.querySelectorAll("tr")].map(tr => ({
    name: tr.querySelector(".r-name").value.trim(),
    amount: parseFloat(tr.querySelector(".r-amount").value) || 0,
  })).filter(r => r.name && r.amount > 0);
}

function updateTotal() {
  const sum = recipients().reduce((a, r) => a + r.amount, 0);
  totalEl.textContent = `${sum.toLocaleString()} ${tokenEl.value}`;
}

seed.forEach(([n, a]) => addRow(n, a));
document.getElementById("addRecipient").onclick = () => addRow();
tokenEl.onchange = updateTotal;

document.getElementById("send").onclick = () => {
  const list = recipients();
  if (!list.length) return alert("Add at least one recipient with an amount.");
  const batch = document.getElementById("batchName").value || "Envelope batch";
  const total = list.reduce((a, r) => a + r.amount, 0);
  const fakeHash = "0x" + [...crypto.getRandomValues(new Uint8Array(32))]
    .map(b => b.toString(16).padStart(2, "0")).join("");

  document.getElementById("explorerView").textContent =
`tx        ${fakeHash.slice(0, 18)}… (simulated)
to        AnomaPay shielded pool · BNB Chain
value     ${total.toLocaleString()} ${tokenEl.value} (pool total only)
recipients  — hidden —
amounts     — hidden —`;

  const box = document.getElementById("envelopes");
  box.innerHTML = "";
  list.forEach(r => {
    const div = document.createElement("div");
    div.className = "envelope";
    div.innerHTML = `
      <div>✉️ ${r.name} — ${batch}</div>
      <div class="sealed note">Sealed envelope · tap to open as ${r.name.split(" ")[0]}</div>
      <div class="amount">${r.amount.toLocaleString()} ${tokenEl.value}</div>
      <div class="note amount-note" style="display:none">Only ${r.name.split(" ")[0]} can see this.
      Private receipt ready to share if they choose.</div>`;
    div.onclick = () => {
      div.classList.toggle("open");
      div.querySelector(".amount-note").style.display =
        div.classList.contains("open") ? "block" : "none";
    };
    box.appendChild(div);
  });

  const result = document.getElementById("result");
  result.classList.remove("hidden");
  result.scrollIntoView({ behavior: "smooth" });
};
