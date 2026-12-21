# AHC Enterprise Security Risk Register

Advanced Health Care, Inc. (fictional) | Version 1.2 draft | Prepared by Matthew Reedy, Co-Director, GRC

This is a readable copy of [AHC_Risk_Register.xlsx](AHC_Risk_Register.xlsx). The spreadsheet is the working source and holds the formulas, color bands and input cells.

## How the scoring works

Score = Likelihood (1 to 5) x Impact (1 to 5). **Critical** 15 to 25 (escalate to the CIO), **High** 10 to 14, **Medium** 5 to 9, **Low** 1 to 4. Likelihood rates the harmful outcome over the next 12 months.

## Assumptions and notes

- **Assumption 1.** No rubric yet. Scoring uses a standard 5x5 qualitative matrix (aligned to NIST SP 800-30 style likelihood and impact scales) with healthcare-specific impact criteria.
- **Assumption 2.** Likelihood rates the harmful outcome over the next 12 months, not the threat activity. Example: daily probes are certain, but R-06 rates the chance of a successful intrusion.
- **Assumption 3.** PCI audit date is February 2027 with no exact day given. Planning uses February 1, 2027, about 6 weeks out. Anything not fixed by then needs a documented compensating control.
- **Assumption 4.** Wireless is assumed not to reach the cardholder data environment. If it does, R-07 rises from 20 to 25.
- **Assumption 5.** Only 3 of the 4 critical audit findings are named in the case (endpoint protection, encryption, phishing training). The fourth is a placeholder until the audit report is available.
- **Why so many Critical.** Most risks score Critical. That is the case, not inflation: several gaps are happening today (L5) and touch the PCI audit or ePHI (I5). To prioritize inside Critical, sort by Score: the two 25s (SIEM, endpoint) are both PCI audit blockers and come first. Related gaps were scored once to avoid double counting (for example, ACLs and asset inventory are High because their worst cases are scored in the wireless and developer admin risks).
- **Data check.** The notes say the SOC has 5 people total, but also list 5 Tier 1, 1 Tier 2, 1 Tier 3 and 3 IR staff (10). Confirm the real headcount with the SOC Director before the staffing request.
- **Regulatory note.** PCI DSS v4.0.1 is the version in force; the future-dated v4.0 requirements (for example 8.4.2 MFA for all CDE access) became mandatory March 31, 2025, so they will be tested in February 2027. The proposed HIPAA Security Rule update that would make encryption and MFA required is not final; HHS has pushed it to a July 2027 target. This register treats encryption and MFA as expected regardless, because HITECH and PCI already reward or require them.

## Heat map

Number of risks in each cell. Current state on the left, target after planned mitigation on the right.

| Likelihood \ Impact | 1 | 2 | 3 | 4 | 5 |  | Target L \ I | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **5** | 0 | 0 | 0 | 6 | 2 |  | **5** | 0 | 0 | 0 | 0 | 0 |
| **4** | 0 | 0 | 3 | 2 | 9 |  | **4** | 0 | 0 | 0 | 0 | 0 |
| **3** | 0 | 0 | 2 | 2 | 2 |  | **3** | 0 | 0 | 2 | 4 | 0 |
| **2** | 0 | 0 | 0 | 0 | 0 |  | **2** | 0 | 2 | 6 | 9 | 4 |
| **1** | 0 | 0 | 0 | 0 | 0 |  | **1** | 0 | 0 | 1 | 0 | 0 |

| Rating | Current | Target |
|---|---|---|
| Critical | 21 | 0 |
| High | 5 | 8 |
| Medium | 2 | 17 |
| Low | 0 | 3 |

## Risk summary

