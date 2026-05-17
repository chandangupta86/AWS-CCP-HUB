export const WEEKS = [
  {
    label: "Week 1", title: "Foundations", focus: "Cloud Concepts (24%) + Core Compute & Infrastructure",
    days: [
      { day: "Day 1–2", task: "Cloud fundamentals: IaaS/PaaS/SaaS, deployment models (public/private/hybrid), 5 characteristics and 6 advantages of cloud computing." },
      { day: "Day 3–4", task: "AWS global infrastructure: Regions, AZs, Edge Locations, Local Zones, Outposts, WaveLength. When to use multiple regions vs AZs." },
      { day: "Day 5–6", task: "Compute: EC2 instance types and all purchasing options (On-Demand, Reserved, Savings Plans, Spot, Dedicated). Lambda, Fargate, ECS, EKS, Beanstalk." },
      { day: "Day 7", task: "Review all Week 1 content. Complete 10-question quiz. Identify weak areas. Set up AWS Free Tier account for hands-on exploration." },
    ],
    resources: ["AWS Cloud Practitioner Essentials — Modules 1, 2, 3", "AWS Free Tier account — explore the console hands-on", "Stéphane Maarek course — Cloud Concepts + EC2 sections"],
  },
  {
    label: "Week 2", title: "Services Deep Dive", focus: "Cloud Technology & Services (34%) — the highest-weight domain",
    days: [
      { day: "Day 8–9", task: "Storage: all 7 S3 storage classes (memorise each), EBS, EFS, Instance Store, FSx. S3 bucket policies, versioning, replication, static hosting." },
      { day: "Day 10–11", task: "Databases: RDS (Multi-AZ vs Read Replicas), Aurora, DynamoDB, ElastiCache, DAX, Redshift, Athena, DMS, SCT. Know when to use each." },
      { day: "Day 12", task: "Networking: VPC, Subnets, SGs vs NACLs, IGW, NAT Gateway, Route 53 routing policies, CloudFront, Global Accelerator, Direct Connect, VPN, Transit Gateway." },
      { day: "Day 13", task: "Security domain: IAM users/roles/policies, KMS, CloudHSM, GuardDuty, Inspector, Macie, WAF, Shield, Security Hub, CloudTrail, Config, Artifact, Secrets Manager, ACM." },
      { day: "Day 14", task: "AI/ML + Analytics: Rekognition, Transcribe, Polly, Translate, Comprehend, Lex, SageMaker, Kendra, Textract. Kinesis, Glue, QuickSight, EMR. Integration: SQS, SNS, EventBridge." },
    ],
    resources: ["AWS Cloud Practitioner Essentials — Modules 4–7", "Stéphane Maarek course — Storage, DB, Security, ML sections", "Cheat Sheet in this app — all six category tabs"],
  },
  {
    label: "Week 3", title: "Exam Ready", focus: "Security (30%) + Billing (12%) + Full Exam Practice",
    days: [
      { day: "Day 15", task: "Shared Responsibility Model: how it shifts between EC2, RDS, Lambda, S3. Root user-only actions. Least privilege principle applied to IAM scenarios." },
      { day: "Day 16", task: "Well-Architected Framework: all 6 pillars and design principles. AWS CAF: 6 perspectives (new in C02). Migration 7Rs. CAF transformation phases." },
      { day: "Day 17", task: "Billing & pricing: all EC2 pricing models, S3 tiers, data transfer costs. Cost tools: Budgets vs Cost Explorer vs CUR vs Pricing Calculator. Savings Plans vs RI." },
      { day: "Day 18", task: "Support plans: memorise all response times for each tier. Trusted Advisor 6 categories. AWS Organizations + SCP + Control Tower. Consolidated billing benefits." },
      { day: "Day 19–20", task: "Full practice exams. Do this app's 20-question quiz until consistently scoring above 80%. Review every wrong answer carefully. Use official Skill Builder questions." },
      { day: "Day 21 (exam day)", task: "Light cheat sheet review only — no new material. Eat well, sleep early the night before. Arrive or log in early. Trust your three weeks of preparation." },
    ],
    resources: ["Stéphane Maarek course — Billing, Security, Architecture sections", "Official AWS Practice Question Set (free on Skill Builder)", "This app — Practice Quiz, Exam Tips, Cheat Sheet tabs", "AWS re:Post Knowledge Center for any remaining gaps"],
  },
];

export const READINESS_CHECKS = [
  { week: "End of Week 1", checks: ["Can explain 5 characteristics + 6 advantages of cloud", "Know all EC2 purchasing options and when to use each", "Understand Regions, AZs, and Edge Locations clearly"] },
  { week: "End of Week 2", checks: ["Can match any of the 40+ services to its correct use case", "Know the shared responsibility model for EC2, RDS, S3, Lambda", "Scoring 70%+ on practice quizzes consistently"] },
  { week: "Day Before Exam", checks: ["Scored 80%+ on at least two full-length practice tests", "Memorised all support plan response times", "Know all root user-only actions by heart", "Stop studying — rest and sleep well tonight"] },
];

export const EXAM_DATE_TIPS = [
  ["Register early", "Creates a firm deadline. Reschedule free if >24h before."],
  ["AWS Free Tier", "Hands-on practice with $200 credits + always-free services."],
  ["Skill Builder", "Free official practice questions at skillbuilder.aws."],
];
