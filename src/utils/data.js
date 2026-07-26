export const DOCS = [
  { id:"DOC-2024-0091", title:"Master Services Agreement — Aurora Logistics & Pine Ridge Freight", type:"Contract", pages:18, added:"Jul 2, 2026" },
  { id:"DOC-2024-0114", title:"Non-Disclosure Agreement — Standard Mutual Template", type:"Template", pages:4, added:"Jun 28, 2026" },
  { id:"DOC-2023-0287", title:"Delaware LLC Operating Agreement — Bramwell Holdings LLC", type:"Formation", pages:26, added:"Jun 20, 2026" },
  { id:"DOC-2024-0056", title:"Employment Agreement — Senior Counsel Position", type:"Employment", pages:9, added:"Jun 14, 2026" },
  { id:"DOC-2022-0403", title:"Commercial Lease Agreement — 4th & Main Office Tower", type:"Real Estate", pages:31, added:"May 30, 2026" },
  { id:"DOC-2024-0179", title:"Settlement & Release Agreement — Whitfield Dispute", type:"Litigation", pages:7, added:"Jul 8, 2026" }
];

export const KB = [
  {
    keys:["terminat","end the agreement","notice period"],
    answer:"Termination provisions vary by matter, but two clauses stand out. The {c0} allows either party to terminate for convenience with written notice, while the {c1} ties termination to a defined cure period following breach. Most of your indexed employment agreements default to at-will terms unless a fixed period is specified.",
    cites:[
      {doc:"DOC-2024-0091", section:"§9.2 — Termination for Convenience", relevance:96,
       excerpt:"Either party may terminate this Agreement upon sixty (60) days' prior written notice to the other party, without cause."},
      {doc:"DOC-2024-0056", section:"§7.1 — Termination of Employment", relevance:88,
       excerpt:"Employment under this Agreement is at-will and may be terminated by either party upon fourteen (14) days' written notice."}
    ]
  },
  {
    keys:["confidential","nda","non-disclosure","trade secret"],
    answer:"Confidentiality obligations are broadest in the {c0}, which defines confidential information expansively and survives termination for three years. The {c1} in your services agreement carves out information that is independently developed or already public.",
    cites:[
      {doc:"DOC-2024-0114", section:"§2 — Scope of Confidential Information", relevance:97,
       excerpt:"Confidential Information includes all non-public technical, financial, and business information disclosed by either party, whether oral or written."},
      {doc:"DOC-2024-0091", section:"§11.3 — Exclusions", relevance:82,
       excerpt:"Confidential Information shall not include information that was already known, independently developed, or rightfully received from a third party."}
    ]
  },
  {
    keys:["indemnif","liability","hold harmless"],
    answer:"Indemnification is mutual under the master services agreement, capped at fees paid in the preceding twelve months. The settlement agreement, by contrast, includes a broader mutual release that forecloses future indemnity claims tied to the dispute.",
    cites:[
      {doc:"DOC-2024-0091", section:"§14.1 — Mutual Indemnification", relevance:94,
       excerpt:"Each party shall indemnify the other against third-party claims arising from its gross negligence or willful misconduct, capped at fees paid in the prior twelve (12) months."},
      {doc:"DOC-2024-0179", section:"§4 — Mutual Release", relevance:79,
       excerpt:"The Parties mutually release one another from any and all claims, known or unknown, arising out of or related to the Dispute."}
    ]
  },
  {
    keys:["lease","rent","premises","square foot","landlord","tenant"],
    answer:"The 4th & Main lease sets a base rent escalation of 3% annually with a five-year renewal option, and assigns HVAC maintenance responsibility to the landlord above a $5,000 annual threshold.",
    cites:[
      {doc:"DOC-2022-0403", section:"§3.2 — Base Rent & Escalation", relevance:95,
       excerpt:"Base Rent shall increase by three percent (3%) annually on each anniversary of the Commencement Date."},
      {doc:"DOC-2022-0403", section:"§8.4 — Maintenance & Repairs", relevance:85,
       excerpt:"Landlord shall be responsible for HVAC system repairs exceeding Five Thousand Dollars ($5,000) in any calendar year."}
    ]
  },
  {
    keys:["salary","compensation","bonus","severance"],
    answer:"The senior counsel employment agreement sets base compensation with a discretionary annual bonus of up to 20%, and a severance clause providing three months' pay if terminated without cause.",
    cites:[
      {doc:"DOC-2024-0056", section:"§3 — Compensation", relevance:93,
       excerpt:"Employee shall be eligible for a discretionary annual bonus of up to twenty percent (20%) of Base Salary, subject to performance review."},
      {doc:"DOC-2024-0056", section:"§7.3 — Severance", relevance:88,
       excerpt:"If terminated without Cause, Employee shall receive severance equal to three (3) months of Base Salary."}
    ]
  },
  {
    keys:["governing law","jurisdiction","venue","dispute resolution","arbitration"],
    answer:"Governing law clauses differ across your library: the LLC operating agreement selects Delaware law, while the services agreement and lease both designate the state where the relevant party is headquartered, with disputes routed to binding arbitration in most commercial contracts.",
    cites:[
      {doc:"DOC-2023-0287", section:"§16 — Governing Law", relevance:97,
       excerpt:"This Agreement shall be governed by and construed in accordance with the laws of the State of Delaware."},
      {doc:"DOC-2024-0091", section:"§17.2 — Dispute Resolution", relevance:86,
       excerpt:"Any dispute arising under this Agreement shall be resolved through binding arbitration administered under the AAA Commercial Rules."}
    ]
  },
  {
    keys:["llc","member","operating agreement","equity","capital contribution"],
    answer:"The Bramwell Holdings operating agreement allocates profits and losses in proportion to membership interest, and requires unanimous member consent for any capital call exceeding $50,000.",
    cites:[
      {doc:"DOC-2023-0287", section:"§6.1 — Allocation of Profits and Losses", relevance:95,
       excerpt:"Profits and losses shall be allocated among the Members in proportion to their respective Membership Interests."},
      {doc:"DOC-2023-0287", section:"§8.3 — Additional Capital Contributions", relevance:81,
       excerpt:"No Member shall be required to make additional capital contributions exceeding Fifty Thousand Dollars ($50,000) without unanimous consent."}
    ]
  }
];

export const FALLBACK = {
  answer:"I couldn't find a strong match for that in the indexed library yet. Try referencing a specific matter, party name, or clause type — for example termination, confidentiality, indemnification, lease terms, compensation, or governing law — and I'll pull the closest cited sources.",
  cites:[]
};

export const SUGGESTIONS = [
  "What are the termination notice requirements?",
  "Summarize the confidentiality obligations",
  "What governing law applies to the LLC agreement?",
  "Explain the indemnification cap",
  "What's the severance provision?"
];

export const ACTIVITY_DATA = [
  { text:"<b>M. Reyes</b> queried termination clauses in Aurora Logistics MSA", time:"12 minutes ago" },
  { text:"<b>Document indexed:</b> Settlement & Release Agreement — Whitfield Dispute", time:"1 hour ago" },
  { text:"<b>J. Okafor</b> reviewed citation index for Bramwell Holdings LLC", time:"3 hours ago" },
  { text:"<b>Document indexed:</b> Commercial Lease Agreement — 4th & Main", time:"Yesterday, 4:47 PM" },
  { text:"<b>M. Reyes</b> searched governing law across 6 matters", time:"Yesterday, 2:10 PM" }
];
