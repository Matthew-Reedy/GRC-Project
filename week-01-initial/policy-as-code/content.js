// Policy content for the AHC Information Security Policy Set (CYB495 Week 1)
module.exports.policies = [
{
  id: "POL-01", title: "Information Security Governance and Risk Management Policy",
  owner: "Matthew E. (GRC)", maintainer: "Matthew Reedy (GRC)",
  support: "All directorate leads; SESO (Christopher R., Jeffery V.) for cross-team documentation",
  risks: "R-14, R-15, R-16, R-22, R-23, R-24, R-27",
  why: [
    "The CIO meeting opened with GRC: the team is about 30% short, the risk register is not being kept up, risk owners are not mitigating on time, and some regulations are being worked around. Four critical audit findings have sat open for 90 days with no fix date, and SOC 2 remediation is stalled.",
    "Every other policy in this set depends on this one. It says who owns a risk, how fast they must act, and what happens when they do not. Without it, a finding can sit open forever because nobody is required to close it. It also creates the single exception process the other policies point to, so workarounds stop being silent and become documented, approved and time-limited.",
  ],
  purpose: "Set the rules for how AHC governs information security: who owns each risk, how risks are recorded and treated, how audit findings are closed, and how exceptions are approved.",
  scope: "All AHC directorates, systems, facilities and workforce members (employees, contractors, interns and vendors with access to AHC systems or data).",
  statements: [
    { h: "Policy library", items: [
      "AHC must maintain a single, version-controlled library of security policies, standards and procedures. GRC maintains the library.",
      "Every policy must name an owner (a directorate lead) and an approver (the CIO).",
      "Every policy must be reviewed at least once a year, and after any major audit, breach or regulatory change.",
      "Policies and their revision history must be kept for at least 6 years.",
    ]},
    { h: "Risk register", items: [
      "GRC must maintain one enterprise risk register. Each risk must have an owner, a score (likelihood x impact, 1 to 25), a treatment plan, a target date and a next review date.",
      "Risk owners must review Critical risks (score 15 to 25) every 30 days and High risks (10 to 14) every 90 days.",
      "A risk owner who misses a target date must give GRC a new date and a reason within 10 business days. A second missed date for a Critical risk is escalated to the CIO.",
      "Only the CIO may accept a Critical risk. Risk acceptance must be written, dated and reviewed at least every 6 months.",
    ]},
    { h: "Audit findings", items: [
      "Every audit finding must have a named owner and a fix date within 14 days of the audit report.",
      "Critical findings open more than 60 days must have a documented compensating control (see the Exceptions and Compensating Controls section of this document).",
      "GRC must report open findings, days open and status to the CIO monthly, and at each PCI readiness checkpoint until the February 2027 audit.",
      "Where the same control satisfies more than one framework (for example PCI DSS and SOC 2), GRC must collect the evidence once and map it to each framework.",
    ]},
    { h: "Compliance obligations", items: [
      "GRC must keep a compliance map of every framework AHC must meet (HIPAA, HITECH, PCI DSS v4.0.1, SOC 2, HITRUST, GDPR where EU data subjects are involved, and state health record laws) and which controls satisfy each.",
      "No workforce member may bypass a regulatory requirement or security control without an approved exception. Workarounds found during audits or reviews must be reported to GRC.",
    ]},
    { h: "Resourcing", items: [
      "GRC must report its staffing level against the work it is assigned at least once a quarter, so understaffing appears as a recorded risk, not an informal complaint.",
    ]},
  ],
  roles: [
    ["CIO", "Approves policies, accepts Critical risks, resolves escalations, funds remediation."],
    ["GRC lead (Matthew E.)", "Owns this policy, audit finding tracking, PCI audit preparation, risk tolerance escalation."],
    ["GRC (Matthew Reedy)", "Maintains the risk register and policy library, collects compliance evidence, coordinates with SOC, IAM and Data Protection."],
    ["Directorate leads", "Own the risks and policies assigned to them; report status on time."],
    ["SESO", "Helps directorates produce consistent cross-team documentation and evidence."],
  ],
  mapping: [
    ["HIPAA", "164.308(a)(1)(ii)(A) risk analysis; 164.308(a)(1)(ii)(B) risk management; 164.308(a)(2) assigned security responsibility; 164.308(a)(8) evaluation; 164.316 policies and documentation (6-year retention)"],
    ["PCI DSS v4.0.1", "12.1.1 and 12.1.2 (policy published and reviewed annually); 12.3.1 (targeted risk analysis); 12.4.1 (executive responsibility for PCI compliance); Appendix B (compensating controls)"],
    ["NIST CSF 2.0", "GV.OC, GV.RM, GV.RR, GV.PO, GV.OV; ID.RA; ID.IM"],
    ["SOC 2 / HITRUST", "CC1 control environment; CC3 risk assessment; CC5.3 policies and procedures; HITRUST 00.a and 03.b (risk management)"],
  ],
},
{
  id: "POL-02", title: "Incident Triage and Escalation Policy",
  owner: "Vanessa P. (SOC Director)", maintainer: "Matthew Reedy (GRC)",
  support: "SESO (documentation); GRC (Matthew E.) for escalation to the CIO",
  risks: "R-02, R-04, R-06",
  why: [
    "Incidents are growing daily, and some are not investigated at all because triage decides they \"can wait.\" Right now that call is made on the fly by tired analysts on 12-hour shifts, and it can differ from shift to shift. Anything Tier 2 cannot handle waits for the one Tier 3 analyst, who is on medical leave.",
    "A written triage policy turns a judgment call into a rule. Everyone sorts incidents the same way, the risky ones cannot quietly drop off, and leadership can see the backlog in numbers. It also defines interim Tier 3 coverage so escalations stop sitting in a queue.",
  ],
  purpose: "Make sure every security event is classified, investigated or formally closed using the same rules, and that serious incidents always reach someone qualified to handle them.",
  scope: "All security events and incidents detected by or reported to the SOC, on any AHC system, network or facility.",
  table: {
    caption: "Severity levels and response targets",
    widths: [1200, 3360, 2400, 2400],
    head: ["Level", "Examples", "Acknowledge within", "Escalate if unresolved"],
    rows: [
      ["SEV-1 Critical", "Active intrusion, ransomware, confirmed ePHI or cardholder data exposure, CDE compromise", "15 minutes, 24/7", "Immediately to Tier 3 or contract IR; CIO notified within 1 hour"],
      ["SEV-2 High", "Malware on an endpoint, compromised account, suspicious privileged activity", "1 hour", "4 hours to Tier 2; 8 hours to Tier 3"],
      ["SEV-3 Medium", "Policy violation, phishing click with no follow-on activity, unauthorized wireless use", "8 hours", "2 business days to Tier 2"],
      ["SEV-4 Low", "Scans, probes and recon with no success, single failed logins", "Next business day", "Reviewed as a weekly trend"],
    ],
  },
  statements: [
    { h: "Classification", items: [
      "Every event that reaches the SOC must be assigned a severity level from the table above within its acknowledge time.",
      "An event involving ePHI, cardholder data or a privileged account must be classified SEV-2 or higher until proven otherwise.",
      "No event may be closed without a documented disposition (true positive, false positive or benign) and the analyst's name. \"Can wait\" is not a disposition.",
    ]},
    { h: "Escalation", items: [
      "Tier 1 must escalate to Tier 2 when an event meets SEV-2 or higher, or when Tier 1 cannot reach a disposition within the target time.",
      "Tier 2 must escalate to Tier 3 for SEV-1 events, for any confirmed data exposure, and for anything requiring forensic analysis.",
      "While the Tier 3 role is vacant or the analyst is on leave, escalations must go to the interim coverage named in POL-03 (contract incident response retainer or a designated, cross-trained Tier 2 analyst). Escalations must never wait for one person to return.",
      "The SOC Director must notify the CIO and GRC of any SEV-1 incident within 1 hour, and of any incident that may require HIPAA breach notification or PCI forensic investigation.",
    ]},
    { h: "Reporting", items: [
      "The SOC must report queue depth, overdue events and closures by severity to leadership every week.",
      "Daily probes and recon (SEV-4) must be reported to the CIO monthly as a trend, and logged in the risk register by GRC.",
      "Incident records must be kept as audit evidence for at least 6 years.",
    ]},
  ],
  roles: [
    ["SOC Director (Vanessa P.)", "Owns this policy; assigns interim Tier 3 coverage; reports queue depth weekly."],
    ["Tier 1, 2 and 3 analysts", "Classify, investigate, escalate and document every event."],
    ["GRC", "Uses incident records as audit evidence; records external threat trends in the register."],
    ["CIO", "Receives SEV-1 notifications; approves contract IR support."],
  ],
  mapping: [
    ["HIPAA", "164.308(a)(6)(i) and (ii) security incident procedures, response and reporting; 164.400-414 breach notification (HITECH)"],
    ["PCI DSS v4.0.1", "12.10.1 (incident response plan); 12.10.3 (staff available 24/7); 12.10.4 (IR staff trained); 10.4.3 (anomalies addressed)"],
    ["NIST CSF 2.0", "RS.MA-02 (triage), RS.MA-03 (categorize), RS.MA-04 (escalate); RS.AN; RS.CO"],
    ["SOC 2", "CC7.3 (evaluate events), CC7.4 (respond to incidents), CC7.5 (recover)"],
  ],
},
{
  id: "POL-03", title: "Security Operations Coverage and Staffing Policy",
  owner: "Vanessa P. (SOC Director)", maintainer: "Matthew Reedy (GRC)",
  support: "SESO (Christopher R.); HR (outside the team); CIO (funding)",
  risks: "R-01, R-02, R-03",
  why: [
    "The SOC is trying to cover 24/7 with far too few people. Tier 1 analysts work 12-hour shifts, 6 days a week. PTO is not banned, but it cannot be granted because nobody can backfill. The only Tier 3 analyst is out, and staff are talking about quitting. The CIO suggested interns to help.",
    "This is a policy and not only a budget request because PCI DSS requires staff available 24/7 to respond to incidents, and HIPAA requires assigned security responsibility. A written minimum staffing standard makes the shortage measurable: the SOC can show exactly which shifts fall below minimum. It also sets safe rules for using interns, so extra hands do not become a new access risk.",
  ],
  purpose: "Define the minimum staffing, cross-training and backup needed for continuous security monitoring and incident response, and the rules for using interns and contract support.",
  scope: "The Security Operations Center, incident response staff, interns and contract staff assigned to security operations.",
  statements: [
    { h: "Minimum coverage", items: [
      "The SOC must document a 24/7 coverage model with a minimum number of qualified analysts per shift, including at least one person able to handle SEV-2 events on every shift.",
      "Every critical SOC role (Tier 2, Tier 3, incident response lead) must have at least one trained backup. No role may be one person deep.",
      "Shifts that fall below minimum must be logged and reported weekly with the queue depth report in POL-02.",
    ]},
    { h: "Cross-training and depth", items: [
      "The SOC must run a cross-training plan so selected Tier 1 analysts can perform defined Tier 2 tasks, and a Tier 2 analyst can cover Tier 3 escalations.",
      "Leave (PTO, sick leave, medical leave) must be planned into the coverage model. Repeated denial of PTO for coverage reasons must be reported to the CIO as a retention risk, not handled as routine.",
    ]},
    { h: "Interim and contract support", items: [
      "When a critical role is vacant or on extended leave, the SOC Director must request interim coverage (contract support or an incident response retainer) from the CIO within 10 business days.",
    ]},
    { h: "Interns", items: [
      "Interns may assist with defined Tier 1 tasks (alert review, ticket documentation, phishing report triage, log research) under the direct supervision of a named analyst.",
      "Interns must complete a background check, a confidentiality agreement and HIPAA and security awareness training before they receive access.",
      "Interns must not hold privileged or administrative access, must not close SEV-1 or SEV-2 incidents, and must have their access removed on their last day (see POL-08).",
    ]},
    { h: "Staffing requests", items: [
      "Each budget cycle, the SOC Director must submit a staffing request with headcount for true 24/7 coverage (including leave backfill) and the cost of attrition compared with hiring.",
    ]},
  ],
  roles: [
    ["SOC Director (Vanessa P.)", "Owns this policy; maintains the coverage model and cross-training plan; supervises interns."],
    ["SESO (Christopher R.)", "Documents the coverage model and helps track staffing metrics."],
    ["HR", "Leave administration, background checks, retention data."],
    ["CIO", "Approves contract support, interns and staffing requests."],
  ],
  mapping: [
    ["HIPAA", "164.308(a)(2) assigned security responsibility; 164.308(a)(3) workforce security; 164.308(a)(6) incident procedures"],
    ["PCI DSS v4.0.1", "12.10.3 (personnel available 24/7 to respond); 12.10.4 (IR personnel trained); 12.7.1 (personnel screening)"],
    ["NIST CSF 2.0", "GV.RR-03 (adequate resources); GV.RR-04 (cybersecurity in HR practices); PR.AT-02"],
    ["SOC 2", "CC1.4 (attract, develop and retain competent people)"],
  ],
},
{
  id: "POL-04", title: "Logging and Security Monitoring Policy",
  owner: "Vanessa P. (SOC Director)", maintainer: "Matthew Reedy (GRC)",
  support: "SESO (Jeffery V.); system owners; GRC (compensating control)",
  risks: "R-05, R-06, R-11",
  why: [
    "The SIEM cannot aggregate logs because there are too many events. It can still be searched, but only if the query is written exactly right, and nobody has time to train. There is no money for a new SIEM before the February 2027 PCI audit.",
    "PCI DSS Requirement 10 and HIPAA audit controls both require that logs are collected, protected and reviewed. If the tool cannot handle everything, the policy decides what matters most, so critical systems are logged and reviewed first. It also turns the log volume problem into numbers the CIO can fund against, and sets a decision point for a documented compensating control if the current tool cannot get audit-ready.",
  ],
  purpose: "Make sure security-relevant events from AHC systems are logged, protected, retained and reviewed, with priority on systems that hold ePHI or cardholder data.",
  scope: "All AHC servers, network devices, security tools, applications, cloud services and endpoints, with priority on the cardholder data environment (CDE) and systems holding ePHI.",
  statements: [
    { h: "What must be logged", items: [
      "Systems in the CDE and systems holding ePHI must log: user logins and failures, privileged actions, access to regulated data, changes to accounts and permissions, changes to security settings, and starting or stopping of logging itself.",
      "Every log entry must include the user or system identity, date and time, event type, source and outcome.",
      "All systems must use a synchronized time source.",
    ]},
    { h: "Prioritization while the SIEM is limited", items: [
      "The SOC must keep a tiered log source list. Tier A (CDE, ePHI systems, domain controllers, firewalls, remote access, security tools) must be aggregated and reviewed first.",
      "Tier A logs must be reviewed at least daily, by automated rules where possible and by scheduled manual review where the SIEM cannot.",
      "The SOC must measure and report monthly: events per day, aggregation failures, and Tier A coverage. These numbers support the SIEM funding request.",
      "By January 15, 2027, the SOC and GRC must decide whether training plus prioritized logging can meet PCI Requirement 10. If not, a compensating control must be documented and approved under the Exceptions process.",
    ]},
    { h: "Protection and retention", items: [
      "Logs must be protected from change or deletion, and access to logs must be limited to people who need it.",
      "Logs must be kept for at least 12 months, with the most recent 3 months available for immediate analysis.",
      "Failures of critical security controls (logging, anti-malware, firewalls, IDS) must generate an alert and be responded to promptly.",
    ]},
    { h: "Skills", items: [
      "Every analyst who reviews logs must be trained on the SIEM query language. The SOC must keep a shared library of tested queries for common investigations.",
    ]},
  ],
  roles: [
    ["SOC Director (Vanessa P.)", "Owns this policy, the log source list, review schedule and metrics."],
    ["SESO (Jeffery V.)", "Documents log sources and the compensating control if needed."],
    ["System owners", "Enable required logging and forward logs to the SIEM."],
    ["GRC", "Tracks the Requirement 10 gap and any compensating control in the register."],
  ],
  mapping: [
    ["HIPAA", "164.312(b) audit controls; 164.308(a)(1)(ii)(D) information system activity review; 164.308(a)(5)(ii)(C) log-in monitoring"],
    ["PCI DSS v4.0.1", "10.2 (audit logs); 10.3 (logs protected); 10.4.1 and 10.4.1.1 (daily and automated review); 10.5.1 (12 months, 3 immediately available); 10.6 (time sync); 10.7.2 (critical control failures)"],
    ["NIST CSF 2.0", "DE.CM-01, DE.CM-03, DE.CM-09; DE.AE-02, DE.AE-03; PR.PS-04 (log records generated)"],
    ["SOC 2", "CC7.2 (monitor system components for anomalies)"],
  ],
},
{
  id: "POL-05", title: "Access Control and Least Privilege Policy",
  owner: "Charles D. (IAM)", maintainer: "Matthew Reedy (GRC)",
  support: "Jose D. (IAM); Data Protection (application control); SOC (monitoring)",
  risks: "R-06, R-08, R-12, R-25",
  why: [
    "AHC has no access control lists (ACLs) and no role-based access model. Access is granted person by person, so nobody can say who is allowed to do what. Senior developers still have admin rights on their laptops, and some development leaders have said their people should not worry about security. The CIO said he will handle the developer issue at his level.",
    "Least privilege means each person gets only the access their job needs. It matters here because AHC is probed every day: once an attacker gets in, every extra permission is something they can use. A policy gives the CIO a standard to enforce, so removing admin rights is applying a rule, not a personal argument with one team. It also supports the Zero Trust program IAM is building toward for FY2030.",
  ],
  purpose: "Make sure every person and system has only the access their role requires, that access is granted through defined roles, and that privileged access is controlled and reviewed.",
  scope: "All user, service and administrator accounts on AHC systems, applications, networks and cloud services, including developer workstations.",
  statements: [
    { h: "Role-based access", items: [
      "Access must be granted through roles mapped to Active Directory groups, not to individuals. Each role must be approved by the business owner of the data or system.",
      "Network and system ACLs must be based on those roles and groups, so access can be traced to an individual identity.",
      "Access to ePHI and cardholder data must be limited to roles with a documented business need.",
    ]},
    { h: "Privileged access", items: [
      "No user may hold standing local administrator rights on a workstation or laptop, including developers.",
      "When elevated rights are needed, they must be granted just in time, for a limited period, and logged.",
      "Administrators must use a separate privileged account for admin tasks, not their everyday account.",
      "Privileged accounts must use multi-factor authentication (see POL-06).",
    ]},
    { h: "Reviews", items: [
      "Business owners must review user access to their systems at least every 6 months, and privileged access every 90 days. IAM must remove access that is not reconfirmed.",
      "Service and system accounts must have a named owner and be reviewed every 6 months.",
    ]},
    { h: "Enforcement path", items: [
      "If a directorate does not remove excess access by the agreed date, IAM must report it to GRC, and GRC must escalate it to the CIO.",
    ]},
  ],
  roles: [
    ["IAM lead (Charles D.)", "Owns this policy, the RBAC model, privileged access and developer admin rights."],
    ["IAM (Jose D.)", "Runs access reviews and Active Directory clean-up."],
    ["Business and data owners", "Approve roles and reconfirm access."],
    ["CIO", "Enforces removal of senior developer admin rights (CIO decision, Week 1 meeting)."],
    ["SOC", "Monitors privileged activity and reports misuse."],
  ],
  mapping: [
    ["HIPAA", "164.308(a)(4) information access management; 164.308(a)(3)(ii)(B) workforce clearance; 164.312(a)(1) access control"],
    ["PCI DSS v4.0.1", "7.2.1 and 7.2.2 (access by job function, least privilege); 7.2.4 (review every 6 months); 7.2.5 (system accounts); 8.2.1 (unique IDs)"],
    ["NIST CSF 2.0", "PR.AA-05 (least privilege, separation of duties); GV.RR"],
    ["SOC 2", "CC6.1 (logical access), CC6.3 (role-based access and removal)"],
  ],
},
{
  id: "POL-06", title: "Authentication, MFA and Single Sign-On Policy",
  owner: "Charles D. (IAM)", maintainer: "Matthew Reedy (GRC)",
  support: "Jose D. (IAM, SSO); SOC (login log data)",
  risks: "R-09, R-10, R-25",
  why: [
    "IAM is struggling to roll out MFA, mostly because of resistance from software development teams. With an 18% phishing click rate, AHC should assume some passwords are already stolen. Without MFA, a stolen password is all an attacker needs.",
    "MFA requires a second proof (an app prompt or hardware key) so a stolen password alone does not work. Single sign-on (SSO) means one strong, monitored login instead of many weak ones, which makes MFA easier to accept and gives the SOC one place to watch. PCI DSS v4.0.1 requires MFA for all access into the cardholder data environment, so this is an audit item, not only a best practice.",
  ],
  purpose: "Require strong authentication for all access to AHC systems, with multi-factor authentication and single sign-on as the standard.",
  scope: "All workforce members, contractors, interns and vendors who log in to AHC systems, applications, networks or cloud services.",
  statements: [
    { h: "Unique identity", items: [
      "Every user must have a unique account. Shared or group accounts are not allowed except for documented, approved system accounts.",
      "Users must not share passwords, tokens or MFA devices with anyone.",
    ]},
    { h: "Multi-factor authentication", items: [
      "MFA is required for: all access into the cardholder data environment, all remote access, all privileged and administrator access, email, and all cloud services.",
      "Phishing-resistant MFA (hardware keys or platform authenticators) should be used for privileged accounts.",
      "No team may be exempted from MFA because of workload or role. Exceptions require CIO approval under the Exceptions process.",
    ]},
    { h: "Single sign-on", items: [
      "New applications must integrate with AHC single sign-on before go-live, unless an exception is approved.",
      "Existing applications must be moved to SSO on the IAM roadmap, starting with those that hold ePHI or cardholder data.",
    ]},
    { h: "Passwords", items: [
      "Passwords must be at least 12 characters and checked against known breached passwords.",
      "Passwords must be changed when there is any sign of compromise.",
      "Accounts must lock after repeated failed login attempts, and inactive accounts must be disabled after 90 days.",
    ]},
  ],
  roles: [
    ["IAM lead (Charles D.)", "Owns this policy and the MFA rollout."],
    ["IAM (Jose D.)", "Leads SSO integration."],
    ["SOC", "Monitors login logs and provides data to IAM for the MFA and Zero Trust rollout."],
    ["CIO", "Resolves developer resistance at his level (Week 1 meeting)."],
  ],
  mapping: [
    ["HIPAA", "164.312(d) person or entity authentication; 164.312(a)(2)(i) unique user identification; 164.308(a)(5)(ii)(D) password management"],
    ["PCI DSS v4.0.1", "8.2.1, 8.2.2 (unique IDs, no shared accounts); 8.2.6 (inactive accounts); 8.3 (strong authentication, 8.3.6 length); 8.4.1 to 8.4.3 (MFA); 8.5 (MFA systems configured correctly)"],
    ["NIST CSF 2.0", "PR.AA-01, PR.AA-02, PR.AA-03"],
    ["SOC 2", "CC6.1, CC6.2"],
  ],
},
{
  id: "POL-07", title: "Wireless and Guest Network Policy",
  owner: "Charles D. (IAM)", maintainer: "Matthew Reedy (GRC)",
  support: "Jose D. (IAM); SOC (Vanessa P.) tracks incidents and verifies the fix",
  risks: "R-07, R-06",
  why: [
    "Each office runs WPA3 Wi-Fi with one shared password and no individual sign-in. Employees have given that password to \"patients,\" and there are documented incidents of patients using the network. When something happens on Wi-Fi, the SOC cannot tell who did it.",
    "WPA3 encryption is strong, but a shared password means anyone who knows it is on the internal network, and every user looks the same. The CIO directed three fixes: a new password now, individual network credentials for employees, and a guest network that cannot touch the main network. This policy makes those rules permanent and adds the controls auditors look for, such as rogue access point checks.",
  ],
  purpose: "Make sure only authorized, identified users reach AHC's internal network over wireless, and that patients and visitors get Internet access without any path to internal systems.",
  scope: "All wireless networks and access points at every AHC facility, and every device that connects to them.",
  statements: [
    { h: "Corporate wireless", items: [
      "The corporate wireless network must authenticate each user with their own network credentials (WPA3-Enterprise with 802.1X), tied to their Active Directory account.",
      "Network access must be controlled by ACLs based on the user's role (see POL-05).",
      "Until individual credentials are live, the shared password must be changed immediately (CIO direction) and changed again whenever an employee with knowledge of it leaves.",
      "Employees must never give a corporate wireless password or their credentials to patients, visitors or anyone else. Doing so is a policy violation.",
    ]},
    { h: "Guest wireless", items: [
      "AHC must provide a separate guest wireless network for patients and visitors.",
      "The guest network must be fully isolated from the corporate network. It must have no route to internal systems, the cardholder data environment or systems holding ePHI.",
      "The guest network must provide limited Internet access only, with content filtering and bandwidth limits, and must show acceptable use terms before connection.",
    ]},
    { h: "Medical and IoT devices", items: [
      "Medical devices and other devices that cannot use individual credentials must be placed on their own segmented network, with access limited to the systems they need.",
    ]},
    { h: "Monitoring", items: [
      "The SOC must scan for rogue or unauthorized access points at least every 3 months.",
      "Wireless incidents must be tracked separately, so AHC can show the before and after impact of individual credentials.",
    ]},
  ],
  roles: [
    ["IAM lead (Charles D.)", "Owns this policy and leads the credential rollout (owner proposed; CIO to confirm)."],
    ["IAM (Jose D.)", "Implements 802.1X and role-based ACLs."],
    ["SOC (Vanessa P.)", "Tracks wireless incidents, runs rogue AP scans, verifies the fix."],
    ["Facility managers", "Make sure staff direct patients to the guest network."],
  ],
  mapping: [
    ["HIPAA", "164.312(a)(2)(i) unique user identification; 164.312(d) authentication; 164.312(e)(1) transmission security"],
    ["PCI DSS v4.0.1", "1.3.3 (controls between wireless networks and the CDE); 1.4 (untrusted networks); 2.3.1 and 2.3.2 (wireless defaults, change keys when staff leave); 8.2.2 (no shared accounts); 11.2.1 (rogue AP detection quarterly)"],
    ["NIST CSF 2.0", "PR.AA-01; PR.IR-01 (networks protected); DE.CM-01"],
    ["SOC 2", "CC6.1, CC6.6 (boundary protection)"],
  ],
},
{
  id: "POL-08", title: "Account Lifecycle Policy (Onboarding, Transfers and Offboarding)",
  owner: "Charles D. (IAM)", maintainer: "Matthew Reedy (GRC)",
  support: "HR; Jason D. (Behavior/Training) for high-risk departures; managers",
  risks: "R-19, R-25",
  why: [
    "There is no formal offboarding process, so people who leave can keep access. That risk is higher right now because burned-out staff are threatening to quit, and the CIO notes say disgruntled personnel in IAM and other sections are being monitored.",
    "An unhappy former employee with working credentials is one of the most common causes of insider incidents. Tying account removal to HR's termination record makes it automatic instead of depending on someone remembering. It also covers transfers, because people who change jobs often keep their old access on top of the new.",
  ],
  purpose: "Make sure access is granted on time when people join, adjusted when they change roles, and removed promptly when they leave.",
  scope: "All employees, contractors, interns and vendors with AHC accounts or physical access.",
  statements: [
    { h: "Joining", items: [
      "Accounts must be created only from an approved HR or contract record, with access based on the person's role.",
      "Security awareness and HIPAA training must be completed before access to regulated data is granted.",
    ]},
    { h: "Transfers", items: [
      "When a person changes roles, access from the old role must be removed within 5 business days of the move.",
    ]},
    { h: "Leaving", items: [
      "All access (network, email, VPN, applications, cloud, building badges) must be disabled by the end of the person's last working day.",
      "For involuntary terminations or high-risk departures, access must be disabled before or at the time the person is notified.",
      "Shared secrets the person knew (for example the interim wireless password) must be changed.",
      "AHC devices, badges, tokens and removable media must be collected and logged.",
      "Managers must confirm within 2 business days that all access has been removed.",
    ]},
    { h: "Verification", items: [
      "IAM must compare active accounts against HR records at least monthly and disable any account without a matching active person.",
    ]},
  ],
  roles: [
    ["IAM lead (Charles D.)", "Owns this policy and account provisioning and removal."],
    ["HR", "Sends joiner, mover and leaver notices the same day they are known."],
    ["Managers", "Request role access and confirm removal."],
    ["Behavior/Training (Jason D.)", "Flags high-risk departures for closer monitoring."],
  ],
  mapping: [
    ["HIPAA", "164.308(a)(3)(ii)(A) to (C) authorization, clearance and termination procedures; 164.308(a)(4)(ii)(C) access modification"],
    ["PCI DSS v4.0.1", "8.2.4 (account changes authorized); 8.2.5 (access for terminated users revoked immediately); 8.2.6 (inactive accounts); 9.2 (physical access)"],
    ["NIST CSF 2.0", "PR.AA-01, PR.AA-05; GV.RR-04"],
    ["SOC 2", "CC6.2 (registration and removal of users)"],
  ],
},
{
  id: "POL-09", title: "Endpoint Protection and Host-Based Security Framework (HBSF) Policy",
  owner: "Kadence G. (Data Protection/Endpoint)", maintainer: "Matthew Reedy (GRC)",
  support: "Richard O. (Data Protection/Endpoint); SOC (monitoring and detection)",
  risks: "R-11, R-12, R-17, R-18",
  why: [
    "AHC's endpoint protection tool only warns; it does not block. The upgrade that adds behavior monitoring and blocking of unauthorized data movement is on hold until 2027 for budget reasons. \"Inadequate endpoint protection\" is one of the four critical open audit findings and a direct risk to the February 2027 PCI audit. The CIO asked the team to check with the vendor for upgrades or training to get more out of the current tool.",
    "A Host-Based Security Framework (HBSF) is a standard set of controls every computer must have: host firewall, host intrusion prevention, application control and device control. The notes use both HPSF and HBSF; this set uses HBSF. Today there is no consistent host configuration, so the SOC cannot trust its alerts. Writing the standard down closes the gap even before the new tool arrives, gives auditors evidence, and makes application control the backstop for the developer admin rights problem.",
  ],
  purpose: "Set the minimum security controls for every AHC endpoint and server, so threats are blocked (not only reported) and configurations are consistent.",
  scope: "All AHC-owned workstations, laptops and servers, and any personal device approved under POL-12 that accesses regulated data.",
  statements: [
    { h: "Asset inventory and baselines", items: [
      "Data Protection must keep an inventory of all endpoints and servers, including owner, location, operating system and whether it handles ePHI or cardholder data.",
      "Every device type must have a documented secure configuration baseline (for example based on CIS Benchmarks), applied before the device is used.",
    ]},
    { h: "Required HBSF controls", items: [
      "Anti-malware must be installed, kept current and set to block or quarantine, not only alert, wherever the current tool supports it.",
      "A host firewall must be enabled with a default-deny inbound rule set.",
      "Host-based intrusion prevention must be enabled on servers and on systems in the CDE.",
      "Application control must allow only approved software to run on systems in the CDE and on developer workstations.",
      "Device control must block unapproved USB storage and other removable media (see POL-11).",
      "Users must not be able to disable or change these controls.",
    ]},
    { h: "Tool capability and upgrade", items: [
      "By January 15, 2027, Data Protection must confirm with the vendor which blocking and behavior features the current tool can provide (through an upgrade, configuration or training) and turn on everything available.",
      "If blocking cannot be enabled on CDE systems before the PCI audit, a compensating control must be documented and approved under the Exceptions process.",
    ]},
    { h: "Patching and monitoring", items: [
      "Critical security patches must be applied within 30 days of release, and sooner for actively exploited vulnerabilities.",
      "Endpoint alerts must flow to the SOC. Data Protection owns the tooling; the SOC owns monitoring and detection.",
    ]},
  ],
  roles: [
    ["Data Protection lead (Kadence G.)", "Owns this policy, the HBSF standard and the vendor check."],
    ["Data Protection (Richard O.)", "Maintains baselines and inventory."],
    ["SOC", "Monitors endpoint alerts and reports control failures."],
    ["GRC", "Uses HBSF documentation as evidence to close the endpoint protection finding."],
  ],
  mapping: [
    ["HIPAA", "164.308(a)(5)(ii)(B) protection from malicious software; 164.310(c) workstation security; 164.312(c)(1) integrity"],
    ["PCI DSS v4.0.1", "2.2 (secure configurations); 5.2.1 to 5.2.3 and 5.3.1 to 5.3.5 (anti-malware, cannot be disabled); 6.3.3 (patching); 1.5.1 (controls on devices that connect to untrusted networks); 12.5.1 (asset inventory)"],
    ["NIST CSF 2.0", "ID.AM-01, ID.AM-02; PR.PS-01 to PR.PS-05; DE.CM-09"],
    ["SOC 2", "CC6.8 (prevent or detect malicious software); CC7.1"],
  ],
},
{
  id: "POL-10", title: "Data Encryption and Protection Policy",
  owner: "Kadence G. (Data Protection/Endpoint)", maintainer: "Matthew Reedy (GRC)",
  support: "Richard O. (Data Protection/Endpoint); storage and recovery teams; Privacy Office",
  risks: "R-13, R-15, R-18",
  why: [
    "Regulated data is not always encrypted, and that is an open critical audit finding. The CIO set the standard in the Week 1 meeting: encrypt regulated data with AES-256 or better, use tokenization and column encryption, and put regulated systems in an enclave behind a web application firewall (WAF) with IP screening.",
    "Encryption is what turns a lost laptop or stolen database into a non-event, because the data cannot be read. Under HITECH, properly encrypted ePHI is generally treated as \"secured,\" so its loss does not trigger breach notification. Tokenization replaces card numbers with meaningless tokens, which shrinks the part of the network PCI auditors must examine. Column encryption protects only the sensitive fields in a database. The enclave and WAF limit who can even reach those systems.",
  ],
  purpose: "Protect regulated data (ePHI, cardholder data and other personal data) with strong encryption, tokenization and network isolation, wherever it is stored or sent.",
  scope: "All regulated data AHC creates, stores, processes or sends, on any system, device, backup or cloud service.",
  statements: [
    { h: "Data classification", items: [
      "All data must be classified as Restricted (ePHI, cardholder data, credentials), Confidential, Internal or Public. Data owners assign the class.",
    ]},
    { h: "Encryption standards", items: [
      "Restricted data at rest must be encrypted with AES-256 or stronger (CIO direction). This includes servers, databases, laptops, removable media and backups.",
      "Restricted data in transit must use TLS 1.2 or higher (TLS 1.3 preferred) or an equivalent protocol. Unencrypted protocols must not carry Restricted data.",
      "Databases holding ePHI or cardholder data must use column-level (field-level) encryption for the sensitive fields.",
    ]},
    { h: "Tokenization", items: [
      "Primary account numbers (card numbers) must be tokenized wherever the full number is not required. Systems that only see tokens should then fall outside the PCI cardholder data environment.",
    ]},
    { h: "Enclave and WAF", items: [
      "Systems that store or process cardholder data and high-volume ePHI must sit in a segmented enclave.",
      "Web applications that reach the enclave must be protected by a web application firewall, with IP screening (allow lists) limiting who can connect.",
    ]},
    { h: "Key management", items: [
      "Encryption keys must be generated, stored and rotated using an approved key management system or hardware security module, separate from the data they protect.",
      "Key custodians must be named, and no single person may have full control of a key.",
    ]},
  ],
  roles: [
    ["Data Protection lead (Kadence G.)", "Owns this policy, encryption standards and key management."],
    ["Data Protection (Richard O.)", "Implements encryption with the storage and recovery teams."],
    ["Privacy Office", "Confirms privacy rules (HIPAA, GDPR, state laws) are met."],
    ["Data owners", "Classify data and approve access."],
    ["GRC", "Tracks the encryption finding to closure and uses evidence for the PCI audit."],
  ],
  mapping: [
    ["HIPAA / HITECH", "164.312(a)(2)(iv) encryption and decryption; 164.312(e)(2)(ii) transmission encryption; 164.402 \"unsecured PHI\" and breach notification safe harbor"],
    ["PCI DSS v4.0.1", "3.4 and 3.5.1 (PAN unreadable, including tokenization); 3.6 and 3.7 (key management); 4.2.1 (strong cryptography in transit); 1.3 and 1.4 (segmentation); 6.4.1 and 6.4.2 (WAF for public web apps)"],
    ["NIST CSF 2.0", "PR.DS-01 (data at rest), PR.DS-02 (data in transit); PR.IR-01"],
    ["SOC 2 / GDPR", "CC6.1, CC6.7 (transmission); GDPR Article 32 (security of processing, including encryption)"],
  ],
},
{
  id: "POL-11", title: "Data Loss Prevention and Removable Media Policy",
  owner: "Kadence G. (Data Protection/Endpoint)", maintainer: "Matthew Reedy (GRC)",
  support: "Richard O. (Data Protection/Endpoint); SOC (alerts); Privacy Office",
  risks: "R-18, R-13, R-25",
  why: [
    "The CIO notes say the old endpoint tool makes it easier to move regulated data out of the AHC domain without being stopped. The tool that would block those movements is on hold until 2027. Only 4 data protection engineers handle data rules worldwide.",
    "Data loss prevention (DLP) watches for regulated data leaving through email, web uploads, cloud storage or USB drives and blocks it when it breaks the rules. Removable media is called out separately because a single USB stick can carry thousands of patient records. Combined with the insider risk from disgruntled staff, this is how AHC limits what can walk out the door while the new tool is on hold.",
  ],
  purpose: "Prevent regulated data from leaving AHC's control without authorization, through any channel, including removable media.",
  scope: "All AHC systems, endpoints, email, web and cloud services, and all removable media (USB drives, external disks, memory cards, optical media).",
  statements: [
    { h: "Data loss prevention", items: [
      "DLP rules must monitor email, web uploads, cloud storage and endpoints for Restricted data (see POL-10).",
      "Unauthorized transfers of Restricted data outside AHC must be blocked where the tools allow, and alerted to the SOC where they do not.",
      "Restricted data may be sent outside AHC only through approved, encrypted channels and only to approved recipients.",
    ]},
    { h: "Removable media", items: [
      "USB storage and other removable media are blocked by default on all AHC endpoints (see POL-09 device control).",
      "Where there is an approved business need, only AHC-issued, encrypted media may be used, and the exception must be recorded.",
      "Removable media must be scanned for malware when connected.",
      "Media holding Restricted data must be tracked, stored securely and destroyed securely when no longer needed, with a record of destruction.",
    ]},
    { h: "Personal cloud and AI services", items: [
      "Workforce members must not upload Restricted data to personal email, personal cloud storage or unapproved AI tools.",
    ]},
  ],
  roles: [
    ["Data Protection lead (Kadence G.)", "Owns this policy and DLP rules."],
    ["Data Protection (Richard O.)", "Manages device control and media exceptions."],
    ["SOC", "Investigates DLP alerts and identifies which alerts mean data exposure."],
    ["Privacy Office", "Advises on whether an incident is a reportable breach."],
  ],
  mapping: [
    ["HIPAA", "164.310(d)(1) device and media controls (disposal, re-use, accountability); 164.312(c)(1) integrity; 164.312(e)(1) transmission security"],
    ["PCI DSS v4.0.1", "9.4 (media with cardholder data secured, inventoried and destroyed); 5.3.3 (removable media scanned); 3.2.1 (data retention limits)"],
    ["NIST CSF 2.0", "PR.DS-01, PR.DS-02, PR.DS-10; DE.CM-03"],
    ["SOC 2", "CC6.5 (disposal), CC6.7 (restrict transmission and removal)"],
  ],
},
{
  id: "POL-12", title: "Mobile Device and Bring Your Own Device (BYOD) Policy",
  owner: "Kadence G. (Data Protection/Endpoint)", maintainer: "Matthew Reedy (GRC)",
  support: "Charles D. (IAM) for device access; Richard O.",
  risks: "R-07, R-13, R-18",
  why: [
    "The case does not describe BYOD directly, but it follows from the wireless and data findings. Staff in a healthcare setting use phones and tablets to read email and patient information, and the shared Wi-Fi password means any device could already be on the network.",
    "Personal devices are outside AHC's control, so the policy sets the minimum conditions (enrollment, encryption, screen lock, remote wipe) before a personal device can touch AHC data. Remote wipe is also one of the compensating controls already in the register for the encryption finding.",
  ],
  purpose: "Allow staff to use mobile and personal devices for work only when those devices meet AHC's security requirements.",
  scope: "All smartphones, tablets and personal laptops used to access AHC email, applications or data, whether AHC-owned or personally owned.",
  statements: [
    { h: "Eligibility", items: [
      "Personal devices may access AHC email and approved applications only after enrollment in AHC's mobile device management (MDM) system.",
      "Personal devices must not connect to the corporate wireless network. They may use the guest network (see POL-07).",
      "Personal devices must not store cardholder data under any circumstances.",
    ]},
    { h: "Minimum device requirements", items: [
      "A supported, up-to-date operating system; device encryption; a screen lock with PIN, password or biometric; automatic lock after 5 minutes or less.",
      "AHC data must be kept in a managed, separate work container where the platform supports it.",
      "Rooted or jailbroken devices are not allowed.",
    ]},
    { h: "Loss and departure", items: [
      "Lost or stolen devices with AHC data must be reported to the SOC within 24 hours.",
      "AHC may remotely wipe AHC data from any enrolled device when it is lost, stolen, or when the user leaves AHC. Users agree to this at enrollment.",
    ]},
  ],
  roles: [
    ["Data Protection lead (Kadence G.)", "Owns this policy and MDM requirements."],
    ["IAM (Charles D.)", "Controls which devices may reach AHC applications."],
    ["Workforce members", "Keep devices compliant and report losses."],
    ["SOC", "Receives loss reports and triggers remote wipe."],
  ],
  mapping: [
    ["HIPAA", "164.310(b) and (c) workstation use and security; 164.310(d)(1) device and media controls; 164.312(a)(2)(iv) encryption"],
    ["PCI DSS v4.0.1", "1.5.1 (security controls on computing devices that connect to both untrusted networks and the CDE); 12.3.4 (hardware and software technologies reviewed)"],
    ["NIST CSF 2.0", "ID.AM-01; PR.AA-03; PR.DS-01; PR.PS-01"],
    ["SOC 2", "CC6.1, CC6.7"],
  ],
},
{
  id: "POL-13", title: "Secure Software Development and Third-Party Library Policy",
  owner: "Application Security lead (to be appointed); interim owner Charles D. (IAM)", maintainer: "Matthew Reedy (GRC)",
  support: "Development leadership; Data Protection (application control); CIO (enforcement)",
  risks: "R-12, R-06",
  why: [
    "Developers can download and install code on their laptops without any security review, and some development leaders have said security is not their people's concern. AHC has no application security (AppSec) team.",
    "Modern attacks often come through the software supply chain: a poisoned open-source package gets pulled into a project and runs with the developer's admin rights. A list of vetted libraries and a review step for new ones stop that at the source. The class notes recommended creating an AppSec function; until it exists, IAM holds this policy because it already owns developer admin rights.",
  ],
  purpose: "Make sure software AHC builds or buys is developed securely and uses only reviewed, approved third-party components.",
  scope: "All software developed, customized or integrated by AHC staff or contractors, and all third-party libraries, packages and tools used in development.",
  statements: [
    { h: "Approved components", items: [
      "AHC must maintain a list of vetted third-party libraries and packages. Developers must use components from that list.",
      "New components must be reviewed for known vulnerabilities, license terms and maintenance status before being added.",
      "Packages must be pulled from an AHC-controlled repository or proxy, not directly from public sources.",
      "Every application must have an inventory of its third-party components (a software bill of materials).",
    ]},
    { h: "Secure development", items: [
      "Developers must complete secure coding training at least once a year.",
      "Code must be peer-reviewed before release. Code that handles ePHI, cardholder data or authentication must also receive a security review.",
      "Automated code and dependency scanning must run on every build, and critical findings must be fixed before release.",
      "Development, test and production environments must be separate. Real ePHI or card data must not be used in development or test.",
    ]},
    { h: "Developer workstations", items: [
      "Developers are subject to POL-05: no standing admin rights; elevation is just in time and logged.",
      "Application control on developer workstations (see POL-09) must allow approved development tools.",
    ]},
  ],
  roles: [
    ["AppSec lead (to be appointed)", "Owns this policy, the vetted library list and security reviews."],
    ["Interim owner: IAM lead (Charles D.)", "Holds the policy until AppSec exists; enforces developer privilege rules."],
    ["Development leadership", "Makes sure teams follow the policy."],
    ["CIO", "Enforces compliance with senior development staff."],
  ],
  mapping: [
    ["HIPAA", "164.308(a)(1)(ii)(B) risk management; 164.312(c)(1) integrity"],
    ["PCI DSS v4.0.1", "6.2.1 to 6.2.4 (secure development, training, code review, attack prevention); 6.3.1 (vulnerabilities identified); 6.3.2 (inventory of bespoke and third-party components); 6.5.3 to 6.5.6 (separate environments, no live PAN in test)"],
    ["NIST CSF 2.0", "GV.SC (supply chain risk management); PR.PS-06 (secure software development); ID.RA-01"],
    ["SOC 2", "CC8.1 (change management)"],
  ],
},
{
  id: "POL-14", title: "Security Awareness and Phishing Accountability Policy",
  owner: "Jason D. (Behavior Analytics/Training)", maintainer: "Matthew Reedy (GRC)",
  support: "SOC (incident trends); HR and Legal (sanctions review)",
  risks: "R-10, R-25",
  why: [
    "The last phishing simulation had an 18% click rate. For a program of AHC's maturity the expected rate is 1.4 to 1.5%, so training is not working. There are not enough people to rewrite it, and Finance denied the request to contract the work out. The CIO directed a phishing training policy with targeted training and a 3-strike rule: training, then a written warning and retraining, then termination.",
    "HIPAA requires both security training and a sanctions policy for workforce members who break security rules, so the 3-strike rule fits a real requirement. Training is targeted at the people who click, which uses limited staff time where it does the most good. Research and industry practice also show that purely punitive programs can make people hide mistakes, so this policy rewards fast reporting and does not penalize someone who clicks but reports right away. HR and Legal must review the termination step before it takes effect.",
  ],
  purpose: "Reduce the phishing click rate to the expected level through targeted training, clear accountability and fast reporting.",
  scope: "All workforce members with an AHC email account, including contractors and interns.",
  table: {
    caption: "3-strike rule (CIO direction, Week 1 meeting)",
    widths: [1600, 3880, 3880],
    head: ["Strike", "Action", "Notes"],
    rows: [
      ["1st failure", "Assigned targeted training, completed within 14 days", "Not a disciplinary action. Manager informed."],
      ["2nd failure", "Written warning and repeat training", "Within a rolling 12-month period. HR records the warning."],
      ["3rd failure", "Referred to HR for termination", "Within a rolling 12-month period. Final decision by HR under AHC's sanctions process."],
    ],
  },
  statements: [
    { h: "Training", items: [
      "All workforce members must complete security awareness training on hire and at least once a year, including phishing and social engineering.",
      "Phishing simulations must run at least monthly. Results must be reported to the CIO and GRC with the PCI readiness metrics.",
      "Training must be targeted using simulation results and SOC incident trends, so the departments and people who click most get the most training.",
      "Training content may be refreshed using automation or AI tools to make up for limited staff, subject to review by Behavior/Training.",
    ]},
    { h: "Accountability", items: [
      "Failing a simulation (clicking a link, opening an attachment or entering credentials) counts as a strike under the table above.",
      "A user who clicks but reports the message to the SOC within 15 minutes does not receive a strike, and must complete the short training module.",
      "Strikes expire after 12 months.",
      "The termination step takes effect only after HR and Legal approve this policy.",
    ]},
    { h: "Reporting", items: [
      "Every email client must have a one-click \"report phishing\" option. Reporting rates must be tracked alongside click rates.",
      "Target: click rate under 10% by March 31, 2027, and at or below 1.5% within 12 months.",
    ]},
  ],
  roles: [
    ["Behavior/Training (Jason D.)", "Owns this policy, simulations and training content."],
    ["SOC", "Shares incident trends; handles real phishing reports."],
    ["Managers", "Make sure assigned training is completed."],
    ["HR and Legal", "Review and apply sanctions."],
  ],
  mapping: [
    ["HIPAA", "164.308(a)(5)(i) security awareness and training; 164.308(a)(5)(ii)(A) security reminders; 164.308(a)(1)(ii)(C) sanction policy"],
    ["PCI DSS v4.0.1", "12.6.1 to 12.6.3 (awareness program, annual training); 12.6.3.1 (phishing and social engineering); 5.4.1 (anti-phishing mechanisms)"],
    ["NIST CSF 2.0", "PR.AT-01, PR.AT-02"],
    ["SOC 2", "CC1.4; CC2.2 (internal communication of security responsibilities)"],
  ],
},
{
  id: "POL-15", title: "Acceptable Use and Workforce Monitoring Policy",
  owner: "Matthew E. (GRC)", maintainer: "Matthew Reedy (GRC)",
  support: "Jason D. (anomalous behavior monitoring); HR; Legal; Privacy Office",
  risks: "R-21, R-25, R-07",
  why: [
    "The CIO notes say disgruntled personnel are being monitored \"as best as possible\" and that this could be automated using AI. Monitoring employees, especially with AI, raises privacy, legal and labor issues, and it can only be enforced if staff were told in advance what is monitored.",
    "An acceptable use policy tells everyone what they may and may not do with AHC systems (including not sharing passwords, the root cause of the Wi-Fi problem) and that activity may be monitored. That notice is what makes insider threat monitoring lawful and defensible. GRC owns it because it crosses HR, Legal, Privacy and Security.",
  ],
  purpose: "Set the rules for acceptable use of AHC systems and data, and the limits and approvals for monitoring workforce activity.",
  scope: "All workforce members and all AHC systems, networks, devices, email and data.",
  statements: [
    { h: "Acceptable use", items: [
      "AHC systems and data may be used only for authorized business purposes, with limited personal use as allowed by HR policy.",
      "Users must not share credentials or network passwords, bypass security controls, install unapproved software, or access data they do not need for their job.",
      "Users must report suspected security incidents, lost devices and policy violations to the SOC promptly.",
      "Every workforce member must acknowledge this policy on hire and once a year.",
    ]},
    { h: "Workforce monitoring", items: [
      "AHC may monitor use of its systems for security purposes. Users must be told this in this policy and at login banners.",
      "Monitoring must be limited to security purposes and handled by authorized staff only.",
      "Any new monitoring method, including AI-based behavior analytics, must be approved by GRC, HR, Legal and the Privacy Office before use, with a written assessment of privacy impact and applicable laws (including GDPR where EU staff or data are involved).",
      "Targeted monitoring of a specific person requires a documented reason and approval from HR and Legal.",
    ]},
  ],
  roles: [
    ["GRC lead (Matthew E.)", "Owns this policy and the monitoring approval process."],
    ["Behavior/Training (Jason D.)", "Runs approved anomalous behavior monitoring."],
    ["HR, Legal and Privacy Office", "Approve monitoring methods and targeted monitoring."],
    ["All workforce members", "Follow and acknowledge the policy."],
  ],
  mapping: [
    ["HIPAA", "164.310(b) workstation use; 164.308(a)(1)(ii)(D) activity review; 164.308(a)(1)(ii)(C) sanction policy"],
    ["PCI DSS v4.0.1", "12.2.1 (acceptable use policies for end-user technologies)"],
    ["NIST CSF 2.0", "GV.PO-01; GV.RR-04; DE.CM-03 (personnel activity monitored)"],
    ["SOC 2 / GDPR", "CC1.1, CC2.2; GDPR Articles 5, 6 and 35 (lawful basis and impact assessment)"],
  ],
},
{
  id: "POL-16", title: "Backup and Recovery Policy",
  owner: "Kadence G. (Data Protection/Endpoint)", maintainer: "Matthew Reedy (GRC)",
  support: "Richard O.; storage and recovery teams; SOC",
  risks: "R-20, R-26",
  why: [
    "The CIO notes say Data Protection works with the storage and recovery teams to make sure recovery from backup data \"is doable,\" but the register has no evidence that backups have been tested. With daily probes and weak endpoint blocking, ransomware is a realistic threat.",
    "A backup that has never been restored is a hope, not a control. In a hospital, losing access to records can affect patient care, and HIPAA requires a contingency plan with data backup and disaster recovery. Regular restore tests and copies attackers cannot reach (offline or immutable) are what make recovery real.",
  ],
  purpose: "Make sure AHC can restore critical systems and regulated data after an outage, ransomware attack or disaster.",
  scope: "All systems and data that support patient care, payments and regulated data, including cloud services.",
  statements: [
    { h: "Backups", items: [
      "Each critical system must have a documented recovery time objective (RTO) and recovery point objective (RPO), set with the business owner.",
      "Backups must follow the 3-2-1 rule: three copies, on two types of media, with one copy offsite. At least one copy must be offline or immutable.",
      "Backups of Restricted data must be encrypted (see POL-10), and access to backup systems must be limited to authorized staff with MFA.",
    ]},
    { h: "Testing", items: [
      "Restores of critical systems must be tested at least every 6 months, and results (success, time taken, issues) must be recorded and given to GRC.",
      "Backup failures must alert the responsible team and be fixed promptly.",
    ]},
  ],
  roles: [
    ["Data Protection lead (Kadence G.)", "Owns this policy."],
    ["Storage and recovery teams", "Run backups and restore tests."],
    ["Business owners", "Set RTO and RPO for their systems."],
    ["GRC", "Keeps test results as audit evidence."],
  ],
  mapping: [
    ["HIPAA", "164.308(a)(7)(ii)(A) data backup plan; (B) disaster recovery plan; (D) testing and revision"],
    ["PCI DSS v4.0.1", "12.10.1 (business recovery procedures in the IR plan); 9.4.1 (backup media secured)"],
    ["NIST CSF 2.0", "PR.DS-11 (backups created, protected, maintained and tested); RC.RP"],
    ["SOC 2", "A1.2 and A1.3 (backup and recovery testing)"],
  ],
},
];
