# Week 1: Program Assessment and Governance Foundation

**Week ending December 20, 2026** | [Back to project overview](../README.md)

## Objective

Assess AHC's security posture from the CISO briefing and directorate notes, build a risk register the CIO can make decisions from, and draft the policy set that gives those decisions teeth before the February 2027 PCI DSS audit.

## Deliverables

| Deliverable | Version | Description |
|---|---|---|
| [Risk register](deliverables/AHC_Risk_Register.md) ([xlsx](deliverables/AHC_Risk_Register.xlsx)) | v1.2 | 28 risks scored on a 5x5 likelihood and impact scale. Tabs: About, Risk Register, CIO Decisions, Scoring Legend, Heat Map, Audit Findings, Compensating Controls, Owners |
| [Security policy set](deliverables/AHC_Security_Policy_Set.pdf) ([docx](deliverables/AHC_Security_Policy_Set.docx)) | v0.1 draft | 16 policies (POL-01 to POL-16) with purpose, statements, roles, framework mapping and linked risk IDs |
| [Weekly journal](journal/Reedy_Week1_Journal.pdf) ([docx](journal/Reedy_Week1_Journal.docx)) | Final | What I contributed, what changed and why, sources checked, and open questions |
| [Policy generator](policy-as-code/) | 0.1.0 | Node.js script that builds the policy set from structured content |

## Risk posture at end of Week 1

| Rating | Score range | Count |
|---|---|---|
| Critical (CIO escalation) | 15 to 25 | **21** |
| High | 10 to 14 | 5 |
| Medium | 5 to 9 | 2 |
| Low | 1 to 4 | 0 |

The two highest risks, both scored 25, are **R-05 (SIEM cannot aggregate logs)** and **R-11 (endpoint protection warns but does not block)**. Each one alone could fail the PCI DSS audit (Requirements 10 and 5.2.2).

<details>
<summary>All risks scored 20 or higher</summary>

| ID | Risk | Directorate | L x I = Score |
|---|---|---|---|
| R-05 | SIEM cannot aggregate logs | SOC | 5 x 5 = **25** |
| R-11 | Endpoint protection warns but does not block | Data Protection/Endpoint | 5 x 5 = **25** |
| R-01 | SOC cannot sustain 24/7 coverage | SOC | 5 x 4 = **20** |
| R-02 | Tier 3 analyst is a single point of failure | SOC | 5 x 4 = **20** |
| R-03 | Burnout drives SOC and IR staff to quit | SOC | 4 x 5 = **20** |
| R-06 | Daily recon leads to a successful intrusion | SOC | 4 x 5 = **20** |
| R-07 | Shared Wi-Fi password, given to patients | IAM | 5 x 4 = **20** |
| R-09 | No MFA or SSO; stolen passwords work | IAM | 4 x 5 = **20** |
| R-10 | 18% phishing click rate | Behavior/Training | 5 x 4 = **20** |
| R-12 | Developers have local admin and unvetted downloads | IAM | 4 x 5 = **20** |
| R-13 | Regulated data not always encrypted | Data Protection/Endpoint | 4 x 5 = **20** |
| R-14 | 4 critical audit findings open 90+ days | GRC | 5 x 4 = **20** |
| R-15 | AHC fails the February 2027 PCI audit | GRC | 4 x 5 = **20** |
| R-18 | Regulated data leaves the domain undetected | Data Protection/Endpoint | 4 x 5 = **20** |
| R-23 | GRC is about 30% understaffed; register not maintained | GRC | 5 x 4 = **20** |
| R-24 | Regulations and requirements being circumvented | GRC | 4 x 5 = **20** |
| R-28 | Remote access gateway lets stolen credentials or sessions in | IAM | 4 x 5 = **20** |

</details>

## Key decisions and changes this week

1. **CIO briefing.** The Week 1 CIO meeting set direction on encryption (AES-256 or better, tokenization, column encryption), a three-strike phishing accountability policy, a vendor check on the endpoint tool, interns to support the SOC, and individual wireless credentials with guest isolation. These were logged on the CIO Decisions tab and carried into the policies.
2. **Ransomware tabletop.** The instructor injected a Dark Project ransomware incident in which attackers used stolen credentials through the remote access gateway. In response I raised **R-20 (backups not proven restorable)** from likelihood 2 to 3, making it Critical, and added **R-28 (remote access gateway lets stolen credentials or sessions in)** at 20, Critical.
3. **Policy set.** Drafted 16 policies so each Critical risk has a policy that assigns an owner and a measurable requirement.

## Policy set contents

| ID | Policy |
|---|---|
| POL-01 | Information Security Governance and Risk Management |
| POL-02 | Incident Triage and Escalation |
| POL-03 | Security Operations Coverage and Staffing |
| POL-04 | Logging and Security Monitoring |
| POL-05 | Access Control and Least Privilege |
| POL-06 | Authentication, MFA and Single Sign-On |
| POL-07 | Wireless and Guest Network |
| POL-08 | Account Lifecycle (Onboarding, Transfers and Offboarding) |
| POL-09 | Endpoint Protection and Host-Based Security Framework (HBSF) |
| POL-10 | Data Encryption and Protection |
| POL-11 | Data Loss Prevention and Removable Media |
| POL-12 | Mobile Device and BYOD |
| POL-13 | Secure Software Development and Third-Party Library |
| POL-14 | Security Awareness and Phishing Accountability |
| POL-15 | Acceptable Use and Workforce Monitoring |
| POL-16 | Backup and Recovery |

## Open items carried to Week 2

- Confirm whether guest Wi-Fi reaches the cardholder data environment or ePHI systems (drives R-07 from 20 to 25).
- Run the backup restore test (target January 8, 2027) and re-score R-20 on the result.
- Confirm SOC headcount, which differs between source notes.
- Policy set v0.1 is a draft pending CIO approval.

## Rebuilding the policy set

```bash
cd policy-as-code
npm install
npm run build
```
