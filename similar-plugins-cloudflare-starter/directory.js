const tools = [
  {id:"chatgpt",name:"ChatGPT",provider:"OpenAI",category:"AI assistant",tasks:"general assistant writing analysis brainstorming",url:"https://chatgpt.com/"},
  {id:"claude",name:"Claude",provider:"Anthropic",category:"AI assistant",tasks:"writing analysis reasoning document assistance",url:"https://claude.ai/"},
  {id:"gemini",name:"Gemini",provider:"Google",category:"AI assistant",tasks:"general assistant research writing",url:"https://gemini.google.com/"},
  {id:"perplexity",name:"Perplexity",provider:"Perplexity",category:"Research",tasks:"web research search answers source discovery",url:"https://www.perplexity.ai/"},
  {id:"copilot",name:"GitHub Copilot",provider:"GitHub",category:"Development",tasks:"coding software development code completion",url:"https://github.com/features/copilot"},
  {id:"canva",name:"Canva",provider:"Canva",category:"Creative",tasks:"design presentations graphics visual content",url:"https://www.canva.com/"},
  {id:"zapier",name:"Zapier",provider:"Zapier",category:"Automation",tasks:"workflow automation app connections repetitive tasks",url:"https://zapier.com/"},
  {id:"make",name:"Make",provider:"Make",category:"Automation",tasks:"workflow automation integrations visual workflows",url:"https://www.make.com/"}
];
const $ = s => document.querySelector(s);
$("#year").textContent = new Date().getFullYear();
const selected = new Set();

function renderTools() {
  const query = ($("#tool-search").value || "").toLowerCase().trim();
  const category = $("#tool-category").value;
  const matches = tools.filter(t => {
    const haystack = `${t.name} ${t.provider} ${t.category} ${t.tasks}`.toLowerCase();
    return haystack.includes(query) && (category === "all" || t.category === category);
  });
  const grid = $("#tool-list");
  grid.replaceChildren();
  matches.forEach(tool => {
    const card = document.createElement("article");
    card.className = "tool-card";
    const top = document.createElement("div"); top.className = "tool-card-top";
    const title = document.createElement("h2"); title.textContent = tool.name;
    const tag = document.createElement("span"); tag.className = "tool-tag"; tag.textContent = tool.category;
    top.append(title, tag);
    const provider = document.createElement("p"); provider.className = "tool-provider"; provider.textContent = `Provider: ${tool.provider}`;
    const tasks = document.createElement("p"); tasks.className = "tool-tasks"; tasks.textContent = `Useful for: ${tool.tasks.split(" ").join(", ")}`;
    const status = document.createElement("p"); status.className = "tool-status"; status.textContent = "Starter listing · verify current details with provider";
    const actions = document.createElement("div"); actions.className = "tool-actions";
    const link = document.createElement("a"); link.href = tool.url; link.target = "_blank"; link.rel = "noopener noreferrer"; link.textContent = "Official website ↗";
    const label = document.createElement("label"); label.className = "compare-check";
    const checkbox = document.createElement("input"); checkbox.type = "checkbox"; checkbox.checked = selected.has(tool.id);
    checkbox.setAttribute("aria-label", `Select ${tool.name} for comparison`);
    checkbox.addEventListener("change", () => {
      if (checkbox.checked && selected.size >= 3) {
        checkbox.checked = false;
        alert("You can compare up to three tools at a time.");
        return;
      }
      checkbox.checked ? selected.add(tool.id) : selected.delete(tool.id);
      renderSelection();
    });
    label.append(checkbox, document.createTextNode(" Compare"));
    actions.append(link, label);
    card.append(top, provider, tasks, status, actions);
    grid.append(card);
  });
  $("#tool-count").textContent = matches.length;
  $("#tool-empty").hidden = matches.length !== 0;
}
function renderSelection() {
  const chosen = tools.filter(t => selected.has(t.id));
  $("#compare-selection").textContent = chosen.length ? chosen.map(t => t.name).join(" · ") : "No tools selected yet.";
  $("#compare-selected").disabled = chosen.length < 2;
  $("#compare-results").hidden = true;
  $("#compare-results").replaceChildren();
}
$("#tool-search").addEventListener("input", renderTools);
$("#tool-category").addEventListener("change", renderTools);
$("#compare-selected").addEventListener("click", () => {
  const chosen = tools.filter(t => selected.has(t.id));
  const table = document.createElement("table"); table.className = "comparison-table";
  const head = document.createElement("tr");
  ["Directory field", ...chosen.map(t => t.name)].forEach(value => { const th = document.createElement("th"); th.textContent = value; head.append(th); });
  const thead = document.createElement("thead"); thead.append(head); table.append(thead);
  const tbody = document.createElement("tbody");
  const rows = [
    ["Category", t => t.category],
    ["Provider", t => t.provider],
    ["Official website", t => t.url],
    ["Pricing", () => "Check provider website"],
    ["Integrations", () => "Not yet researched"]
  ];
  rows.forEach(([label, value]) => {
    const tr = document.createElement("tr");
    const th = document.createElement("th"); th.textContent = label; tr.append(th);
    chosen.forEach(tool => {
      const td = document.createElement("td");
      if (label === "Official website") {
        const a = document.createElement("a"); a.href = tool.url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = "Open provider"; td.append(a);
      } else td.textContent = value(tool);
      tr.append(td);
    });
    tbody.append(tr);
  });
  table.append(tbody);
  $("#compare-results").append(table);
  $("#compare-results").hidden = false;
});
renderTools();
renderSelection();
