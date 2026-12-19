import json
from pathlib import Path
p=Path(__file__).resolve().parent
js=p/"directory.js"
data=p/"automation-updates.json"
if not js.exists() or not data.exists():
    raise SystemExit("Put this script and automation-updates.json beside your existing directory.js.")
s=js.read_text(encoding="utf-8")
start=s.find("const tools = ")+len("const tools = ")
end=s.find("];\nconst grid",start)+1
if start<0 or end<1: raise SystemExit("Could not locate the tools array; no changes made.")
items=json.loads(s[start:end])
updates=json.loads(data.read_text(encoding="utf-8"))
n=0
for x in items:
    if x.get("category")=="Automation" and x.get("name") in updates:
        x.update(updates[x["name"]]); n+=1
if n!=30: raise SystemExit(f"Expected 30 Automation entries; found {n}. No changes made.")
s=s[:start]+json.dumps(items,ensure_ascii=False)+s[end:]
old="  card.append(head,desc,verify,label);grid.appendChild(card);"
new="""  const pricing=document.createElement('p');pricing.className='pricing';pricing.textContent='Pricing: '+(t.pricing||'Not verified');
  card.append(head,desc,pricing,verify);
  if(t.url){const link=document.createElement('a');link.href=t.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Official website';card.appendChild(link);}
  card.appendChild(label);grid.appendChild(card);"""
s=s.replace(old,new,1)
old2="[['Category',t=>t.category],['Description',t=>t.description],['Official website',t=>t.url||'Not verified yet'],['Pricing',t=>'Check provider for current pricing'],['Verification',t=>t.verification]]"
new2="[['Category',t=>t.category],['Description',t=>t.description],['Official website',t=>t.url||'Not verified yet'],['Pricing',t=>t.pricing||'Not verified'],['Verification',t=>t.verification],['Last checked',t=>t.lastChecked||'Not checked']]"
s=s.replace(old2,new2,1)
backup=p/"directory.js.backup"
if not backup.exists(): backup.write_text(js.read_text(encoding="utf-8"),encoding="utf-8")
js.write_text(s,encoding="utf-8")
print(f"SUCCESS: updated {n} Automation entries. Backup: {backup.name}")
