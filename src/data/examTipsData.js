export const TIP_GROUPS = [
  {
    title: "Strategy & approach", tips: [
      { title: "Proceed by elimination", body: "Most questions are pick-a-service scenarios. Eliminate two obviously wrong options first, then decide between the remainder. This resolves ~60% of questions faster and more reliably." },
      { title: "Never leave a question blank", body: "There is NO penalty for wrong answers. Always guess — even randomly — on questions you cannot answer. Unanswered questions are scored as incorrect." },
      { title: "Don't overthink it", body: "This exam tests high-level knowledge, not deep technical implementation. When a proposed solution seems overly complicated, it is almost certainly wrong." },
      { title: "Flag and revisit", body: "Spend no more than 90 seconds per question on the first pass. Flag uncertain ones and continue. Use remaining time to revisit all flagged questions at the end." },
    ],
  },
  {
    title: "Keyword recognition", tips: [
      { title: "Connection keywords", body: "'Dedicated / Consistent / Private network connection' → Direct Connect. 'Encrypted tunnel / fast setup' → Site-to-Site VPN. 'Interconnect two VPCs' → VPC Peering." },
      { title: "Cost scenario keywords", body: "'Interruptible / batch / fault-tolerant' → Spot Instances. 'Steady-state / long-running' → Reserved Instances. 'Serverless' → Lambda or Fargate. 'Estimate before deploying' → Pricing Calculator." },
      { title: "Data & analytics keywords", body: "'Serverless SQL on S3' → Athena. 'Real-time streaming' → Kinesis. 'ETL / transform data' → Glue. 'BI dashboards' → QuickSight. 'Data warehouse / OLAP' → Redshift." },
      { title: "Security keywords", body: "'Who deleted this / API audit' → CloudTrail. 'Detect threats / malicious' → GuardDuty. 'Compliance reports / SOC2' → Artifact. 'Scan for CVEs' → Inspector. 'Find PII in S3' → Macie." },
    ],
  },
  {
    title: "Common exam traps", tips: [
      { title: "Security Groups vs NACLs", body: "Security Groups = instance-level, stateful, ALLOW only. NACLs = subnet-level, stateless, ALLOW + DENY. 'Subnet level protection' = NACL. 'Instance firewall' = Security Group. Tested repeatedly." },
      { title: "CloudFront vs Global Accelerator", body: "CloudFront caches content at edge (static content). Global Accelerator routes ALL traffic via AWS private network with no caching (dynamic apps, static IPs, rapid failover)." },
      { title: "RDS Multi-AZ vs Read Replicas", body: "Multi-AZ = high availability and failover. NOT for reads. Read Replicas = scale read traffic. NOT for failover. Both can coexist but serve entirely different purposes." },
      { title: "GuardDuty vs Inspector vs Macie", body: "GuardDuty = account-wide threat detection. Inspector = scan workloads for CVEs. Macie = find PII in S3. These are frequently confused and tested against each other." },
      { title: "SQS vs SNS", body: "SQS = queue, pull-based, 14-day retention, one consumer per message. SNS = pub/sub, push-based, no retention, fans out to many subscribers simultaneously." },
      { title: "DMS vs SCT", body: "DMS moves the actual data (source stays live). SCT converts schema and code when migrating between different DB engine types (e.g. Oracle to Aurora PostgreSQL)." },
    ],
  },
  {
    title: "Must-memorise facts", tips: [
      { title: "S3 durability is universal", body: "99.999999999% (11 nines) durability applies to ALL S3 storage classes. Availability varies by class; durability never changes regardless of which class you choose." },
      { title: "Data transfer IN is always free", body: "Data transfer into AWS is $0. Data transfer out of AWS is charged (tiered pricing). This is frequently tested in billing and pricing scenario questions." },
      { title: "Root user-only actions", body: "Change account name/email/root password, close the AWS account, change or cancel a support plan, register as RI Marketplace seller, enable S3 MFA delete, sign up for GovCloud." },
      { title: "SCP never applies to master account", body: "Service Control Policies apply to all accounts and OUs in an Organisation EXCEPT the management (master) account itself. This is a common exam trap." },
      { title: "The 15-minute SLA is Enterprise only", body: "Business-critical system down in under 15 minutes is exclusive to Enterprise Support. Enterprise On-Ramp = <30 min. Business = <1 hour. TAM is only available on Enterprise tiers, not Business." },
      { title: "EC2 RAM not collected by default", body: "CloudWatch does not collect EC2 RAM metrics by default — you must install the CloudWatch Agent. CPU, network, and disk metrics are collected automatically." },
    ],
  },
];

export const EXAM_DAY_TIPS = [
  "Arrive 15 min early (or log in 30 min early for remote)",
  "Bring 2 valid IDs for in-person testing",
  "No notes, pen, or phone allowed in the exam room",
  "Use the flag feature — review flagged questions at the end",
  "Read ALL answer options before selecting the best one",
  "For 'Select TWO' — eliminate the worst remaining options if unsure",
  "You can go back and change answers before submitting",
  "Stop studying new material the night before — rest instead",
];
