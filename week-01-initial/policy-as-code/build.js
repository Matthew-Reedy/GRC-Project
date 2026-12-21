const fs = require("fs");
const d = require("docx");
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType,
  HeadingLevel, AlignmentType, LevelFormat, BorderStyle, PageBreak, Header, Footer, PageNumber,
  TableOfContents } = d;
const { policies } = require("./content.js");

const FONT = "Arial";
const NAVY = "1F3864", LIGHT = "D9E2F3", WHY = "FFF4E0", GREY = "F2F2F2";
const TW = 9360;
const border = { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" };
const borders = { top: border, bottom: border, left: border, right: border };

const p = (text, opts = {}) => new Paragraph({ spacing: { after: 120 }, ...opts,
  children: Array.isArray(text) ? text : [new TextRun({ text, ...(opts.run || {}) })] });
const b = (t) => new TextRun({ text: t, bold: true });
const t = (x) => new TextRun(x);
const h1 = (text, pb = true) => new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: pb, children: [new TextRun(text)] });
const h2 = (text) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(text)] });
const h3 = (text) => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun(text)] });
const bullet = (text) => new Paragraph({ numbering: { reference: "bul", level: 0 }, spacing: { after: 60 },
  children: Array.isArray(text) ? text : [new TextRun(text)] });

function cell(content, w, opts = {}) {
  const paras = (Array.isArray(content) ? content : [content]).map(c =>
    c instanceof Paragraph ? c : new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: String(c), bold: !!opts.bold, color: opts.color, size: opts.size || 20 })] }));
  return new TableCell({ borders, width: { size: w, type: WidthType.DXA },
    shading: opts.fill ? { fill: opts.fill, type: ShadingType.CLEAR, color: "auto" } : undefined,
    margins: { top: 60, bottom: 60, left: 100, right: 100 }, children: paras });
}
function table(widths, head, rows, firstColBold = false) {
  const trs = [];
  if (head) trs.push(new TableRow({ tableHeader: true, children: head.map((h, i) => cell(h, widths[i], { bold: true, color: "FFFFFF", fill: NAVY })) }));
  rows.forEach(r => trs.push(new TableRow({ cantSplit: true, children: r.map((c, i) => cell(c, widths[i], { bold: firstColBold && i === 0, fill: firstColBold && i === 0 ? GREY : undefined })) })));
  return new Table({ width: { size: widths.reduce((a, c) => a + c, 0), type: WidthType.DXA }, columnWidths: widths, rows: trs });
}
function box(title, paras, fill) {
  const kids = [new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: title, bold: true, color: NAVY })] }),
    ...paras.map(x => new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: x, size: 20 })] }))];
  return new Table({ width: { size: TW, type: WidthType.DXA }, columnWidths: [TW], rows: [new TableRow({ children: [
    new TableCell({ borders: { top: border, bottom: border, right: border, left: { style: BorderStyle.SINGLE, size: 24, color: "C55A11" } },
      width: { size: TW, type: WidthType.DXA }, shading: { fill, type: ShadingType.CLEAR, color: "auto" },
      margins: { top: 100, bottom: 100, left: 160, right: 160 }, children: kids })] })] });
}
const spacer = () => new Paragraph({ spacing: { after: 60 }, children: [] });

const kids = [];
// Title page
kids.push(new Paragraph({ spacing: { before: 2400, after: 200 }, children: [new TextRun({ text: "Advanced Health Care, Inc. (AHC)", size: 28, color: "595959" })] }));
kids.push(new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: "Information Security Policy Set", size: 56, bold: true, color: NAVY })] }));
kids.push(new Paragraph({ border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: NAVY, space: 4 } }, spacing: { after: 400 },
  children: [new TextRun({ text: "16 policies drafted from the Week 1 CIO meeting and the AHC risk register", size: 24, color: "404040" })] }));
[["Course", "CYB495 Capstone, Week 1"], ["Prepared by", "Matthew Reedy, Co-Director, Governance, Risk and Compliance (GRC)"],
 ["Prepared for", "Chief Information Officer (approver); AHC directorate leads"], ["Version", "0.1 DRAFT for review"],
 ["Date", "December 18, 2026"], ["Status", "Not yet approved. Effective on CIO signature."]]
  .forEach(([k, v]) => kids.push(p([b(k + ": "), t({ text: v })])));

// TOC
kids.push(h1("Contents"));
kids.push(new TableOfContents("Contents", { hyperlink: true, headingStyleRange: "1-2" }));
kids.push(p([t({ text: "If page numbers do not show, right-click the table and choose Update Field.", italics: true, size: 18, color: "7F7F7F" })]));