| ID | Category | Risk | Owner | L | I | Score | Rating |
|---|---|---|---|---|---|---|---|
| [R-01](#r-01) | Staffing & Coverage | SOC cannot sustain 24/7 coverage | Vanessa P. (SOC Director) | 5 | 4 | **20** | Critical |
| [R-02](#r-02) | Staffing & Coverage | Tier 3 analyst is a single point of failure | Vanessa P. (SOC Director) | 5 | 4 | **20** | Critical |
| [R-03](#r-03) | Staffing & Coverage | Burnout drives SOC and IR staff to quit | Vanessa P. (SOC Director) | 4 | 5 | **20** | Critical |
| [R-04](#r-04) | Incident Response & Triage | Incidents go uninvestigated under ad hoc triage | Vanessa P. (SOC Director) | 4 | 4 | **16** | Critical |
| [R-05](#r-05) | Technology (SIEM) | SIEM cannot aggregate logs | Vanessa P. (SOC Director) | 5 | 5 | **25** | Critical |
| [R-06](#r-06) | External Threat | Daily recon leads to a successful intrusion | Vanessa P. (SOC Director) | 4 | 5 | **20** | Critical |
| [R-07](#r-07) | Wireless Network | Shared Wi-Fi password, given to patients | Charles D. (IAM lead) | 5 | 4 | **20** | Critical |
| [R-08](#r-08) | Identity & Access | No ACLs or role-based access model | Charles D. (IAM lead) | 4 | 3 | **12** | High |
| [R-09](#r-09) | Identity & Access | No MFA or SSO; stolen passwords work | Charles D. (IAM lead) | 4 | 5 | **20** | Critical |
| [R-10](#r-10) | Behavior & Training | 18% phishing click rate | Jason D. (Behavior/Training) | 5 | 4 | **20** | Critical |
| [R-11](#r-11) | Endpoint Protection | Endpoint protection warns but does not block | Kadence G. (Data Protection lead) | 5 | 5 | **25** | Critical |
| [R-12](#r-12) | Application Security & Least Privilege | Developers have local admin and unvetted downloads | Charles D. (IAM lead, owns developer admin rights) | 4 | 5 | **20** | Critical |
| [R-13](#r-13) | Data Protection | Regulated data not always encrypted | Kadence G. (Data Protection lead) | 4 | 5 | **20** | Critical |
| [R-14](#r-14) | Governance & Compliance | 4 critical audit findings open 90+ days | Matthew E. (GRC, audit finding tracking) | 5 | 4 | **20** | Critical |
| [R-15](#r-15) | Governance & Compliance | AHC fails the February 2027 PCI audit | Matthew E. (GRC, PCI audit prep) | 4 | 5 | **20** | Critical |
| [R-16](#r-16) | Governance & Compliance | No documented control framework | Matthew E. (GRC) | 4 | 3 | **12** | High |
| [R-17](#r-17) | Device & Configuration | No asset inventory or secure baselines | Kadence G. (Data Protection lead) | 3 | 4 | **12** | High |
| [R-18](#r-18) | Data Protection | Regulated data leaves the domain undetected | Kadence G. (Data Protection lead) | 4 | 5 | **20** | Critical |
| [R-19](#r-19) | Identity & Access | No off-boarding; leavers keep access | Charles D. (IAM lead) | 3 | 4 | **12** | High |
| [R-20](#r-20) | Data Protection | Backups not proven restorable | Kadence G. (Data Protection lead) | 3 | 5 | **15** | Critical |
| [R-21](#r-21) | Governance & Compliance | AI monitoring of employees not approved | Matthew E. (GRC) | 3 | 3 | **9** | Medium |
| [R-22](#r-22) | Governance & Compliance | State EHR requirements not mapped | Matthew Reedy (GRC, compliance mapping) | 3 | 3 | **9** | Medium |
| [R-23](#r-23) | Governance & Compliance | GRC is about 30% understaffed; register not maintained | Matthew E. (GRC lead) | 5 | 4 | **20** | Critical |
| [R-24](#r-24) | Governance & Compliance | Regulations and requirements being circumvented | Matthew E. (GRC lead) | 4 | 5 | **20** | Critical |
| [R-25](#r-25) | Insider Threat | Disgruntled staff misuse their access | Jason D. (anomalous behavior monitoring) | 3 | 5 | **15** | Critical |
| [R-26](#r-26) | Data Protection | Data Protection team spread too thin | Kadence G. (Data Protection lead) | 4 | 4 | **16** | Critical |
| [R-27](#r-27) | Governance & Compliance | SOC 2 audit remediation stalled | Matthew E. (GRC lead) | 4 | 3 | **12** | High |
| [R-28](#r-28) | Identity & Access | Remote access gateway lets stolen credentials or sessions in | Charles D. (IAM lead) | 4 | 5 | **20** | Critical |

## Risk details

### R-01

**SOC cannot sustain 24/7 coverage** | Critical (5 x 4 = 20) | Owner: Vanessa P. (SOC Director) | Supporting: SESO: Christopher R.

- **Risk statement:** Because the SOC has too few analysts for round-the-clock coverage, every absence creates an unmonitored gap, so attacks may go undetected or unanswered for hours.
- **Why this score:** L5: already happening. Every PTO, sick day or leave is a gap today. I4 not I5: weak coverage lengthens attacker dwell time but is not itself a breach. Staffing math: one 24/7 seat is 8,760 hours a year and one analyst gives about 1,800 productive hours, so each seat needs about 4.9 FTE.
- **Existing or compensating controls:** 12-hour shifts, 6 days a week (not sustainable). No documented coverage model.
- **Mitigation plan:** 1) Document a 24/7 coverage model with minimum staffing per shift. 2) Cross-train Tier 1 for some Tier 2 work. 3) Build an FY2027 staffing request with real headcount math (including PTO, sick and leave backfill) and attrition cost versus hiring cost. 4) CIO direction (Week 1 meeting): bring in interns to assist. Scope to confirm; interns fit Tier 1 support tasks such as ticket enrichment and documentation, not unsupervised triage.
- **Compliance mapping:** PCI DSS 12.10.3 (personnel available 24/7 to respond); 12.10.1 (IR plan); HIPAA/HITECH 164.308(a)(6) security incident procedures; 164.308(a)(2) assigned security responsibility; NIST CSF 2.0 GV.RR-03 (adequate resources); DE.CM; RS.MA
- **Target:** High (3 x 4 = 12) by Coverage model: 2027-01-15. Staffing request: FY2027 budget submission | Status: Open

### R-02

**Tier 3 analyst is a single point of failure** | Critical (5 x 4 = 20) | Owner: Vanessa P. (SOC Director) | Supporting: GRC: Matthew E. (escalation)

- **Risk statement:** Because the only Tier 3 analyst is on medical leave with no backup, serious incidents that Tier 2 cannot handle sit in a queue, so a major intrusion may not be contained in time.
- **Why this score:** L5: the analyst is out now, so the gap exists today. I4: escalated incidents are the most serious ones, and delays raise the chance of a reportable breach, but Tier 2 can still contain some.
- **Existing or compensating controls:** None. Escalations wait for the analyst to return.
- **Mitigation plan:** 1) Ask CIO to authorize contract Tier 3 support or an incident response retainer now. 2) Cross-train the Tier 2 analyst to cover escalations. 3) Publish an escalation matrix saying who to call while Tier 3 is out.
- **Compliance mapping:** PCI DSS 12.10.3; 12.10.4 (IR personnel trained); HIPAA/HITECH 164.308(a)(6)(ii) response and reporting; NIST CSF 2.0 GV.RR; RS.MA; RS.AN
- **Target:** Medium (2 x 4 = 8) by 2027-01-15 | Status: Open

### R-03

**Burnout drives SOC and IR staff to quit** | Critical (4 x 5 = 20) | Owner: Vanessa P. (SOC Director) | Supporting: SESO: Christopher R.; HR (outside the team)

- **Risk statement:** Because analysts work 12-hour shifts with no realistic PTO, staff and the 3 IR professionals may resign, which would collapse detection and response capability.
- **Why this score:** L4: staff are openly threatening to leave. I5: losing even 2 of the 3 IR professionals would leave AHC with almost no response capability 6 weeks before the PCI audit. PTO is not banned, it just cannot be granted without depth, so the root cause is headcount, not policy.
- **Existing or compensating controls:** None.
- **Mitigation plan:** 1) Escalate PTO denial to the CIO as a retention risk, not a rule to waive. 2) Use cross-training to create enough slack to approve PTO. 3) Document a PTO and backfill policy with a minimum staffing threshold.
- **Compliance mapping:** PCI DSS 12.10.3; HIPAA/HITECH 164.308(a)(2); 164.308(a)(6); NIST CSF 2.0 GV.RR-03; GV.RR-04 (HR practices)
- **Target:** High (3 x 4 = 12) by Escalation: 2027-01-08 | Status: Open

### R-04

**Incidents go uninvestigated under ad hoc triage** | Critical (4 x 4 = 16) | Owner: Vanessa P. (SOC Director) | Supporting: GRC: Matthew E. (policy), SESO (documentation)

- **Risk statement:** Because there is no written triage policy, analysts decide on the fly which incidents can wait, so a real intrusion may be closed or ignored.
- **Why this score:** L4: incident volume is rising and some are already skipped. I4: one missed true positive could become a breach. Low-cost fix: a policy costs time, not money.
- **Existing or compensating controls:** Informal triage judgment only.
- **Mitigation plan:** 1) Write a formal triage policy with severity levels and response times. 2) Set Tier 3 escalation thresholds and interim coverage. 3) Track queue depth and SLA weekly and report it to the CIO in numbers.
- **Compliance mapping:** PCI DSS 12.10.1; 10.4.1 (log review); 10.4.3 (anomalies addressed); HIPAA/HITECH 164.308(a)(6)(ii); NIST CSF 2.0 RS.MA-02 (triage); RS.AN
- **Target:** Medium (2 x 4 = 8) by Policy approved: 2027-01-31 | Status: Open

### R-05

**SIEM cannot aggregate logs** | Critical (5 x 5 = 25) | Owner: Vanessa P. (SOC Director) | Supporting: SESO: Jeffery V.; GRC (compensating control)

- **Risk statement:** Because the legacy SIEM cannot keep up with event volume and staff are untrained on its query language, security events are lost or never reviewed, which may fail PCI logging requirements and hide attacks.
- **Why this score:** L5: aggregation is failing now. I5: PCI Req 10 requires automated log review, so this alone could fail the February 2027 audit and threaten card processing. It also leaves SOC blind to the daily recon. No new SIEM is possible before the audit.
- **Existing or compensating controls:** SIEM can still be queried if the query is written exactly right.
- **Mitigation plan:** 1) Accept no new SIEM before the audit and plan around the current tool. 2) Get training budget now. 3) Prioritize logging for cardholder data and ePHI systems. 4) Manually review high-risk logs on a schedule. 5) Quantify events per day and aggregation failures for the FY2027 funding case. 6) Decision point: if not audit-ready by the date, document a PCI compensating control and escalate.
- **Compliance mapping:** PCI DSS 10.2 (audit logs); 10.4.1 and 10.4.1.1 (automated log review); 10.5.1 (retention); 10.7.2 (control failures detected); HIPAA/HITECH 164.312(b) audit controls; 164.308(a)(1)(ii)(D) activity review; NIST CSF 2.0 DE.CM; DE.AE
- **Target:** High (3 x 4 = 12) by Decision point: 2027-01-15. Replacement: FY2027 budget | Status: Open

### R-06

**Daily recon leads to a successful intrusion** | Critical (4 x 5 = 20) | Owner: Vanessa P. (SOC Director) | Supporting: IAM: Charles D. (least privilege)

- **Risk statement:** Because AHC is probed and scanned daily and its honeypots only catch amateurs, a skilled attacker may find and exploit a weakness, leading to ransomware or theft of ePHI.
- **Why this score:** L4 measures a successful attack, not the probes (those are certain). The recon combined with an 18% click rate and warn-only endpoints makes success likely. I5: ransomware in healthcare disrupts patient care and triggers breach notification. CIO meeting sources note that AI-driven, agentic attack activity has crossed a significant threshold, which supports keeping L4 and makes faster, more automated recon likely.
- **Existing or compensating controls:** Honeypots and a honey network (attract script kiddies, not skilled attackers).
- **Mitigation plan:** 1) Report probes to the CIO as a trend, not single events. 2) Review honeypot placement and value. 3) Add virtual patching and network IPS. 4) Use the threat trend to justify least privilege and the developer admin rights escalation.
- **Compliance mapping:** PCI DSS 11.4 (penetration testing); 11.5.1 (IDS/IPS); 6.3.1 (vulnerabilities identified); HIPAA/HITECH 164.308(a)(1)(ii)(A) risk analysis; NIST CSF 2.0 ID.RA-02, ID.RA-03 (threat intel); DE.CM-01
- **Target:** High (2 x 5 = 10) by Trend reporting starts: 2027-01-08 | Status: Open

### R-07

**Shared Wi-Fi password, given to patients** | Critical (5 x 4 = 20) | Owner: Charles D. (IAM lead) | Supporting: IAM: Jose D.; SOC: Vanessa P. (verifies fix)

- **Risk statement:** Because every office uses one WPA3 password (no individual sign-in) that employees have shared with patients, unknown people are on the internal network and no wireless activity can be traced to a person. Incidents of patients using the network are documented.
- **Why this score:** L5: unauthorized users are on the network now. I4 assumes Wi-Fi does not reach the cardholder data environment or ePHI systems. If it does (no ACLs suggests it may), impact is 5 and the score is 25. Confirm in the Week 2 network design. CIO meeting confirmed documented incidents of patients on the network.
- **Existing or compensating controls:** None. Shared PSK, no ACLs.
- **Mitigation plan:** CIO direction (Week 1 meeting): 1) Establish a new password now. 2) Assign individual network credentials to employees. 3) Guest network CANNOT touch the main network (hard requirement). Implementation: isolated guest VLAN with limited Internet, interim MAC filtering and blocking Wi-Fi from sensitive systems, then WPA3-Enterprise with 802.1X and RADIUS against AD, plus WIDS and before-and-after incident tracking.
- **Compliance mapping:** PCI DSS 8.2.1 (unique IDs); 8.2.2 (no shared accounts); 1.3 and 1.4 (segmentation); 4.2.1.2 (wireless crypto); 11.2.1 (rogue AP detection); HIPAA/HITECH 164.312(a)(2)(i) unique user ID; 164.312(d) authentication; NIST CSF 2.0 PR.AA-01; PR.IR-01 (network protection)
- **Target:** Medium (2 x 3 = 6) by Rotation and guest VLAN: 2027-01-15. 802.1X: Q2 2027 | Status: In progress

### R-08

**No ACLs or role-based access model** | High (4 x 3 = 12) | Owner: Charles D. (IAM lead) | Supporting: IAM: Jose D.

- **Risk statement:** Because there are no ACLs and no RBAC model in Active Directory, access is granted person by person, so users hold rights they should not have and SOC cannot tell who can reach what.
- **Why this score:** L4: excess access exists today and the developer admin rights case proves it. I3 on its own: missing ACLs do not cause a breach, they make one bigger (lateral movement). The worst examples are scored separately in R-07 and R-12, so scoring this 4 or 5 would double count.
- **Existing or compensating controls:** Individual permissions, no group-based model.
- **Mitigation plan:** 1) Clean up AD as the single source of identity. 2) Define RBAC roles mapped to AD groups. 3) Tie ACLs to AD groups, not individuals. 4) Review user access every 6 months.
- **Compliance mapping:** PCI DSS 7.2.1, 7.2.2 (job-function access); 7.2.4 (6-month review); 8.2.1; HIPAA/HITECH 164.308(a)(4) access management; 164.312(a)(1) access control; NIST CSF 2.0 PR.AA-05 (least privilege)
- **Target:** Medium (2 x 4 = 8) by RBAC model documented: 2027-01-31 (audit evidence) | Status: Open

