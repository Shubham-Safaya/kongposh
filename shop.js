/* KesarKong — shared shop helpers: currency toggle, price formatting,
   WhatsApp order CTA, waitlist capture. No live checkout (pre-launch). */
const WHATSAPP_NUMBER = "TODO_WHATSAPP_E164"; // e.g. 9198XXXXXXXX — set at launch
const FORMSPREE_ENDPOINT = "https://formspree.io/f/FORM_ID_A"; // shared with home waitlist

function currency() {
  return localStorage.getItem("kk_currency") || "INR";
}
function setCurrency(c) {
  localStorage.setItem("kk_currency", c);
  document.querySelectorAll("[data-price-inr]").forEach(renderPrice);
  document.querySelectorAll(".cur-btn").forEach(b =>
    b.classList.toggle("cur-on", b.dataset.cur === c));
}
function fmtPrice(inr, rate) {
  if (currency() === "USD") {
    return "$" + Math.round(inr / rate).toLocaleString("en-US") + " *";
  }
  return "₹" + Number(inr).toLocaleString("en-IN");
}
function renderPrice(el) {
  const inr = Number(el.dataset.priceInr);
  const rate = Number(el.dataset.rate || 84);
  el.textContent = fmtPrice(inr, rate);
}
function currencyBar() {
  return `<div class="cur-bar" role="group" aria-label="Currency">
    <button class="cur-btn ${currency()==="INR"?"cur-on":""}" data-cur="INR" onclick="setCurrency('INR')">₹ INR</button>
    <button class="cur-btn ${currency()==="USD"?"cur-on":""}" data-cur="USD" onclick="setCurrency('USD')">$ USD</button>
    <span class="cur-note">* USD indicative, pre-launch</span>
  </div>`;
}
function whatsappLink(productName) {
  const msg = encodeURIComponent(`Hi KesarKong — I'd like to pre-order: ${productName}`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}