// Intro
kids.push(h1("1. About this policy set"));
kids.push(h2("1.1 Why AHC needs these policies now"));
kids.push(p("The Week 1 CIO meeting confirmed that AHC's security problems are not only technical. Teams are understaffed, risk owners are not acting on time, some regulations are being worked around, and four critical audit findings have been open for 90 days. The PCI DSS audit in February 2027 could cost AHC the ability to process credit and debit cards."));
kids.push(p("A policy is a management decision written down. It says what must happen, who is responsible, and what happens when it does not. Policies matter here for three reasons:"));
kids.push(bullet([b("Auditors ask for them first. "), t({ text: "HIPAA (45 CFR 164.316) and PCI DSS (Requirement 12.1) both require written, maintained security policies. A control that is not written down is hard to prove." })]));
kids.push(bullet([b("They give the CIO something to enforce. "), t({ text: "Removing developer admin rights or requiring MFA becomes applying a rule, not winning an argument with one team." })]));
kids.push(bullet([b("They turn workarounds into decisions. "), t({ text: "Every gap that cannot be fixed yet goes through one exception process, with a compensating control, an owner and an end date." })]));

kids.push(h2("1.2 Policy, standard and procedure"));
kids.push(p("These are three different layers. This document covers the first layer and, where the case already decided a specific value (for example AES-256), the standard too."));
kids.push(table([1800, 3780, 3780], ["Layer", "What it is", "Example from this set"], [
  ["Policy", "What must happen and who owns it. Changes rarely. Approved by the CIO.", "Regulated data must be encrypted at rest and in transit (POL-10)."],
  ["Standard", "The specific, measurable requirement that meets the policy.", "Use AES-256 at rest and TLS 1.2 or higher in transit."],
  ["Procedure", "Step-by-step instructions for doing it. Owned by the team that does the work.", "How Data Protection enables database column encryption."],
], true));
kids.push(spacer());
kids.push(h2("1.3 How to read each policy"));
kids.push(p("Every policy uses the same layout, so readers know where to look:"));
[["Header table", "ID, owner, approver, the register risks it addresses, version and review date."],
 ["Why this policy exists", "The reasoning, tied to what the CIO meeting and SOC notes said. This is for understanding; it is not an enforceable part of the policy."],
 ["Purpose and scope", "What the policy is for and who and what it covers."],
 ["Policy statements", "The rules. \"Must\" and \"must not\" are mandatory. \"Should\" is strongly expected, and not doing it needs a reason. \"May\" is allowed."],
 ["Roles and responsibilities", "Who does what, using the ICA 1.2 roster."],
 ["Compliance mapping", "The HIPAA, PCI DSS v4.0.1, NIST CSF 2.0 and SOC 2 or other requirements the policy helps meet."],
].forEach(([k, v]) => kids.push(bullet([b(k + ": "), t({ text: v })])));
kids.push(p("Exceptions, enforcement and review rules are the same for every policy, so they are written once in Section 2 instead of 16 times."));

kids.push(h2("1.4 Sources"));
kids.push(bullet("Week 1 CIO Meeting notes (December 2026): the main source. The sub-bullets in the notes are read as the CIO's directions."));
kids.push(bullet("CYB495 ICA 1.2 Roles and Responsibilities (December 17, 2026): policy owners."));
kids.push(bullet("SOC directorate master notes log (December 15, 2026): staffing, triage, SIEM, wireless, HBSF and cross-directorate recommendations."));
kids.push(bullet("AHC Enterprise Security Risk Register v1.1 (December 18, 2026): risk IDs (R-01 to R-27), audit findings and compensating controls."));