### R-09

**No MFA or SSO; stolen passwords work** | Critical (4 x 5 = 20) | Owner: Charles D. (IAM lead) | Supporting: IAM: Jose D. (SSO)

- **Risk statement:** Because MFA and SSO are not yet in place, and software development teams are resisting the MFA rollout, a password stolen by phishing gives an attacker working access to AHC systems.
- **Why this score:** L4: with an 18% click rate, stolen credentials are near certain and nothing stops their use. I5: credential theft is a leading cause of healthcare breaches. PCI 8.4.2 (MFA for all access into the cardholder environment) has been mandatory since March 31, 2025, so it will be tested in February 2027. CIO meeting: most MFA rollout problems come from development teams, and senior developers say their people should not worry about security.
- **Existing or compensating controls:** MFA rollout in progress (IAM).
- **Mitigation plan:** 1) Prioritize MFA on all access into the cardholder data environment and remote access before the audit. 2) Pair SSO with MFA so one login is a secure login. 3) Feed SSO identity data to SOC.
- **Compliance mapping:** PCI DSS 8.4.1, 8.4.2, 8.4.3 (MFA); 8.3 (authentication); HIPAA/HITECH 164.312(d) person or entity authentication; NIST CSF 2.0 PR.AA-03
- **Target:** High (2 x 5 = 10) by MFA on CDE: 2027-01-31. SSO: FY2027 | Status: In progress

