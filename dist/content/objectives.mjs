export const objectives = [
 {
  "id": "1.1",
  "title": "Security controls",
  "lesson": "Technical, managerial, operational and physical controls differ by how they are implemented. Preventive controls stop events, detective controls identify them, and corrective controls restore operations.",
  "domain": "1",
  "questions": [
   {
    "id": "1.1-1",
    "objective": "1.1",
    "scenario": "A company deploys a badge reader to restrict access to its server room.",
    "options": [
     "Physical preventive control",
     "Technical detective control",
     "Managerial corrective control",
     "Operational compensating control"
    ],
    "answer": 0,
    "why": "The badge reader is a physical barrier intended to prevent unauthorized entry."
   },
   {
    "id": "1.1-2",
    "objective": "1.1",
    "scenario": "After malware is removed, IT restores encrypted files from a verified backup.",
    "options": [
     "Corrective",
     "Deterrent",
     "Detective",
     "Directive"
    ],
    "answer": 0,
    "why": "Restoration repairs damage after an incident."
   }
  ]
 },
 {
  "id": "1.2",
  "title": "Fundamental security concepts",
  "lesson": "The CIA triad protects confidentiality, integrity and availability. AAA separates identity verification, permissions and activity accounting. Zero Trust avoids implicit trust.",
  "domain": "1",
  "questions": [
   {
    "id": "1.2-1",
    "objective": "1.2",
    "scenario": "An attacker secretly changes a vendor's bank account number in a payment record.",
    "options": [
     "Integrity",
     "Availability",
     "Confidentiality",
     "Authentication"
    ],
    "answer": 0,
    "why": "Unauthorized changes violate integrity."
   },
   {
    "id": "1.2-2",
    "objective": "1.2",
    "scenario": "A signed software package lets recipients verify who signed it and that it was not modified.",
    "options": [
     "Non-repudiation and integrity",
     "Availability only",
     "Physical security",
     "Data minimization"
    ],
    "answer": 0,
    "why": "Digital signatures help validate integrity and signer attribution."
   }
  ]
 },
 {
  "id": "1.3",
  "title": "Change management processes",
  "lesson": "Change control includes approvals, impact analysis, testing, rollback plans and documentation to reduce unintended disruption.",
  "domain": "1",
  "questions": [
   {
    "id": "1.3-1",
    "objective": "1.3",
    "scenario": "A network engineer wants to deploy a new firewall rule in production.",
    "options": [
     "Test, assess impact and obtain approval",
     "Apply immediately without recording it",
     "Disable audit logs first",
     "Skip the rollback plan"
    ],
    "answer": 0,
    "why": "Controlled changes require review, testing and rollback planning."
   },
   {
    "id": "1.3-2",
    "objective": "1.3",
    "scenario": "A patch unexpectedly breaks a payment service after deployment.",
    "options": [
     "Execute the documented rollback plan",
     "Delete incident records",
     "Leave the outage until next quarter",
     "Disable backups"
    ],
    "answer": 0,
    "why": "A rollback plan helps restore service after a failed change."
   }
  ]
 },
 {
  "id": "1.4",
  "title": "Cryptographic solutions",
  "lesson": "Symmetric encryption uses one shared key; asymmetric cryptography uses a key pair. Hashing is one-way and signatures provide authenticity and integrity.",
  "domain": "1",
  "questions": [
   {
    "id": "1.4-1",
    "objective": "1.4",
    "scenario": "A team needs to verify that a downloaded file has not changed.",
    "options": [
     "Compare a cryptographic hash",
     "Encrypt it with a shared password",
     "Rename the file",
     "Compress the file"
    ],
    "answer": 0,
    "why": "Hash comparisons detect changes."
   },
   {
    "id": "1.4-2",
    "objective": "1.4",
    "scenario": "A website needs to prove its identity during a TLS connection.",
    "options": [
     "A trusted certificate and corresponding private key",
     "A plain-text password list",
     "An unsigned spreadsheet",
     "A backup archive"
    ],
    "answer": 0,
    "why": "Certificate-based authentication binds an identity to a public key."
   }
  ]
 },
 {
  "id": "2.1",
  "title": "Threat actors and motivations",
  "lesson": "Threat actors differ by capabilities, resources, access and goals such as financial gain, espionage or disruption.",
  "domain": "2",
  "questions": [
   {
    "id": "2.1-1",
    "objective": "2.1",
    "scenario": "An employee intentionally exports customer data before resigning.",
    "options": [
     "Malicious insider",
     "Script kiddie",
     "Unrelated visitor",
     "Accidental external auditor"
    ],
    "answer": 0,
    "why": "The actor has authorized internal access and malicious intent."
   },
   {
    "id": "2.1-2",
    "objective": "2.1",
    "scenario": "An organized group deploys ransomware to demand payment.",
    "options": [
     "Financial gain",
     "Environmental monitoring",
     "Routine maintenance",
     "Availability testing"
    ],
    "answer": 0,
    "why": "Extortion is a financially motivated attack."
   }
  ]
 },
 {
  "id": "2.2",
  "title": "Threat vectors and attack surfaces",
  "lesson": "Attack surfaces include exposed services, email, removable media, third parties and supply chains. Reducing exposure limits entry points.",
  "domain": "2",
  "questions": [
   {
    "id": "2.2-1",
    "objective": "2.2",
    "scenario": "An employee opens a convincing email attachment that runs malicious code.",
    "options": [
     "Phishing via email",
     "Physical tailgating",
     "DNS zone transfer",
     "Environmental failure"
    ],
    "answer": 0,
    "why": "The entry vector is a malicious email attachment."
   },
   {
    "id": "2.2-2",
    "objective": "2.2",
    "scenario": "A vendor update is compromised before customers install it.",
    "options": [
     "Supply-chain attack",
     "Shoulder surfing",
     "Dumpster diving",
     "Wireless jamming"
    ],
    "answer": 0,
    "why": "Compromise enters through a trusted supplier or dependency."
   }
  ]
 },
 {
  "id": "2.3",
  "title": "Vulnerabilities",
  "lesson": "Weaknesses include unpatched software, misconfiguration, weak credentials and insecure application design.",
  "domain": "2",
  "questions": [
   {
    "id": "2.3-1",
    "objective": "2.3",
    "scenario": "A web application constructs SQL statements by concatenating untrusted input.",
    "options": [
     "SQL injection",
     "ARP spoofing",
     "VLAN hopping",
     "Bluejacking"
    ],
    "answer": 0,
    "why": "Untrusted input alters a database query."
   },
   {
    "id": "2.3-2",
    "objective": "2.3",
    "scenario": "A server exposes an administrative console to the entire internet with a default password.",
    "options": [
     "Misconfiguration and weak credentials",
     "Strong segmentation",
     "Secure baseline",
     "Data masking"
    ],
    "answer": 0,
    "why": "Unnecessary exposure and default credentials create exploitable weaknesses."
   }
  ]
 },
 {
  "id": "2.4",
  "title": "Indicators of malicious activity",
  "lesson": "Attack indicators include unusual logins, command-and-control traffic, suspicious processes, data exfiltration and altered logs.",
  "domain": "2",
  "questions": [
   {
    "id": "2.4-1",
    "objective": "2.4",
    "scenario": "A privileged account shows 30 failed logins followed by a success from a new country.",
    "options": [
     "Possible credential attack",
     "Proof of normal use",
     "Guaranteed hardware failure",
     "Expected backup process"
    ],
    "answer": 0,
    "why": "The sequence warrants investigation, though it is not proof by itself."
   },
   {
    "id": "2.4-2",
    "objective": "2.4",
    "scenario": "An endpoint repeatedly contacts a known malicious command-and-control domain.",
    "options": [
     "Likely malicious beaconing",
     "Routine DNS maintenance",
     "Successful patching",
     "Normal time sync"
    ],
    "answer": 0,
    "why": "Recurring connections to a known malicious destination suggest compromise."
   }
  ]
 },
 {
  "id": "2.5",
  "title": "Mitigation techniques",
  "lesson": "Mitigations include segmentation, patching, hardening, access control, monitoring and isolation.",
  "domain": "2",
  "questions": [
   {
    "id": "2.5-1",
    "objective": "2.5",
    "scenario": "A vendor has released a tested fix for a remotely exploitable service vulnerability.",
    "options": [
     "Apply the validated patch",
     "Increase screen brightness",
     "Rename the host",
     "Disable time synchronization"
    ],
    "answer": 0,
    "why": "Patching addresses the underlying flaw."
   },
   {
    "id": "2.5-2",
    "objective": "2.5",
    "scenario": "An infected workstation is spreading laterally through the office network.",
    "options": [
     "Isolate the workstation",
     "Erase all logs",
     "Publish passwords",
     "Disable all firewalls"
    ],
    "answer": 0,
    "why": "Isolation contains spread while responders investigate."
   }
  ]
 },
 {
  "id": "3.1",
  "title": "Security architecture models",
  "lesson": "Architecture choices include cloud, on-premises, hybrid, virtualization, containers, IoT and industrial environments with different risks.",
  "domain": "3",
  "questions": [
   {
    "id": "3.1-1",
    "objective": "3.1",
    "scenario": "An organization moves its workloads to an IaaS provider.",
    "options": [
     "Customer still manages guest OS security",
     "Provider manages all customer identities",
     "Physical server ownership moves to customer",
     "Backups become unnecessary"
    ],
    "answer": 0,
    "why": "IaaS customers typically retain responsibility for guest operating systems."
   },
   {
    "id": "3.1-2",
    "objective": "3.1",
    "scenario": "A hospital separates medical devices from guest Wi-Fi.",
    "options": [
     "Network segmentation",
     "Implicit trust",
     "Shared credentials",
     "Port mirroring only"
    ],
    "answer": 0,
    "why": "Segmentation reduces unwanted access between environments."
   }
  ]
 },
 {
  "id": "3.2",
  "title": "Security infrastructure",
  "lesson": "Infrastructure includes firewalls, IDS/IPS, proxies, secure access, segmentation and resilient network design.",
  "domain": "3",
  "questions": [
   {
    "id": "3.2-1",
    "objective": "3.2",
    "scenario": "A security device must block known malicious traffic inline.",
    "options": [
     "Intrusion prevention system",
     "Passive IDS only",
     "Asset inventory",
     "File archive"
    ],
    "answer": 0,
    "why": "An IPS can actively block traffic inline."
   },
   {
    "id": "3.2-2",
    "objective": "3.2",
    "scenario": "An internal admin portal should be accessible only to authorized administrators.",
    "options": [
     "Restricted access path with authentication",
     "Public anonymous access",
     "Shared default password",
     "Unrestricted internet routing"
    ],
    "answer": 0,
    "why": "Administrative interfaces need limited reachability and strong authentication."
   }
  ]
 },
 {
  "id": "3.3",
  "title": "Data protection",
  "lesson": "Protect data in transit, at rest and in use through classification, encryption, access controls, tokenization and retention.",
  "domain": "3",
  "questions": [
   {
    "id": "3.3-1",
    "objective": "3.3",
    "scenario": "A stolen laptop contains sensitive customer records.",
    "options": [
     "Full-disk encryption",
     "Screen saver only",
     "Asset label",
     "Unencrypted export"
    ],
    "answer": 0,
    "why": "Encryption at rest reduces exposure if the device is stolen."
   },
   {
    "id": "3.3-2",
    "objective": "3.3",
    "scenario": "A developer replaces credit-card numbers with non-sensitive references.",
    "options": [
     "Tokenization",
     "Packet fragmentation",
     "DNS recursion",
     "Load balancing"
    ],
    "answer": 0,
    "why": "Tokens replace sensitive values with non-sensitive substitutes."
   }
  ]
 },
 {
  "id": "3.4",
  "title": "Resilience and recovery",
  "lesson": "Resilience uses backups, redundancy, high availability, disaster recovery plans, RTO and RPO to support continuity.",
  "domain": "3",
  "questions": [
   {
    "id": "3.4-1",
    "objective": "3.4",
    "scenario": "A company can tolerate at most 15 minutes of lost transaction data.",
    "options": [
     "RPO of 15 minutes",
     "RTO of 15 days",
     "MTTR of one year",
     "Unlimited recovery point"
    ],
    "answer": 0,
    "why": "RPO measures acceptable data loss measured in time."
   },
   {
    "id": "3.4-2",
    "objective": "3.4",
    "scenario": "A service must be restored within four hours after an outage.",
    "options": [
     "RTO of four hours",
     "RPO of four months",
     "No backups required",
     "Mean time between failures"
    ],
    "answer": 0,
    "why": "RTO is the target time to restore service."
   }
  ]
 },
 {
  "id": "4.1",
  "title": "Security techniques for computing resources",
  "lesson": "Endpoints, mobile devices, servers, cloud workloads and embedded devices require hardening, encryption and management.",
  "domain": "4",
  "questions": [
   {
    "id": "4.1-1",
    "objective": "4.1",
    "scenario": "A company wants to enforce laptop encryption and screen-lock settings centrally.",
    "options": [
     "Endpoint management policy",
     "Disable device inventory",
     "Share administrator accounts",
     "Remove all patches"
    ],
    "answer": 0,
    "why": "Central management can enforce endpoint configuration."
   },
   {
    "id": "4.1-2",
    "objective": "4.1",
    "scenario": "A server has unused network services enabled by default.",
    "options": [
     "Disable unnecessary services",
     "Open more ports",
     "Keep factory credentials",
     "Disable security logging"
    ],
    "answer": 0,
    "why": "Removing unnecessary services reduces the attack surface."
   }
  ]
 },
 {
  "id": "4.2",
  "title": "Asset management",
  "lesson": "Inventory, classification, ownership, procurement, monitoring and secure disposal are part of asset lifecycle management.",
  "domain": "4",
  "questions": [
   {
    "id": "4.2-1",
    "objective": "4.2",
    "scenario": "An organization retires drives that held confidential data.",
    "options": [
     "Use approved sanitization or destruction",
     "Delete desktop shortcuts",
     "Change device wallpaper",
     "Remove asset stickers only"
    ],
    "answer": 0,
    "why": "Proper sanitization prevents data recovery."
   },
   {
    "id": "4.2-2",
    "objective": "4.2",
    "scenario": "An unknown laptop appears on the corporate network.",
    "options": [
     "Identify and inventory the asset",
     "Ignore it permanently",
     "Grant domain admin rights",
     "Disable monitoring"
    ],
    "answer": 0,
    "why": "Accurate inventory supports security controls and investigation."
   }
  ]
 },
 {
  "id": "4.3",
  "title": "Vulnerability management",
  "lesson": "Vulnerability management includes discovery, validation, prioritization, remediation, exceptions and verification.",
  "domain": "4",
  "questions": [
   {
    "id": "4.3-1",
    "objective": "4.3",
    "scenario": "A scan identifies a critical vulnerability on an internet-facing server with active exploitation.",
    "options": [
     "Prioritize remediation using exposure and threat context",
     "Rank only by alphabetical host name",
     "Wait for annual review",
     "Delete the finding"
    ],
    "answer": 0,
    "why": "Risk-based prioritization considers exploit activity and exposure."
   },
   {
    "id": "4.3-2",
    "objective": "4.3",
    "scenario": "A patch is installed for a previously confirmed flaw.",
    "options": [
     "Rescan to verify remediation",
     "Assume it worked without checking",
     "Remove the asset from inventory",
     "Turn off logging"
    ],
    "answer": 0,
    "why": "Verification confirms the weakness was addressed."
   }
  ]
 },
 {
  "id": "4.4",
  "title": "Security monitoring and alerting",
  "lesson": "Monitoring collects logs and telemetry, correlates events, tunes alerts and supports triage and escalation.",
  "domain": "4",
  "questions": [
   {
    "id": "4.4-1",
    "objective": "4.4",
    "scenario": "Several failed logins and a successful privileged login appear across identity and VPN logs.",
    "options": [
     "Correlate events in a SIEM",
     "Discard the logs",
     "Disable alerting",
     "Reset every server"
    ],
    "answer": 0,
    "why": "Correlation builds a more complete incident picture."
   },
   {
    "id": "4.4-2",
    "objective": "4.4",
    "scenario": "An alert fires thousands of times for known benign maintenance.",
    "options": [
     "Tune the rule with documented validation",
     "Disable all monitoring permanently",
     "Ignore every future alert",
     "Delete the log source"
    ],
    "answer": 0,
    "why": "Tuning reduces false positives while retaining detection coverage."
   }
  ]
 },
 {
  "id": "4.5",
  "title": "Enterprise security capabilities",
  "lesson": "Enterprise controls include secure configuration, firewalls, email security, DLP, NAC, EDR and DNS filtering.",
  "domain": "4",
  "questions": [
   {
    "id": "4.5-1",
    "objective": "4.5",
    "scenario": "A company wants to stop sensitive documents leaving through unauthorized email.",
    "options": [
     "Data loss prevention",
     "Load balancing",
     "Disk defragmentation",
     "Port aggregation"
    ],
    "answer": 0,
    "why": "DLP identifies or blocks prohibited data transfers."
   },
   {
    "id": "4.5-2",
    "objective": "4.5",
    "scenario": "An unmanaged device connects to a protected switch port.",
    "options": [
     "Network access control",
     "Data compression",
     "Disk imaging",
     "Static website caching"
    ],
    "answer": 0,
    "why": "NAC evaluates devices before granting network access."
   }
  ]
 },
 {
  "id": "4.6",
  "title": "Identity and access management",
  "lesson": "IAM includes provisioning, deprovisioning, MFA, SSO, federation, access reviews and least privilege.",
  "domain": "4",
  "questions": [
   {
    "id": "4.6-1",
    "objective": "4.6",
    "scenario": "An employee changes departments and no longer needs payroll access.",
    "options": [
     "Remove obsolete entitlements",
     "Keep all previous privileges forever",
     "Share payroll credentials",
     "Disable audit trails"
    ],
    "answer": 0,
    "why": "Access should track current job responsibilities."
   },
   {
    "id": "4.6-2",
    "objective": "4.6",
    "scenario": "A login requires a password and a hardware security key.",
    "options": [
     "Two-factor authentication",
     "Two knowledge factors",
     "Anonymous authentication",
     "Authorization only"
    ],
    "answer": 0,
    "why": "Password and hardware key are different factor categories."
   }
  ]
 },
 {
  "id": "4.7",
  "title": "Automation and orchestration",
  "lesson": "Automation improves repeatability and response time but requires validation, logging, access limits and rollback controls.",
  "domain": "4",
  "questions": [
   {
    "id": "4.7-1",
    "objective": "4.7",
    "scenario": "A script disables compromised accounts automatically after a high-confidence alert.",
    "options": [
     "Document approvals, logging and safeguards",
     "Give the script unrestricted privileges",
     "Remove error handling",
     "Disable all review"
    ],
    "answer": 0,
    "why": "Security automation requires guardrails and auditability."
   },
   {
    "id": "4.7-2",
    "objective": "4.7",
    "scenario": "A workflow repeatedly creates new user accounts with incorrect permissions.",
    "options": [
     "Fix the automation and test access outcomes",
     "Keep deploying it unchanged",
     "Delete all audit events",
     "Turn off access reviews"
    ],
    "answer": 0,
    "why": "Automated mistakes can scale quickly; testing and controls matter."
   }
  ]
 },
 {
  "id": "4.8",
  "title": "Incident response activities",
  "lesson": "Response includes preparation, detection, analysis, containment, eradication, recovery and lessons learned.",
  "domain": "4",
  "questions": [
   {
    "id": "4.8-1",
    "objective": "4.8",
    "scenario": "A workstation is confirmed compromised and is communicating with attacker infrastructure.",
    "options": [
     "Contain by isolating the host",
     "Immediately destroy all evidence",
     "Ignore the alert",
     "Publish all passwords"
    ],
    "answer": 0,
    "why": "Containment limits further damage."
   },
   {
    "id": "4.8-2",
    "objective": "4.8",
    "scenario": "A team has removed malware and patched the exploited entry point.",
    "options": [
     "Restore and validate normal operations",
     "Skip recovery validation",
     "Disable backups",
     "Erase the incident timeline"
    ],
    "answer": 0,
    "why": "Recovery restores trusted business operations."
   }
  ]
 },
 {
  "id": "4.9",
  "title": "Data sources for investigations",
  "lesson": "Investigators use endpoint, network, application, identity, firewall and cloud logs while preserving integrity and context.",
  "domain": "4",
  "questions": [
   {
    "id": "4.9-1",
    "objective": "4.9",
    "scenario": "A team needs to establish whether an account downloaded a large archive.",
    "options": [
     "Correlate identity and file-access logs",
     "Inspect only keyboard color",
     "Discard timestamps",
     "Assume there was no download"
    ],
    "answer": 0,
    "why": "Multiple log sources can reconstruct activity."
   },
   {
    "id": "4.9-2",
    "objective": "4.9",
    "scenario": "An analyst creates a forensic disk image for later analysis.",
    "options": [
     "Hash and document evidence handling",
     "Modify the original freely",
     "Delete custody records",
     "Turn off write protection"
    ],
    "answer": 0,
    "why": "Hashes and custody records support evidence integrity."
   }
  ]
 },
 {
  "id": "5.1",
  "title": "Security governance",
  "lesson": "Governance uses policies, standards, procedures, guidelines, roles and oversight to direct security work.",
  "domain": "5",
  "questions": [
   {
    "id": "5.1-1",
    "objective": "5.1",
    "scenario": "A document states that all staff must use MFA for remote access.",
    "options": [
     "Security policy",
     "Packet capture",
     "Exploit payload",
     "Disk partition"
    ],
    "answer": 0,
    "why": "Policies establish organizational requirements."
   },
   {
    "id": "5.1-2",
    "objective": "5.1",
    "scenario": "A technical document specifies approved TLS versions and cipher suites.",
    "options": [
     "Security standard",
     "Unstructured suggestion",
     "Incident rumor",
     "Asset disposal receipt"
    ],
    "answer": 0,
    "why": "Standards prescribe mandatory technical requirements."
   }
  ]
 },
 {
  "id": "5.2",
  "title": "Risk management",
  "lesson": "Risk processes identify, assess, treat and monitor threats; responses include acceptance, avoidance, mitigation and transfer.",
  "domain": "5",
  "questions": [
   {
    "id": "5.2-1",
    "objective": "5.2",
    "scenario": "Management formally decides to tolerate a low-impact risk.",
    "options": [
     "Risk acceptance",
     "Risk avoidance",
     "Risk transfer",
     "Risk elimination"
    ],
    "answer": 0,
    "why": "Acceptance retains risk with authorized approval."
   },
   {
    "id": "5.2-2",
    "objective": "5.2",
    "scenario": "An organization buys cyber insurance to reduce financial exposure.",
    "options": [
     "Risk transfer",
     "Risk eradication",
     "Threat modeling",
     "Network segmentation"
    ],
    "answer": 0,
    "why": "Insurance can transfer some financial consequences, not all responsibility."
   }
  ]
 },
 {
  "id": "5.3",
  "title": "Third-party risk management",
  "lesson": "Vendor risk includes due diligence, contract terms, security reviews, supply-chain monitoring and offboarding.",
  "domain": "5",
  "questions": [
   {
    "id": "5.3-1",
    "objective": "5.3",
    "scenario": "A vendor will process sensitive customer records.",
    "options": [
     "Assess security controls and contract obligations",
     "Grant access without review",
     "Skip privacy requirements",
     "Use shared admin credentials"
    ],
    "answer": 0,
    "why": "Third-party access requires due diligence and defined responsibilities."
   },
   {
    "id": "5.3-2",
    "objective": "5.3",
    "scenario": "A vendor contract ends but their service accounts remain active.",
    "options": [
     "Revoke access and verify offboarding",
     "Leave accounts enabled indefinitely",
     "Send more credentials",
     "Disable asset inventory"
    ],
    "answer": 0,
    "why": "Offboarding must remove unnecessary third-party access."
   }
  ]
 },
 {
  "id": "5.4",
  "title": "Security compliance",
  "lesson": "Compliance involves applicable laws, regulations, standards, contractual duties, evidence, reporting and audit readiness.",
  "domain": "5",
  "questions": [
   {
    "id": "5.4-1",
    "objective": "5.4",
    "scenario": "An auditor requests proof that privileged access is periodically reviewed.",
    "options": [
     "Provide documented access-review evidence",
     "Invent records after the fact",
     "Delete prior reviews",
     "Disable access controls"
    ],
    "answer": 0,
    "why": "Audits rely on reliable evidence of control operation."
   },
   {
    "id": "5.4-2",
    "objective": "5.4",
    "scenario": "A business handles regulated personal data in multiple regions.",
    "options": [
     "Determine applicable requirements by jurisdiction",
     "Assume all jurisdictions are identical",
     "Ignore retention rules",
     "Publish the data"
    ],
    "answer": 0,
    "why": "Obligations depend on data, location and governing rules."
   }
  ]
 },
 {
  "id": "5.5",
  "title": "Audits and assessments",
  "lesson": "Internal and external audits, vulnerability assessments, penetration tests and control evaluations have different purposes.",
  "domain": "5",
  "questions": [
   {
    "id": "5.5-1",
    "objective": "5.5",
    "scenario": "A company wants an authorized simulation of an attacker exploiting weaknesses.",
    "options": [
     "Penetration test",
     "Routine backup only",
     "Asset depreciation",
     "Password rotation alone"
    ],
    "answer": 0,
    "why": "Penetration tests attempt to exploit weaknesses within an agreed scope."
   },
   {
    "id": "5.5-2",
    "objective": "5.5",
    "scenario": "An independent assessor reviews control evidence against a framework.",
    "options": [
     "External audit or assessment",
     "Phishing attack",
     "Patch deployment",
     "Key generation"
    ],
    "answer": 0,
    "why": "Independent review assesses whether controls meet requirements."
   }
  ]
 },
 {
  "id": "5.6",
  "title": "Security awareness",
  "lesson": "Awareness programs teach phishing recognition, reporting, acceptable use, social engineering and safe handling of information.",
  "domain": "5",
  "questions": [
   {
    "id": "5.6-1",
    "objective": "5.6",
    "scenario": "An employee receives an urgent payment request that bypasses normal approvals.",
    "options": [
     "Verify through a trusted separate channel",
     "Send the money immediately",
     "Share MFA codes",
     "Disable email filtering"
    ],
    "answer": 0,
    "why": "Out-of-band verification helps resist impersonation."
   },
   {
    "id": "5.6-2",
    "objective": "5.6",
    "scenario": "A staff member reports a suspicious message without clicking it.",
    "options": [
     "Reinforce prompt reporting behavior",
     "Punish all reporting",
     "Delete the training program",
     "Disable reporting channels"
    ],
    "answer": 0,
    "why": "Reporting and positive reinforcement improve detection."
   }
  ]
 }
];