kids.push(h2("1.5 Policy summary"));
kids.push(table([1000, 4160, 2400, 1800], ["ID", "Policy", "Owner", "Risks addressed"],
  policies.map(x => [x.id, x.title, x.owner.replace(/ \(.*$/, "").replace("Application Security lead", "AppSec lead"), x.risks])));

// Section 2 common
kids.push(h1("2. Rules that apply to every policy"));
kids.push(h2("2.1 Approval and ownership"));
kids.push(bullet("The CIO approves every policy in this set. A policy takes effect on the date the CIO signs it."));
kids.push(bullet("Each policy has one owner: the directorate lead accountable for it. GRC (Matthew Reedy) maintains the library, version history and evidence."));
kids.push(h2("2.2 Exceptions and compensating controls"));
kids.push(p("Some gaps cannot be closed before the February 2027 PCI audit (for example, the endpoint tool upgrade is on hold). An exception lets AHC keep operating while the risk is visible and managed, instead of quietly ignored. A compensating control is a different safeguard that reduces the same risk while the required control is missing."));
kids.push(bullet("Requests go to GRC in writing: the policy statement affected, the reason, the risk, the proposed compensating control, and an end date."));
kids.push(bullet("GRC scores the risk and records the compensating control in the register's Compensating Controls log."));
kids.push(bullet("The policy owner approves exceptions for Medium and High risks. Only the CIO may approve an exception for a Critical risk or anything affecting ePHI or cardholder data."));
kids.push(bullet("Exceptions last at most 90 days (or until a named event, such as the new tool going live) and are reviewed every 30 days. Expired exceptions must be renewed or closed."));
kids.push(bullet("For PCI DSS, a compensating control must meet the intent of the original requirement and be documented as described in PCI DSS Appendix B."));
kids.push(h2("2.3 Enforcement"));
kids.push(bullet("Violations may lead to disciplinary action under AHC's sanctions process, up to termination, and for contractors, ending the contract. HIPAA requires AHC to have and apply a sanctions policy (164.308(a)(1)(ii)(C))."));
kids.push(bullet("A directorate that misses a policy requirement or remediation date is escalated by GRC to the CIO under POL-01."));
kids.push(h2("2.4 Review"));
kids.push(bullet("Every policy is reviewed at least once a year (PCI DSS 12.1.2)."));
kids.push(bullet("Because the PCI audit is in February 2027, every policy gets an extra review by March 31, 2027, to apply audit results."));
kids.push(bullet("A policy must also be reviewed after a major incident, a significant system change, or a change in law or regulation."));

// Policies
kids.push(h1("3. Policies"));

policies.forEach((x, i) => {
  kids.push(new Paragraph({ heading: HeadingLevel.HEADING_2, pageBreakBefore: i > 0, children: [new TextRun(`${x.id}  ${x.title}`)] }));
  kids.push(table([2200, 7160], null, [
    ["Policy owner", x.owner], ["Maintained by", x.maintainer], ["Supporting", x.support], ["Approver", "Chief Information Officer"],
    ["Register risks", x.risks], ["Version and status", "0.1 DRAFT, December 18, 2026"], ["Next review", "By March 31, 2027 (post PCI audit), then annually"],
  ], true));
  kids.push(spacer());
  kids.push(box("Why this policy exists", x.why, WHY));
  kids.push(h3("Purpose")); kids.push(p(x.purpose));
  kids.push(h3("Scope")); kids.push(p(x.scope));
  kids.push(h3("Policy statements"));
  let n = 1;
  x.statements.forEach(s => {
    kids.push(new Paragraph({ spacing: { before: 120, after: 60 }, keepNext: true, children: [new TextRun({ text: s.h, bold: true, color: NAVY })] }));
    s.items.forEach(it => { kids.push(new Paragraph({ spacing: { after: 60 }, indent: { left: 720, hanging: 720 },
      children: [new TextRun({ text: `${parseInt(x.id.slice(4))}.${n++}`, bold: true }), new TextRun({ text: "\t" + it })], tabStops: [{ type: "left", position: 720 }] })); });
  });
  if (x.table) {
    kids.push(new Paragraph({ spacing: { before: 160, after: 80 }, keepNext: true, children: [new TextRun({ text: x.table.caption, bold: true, color: NAVY })] }));
    kids.push(table(x.table.widths, x.table.head, x.table.rows, true));
  }
  kids.push(h3("Roles and responsibilities"));
  kids.push(table([3000, 6360], ["Role", "Responsibility"], x.roles, true));
  kids.push(h3("Compliance mapping"));
  kids.push(table([2000, 7360], ["Framework", "Requirements supported"], x.mapping, true));
  kids.push(p([t({ text: "Exceptions, enforcement and review: see Section 2.", italics: true, size: 18, color: "595959" })], { spacing: { before: 120 } }));
});

// Traceability
kids.push(h1("4. Risk to policy traceability"));
kids.push(p("This shows which policies treat each risk in the register. Every risk is covered by at least one policy. Policies set the rules; the register's mitigation plans hold the dated tasks."));
const titles = { "R-01":"SOC cannot sustain 24/7 coverage","R-02":"Tier 3 analyst is a single point of failure","R-03":"Burnout drives SOC and IR staff to quit","R-04":"Incidents go uninvestigated under ad hoc triage","R-05":"SIEM cannot aggregate logs","R-06":"Daily recon leads to a successful intrusion","R-07":"Shared Wi-Fi password, given to patients","R-08":"No ACLs or role-based access model","R-09":"No MFA or SSO; stolen passwords work","R-10":"18% phishing click rate","R-11":"Endpoint protection warns but does not block","R-12":"Developers have local admin and unvetted downloads","R-13":"Regulated data not always encrypted","R-14":"4 critical audit findings open 90+ days","R-15":"AHC fails the February 2027 PCI audit","R-16":"No documented control framework","R-17":"No asset inventory or secure baselines","R-18":"Regulated data leaves the domain undetected","R-19":"No off-boarding; leavers keep access","R-20":"Backups not proven restorable","R-21":"AI monitoring of employees not approved","R-22":"State EHR requirements not mapped","R-23":"GRC is about 30% understaffed; register not maintained","R-24":"Regulations and requirements being circumvented","R-25":"Disgruntled staff misuse their access","R-26":"Data Protection team spread too thin","R-27":"SOC 2 audit remediation stalled" };
const rows = Object.keys(titles).map(r => [r, titles[r], policies.filter(x => x.risks.split(", ").includes(r)).map(x => x.id).join(", ")]);
const missing = rows.filter(r => !r[2]); if (missing.length) throw new Error("uncovered " + missing.map(m => m[0]));
kids.push(table([900, 5460, 3000], ["Risk", "Risk title", "Policies"], rows));
kids.push(spacer());
kids.push(p([b("Note on staffing risks (R-23, R-26). "), t({ text: "A policy cannot create headcount. POL-01 and POL-03 make understaffing a reported, measured risk with a funding request each budget cycle, which is the most a policy can do. The decision itself sits with the CIO." })]));

// Open questions
kids.push(h1("5. Assumptions and open questions"));
kids.push(p("These need answers from the CIO, HR, Legal or the instructor before the policies are final."));
kids.push(table([600, 5160, 3600], ["#", "Question", "Affects"], [
  ["1", "Do HR and Legal approve the termination step of the 3-strike phishing rule, and from what start date?", "POL-14"],
  ["2", "Interns: how many, starting when, and for which tasks? (The CIO note was unfinished.)", "POL-03"],
  ["3", "Does the CIO confirm IAM as owner of the wireless fix, and what is the date for the new password?", "POL-07"],
  ["4", "Who will lead the new Application Security function, and when?", "POL-13"],
  ["5", "Can the current endpoint vendor enable blocking before the PCI audit? The same question applies to the SIEM.", "POL-04, POL-09"],
  ["6", "Which applications move into the WAF-protected enclave first: card data, ePHI or both?", "POL-10"],
  ["7", "Which response times in the triage table can the SOC actually meet with current staffing? They may need to start looser and tighten.", "POL-02"],
  ["8", "BYOD is not described in the case. Confirm AHC allows personal devices at all; if not, POL-12 becomes a \"no personal devices\" rule.", "POL-12"],
  ["9", "What is the fourth critical audit finding? It is not named in the case.", "POL-01, register"],
]));
kids.push(spacer());
kids.push(p([b("Approval. "), t({ text: "Approved by the Chief Information Officer:  ______________________   Date:  ____________" })], { spacing: { before: 240 } }));

const doc = new Document({
  creator: "Matthew Reedy", title: "AHC Information Security Policy Set",
  styles: {
    default: { document: { run: { font: FONT, size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 32, bold: true, color: NAVY }, paragraph: { spacing: { before: 240, after: 160 }, keepNext: true, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 26, bold: true, color: NAVY }, paragraph: { spacing: { before: 200, after: 120 }, keepNext: true, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 22, bold: true, color: "2F5496" }, paragraph: { spacing: { before: 180, after: 80 }, keepNext: true, outlineLevel: 2 } },
    ],
  },
  numbering: { config: [{ reference: "bul", levels: [{ level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 270 } } } }] }] },
  features: { updateFields: true },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
    headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "AHC Information Security Policy Set  |  DRAFT v0.1", size: 16, color: "7F7F7F" })] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "CYB495 Capstone  |  Page ", size: 16, color: "7F7F7F" }), new TextRun({ children: [PageNumber.CURRENT], size: 16, color: "7F7F7F" })] })] }) },
    children: kids,
  }],
});
Packer.toBuffer(doc).then(buf => { fs.writeFileSync(process.argv[2], buf); console.log("ok"); });