### R-10

**18% phishing click rate** | Critical (5 x 4 = 20) | Owner: Jason D. (Behavior/Training) | Supporting: SOC: Vanessa P. (incident data)

- **Risk statement:** Because 18% of staff click phishing links (expected 1.4 to 1.5% for a mature program), the training is shown to be insufficient, and there is no staff or funding to rewrite it, attackers can easily get credentials or run malware inside AHC.
- **Why this score:** L5: at 18%, almost any campaign gets clicks. I4: the click is the entry point, not the breach. Other controls (MFA, endpoint) decide how bad it gets.
- **Existing or compensating controls:** Existing training program (insufficient). Request to contract out the rewrite was denied by Finance.
- **Mitigation plan:** CIO direction (Week 1 meeting): a phishing training policy with targeted training and consequences: strike 1 retraining, strike 2 written warning and retraining, strike 3 termination. Also: 1) Use SOC data to target the groups that click most. 2) Monthly simulations and a report-phish button. 3) Milestones: under 10% by March 2027, under 5% by September 2027, 1.5% in FY2028. Caution: have HR and legal review the termination step, since staff morale is already low (see R-03 and R-25).
- **Compliance mapping:** PCI DSS 12.6.1, 12.6.3 (awareness); 12.6.3.1 (phishing); 5.4.1 (anti-phishing mechanisms); HIPAA/HITECH 164.308(a)(5) security awareness and training; NIST CSF 2.0 PR.AT-01
- **Target:** High (3 x 4 = 12) by Under 10%: 2027-03-31 | Status: In progress

### R-11

**Endpoint protection warns but does not block** | Critical (5 x 5 = 25) | Owner: Kadence G. (Data Protection lead) | Supporting: Data Protection: Richard O.; SOC (monitoring)

- **Risk statement:** Because the endpoint tool only alerts and its upgrade is on hold until 2027, malware can run freely, and AHC may fail PCI anti-malware requirements.
- **Why this score:** L5: malicious activity is being watched, not stopped, today. I5: it is an open critical finding and PCI 5.2.2 requires a tool that removes, blocks or contains malware, so warn-only fails outright and threatens card processing.
- **Existing or compensating controls:** Warn-only alerts reviewed by an overloaded SOC.
- **Mitigation plan:** CIO direction (Week 1 meeting): check with the vendor for upgrades, or training, to see whether the current tool is being used to its full potential (it may already have blocking features turned off). Also: 1) Keep asking to move the upgrade off hold (it adds behavior monitoring and blocks rule-breaking data movement). 2) Define the HBSF: host firewall, HIPS, application control, device control. 3) Deploy to cardholder data systems first. 4) Interim compensating controls: closer monitoring, tighter least privilege, segmentation, extra logging, virtual patching.
- **Compliance mapping:** PCI DSS 5.2.1, 5.2.2 (block or contain malware); 5.3.1, 5.3.2, 5.3.5; HIPAA/HITECH 164.308(a)(5)(ii)(B) protection from malicious software; NIST CSF 2.0 PR.PS; DE.CM-09
- **Target:** Medium (2 x 4 = 8) by Off-hold decision: 2027-01-15. HBSF on CDE: before audit | Status: In progress

### R-12

**Developers have local admin and unvetted downloads** | Critical (4 x 5 = 20) | Owner: Charles D. (IAM lead, owns developer admin rights) | Supporting: Data Protection (application control); AppSec function (to be created)

