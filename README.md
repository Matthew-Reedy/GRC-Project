# GRC Project: Advanced Health Care, Inc.

**Governance, Risk and Compliance program build for a simulated healthcare enterprise**

Matthew Reedy | Co-Director, Governance, Risk and Compliance (GRC)
ECPI University, CYB495 Cybersecurity Capstone | December 2026 to January 2027

![Status](https://img.shields.io/badge/status-in%20progress-blue)
![Week](https://img.shields.io/badge/week-1%20of%205-informational)
![Frameworks](https://img.shields.io/badge/frameworks-NIST%20CSF%202.0%20%7C%20HIPAA%20%7C%20PCI%20DSS%20v4.0.1%20%7C%20SOC%202-success)

---

## Overview

This repository documents a five-week GRC engagement for **Advanced Health Care, Inc. (AHC)**, a fictional multi-state healthcare provider used as the capstone case study. AHC's CISO briefed the CIO on a security program under strain: a short-staffed SOC, an aging SIEM, warn-only endpoint protection, no MFA, a shared Wi-Fi password, an 18% phishing click rate, four critical audit findings open for more than 90 days, and a PCI DSS audit scheduled for February 2027.

The class operates as AHC's security organization, split into directorates (GRC, SOC, IAM, Data Protection and Endpoint, Behavior and Training, and Security Emergency Services). I serve as co-director of GRC. My responsibilities are risk register maintenance, audit finding tracking, evidence collection, compliance mapping and cross-team coordination.

## What this project demonstrates

| Area | Evidence in this repo |
|---|---|
| **Risk management** | A 28-risk register with 5x5 likelihood and impact scoring, written rationale for every score, heat map, owners and mitigation plans |
| **Policy development** | A 16-policy information security policy set, each policy tied to the risks it treats and mapped to HIPAA, PCI DSS v4.0.1, NIST CSF 2.0 and SOC 2 |
| **Compliance mapping** | Requirement-level references (for example PCI DSS 5.2.2, 8.4.2, 10.x and HIPAA 45 CFR 164.316) carried through the register and policies |
| **Audit readiness** | Open audit findings, compensating controls and a PCI audit preparation path tracked in the register |
| **Executive communication** | CIO decisions captured and turned into register updates and policy requirements |
| **Incident-driven reassessment** | Risks re-scored after a live ransomware tabletop injection (Dark Project, entry through a remote access gateway) |
| **Automation** | The policy set is generated from structured content with Node.js (policy as code), so edits stay consistent across all 16 policies |

## Repository layout

```
GRC-Project/
├── README.md                     You are here
└── week-01-initial/              Week 1: program assessment and governance foundation
    ├── README.md                 Week summary, key findings and how to read each file
    ├── deliverables/
    │   ├── AHC_Risk_Register.xlsx        Risk register v1.2 (28 risks, 8 tabs)
    │   ├── AHC_Risk_Register.md          Same, readable in the browser
    │   ├── AHC_Security_Policy_Set.docx  Policy set v0.1 draft (16 policies, 42 pages)
    │   └── AHC_Security_Policy_Set.pdf   Same, for in-browser reading
    ├── journal/                  Weekly professional journal (docx and pdf)
    └── policy-as-code/           Node.js generator for the policy set
```

## Weekly progress

| Week | Focus | Status |
|---|---|---|
| [Week 1](week-01-initial/) | Case assessment, risk register, security policy set, CIO briefing, ransomware tabletop | Complete |
| Week 2 | To be added | Planned |
| Week 3 | To be added | Planned |
| Week 4 | To be added | Planned |
| Week 5 | Final presentation | Planned |

## Frameworks and references

- NIST Cybersecurity Framework (CSF) 2.0
- NIST SP 800-53 Rev. 5 (control selection and testing)
- NIST SP 800-61 Rev. 3 (incident response)
- HIPAA Security Rule (45 CFR Part 164, Subpart C) and HITECH
- PCI DSS v4.0.1
- AICPA SOC 2 Trust Services Criteria
- CISA #StopRansomware Guide and advisory AA23-325A

## About the team

This is a team capstone. Teammates are credited by first name and last initial to respect their privacy. The work in this repository is my own unless noted. Directorate leads own their policies and risks inside the case, as shown in each document.

## Disclaimer

Advanced Health Care, Inc. is a fictional organization created for an academic exercise. All people, systems, incidents and findings in the case are simulated. Nothing here describes a real company's security posture.
