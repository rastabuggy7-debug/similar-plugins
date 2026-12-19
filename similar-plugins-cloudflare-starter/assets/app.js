const $ = (s) => document.querySelector(s);
$("#year").textContent = new Date().getFullYear();

function filterDirectory() {
  const q = ($("#directory-search").value || "").toLowerCase().trim();
  const cat = $("#category-filter").value;
  let visible = 0;
  document.querySelectorAll(".category-card").forEach(card => {
    const matchesText = (card.dataset.search + " " + card.textContent).toLowerCase().includes(q);
    const matchesCat = cat === "all" || card.dataset.category === cat;
    const show = matchesText && matchesCat;
    card.hidden = !show;
    if (show) visible++;
  });
  $("#result-count").textContent = visible;
  $("#empty-state").hidden = visible !== 0;
}
$("#directory-search").addEventListener("input", filterDirectory);
$("#category-filter").addEventListener("change", filterDirectory);
$("#hero-search").addEventListener("submit", e => {
  e.preventDefault();
  $("#directory-search").value = $("#hero-query").value;
  filterDirectory();
  $("#explore").scrollIntoView({behavior:"smooth"});
});

const chatPanel = $("#chat-panel");
$("#chat-launcher").addEventListener("click", () => { chatPanel.hidden = !chatPanel.hidden; });
$("#chat-close").addEventListener("click", () => { chatPanel.hidden = true; });

const faq = [
  {keys:["compare","comparison"], answer:"Our comparison approach is designed to show task fit, verified features, pricing evidence, compatibility, sources and confidence. We will label unknown information instead of guessing."},
  {keys:["source","verify","verified","accurate"], answer:"Product claims should be checked against official documentation, product pages, changelogs or authorized APIs. Each directory record should show its source and last-checked date."},
  {keys:["privacy","data","personal"], answer:"Please do not enter passwords, payment details or sensitive personal information in this chat. Optional analytics and marketing collection should be consent-based and explained in the privacy notice."},
  {keys:["submit","suggest","add a tool","correction"], answer:"The public submission and correction workflow is planned. Until it is enabled, contact kyamanywaderick@gmail.com with the product name and an official source link."},
  {keys:["price","pricing","cost","free"], answer:"Pricing can change. Similar Plugins should link to the provider's current pricing page and display when the information was last checked. We do not guarantee that a tool is free."},
  {keys:["contact","email","support"], answer:"For website questions or corrections, email kyamanywaderick@gmail.com. Do not include passwords, payment credentials or other sensitive details."},
  {keys:["plugin","agent","tool","find"], answer:"Start with Explore and search by the task you want to complete. The directory currently contains starter categories; verified product records will be added after source review."}
];
function answerQuestion(question) {
  const q = question.toLowerCase();
  const match = faq.find(item => item.keys.some(k => q.includes(k)));
  return match ? match.answer : "I don't have a verified answer for that yet. Please contact kyamanywaderick@gmail.com or check the relevant provider's official documentation. This prototype does not yet use a live AI service.";
}
$("#chat-form").addEventListener("submit", e => {
  e.preventDefault();
  const input = $("#chat-question");
  const question = input.value.trim();
  if (!question) return;
  const user = document.createElement("div");
  user.className = "user-message";
  user.textContent = question;
  $("#chat-messages").appendChild(user);
  input.value = "";
  const reply = document.createElement("div");
  reply.className = "bot-message";
  reply.textContent = answerQuestion(question);
  $("#chat-messages").appendChild(reply);
  $("#chat-messages").scrollTop = $("#chat-messages").scrollHeight;
});