- **Risk statement:** Because senior developers keep admin rights on their laptops, can install code without review, and openly push back on security, a malicious or vulnerable package could compromise AHC systems.
- **Why this score:** L4: software supply chain attacks are common and nothing blocks them here (admin rights plus warn-only endpoint). I5: a developer machine can reach code and data across the environment. The register entry exists but the owner has not acted, which is a governance failure on its own. CIO meeting confirmed senior developers still have admin rights and resist security, so L4 holds.
- **Existing or compensating controls:** None. Existing register entry, no treatment.
- **Mitigation plan:** 1) Remove standing local admin. 2) Just-in-time elevation that is time-limited and logged, plus separate admin accounts. 3) Create an AppSec function and a security-vetted library list with an approved repository. 4) Enforce with HBSF application allowlisting. 5) Build least privilege into the FY2030 Zero Trust roadmap.
- **Compliance mapping:** PCI DSS 7.2.1, 7.2.2 (least privilege); 6.3.2 (software component inventory); 6.2 (secure development); HIPAA/HITECH 164.308(a)(4); 164.312(a)(1); NIST CSF 2.0 PR.AA-05; GV.SC (supply chain)
- **Target:** Medium (2 x 4 = 8) by Escalation: 2027-01-08. Admin removal: 2027-03-31 | Status: Escalated

### R-13

**Regulated data not always encrypted** | Critical (4 x 5 = 20) | Owner: Kadence G. (Data Protection lead) | Supporting: Data Protection: Richard O.

- **Risk statement:** Because some ePHI and other regulated data is stored unencrypted, any lost device or data theft becomes a reportable breach, and the open audit finding may fail PCI.
- **Why this score:** L4: with 18% phishing and weak endpoints, exposure of some unencrypted data is likely. I5: HITECH treats encrypted data as secured (no breach notification), so missing encryption is what turns an incident into a reportable breach and fines.
- **Existing or compensating controls:** None for the affected data.
- **Mitigation plan:** CIO direction (Week 1 meeting): 1) Encrypt regulated data with AES-256 or better. 2) Tokenize data where possible (card numbers replaced with tokens shrink PCI scope). 3) Column-level encryption in databases. 4) Put regulated data in an enclave behind a WAF with IP screening. Also: discover where regulated data lives, manage keys, and use remote wipe and DLP as interim controls.
- **Compliance mapping:** PCI DSS 3.5.1 (stored PAN unreadable); 3.6, 3.7 (key management); 4.2.1 (in transit); HIPAA/HITECH 164.312(a)(2)(iv) encryption; 164.312(e)(2)(ii); HITECH breach notification (164.400-414); NIST CSF 2.0 PR.DS-01, PR.DS-02; GDPR Art. 32 if EU data subjects
- **Target:** Medium (2 x 3 = 6) by Encryption of cardholder data: before audit | Status: In progress

### R-14

**4 critical audit findings open 90+ days** | Critical (5 x 4 = 20) | Owner: Matthew E. (GRC, audit finding tracking) | Supporting: GRC: Matthew Reedy (register, evidence)

- **Risk statement:** Because 4 critical findings have been open 90 days with no fix date, auditors and regulators may see AHC as knowingly not addressing risk.
- **Why this score:** L5: the findings are already overdue and the audit will see them. I4: the governance impact is lower than the technical risks underneath (R-05, R-10, R-11, R-13), but open findings with no plan can raise HIPAA penalty tiers. CIO meeting: GRC is about 30% understaffed and risk owners are not mitigating on time, which explains why findings sit open.
- **Existing or compensating controls:** Findings recorded, no owners or dates.
- **Mitigation plan:** 1) Assign an owner and fix date to every finding within 2 weeks. 2) Document compensating controls with owner, approval date and review date. 3) Track at a monthly PCI readiness checkpoint.
- **Compliance mapping:** PCI DSS 12.4.1 (executive responsibility); 12.3.1 (targeted risk analysis); HIPAA/HITECH 164.308(a)(1)(ii)(B) risk management; NIST CSF 2.0 GV.OV; ID.IM
- **Target:** Medium (2 x 3 = 6) by Owners and dates: 2026-12-31 | Status: Overdue

### R-15

**AHC fails the February 2027 PCI audit** | Critical (4 x 5 = 20) | Owner: Matthew E. (GRC, PCI audit prep) | Supporting: GRC: Matthew Reedy; all directorates

- **Risk statement:** Because several PCI requirements are unmet (logging, anti-malware, MFA, encryption), AHC may fail the February 2027 audit and lose the ability to process credit and debit cards.
- **Why this score:** L4: the audit is about 6 weeks away and at least four requirement areas are failing. I5: loss of card processing is a direct business and patient-payment impact.
- **Existing or compensating controls:** None formal yet.
- **Mitigation plan:** 1) PCI gap analysis now. 2) Confirm and shrink cardholder data scope through segmentation (fastest lever). 3) Build the evidence package. 4) Document compensating controls for anything not fixed in time. 5) Monthly readiness checkpoint until the audit. CIO direction (Week 1 meeting): tokenization and a WAF-protected enclave with IP screening, which both shrink the cardholder data environment.
- **Compliance mapping:** PCI DSS All 12 requirements; Appendix B (compensating controls); 12.5.2 (scope confirmation); HIPAA/HITECH N/A (PCI is contractual, not HIPAA); NIST CSF 2.0 GV.OC (legal and contractual requirements)
- **Target:** High (2 x 5 = 10) by Gap analysis: 2027-01-08 | Status: Open

### R-16

**No documented control framework** | High (4 x 3 = 12) | Owner: Matthew E. (GRC) | Supporting: GRC: Matthew Reedy; SESO (documentation)

- **Risk statement:** Because AHC has no single list of its controls mapped to its regulations, auditors cannot see what exists and leadership cannot see the gaps.
- **Why this score:** L4: the gap exists and will show up in any audit. I3: it does not directly cause a breach, but it makes every other finding harder to defend.
- **Existing or compensating controls:** Scattered documentation.
- **Mitigation plan:** 1) Build one control framework covering access, endpoint, logging, encryption, IR, training, governance and device controls. 2) Map each control to HIPAA, HITECH, PCI DSS, SOC 2, HITRUST and GDPR. 3) Keep a compensating control log (see the Compensating Controls tab).
- **Compliance mapping:** PCI DSS 12.1 (security policy); 12.4; HIPAA/HITECH 164.316 (policies and documentation); NIST CSF 2.0 GV.PO
- **Target:** Low (2 x 2 = 4) by Draft: 2027-01-22 | Status: Open

### R-17

**No asset inventory or secure baselines** | High (3 x 4 = 12) | Owner: Kadence G. (Data Protection lead) | Supporting: Data Protection: Richard O.; IAM (network devices)

- **Risk statement:** Because AHC has no hardware inventory, no secure configuration baseline and no BYOD policy, unknown and misconfigured devices can connect and go unprotected.
- **Why this score:** L3: unmanaged devices are surely present (patients are on Wi-Fi), but that exposure is already scored in R-07, so this rates the extra chance that an unknown or misconfigured AHC device is exploited. I4: devices nobody knows about cannot be patched or monitored.
- **Existing or compensating controls:** None documented.
- **Mitigation plan:** 1) Build a hardware asset inventory and block unknown devices. 2) Publish secure baselines for endpoints and servers, and a separate standard for firewalls, routers and switches. 3) Write a BYOD policy with MDM, MFA, current patches and secure Wi-Fi only.
- **Compliance mapping:** PCI DSS 12.5.1 (component inventory); 2.2 (secure configuration); 1.2 (network config); HIPAA/HITECH 164.310(b), (c) workstation use and security; 164.310(d)(1); NIST CSF 2.0 ID.AM-01; PR.PS-01
- **Target:** Medium (2 x 3 = 6) by Inventory: 2027-01-31 | Status: Open

### R-18

**Regulated data leaves the domain undetected** | Critical (4 x 5 = 20) | Owner: Kadence G. (Data Protection lead) | Supporting: Data Protection: Richard O.

- **Risk statement:** Because the old endpoint tool cannot block data movement that breaks the rules, and there is no device control or DLP on USB ports, regulated data can be moved out of AHC's domain by an insider or malware.
- **Why this score:** L4 (was 3): the CIO briefing states that old endpoint technology makes unauthorized movement of regulated data out of the domain easier. I5 (was 4): data leaving the domain is a reportable breach, and it can be large.
- **Existing or compensating controls:** Old endpoint tool (alerts only). No DLP.
- **Mitigation plan:** 1) Use the CIO-directed vendor check (R-11) to find any DLP or blocking features in the current tool. 2) Deploy HBSS DLP device control for USB, external drives and SD cards. 3) Tokenization and encryption (R-13) so data that leaves is unreadable. 4) The endpoint upgrade adds rule-based blocking of data movement.
- **Compliance mapping:** PCI DSS 9.4 (media protection); 3.2; HIPAA/HITECH 164.310(d)(1) device and media controls; NIST CSF 2.0 PR.DS-01
- **Target:** Medium (2 x 4 = 8) by 2027-03-31 | Status: Open

### R-19

**No off-boarding; leavers keep access** | High (3 x 4 = 12) | Owner: Charles D. (IAM lead) | Supporting: Data Protection: Kadence G. (data reclaim); HR

- **Risk statement:** Because there is no off-boarding program, departing employees may keep accounts and data, and staff who are threatening to quit include people with privileged access.
- **Why this score:** L3: resignations are expected (see R-03), but the case has no report of a leaver misusing access yet. I4: a disgruntled former analyst knows exactly where the gaps are. Rises to L4 the day the first SOC resignation lands.
- **Existing or compensating controls:** None.
- **Mitigation plan:** 1) Create an off-boarding program that revokes access the same day and reclaims devices and data. 2) Disable inactive accounts after 90 days.
- **Compliance mapping:** PCI DSS 8.2.5 (terminated users revoked immediately); 8.2.6 (inactive accounts); HIPAA/HITECH 164.308(a)(3)(ii)(C) termination procedures; NIST CSF 2.0 PR.AA-05; GV.RR-04
- **Target:** Medium (2 x 3 = 6) by 2027-01-31 | Status: Open

### R-20

**Backups not proven restorable** | Critical (3 x 5 = 15) | Owner: Kadence G. (Data Protection lead) | Supporting: Data Protection: Richard O.

- **Risk statement:** Because backup restores are not documented as tested, AHC may not recover from ransomware, which could stop patient care.
- **Why this score:** Assumption: the case does not state a backup gap, but the requirements say backups must be tested and there is no evidence they are. L3 (raised from 2 in v1.2): the Week 1 ransomware exercise (Dark Project) makes recovery from backup a live need, and an untested control rates Possible on the scoring legend. I5: failed recovery from ransomware is a patient-safety event. Re-score on the result of the restore test: lower L if it passes, raise it if it fails.
- **Existing or compensating controls:** Backups exist (testing unverified).
- **Mitigation plan:** 1) Run and document a restore test. 2) Keep an offline or immutable copy. 3) Test quarterly.
- **Compliance mapping:** PCI DSS 12.10.1 (recovery in IR plan); HIPAA/HITECH 164.308(a)(7) contingency plan, data backup and disaster recovery; NIST CSF 2.0 PR.DS-11 (backups); RC.RP
- **Target:** Medium (2 x 4 = 8) by Restore test: 2027-01-08 | Status: Needs validation

### R-21

**AI monitoring of employees not approved** | Medium (3 x 3 = 9) | Owner: Matthew E. (GRC) | Supporting: Behavior/Training: Jason D.; Data Protection (privacy office)

- **Risk statement:** Because AI monitoring of disgruntled employees (including IAM staff) has been proposed without confirmed approval, funding or AI policy review, AHC may face privacy, legal and morale risk.
- **Why this score:** L3: proposed, not deployed. I3: legal and trust impact, but it is not a data breach. Today the monitoring is manual 'as best as possible', per the CIO briefing.
- **Existing or compensating controls:** None.
- **Mitigation plan:** 1) Confirm approval and funding with the CIO. 2) Check against AHC's AI policy. 3) Run a privacy impact assessment with HR and legal before any use.
- **Compliance mapping:** PCI DSS N/A; HIPAA/HITECH N/A; NIST CSF 2.0 NIST AI RMF (GOVERN); GDPR Art. 35 if EU staff
- **Target:** Low (1 x 3 = 3) by Decision: 2027-01-15 | Status: Open question

### R-22

**State EHR requirements not mapped** | Medium (3 x 3 = 9) | Owner: Matthew Reedy (GRC, compliance mapping) | Supporting: GRC: Matthew E.

- **Risk statement:** Because state EHR and privacy laws are not yet mapped to AHC controls, AHC may miss a state-level requirement.
- **Why this score:** L3: the states AHC operates in are not given in the case. I3: state penalties and notice rules vary.
- **Existing or compensating controls:** Federal mapping (HIPAA, HITECH) only.
- **Mitigation plan:** 1) Identify the states AHC operates in. 2) Map each state rule to the control framework and log gaps here.
- **Compliance mapping:** PCI DSS N/A; HIPAA/HITECH Federal baseline only; NIST CSF 2.0 GV.OC
- **Target:** Low (2 x 2 = 4) by 2027-02-28 | Status: Open

### R-23

**GRC is about 30% understaffed; register not maintained** | Critical (5 x 4 = 20) | Owner: Matthew E. (GRC lead) | Supporting: GRC: Matthew Reedy; SESO (documentation)

- **Risk statement:** Because GRC is missing almost 30% of the staff it needs, the risk register is not fully maintained and risk owners are not held to mitigation dates, so risks stay open longer than AHC's tolerance allows.
- **Why this score:** L5: stated as current in the CIO briefing. I4: it slows every other fix (open findings, developer admin rights) but is not itself a breach.
- **Existing or compensating controls:** Partial register upkeep.
- **Mitigation plan:** 1) Focus upkeep on Critical risks first, with a monthly owner review at the PCI checkpoint. 2) Use SESO staff for documentation. 3) Add GRC headcount to the FY2027 staffing request. 4) Consider GRC tooling to automate reminders and evidence collection.
- **Compliance mapping:** PCI DSS 12.4.1 (executive responsibility); 12.3.1; HIPAA/HITECH 164.308(a)(1)(ii)(B) risk management; 164.308(a)(2); NIST CSF 2.0 GV.RR-03; GV.RM
- **Target:** Medium (3 x 3 = 9) by Monthly owner review starts: 2027-01-15 | Status: Open

### R-24

**Regulations and requirements being circumvented** | Critical (4 x 5 = 20) | Owner: Matthew E. (GRC lead) | Supporting: GRC: Matthew Reedy

- **Risk statement:** Because of governance gaps, some regulations and requirements are being worked around, so an audit could find deliberate non-compliance.
- **Why this score:** L4: the CIO briefing says it is happening and audits are coming (PCI in February 2027, SOC 2 remediation open). I5: known, unaddressed workarounds can move HIPAA penalties to the willful neglect tier and can fail an audit outright.
- **Existing or compensating controls:** None documented.
- **Mitigation plan:** 1) Inventory where requirements are being bypassed and why. 2) For each, fix it, document a compensating control, or get a formal exception approved by the CIO. 3) Track exceptions with expiry dates in this register.
- **Compliance mapping:** PCI DSS 12.4.1; Appendix B (compensating controls); HIPAA/HITECH 164.308(a)(1)(ii)(B); 164.316; NIST CSF 2.0 GV.OC; GV.PO
- **Target:** Medium (2 x 4 = 8) by Inventory: 2027-01-22 | Status: Open

### R-25

**Disgruntled staff misuse their access** | Critical (3 x 5 = 15) | Owner: Jason D. (anomalous behavior monitoring) | Supporting: IAM: Charles D.; SOC: Vanessa P.; HR

- **Risk statement:** Because staff in IAM, the SOC and other sections are disgruntled and monitoring is manual, someone with privileged access could misuse it or take data.
- **Why this score:** L3: unhappiness is widespread, but no misuse is reported. I5: IAM staff control identities across AHC. A new 3-strike termination policy could raise L if it is rolled out without care.
- **Existing or compensating controls:** Manual monitoring 'as best as possible'.
- **Mitigation plan:** 1) Least privilege and logging on admin accounts (R-08, R-12). 2) Same-day access removal for leavers (R-19). 3) Decide on AI monitoring only after approval and privacy review (R-21). 4) Address root causes: staffing and PTO (R-03).
- **Compliance mapping:** PCI DSS 7.2 (least privilege); 10.2.1.2 (admin actions logged); 8.2.5; HIPAA/HITECH 164.308(a)(3) workforce security; 164.308(a)(1)(ii)(D); NIST CSF 2.0 PR.AA-05; DE.CM-03 (personnel activity)
- **Target:** Medium (2 x 4 = 8) by 2027-02-28 | Status: Open

### R-26

**Data Protection team spread too thin** | Critical (4 x 4 = 16) | Owner: Kadence G. (Data Protection lead) | Supporting: Data Protection: Richard O.

- **Risk statement:** Because only 4 data protection engineers cover all global data handling, encryption, backup recovery checks and privacy office work, the encryption finding and PCI work may not finish in time.
- **Why this score:** L4: the CIO briefing describes the team as under pressure with a global scope. I4: they own the two findings most likely to fail the PCI audit (encryption and endpoint).
- **Existing or compensating controls:** 4 engineers.
- **Mitigation plan:** 1) Put PCI encryption and endpoint work ahead of non-urgent global tasks until the audit. 2) Add headcount to the FY2027 request. 3) Use vendor support from the CIO-directed vendor check.
- **Compliance mapping:** PCI DSS 12.4.1; HIPAA/HITECH 164.308(a)(2); NIST CSF 2.0 GV.RR-03
- **Target:** Medium (3 x 3 = 9) by Priority plan: 2027-01-08 | Status: Open

### R-27

**SOC 2 audit remediation stalled** | High (4 x 3 = 12) | Owner: Matthew E. (GRC lead) | Supporting: GRC: Matthew Reedy (evidence)

- **Risk statement:** Because efforts to fix issues from the recent SOC 2 audit lack resources, the issues may stay open into the next SOC 2 report, which customers and partners rely on.
- **Why this score:** L4: the CIO briefing says the work is hampered now. I3: a qualified SOC 2 report hurts trust and contracts, but is not a regulatory penalty.
- **Existing or compensating controls:** Remediation in progress, under-resourced.
- **Mitigation plan:** 1) List the SOC 2 issues with owners and dates on the Audit Findings tab. 2) Reuse PCI evidence where controls overlap (logging, access, change management).
- **Compliance mapping:** PCI DSS N/A (overlaps Req 7, 8, 10); HIPAA/HITECH N/A; NIST CSF 2.0 SOC 2 Trust Services Criteria; GV.OV
- **Target:** Medium (2 x 3 = 6) by Owners and dates: 2027-01-15 | Status: Open

### R-28

**Remote access gateway lets stolen credentials or sessions in** | Critical (4 x 5 = 20) | Owner: Charles D. (IAM lead) | Supporting: SOC: Vanessa P. (gateway session monitoring); GRC: Matthew Reedy (evidence)

- **Risk statement:** Because AHC's internet-facing remote access gateway (Citrix) accepts a valid username and password, and AHC has no MFA (R-09), documented patch tracking or session limits for it, an attacker with stolen credentials or a hijacked session can reach internal systems and deploy ransomware.
- **Why this score:** L4: in the Week 1 exercise, attackers used stolen credentials through the Citrix Gateway to deploy Dark Project ransomware, and MFA is not yet in place. I5: the path ended in ransomware. CISA advisory AA23-325A shows gateway flaws (Citrix Bleed) let attackers bypass MFA and hijack sessions, so MFA alone does not close this risk.
- **Existing or compensating controls:** None documented for the gateway.
- **Mitigation plan:** 1) After any credential reset, end all active gateway sessions and revoke tokens. 2) Require MFA and company-managed devices for gateway access. 3) Patch the gateway on an expedited schedule and record the running version. 4) Send gateway session logs to the SOC and alert on new locations and concurrent sessions.
- **Compliance mapping:** PCI DSS 8.4.3 (MFA for remote access); 6.3.3 (critical patches); 10.2.1 (audit logs); HIPAA/HITECH 164.312(d) person or entity authentication; 164.312(b) audit controls; NIST CSF 2.0 PR.AA-03; PR.PS-02; DE.CM-01; NIST SP 800-53 AC-17
- **Target:** High (2 x 5 = 10) by Session controls and MFA on gateway: 2027-01-31 | Status: Open

## Critical audit findings

| Finding | Description | Linked risk | Owner | PCI requirement at stake | Days open (min) | Fix date | Interim compensating control | Status |
|---|---|---|---|---|---|---|---|---|
| F-1 | Inadequate endpoint protection (tool warns, does not block) | R-11 | Kadence G. | 5.2.2, 5.3 | 90 | 2027-01-31 | Closer monitoring, tighter least privilege, segmentation, extra logging, virtual patching | Open |
| F-2 | Regulated data not always encrypted | R-13 | Kadence G. | 3.5.1, 4.2.1 | 90 | 2027-01-31 | Remote wipe; DLP blocks unauthorized transfers | Open |
| F-3 | Phishing / security awareness training (assumed) | R-10 | Jason D. | 12.6.3, 12.6.3.1 | 90 | 2027-03-31 | Monthly targeted simulations; SOC data shared | Open (confirm) |
| F-5 | SOC 2 audit issues (from recent SOC 2 audit; count and details unknown) | R-27 | Matthew E. | Overlaps Req 7, 8, 10 | Unknown | 2027-01-15 (owners) | Reuse PCI evidence where controls overlap | Open |
| F-4 | TBD: not named in the case. Get from the audit report. | TBD | Matthew E. (to assign) | TBD | 90 | TBD | TBD | Unknown |

## Week 1 CIO decisions

| # | Briefing topic | CIO direction (from notes) | Linked risks | What changed in the register | Open question |
|---|---|---|---|---|---|
| 1 | Data Protection: encryption failures | Encrypt regulated data to AES 256 or better | R-13 | Mitigation now names the AES-256 standard. | Listed under the GRC item in the notes; confirm it applies to all regulated data, not only PCI. |
| 2 | Data Protection: old endpoint tool, data leaving the domain | Tokenization of data; column encryption | R-13, R-15, R-18 | Added to encryption and PCI scope-reduction plans. | Which systems first: card data, ePHI or both? |
| 3 | Data Protection | Enclave and limit with WAF, allows for IP screening | R-13, R-15 | Added as the way to isolate regulated data and shrink PCI scope. | Which applications go in the enclave? |
| 4 | Data Protection: endpoint upgrade on hold | Check with vendor for upgrades, or training, to see if equipment is being used to full potential | R-11, R-18 | Vendor check added as step 1. Upgrade still on hold, score unchanged. | Same approach could apply to the SIEM (R-05). Ask the CIO. |
| 5 | Behavior/Training: 18% click rate | Phishing training policy with targeted training and a 3-strike rule: training, written warning and retrain, termination | R-10, R-25 | Policy added to mitigation, status In progress. Flagged HR/legal review of termination step. | Who approves the policy (HR, legal)? Start date? |
| 6 | SOC: incidents growing, short staff | Interns to assist with (note unfinished) | R-01 | Interns added to coverage mitigation. | Assist with what? How many, and when? |
| 7 | IAM: developers resist MFA, senior devs keep admin rights | CIO can handle this at his level | R-09, R-12 | R-12 escalation accepted by CIO; R-09 notes developer resistance. | Target date for removing senior developer admin rights? |
| 8 | Wireless: shared WPA3 password, patients on network | Assign network credentials for employees; establish new password; guest network CANNOT touch main network | R-07 | Status In progress, CIO-directed. New compensating control CC-06. | Who owns it (IAM proposed)? Date for the new password? |

## Compensating controls

| ID | Linked risk | Gap being covered | Compensating control | Owner | Approved by | Approval date | Review date | Expires when |
|---|---|---|---|---|---|---|---|---|
| CC-01 | R-11 | Endpoint upgrade on hold | Closer SOC monitoring of endpoint alerts, tighter least privilege, network segmentation, extra logging, network IPS / virtual patching | Kadence G. / SOC | CIO |  |  | Blocking endpoint tool deployed |
| CC-02 | R-07 | Shared Wi-Fi password | Rotate password, isolate guest VLAN, DHCP scope and MAC filtering, block Wi-Fi from sensitive systems, closer monitoring of the wireless segment | Charles D. | CIO |  |  | 802.1X live |
| CC-03 | R-05 | SIEM cannot aggregate | Critical systems logged first, scheduled manual review of high-risk logs, tightened alert thresholds, separate searchable log store | Vanessa P. (SOC) | CIO |  |  | New SIEM or trained staff meet Req 10 |
| CC-04 | R-12 | Developer admin rights | Closer monitoring of developer machines, HBSF application control, code review before library downloads | Charles D. | CIO |  |  | Standing admin removed |
| CC-05 | R-13 | No encryption yet | Remote wipe enabled, DLP blocks unauthorized transfers | Kadence G. | CIO |  |  | Encryption at rest complete |
| CC-06 | R-07 | Shared password known to patients | CIO-directed new password now; guest network cannot touch main network | Charles D. | CIO |  |  | Individual credentials live |
