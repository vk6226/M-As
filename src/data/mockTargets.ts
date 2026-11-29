import { TargetCompany } from '../types/mna';

export const MOCK_TARGETS: TargetCompany[] = [
  {
    "id": "tgt-01",
    "name": "SentinelOne, Inc.",
    "codeName": "Project Singularity",
    "ticker": "S",
    "foundedYear": 2013,
    "headcount": 2450,
    "sector": "Cybersecurity",
    "subSector": "Autonomous Threat Prevention & Cloud Security (Singularity Platform)",
    "headquarters": {
      "city": "New York, NY",
      "country": "United States",
      "region": "North America"
    },
    "ownership": "Public (Listed)",
    "dealReadiness": "Approachable (Warm Intro)",
    "tagline": "Autonomous AI Endpoint and Cloud Workload Protection (SEC Form 10-K Audited)",
    "executiveSummary": "SentinelOne pioneers autonomous cyberdefense through its Singularity Platform, delivering real-time autonomous response across endpoints, cloud compute containers, and enterprise identity assets with proprietary on-agent behavioral AI models.",
    "investmentThesis": "Acquiring SentinelOne provides immediate category-leading scale in autonomous cybersecurity with $765M ARR and 33% YoY growth. Accelerates our zero-trust platform vision and deepens coverage across 13,000+ enterprise accounts with strong 79% gross margins.",
    "keyCustomers": [
      "Aston Martin",
      "McKesson",
      "Pandora",
      "Electronic Arts",
      "Autodesk"
    ],
    "techStack": [
      "eBPF Kernel Probes",
      "Rust",
      "C++",
      "Go",
      "Kubernetes",
      "AWS",
      "TensorRT"
    ],
    "patentsCount": 38,
    "financials": {
      "arr": 765,
      "revenueLTM": 720,
      "revenueGrowthYoY": 33.1,
      "grossMargin": 79.2,
      "ebitdaLTM": -45,
      "ebitdaMargin": -6.2,
      "fcfLTM": 35,
      "ruleOf40": 26.9,
      "netDollarRetention": 115,
      "cacPaybackMonths": 14.5,
      "ltvCac": 4.8,
      "customerCount": 13100,
      "top3CustomerConcentration": 4.2
    },
    "historicalFinancials": [
      {
        "year": "FY2021",
        "revenue": 204.8,
        "ebitda": -98,
        "grossProfit": 159.7,
        "fcf": -85
      },
      {
        "year": "FY2022",
        "revenue": 422.8,
        "ebitda": -82,
        "grossProfit": 334,
        "fcf": -65
      },
      {
        "year": "FY2023",
        "revenue": 621.2,
        "ebitda": -60,
        "grossProfit": 490.7,
        "fcf": -12
      },
      {
        "year": "FY2024",
        "revenue": 720,
        "ebitda": -45,
        "grossProfit": 570.2,
        "fcf": 35
      },
      {
        "year": "FY2025 (P)",
        "revenue": 940,
        "ebitda": 45,
        "grossProfit": 752,
        "fcf": 95
      }
    ],
    "valuation": {
      "evArrMultiple": 8.9,
      "evEbitdaMultiple": -1,
      "targetEnterpriseValue": 6800,
      "dcfImpliedEv": 6950,
      "precedentTransactionMultiple": 9.5,
      "suggestedOfferRange": {
        "low": 6400,
        "midpoint": 6800,
        "high": 7400
      }
    },
    "strategicFit": {
      "overallScore": 94,
      "techStackSynergy": 95,
      "marketExpansion": 93,
      "culturalCompatibility": 91,
      "talentIPRetention": 96,
      "potentialSynergiesRunRateM": 85
    },
    "synergies": [
      {
        "id": "syn-01-1",
        "type": "Revenue",
        "title": "Enterprise Cross-Sell",
        "annualValueM": 55,
        "timeToRealizeMonths": 12,
        "difficulty": "Medium",
        "description": "Distribute Singularity AI agent across acquirer global Fortune 2000 IT customer accounts."
      },
      {
        "id": "syn-01-2",
        "type": "Cost",
        "title": "Cloud Infrastructure Consolidation",
        "annualValueM": 20,
        "timeToRealizeMonths": 6,
        "difficulty": "Low",
        "description": "Consolidate AWS inference compute and telemetry pipelines onto acquirer master volume discount tier."
      },
      {
        "id": "syn-01-3",
        "type": "Cost",
        "title": "Public Overhead Rationalization",
        "annualValueM": 10,
        "timeToRealizeMonths": 9,
        "difficulty": "Low",
        "description": "Streamline dual public company regulatory, legal, and investor relations costs."
      }
    ],
    "risks": [
      {
        "id": "r-01-1",
        "category": "Valuation Gap",
        "severity": "Medium",
        "title": "Intense Competition from Incumbent Platforms",
        "description": "Direct head-to-head enterprise procurement competition against CrowdStrike Falcon and Microsoft Defender.",
        "mitigation": "Position unique autonomous agent-side mitigation capabilities and multi-cloud independence."
      },
      {
        "id": "r-01-2",
        "category": "Regulatory",
        "severity": "Low",
        "title": "Antitrust HSR Review",
        "description": "Antitrust regulatory review under Hart-Scott-Rodino Act.",
        "mitigation": "Cybersecurity market is highly fragmented with dozens of competing EDR and XDR vendors."
      }
    ],
    "logoColor": "#6366f1",
    "logoAccent": "#818cf8"
  },
  {
    "id": "tgt-02",
    "name": "Palantir Technologies Inc.",
    "codeName": "Project Foundry",
    "ticker": "PLTR",
    "foundedYear": 2003,
    "headcount": 3800,
    "sector": "Enterprise AI",
    "subSector": "Enterprise AI Platforms, Operational Ontology & Defense AI",
    "headquarters": {
      "city": "Denver, CO",
      "country": "United States",
      "region": "North America"
    },
    "ownership": "Public (Listed)",
    "dealReadiness": "Approachable (Warm Intro)",
    "tagline": "Foundational Enterprise AI Platform & Operational Ontology (SEC Form 10-K Audited)",
    "executiveSummary": "Palantir builds software platforms that integrate data, AI models, and operational decision-making. Its Artificial Intelligence Platform (AIP) allows defense and commercial enterprises to operationalize large language models directly into core operational systems.",
    "investmentThesis": "Transformational acquisition establishing undisputed global hegemony in mission-critical enterprise AI and government intelligence. Exceptional $2.87B revenue, 30% growth, 81.5% gross margin, and Rule of 40 score of 57.2%.",
    "keyCustomers": [
      "U.S. Department of Defense",
      "BP",
      "Airbus",
      "Cleveland Clinic",
      "Merck"
    ],
    "techStack": [
      "Java",
      "TypeScript",
      "Foundry Ontology",
      "Apache Spark",
      "Kubernetes",
      "AIP Agents"
    ],
    "patentsCount": 142,
    "financials": {
      "arr": 2870,
      "revenueLTM": 2870,
      "revenueGrowthYoY": 30,
      "grossMargin": 81.5,
      "ebitdaLTM": 780,
      "ebitdaMargin": 27.2,
      "fcfLTM": 980,
      "ruleOf40": 57.2,
      "netDollarRetention": 122,
      "cacPaybackMonths": 9.2,
      "ltvCac": 7.8,
      "customerCount": 620,
      "top3CustomerConcentration": 12.5
    },
    "historicalFinancials": [
      {
        "year": "FY2021",
        "revenue": 1541.9,
        "ebitda": 424,
        "grossProfit": 1264.3,
        "fcf": 334
      },
      {
        "year": "FY2022",
        "revenue": 1906,
        "ebitda": 566,
        "grossProfit": 1515.2,
        "fcf": 203
      },
      {
        "year": "FY2023",
        "revenue": 2225,
        "ebitda": 666,
        "grossProfit": 1793.4,
        "fcf": 731
      },
      {
        "year": "FY2024",
        "revenue": 2870,
        "ebitda": 780,
        "grossProfit": 2339,
        "fcf": 980
      },
      {
        "year": "FY2025 (P)",
        "revenue": 3600,
        "ebitda": 1100,
        "grossProfit": 2970,
        "fcf": 1300
      }
    ],
    "valuation": {
      "evArrMultiple": 50.5,
      "evEbitdaMultiple": 185,
      "targetEnterpriseValue": 145000,
      "dcfImpliedEv": 138000,
      "precedentTransactionMultiple": 48,
      "suggestedOfferRange": {
        "low": 135000,
        "midpoint": 145000,
        "high": 160000
      }
    },
    "strategicFit": {
      "overallScore": 98,
      "techStackSynergy": 97,
      "marketExpansion": 99,
      "culturalCompatibility": 94,
      "talentIPRetention": 98,
      "potentialSynergiesRunRateM": 320
    },
    "synergies": [
      {
        "id": "syn-02-1",
        "type": "Revenue",
        "title": "Commercial Manufacturing Cross-Sell",
        "annualValueM": 220,
        "timeToRealizeMonths": 12,
        "difficulty": "High",
        "description": "Introduce Palantir AIP to acquirer corporate accounts across commercial manufacturing and banking."
      },
      {
        "id": "syn-02-2",
        "type": "Cost",
        "title": "Hyperscale Compute Optimization",
        "annualValueM": 65,
        "timeToRealizeMonths": 6,
        "difficulty": "Medium",
        "description": "Consolidate GPU cluster workloads onto acquirer reserved hyperscale compute capacity."
      },
      {
        "id": "syn-02-3",
        "type": "Cost",
        "title": "G&A Overhead Harmonization",
        "annualValueM": 35,
        "timeToRealizeMonths": 9,
        "difficulty": "Low",
        "description": "Rationalize global administrative overhead, legal teams, and public company reporting."
      }
    ],
    "risks": [
      {
        "id": "r-02-1",
        "category": "Regulatory",
        "severity": "High",
        "title": "DOJ & FTC Antitrust Scrutiny",
        "description": "Transaction scale exceeds $100B, triggering rigorous second-request regulatory review in US and EU.",
        "mitigation": "Structure clean asset carve-outs and commitments to open data interoperability."
      },
      {
        "id": "r-02-2",
        "category": "Key-Man",
        "severity": "Medium",
        "title": "Key AI Research Retention Pool",
        "description": "Special equity retention pool required for top 250 Forward Deployed Software Engineers (FDSE).",
        "mitigation": "Fund multi-year $150M post-closing retention pool tied to AIP milestone deliveries."
      }
    ],
    "logoColor": "#0ea5e9",
    "logoAccent": "#38bdf8"
  },
  {
    "id": "tgt-03",
    "name": "Snowflake Inc.",
    "codeName": "Project Polar",
    "ticker": "SNOW",
    "foundedYear": 2012,
    "headcount": 7200,
    "sector": "DevOps & Cloud Infra",
    "subSector": "Global Data Cloud, Multi-Cloud Data Sharing & AI Vector Engine",
    "headquarters": {
      "city": "Bozeman, MT",
      "country": "United States",
      "region": "North America"
    },
    "ownership": "Public (Listed)",
    "dealReadiness": "Approachable (Warm Intro)",
    "tagline": "Unified Global Data Cloud and AI Engine (SEC Form 10-K Audited)",
    "executiveSummary": "Snowflake delivers the Data Cloud — a global multi-cloud platform that consolidates data warehouses, data lakes, application development, and AI models into a unified query engine across AWS, Azure, and Google Cloud.",
    "investmentThesis": "Unlocks critical data persistence layer for enterprise generative AI and analytics. Generates $3.45B in annual revenue with industry-defining 127% Net Revenue Retention and $810M in annual free cash flow.",
    "keyCustomers": [
      "Capital One",
      "DoorDash",
      "Kraft Heinz",
      "BlackRock",
      "Sainsbury’s"
    ],
    "techStack": [
      "C++",
      "Rust",
      "FoundationDB",
      "AWS",
      "Azure",
      "GCP",
      "Cortex AI"
    ],
    "patentsCount": 88,
    "financials": {
      "arr": 3450,
      "revenueLTM": 3450,
      "revenueGrowthYoY": 28.8,
      "grossMargin": 74,
      "ebitdaLTM": 210,
      "ebitdaMargin": 6.1,
      "fcfLTM": 810,
      "ruleOf40": 34.9,
      "netDollarRetention": 127,
      "cacPaybackMonths": 16,
      "ltvCac": 5.2,
      "customerCount": 10600,
      "top3CustomerConcentration": 3.8
    },
    "historicalFinancials": [
      {
        "year": "FY2021",
        "revenue": 592,
        "ebitda": -85,
        "grossProfit": 384.8,
        "fcf": -86
      },
      {
        "year": "FY2022",
        "revenue": 1219.3,
        "ebitda": 106,
        "grossProfit": 841.3,
        "fcf": 150
      },
      {
        "year": "FY2023",
        "revenue": 2065.7,
        "ebitda": 145,
        "grossProfit": 1476.9,
        "fcf": 496
      },
      {
        "year": "FY2024",
        "revenue": 3450,
        "ebitda": 210,
        "grossProfit": 2553,
        "fcf": 810
      },
      {
        "year": "FY2025 (P)",
        "revenue": 4350,
        "ebitda": 480,
        "grossProfit": 3262.5,
        "fcf": 1100
      }
    ],
    "valuation": {
      "evArrMultiple": 13.9,
      "evEbitdaMultiple": 228,
      "targetEnterpriseValue": 48000,
      "dcfImpliedEv": 46500,
      "precedentTransactionMultiple": 14.5,
      "suggestedOfferRange": {
        "low": 45000,
        "midpoint": 48000,
        "high": 52000
      }
    },
    "strategicFit": {
      "overallScore": 95,
      "techStackSynergy": 96,
      "marketExpansion": 96,
      "culturalCompatibility": 92,
      "talentIPRetention": 95,
      "potentialSynergiesRunRateM": 180
    },
    "synergies": [
      {
        "id": "syn-03-1",
        "type": "Revenue",
        "title": "Cortex AI Cross-Sell",
        "annualValueM": 110,
        "timeToRealizeMonths": 12,
        "difficulty": "Medium",
        "description": "Cross-sell Snowflake Cortex AI models to acquirer existing enterprise customer base."
      },
      {
        "id": "syn-03-2",
        "type": "Cost",
        "title": "Unified Cloud EDP Discounts",
        "annualValueM": 45,
        "timeToRealizeMonths": 6,
        "difficulty": "Low",
        "description": "Negotiate unified enterprise EDP cloud commits across AWS and Microsoft Azure."
      },
      {
        "id": "syn-03-3",
        "type": "Cost",
        "title": "Real Estate & G&A Consolidation",
        "annualValueM": 25,
        "timeToRealizeMonths": 9,
        "difficulty": "Low",
        "description": "Harmonize global administrative functions and real estate footprints."
      }
    ],
    "risks": [
      {
        "id": "r-03-1",
        "category": "Valuation Gap",
        "severity": "Medium",
        "title": "Databricks Lakehouse Competition",
        "description": "Vigorous competition against Databricks in open-format Iceberg lakehouse architectures.",
        "mitigation": "Deepen native Apache Iceberg support and Cortex generative AI features."
      }
    ],
    "logoColor": "#38bdf8",
    "logoAccent": "#7dd3fc"
  },
  {
    "id": "tgt-04",
    "name": "CrowdStrike Holdings, Inc.",
    "codeName": "Project Falcon",
    "ticker": "CRWD",
    "foundedYear": 2011,
    "headcount": 7900,
    "sector": "Cybersecurity",
    "subSector": "AI-Native Endpoint, Cloud Workload & Identity Threat Protection (Falcon)",
    "headquarters": {
      "city": "Austin, TX",
      "country": "United States",
      "region": "North America"
    },
    "ownership": "Public (Listed)",
    "dealReadiness": "Approachable (Warm Intro)",
    "tagline": "AI-Native Cloud Workload, Identity and Endpoint Security (SEC Form 10-K Audited)",
    "executiveSummary": "CrowdStrike provides the cloud-native Falcon platform, analyzing trillions of endpoint events daily via the Threat Graph to prevent breaches across corporate endpoints, cloud workloads, identity, and security operations.",
    "investmentThesis": "The gold standard of enterprise cybersecurity. Delivers massive $3.95B revenue, 31.2% growth, 75.3% gross margin, and generates over $1.02B in annual free cash flow across 29,800 global enterprise customers.",
    "keyCustomers": [
      "Goldman Sachs",
      "Target",
      "Salesforce",
      "ADP",
      "Mercedes-AMG"
    ],
    "techStack": [
      "C++",
      "Rust",
      "Kernel Drivers",
      "Graph DB",
      "AWS Cloud",
      "Threat Graph AI"
    ],
    "patentsCount": 165,
    "financials": {
      "arr": 3950,
      "revenueLTM": 3950,
      "revenueGrowthYoY": 31.2,
      "grossMargin": 75.3,
      "ebitdaLTM": 460,
      "ebitdaMargin": 11.6,
      "fcfLTM": 1020,
      "ruleOf40": 42.8,
      "netDollarRetention": 119,
      "cacPaybackMonths": 12,
      "ltvCac": 6.4,
      "customerCount": 29800,
      "top3CustomerConcentration": 2.5
    },
    "historicalFinancials": [
      {
        "year": "FY2021",
        "revenue": 874.4,
        "ebitda": 86.9,
        "grossProfit": 647,
        "fcf": 292.9
      },
      {
        "year": "FY2022",
        "revenue": 1451.5,
        "ebitda": 205,
        "grossProfit": 1088.6,
        "fcf": 441.8
      },
      {
        "year": "FY2023",
        "revenue": 2241,
        "ebitda": 355,
        "grossProfit": 1680.7,
        "fcf": 673.8
      },
      {
        "year": "FY2024",
        "revenue": 3056,
        "ebitda": 420,
        "grossProfit": 2292,
        "fcf": 938
      },
      {
        "year": "FY2025",
        "revenue": 3950,
        "ebitda": 460,
        "grossProfit": 2974.3,
        "fcf": 1020
      }
    ],
    "valuation": {
      "evArrMultiple": 20.9,
      "evEbitdaMultiple": 179,
      "targetEnterpriseValue": 82500,
      "dcfImpliedEv": 79000,
      "precedentTransactionMultiple": 22,
      "suggestedOfferRange": {
        "low": 78000,
        "midpoint": 82500,
        "high": 88000
      }
    },
    "strategicFit": {
      "overallScore": 97,
      "techStackSynergy": 98,
      "marketExpansion": 97,
      "culturalCompatibility": 94,
      "talentIPRetention": 98,
      "potentialSynergiesRunRateM": 260
    },
    "synergies": [
      {
        "id": "syn-04-1",
        "type": "Revenue",
        "title": "Falcon Core Security Cross-Sell",
        "annualValueM": 175,
        "timeToRealizeMonths": 12,
        "difficulty": "Medium",
        "description": "Cross-sell Falcon platform into acquirer 1,400 Tier-1 enterprise cybersecurity accounts."
      },
      {
        "id": "syn-04-2",
        "type": "Cost",
        "title": "Multi-Region Ingestion Optimization",
        "annualValueM": 55,
        "timeToRealizeMonths": 6,
        "difficulty": "Low",
        "description": "Harmonize multi-region telemetry ingestion on reserved cloud infrastructure."
      },
      {
        "id": "syn-04-3",
        "type": "Cost",
        "title": "Corporate Administrative Synergy",
        "annualValueM": 30,
        "timeToRealizeMonths": 9,
        "difficulty": "Low",
        "description": "Consolidate duplicate global administrative functions."
      }
    ],
    "risks": [
      {
        "id": "r-04-1",
        "category": "Tech Debt",
        "severity": "Medium",
        "title": "Kernel-Level Update Quality Control",
        "description": "Rigorous architectural testing required for single-pane Falcon sensor kernel modules.",
        "mitigation": "Implement staged ring deployment architecture and enhanced eBPF user-space sandboxing."
      }
    ],
    "logoColor": "#ef4444",
    "logoAccent": "#f87171"
  },
  {
    "id": "tgt-05",
    "name": "Datadog, Inc.",
    "codeName": "Project Radar",
    "ticker": "DDOG",
    "foundedYear": 2010,
    "headcount": 5600,
    "sector": "DevOps & Cloud Infra",
    "subSector": "Cloud Infrastructure Observability, Security Monitoring & APM",
    "headquarters": {
      "city": "New York, NY",
      "country": "United States",
      "region": "North America"
    },
    "ownership": "Public (Listed)",
    "dealReadiness": "Approachable (Warm Intro)",
    "tagline": "Unified Cloud Monitoring and APM Security Platform (SEC Form 10-K Audited)",
    "executiveSummary": "Datadog is the monitoring and security platform for cloud applications. It brings together infrastructure monitoring, application performance monitoring (APM), log management, real-time user monitoring, and cloud security into a unified pane.",
    "investmentThesis": "The de facto observability backbone for modern cloud computing. Boasts $2.68B in revenue, 81.4% gross margin, $690M in free cash flow, and over 28,700 enterprise customers with rock-solid retention.",
    "keyCustomers": [
      "Samsung",
      "Peloton",
      "Deloitte",
      "Siemens",
      "Whole Foods"
    ],
    "techStack": [
      "Go",
      "Python",
      "Kafka",
      "Cassandra",
      "Kubernetes",
      "ClickHouse"
    ],
    "patentsCount": 52,
    "financials": {
      "arr": 2680,
      "revenueLTM": 2680,
      "revenueGrowthYoY": 26.2,
      "grossMargin": 81.4,
      "ebitdaLTM": 420,
      "ebitdaMargin": 15.7,
      "fcfLTM": 690,
      "ruleOf40": 41.9,
      "netDollarRetention": 115,
      "cacPaybackMonths": 11.5,
      "ltvCac": 6.8,
      "customerCount": 28700,
      "top3CustomerConcentration": 2.1
    },
    "historicalFinancials": [
      {
        "year": "FY2021",
        "revenue": 1028.8,
        "ebitda": 172,
        "grossProfit": 812.8,
        "fcf": 251
      },
      {
        "year": "FY2022",
        "revenue": 1675.1,
        "ebitda": 252,
        "grossProfit": 1331.7,
        "fcf": 354
      },
      {
        "year": "FY2023",
        "revenue": 2128,
        "ebitda": 345,
        "grossProfit": 1717.3,
        "fcf": 597
      },
      {
        "year": "FY2024",
        "revenue": 2680,
        "ebitda": 420,
        "grossProfit": 2181.5,
        "fcf": 690
      },
      {
        "year": "FY2025 (P)",
        "revenue": 3300,
        "ebitda": 580,
        "grossProfit": 2706,
        "fcf": 880
      }
    ],
    "valuation": {
      "evArrMultiple": 15.7,
      "evEbitdaMultiple": 100,
      "targetEnterpriseValue": 42000,
      "dcfImpliedEv": 40500,
      "precedentTransactionMultiple": 16.5,
      "suggestedOfferRange": {
        "low": 39000,
        "midpoint": 42000,
        "high": 45000
      }
    },
    "strategicFit": {
      "overallScore": 93,
      "techStackSynergy": 94,
      "marketExpansion": 93,
      "culturalCompatibility": 91,
      "talentIPRetention": 95,
      "potentialSynergiesRunRateM": 140
    },
    "synergies": [
      {
        "id": "syn-05-1",
        "type": "Revenue",
        "title": "Enterprise APM Suite Bundling",
        "annualValueM": 90,
        "timeToRealizeMonths": 12,
        "difficulty": "Medium",
        "description": "Bundle Datadog APM modules into acquirer core cloud enterprise accounts."
      },
      {
        "id": "syn-05-2",
        "type": "Cost",
        "title": "Time-Series DB Consolidation",
        "annualValueM": 35,
        "timeToRealizeMonths": 6,
        "difficulty": "Low",
        "description": "Consolidate petabyte-scale time-series metric databases."
      },
      {
        "id": "syn-05-3",
        "type": "Cost",
        "title": "Public Overhead Elimination",
        "annualValueM": 15,
        "timeToRealizeMonths": 9,
        "difficulty": "Low",
        "description": "Streamline dual public company costs."
      }
    ],
    "risks": [
      {
        "id": "r-05-1",
        "category": "Customer Concentration",
        "severity": "Low",
        "title": "Cloud Cost Optimization Headwinds",
        "description": "Enterprise clients selectively managing high-volume log ingestion costs.",
        "mitigation": "Promote Flex Logs indexing tier and automated cold-storage archiving."
      }
    ],
    "logoColor": "#8b5cf6",
    "logoAccent": "#a78bfa"
  },
  {
    "id": "tgt-06",
    "name": "Cloudflare, Inc.",
    "codeName": "Project Warp",
    "ticker": "NET",
    "foundedYear": 2009,
    "headcount": 3600,
    "sector": "Cybersecurity",
    "subSector": "Global Edge Network, Workers Serverless Compute & Zero Trust SASE",
    "headquarters": {
      "city": "San Francisco, CA",
      "country": "United States",
      "region": "North America"
    },
    "ownership": "Public (Listed)",
    "dealReadiness": "Approachable (Warm Intro)",
    "tagline": "Global Edge Network and Zero Trust Connectivity Cloud (SEC Form 10-K Audited)",
    "executiveSummary": "Cloudflare operates a global network spanning over 330 cities worldwide. It delivers security, DDoS mitigation, and serverless edge compute (Cloudflare Workers) that accelerates and protects Internet applications.",
    "investmentThesis": "Captures the Internet edge infrastructure. $1.67B in revenue, 28% growth, 77.2% gross margin, with over 210,000 paying accounts worldwide and immense developer platform lock-in.",
    "keyCustomers": [
      "Shopify",
      "L’Oréal",
      "Mars",
      "Garmin",
      "Broadcom"
    ],
    "techStack": [
      "Rust",
      "Go",
      "NGINX",
      "V8 Workers",
      "Linux Kernel",
      "Anycast BGP"
    ],
    "patentsCount": 94,
    "financials": {
      "arr": 1670,
      "revenueLTM": 1670,
      "revenueGrowthYoY": 28,
      "grossMargin": 77.2,
      "ebitdaLTM": 180,
      "ebitdaMargin": 10.8,
      "fcfLTM": 230,
      "ruleOf40": 38.8,
      "netDollarRetention": 113,
      "cacPaybackMonths": 15,
      "ltvCac": 5.5,
      "customerCount": 210000,
      "top3CustomerConcentration": 1.8
    },
    "historicalFinancials": [
      {
        "year": "FY2021",
        "revenue": 656.4,
        "ebitda": -34,
        "grossProfit": 506.7,
        "fcf": -43
      },
      {
        "year": "FY2022",
        "revenue": 975.2,
        "ebitda": 42,
        "grossProfit": 746,
        "fcf": 39
      },
      {
        "year": "FY2023",
        "revenue": 1296.7,
        "ebitda": 112,
        "grossProfit": 993.3,
        "fcf": 120
      },
      {
        "year": "FY2024",
        "revenue": 1670,
        "ebitda": 180,
        "grossProfit": 1289.2,
        "fcf": 230
      },
      {
        "year": "FY2025 (P)",
        "revenue": 2120,
        "ebitda": 280,
        "grossProfit": 1653.6,
        "fcf": 350
      }
    ],
    "valuation": {
      "evArrMultiple": 21,
      "evEbitdaMultiple": 194,
      "targetEnterpriseValue": 35000,
      "dcfImpliedEv": 33500,
      "precedentTransactionMultiple": 21.5,
      "suggestedOfferRange": {
        "low": 32500,
        "midpoint": 35000,
        "high": 38000
      }
    },
    "strategicFit": {
      "overallScore": 94,
      "techStackSynergy": 95,
      "marketExpansion": 96,
      "culturalCompatibility": 91,
      "talentIPRetention": 95,
      "potentialSynergiesRunRateM": 160
    },
    "synergies": [
      {
        "id": "syn-06-1",
        "type": "Revenue",
        "title": "Zero Trust & Magic WAN Expansion",
        "annualValueM": 105,
        "timeToRealizeMonths": 12,
        "difficulty": "Medium",
        "description": "Sell Cloudflare Zero Trust and Magic WAN across acquirer global client base."
      },
      {
        "id": "syn-06-2",
        "type": "Cost",
        "title": "Private Transit Routing Savings",
        "annualValueM": 38,
        "timeToRealizeMonths": 6,
        "difficulty": "Low",
        "description": "Route all acquirer web application traffic over Cloudflare private network."
      },
      {
        "id": "syn-06-3",
        "type": "Cost",
        "title": "Public Filing Elimination",
        "annualValueM": 17,
        "timeToRealizeMonths": 9,
        "difficulty": "Low",
        "description": "Consolidate public company listing and audit expenses."
      }
    ],
    "risks": [
      {
        "id": "r-06-1",
        "category": "Regulatory",
        "severity": "Medium",
        "title": "Global Telecommunications Compliance",
        "description": "Operation of network nodes across 100+ countries requires multi-jurisdictional compliance.",
        "mitigation": "Maintain robust localized data sovereignty and regional routing controls."
      }
    ],
    "logoColor": "#f97316",
    "logoAccent": "#fb923c"
  },
  {
    "id": "tgt-07",
    "name": "GitLab Inc.",
    "codeName": "Project Pipeline",
    "ticker": "GTLB",
    "foundedYear": 2014,
    "headcount": 2200,
    "sector": "DevOps & Cloud Infra",
    "subSector": "Enterprise DevSecOps Platform & AI-Powered Software Delivery",
    "headquarters": {
      "city": "San Francisco, CA",
      "country": "United States",
      "region": "North America"
    },
    "ownership": "Public (Listed)",
    "dealReadiness": "Approachable (Warm Intro)",
    "tagline": "The Comprehensive AI-Powered DevSecOps Platform (SEC Form 10-K Audited)",
    "executiveSummary": "GitLab delivers a single application that covers the entire software development lifecycle (SDLC) — from project planning and source code management to CI/CD, security scanning, and cloud deployment.",
    "investmentThesis": "Dominant platform in modern software development. Exceptional $730M in revenue, 31% growth, industry-leading 89.5% gross margin, and 126% Net Dollar Retention across 9,200 large enterprise customers.",
    "keyCustomers": [
      "Nvidia",
      "Siemens",
      "T-Mobile",
      "Goldman Sachs",
      "UBS"
    ],
    "techStack": [
      "Ruby on Rails",
      "Go",
      "Vue.js",
      "PostgreSQL",
      "Redis",
      "Kubernetes",
      "GitLab Duo AI"
    ],
    "patentsCount": 22,
    "financials": {
      "arr": 730,
      "revenueLTM": 730,
      "revenueGrowthYoY": 31,
      "grossMargin": 89.5,
      "ebitdaLTM": 25,
      "ebitdaMargin": 3.4,
      "fcfLTM": 110,
      "ruleOf40": 34.4,
      "netDollarRetention": 126,
      "cacPaybackMonths": 14,
      "ltvCac": 5.8,
      "customerCount": 9200,
      "top3CustomerConcentration": 3.5
    },
    "historicalFinancials": [
      {
        "year": "FY2021",
        "revenue": 152.2,
        "ebitda": -75,
        "grossProfit": 132.4,
        "fcf": -72
      },
      {
        "year": "FY2022",
        "revenue": 252.7,
        "ebitda": -48,
        "grossProfit": 222.4,
        "fcf": -51
      },
      {
        "year": "FY2023",
        "revenue": 424.3,
        "ebitda": -18,
        "grossProfit": 377.6,
        "fcf": -25
      },
      {
        "year": "FY2024",
        "revenue": 580,
        "ebitda": 8,
        "grossProfit": 516.2,
        "fcf": 35
      },
      {
        "year": "FY2025",
        "revenue": 730,
        "ebitda": 25,
        "grossProfit": 653.3,
        "fcf": 110
      }
    ],
    "valuation": {
      "evArrMultiple": 12.6,
      "evEbitdaMultiple": 368,
      "targetEnterpriseValue": 9200,
      "dcfImpliedEv": 9450,
      "precedentTransactionMultiple": 13.5,
      "suggestedOfferRange": {
        "low": 8700,
        "midpoint": 9200,
        "high": 10000
      }
    },
    "strategicFit": {
      "overallScore": 95,
      "techStackSynergy": 96,
      "marketExpansion": 94,
      "culturalCompatibility": 92,
      "talentIPRetention": 95,
      "potentialSynergiesRunRateM": 75
    },
    "synergies": [
      {
        "id": "syn-07-1",
        "type": "Revenue",
        "title": "GitLab Ultimate Engineering Adoption",
        "annualValueM": 48,
        "timeToRealizeMonths": 12,
        "difficulty": "Medium",
        "description": "Bundle GitLab Ultimate security scanning into acquirer enterprise engineering orgs."
      },
      {
        "id": "syn-07-2",
        "type": "Cost",
        "title": "Shared Runner Cluster Migration",
        "annualValueM": 18,
        "timeToRealizeMonths": 6,
        "difficulty": "Low",
        "description": "Migrate GitLab shared SaaS runners to acquirer reserved high-throughput cluster."
      },
      {
        "id": "syn-07-3",
        "type": "Cost",
        "title": "Corporate Compliance Consolidation",
        "annualValueM": 9,
        "timeToRealizeMonths": 9,
        "difficulty": "Low",
        "description": "Eliminate redundant public corporate listing and compliance overhead."
      }
    ],
    "risks": [
      {
        "id": "r-07-1",
        "category": "Valuation Gap",
        "severity": "Medium",
        "title": "Microsoft GitHub Enterprise Competition",
        "description": "Intense competition from GitHub Copilot and Microsoft Azure DevOps bundles.",
        "mitigation": "Emphasize multi-cloud neutrality and dedicated self-managed air-gapped compliance."
      }
    ],
    "logoColor": "#f43f5e",
    "logoAccent": "#fb7185"
  },
  {
    "id": "tgt-08",
    "name": "Elastic N.V.",
    "codeName": "Project Lucene",
    "ticker": "ESTC",
    "foundedYear": 2012,
    "headcount": 3200,
    "sector": "Enterprise AI",
    "subSector": "Search AI, Real-Time Vector Analytics & Unified SIEM Engine",
    "headquarters": {
      "city": "New York, NY",
      "country": "United States",
      "region": "North America"
    },
    "ownership": "Public (Listed)",
    "dealReadiness": "Approachable (Warm Intro)",
    "tagline": "Search AI Platform for Real-Time Vector & Log Analytics (SEC Form 10-K Audited)",
    "executiveSummary": "Elastic is the leading platform for search-powered AI solutions. Its search engine powers vector similarity search, generative AI retrieval augmented generation (RAG), and unified log observability for global enterprises.",
    "investmentThesis": "The foundational retrieval and vector search engine of enterprise generative AI. Generates $1.38B in revenue with 76.5% gross margin, $165M in free cash flow, and 21,000 customers worldwide.",
    "keyCustomers": [
      "Cisco",
      "Netflix",
      "eBay",
      "Microsoft",
      "Pfizer"
    ],
    "techStack": [
      "Java",
      "Lucene Core",
      "Vector Search",
      "Kibana",
      "Logstash",
      "RAG Agents"
    ],
    "patentsCount": 44,
    "financials": {
      "arr": 1380,
      "revenueLTM": 1380,
      "revenueGrowthYoY": 18.2,
      "grossMargin": 76.5,
      "ebitdaLTM": 150,
      "ebitdaMargin": 10.9,
      "fcfLTM": 165,
      "ruleOf40": 29.1,
      "netDollarRetention": 112,
      "cacPaybackMonths": 15.5,
      "ltvCac": 5.1,
      "customerCount": 21000,
      "top3CustomerConcentration": 2.8
    },
    "historicalFinancials": [
      {
        "year": "FY2021",
        "revenue": 608.5,
        "ebitda": 42,
        "grossProfit": 462.5,
        "fcf": 22
      },
      {
        "year": "FY2022",
        "revenue": 862.4,
        "ebitda": 78,
        "grossProfit": 655.4,
        "fcf": 35
      },
      {
        "year": "FY2023",
        "revenue": 1069,
        "ebitda": 115,
        "grossProfit": 812.4,
        "fcf": 92
      },
      {
        "year": "FY2024",
        "revenue": 1267,
        "ebitda": 135,
        "grossProfit": 969.2,
        "fcf": 130
      },
      {
        "year": "FY2025",
        "revenue": 1380,
        "ebitda": 150,
        "grossProfit": 1055.7,
        "fcf": 165
      }
    ],
    "valuation": {
      "evArrMultiple": 7.1,
      "evEbitdaMultiple": 65,
      "targetEnterpriseValue": 9800,
      "dcfImpliedEv": 10200,
      "precedentTransactionMultiple": 8,
      "suggestedOfferRange": {
        "low": 9200,
        "midpoint": 9800,
        "high": 10600
      }
    },
    "strategicFit": {
      "overallScore": 92,
      "techStackSynergy": 94,
      "marketExpansion": 91,
      "culturalCompatibility": 90,
      "talentIPRetention": 93,
      "potentialSynergiesRunRateM": 70
    },
    "synergies": [
      {
        "id": "syn-08-1",
        "type": "Revenue",
        "title": "Vector Search Stack Rollout",
        "annualValueM": 45,
        "timeToRealizeMonths": 12,
        "difficulty": "Medium",
        "description": "Deploy Elastic Vector Database and Search AI in acquirer core enterprise software stack."
      },
      {
        "id": "syn-08-2",
        "type": "Cost",
        "title": "Cluster Hosting Optimization",
        "annualValueM": 16,
        "timeToRealizeMonths": 6,
        "difficulty": "Low",
        "description": "Consolidate distributed cluster hosting costs."
      },
      {
        "id": "syn-08-3",
        "type": "Cost",
        "title": "Dual-Domicile Overhead Streamlining",
        "annualValueM": 9,
        "timeToRealizeMonths": 9,
        "difficulty": "Low",
        "description": "Streamline dual-domicile Dutch/US corporate overhead."
      }
    ],
    "risks": [
      {
        "id": "r-08-1",
        "category": "Tech Debt",
        "severity": "Low",
        "title": "Open-Source Fork Dynamics",
        "description": "Managing OpenSearch competitive alternatives in the market.",
        "mitigation": "Relicensed under AGPL/ELv2, maintaining superior proprietary vector search enhancements."
      }
    ],
    "logoColor": "#eab308",
    "logoAccent": "#fde047"
  },
  {
    "id": "tgt-09",
    "name": "Okta, Inc.",
    "codeName": "Project Identity",
    "ticker": "OKTA",
    "foundedYear": 2009,
    "headcount": 5800,
    "sector": "Cybersecurity",
    "subSector": "Enterprise Cloud Identity Management, Single Sign-On (SSO) & Customer IAM (Auth0)",
    "headquarters": {
      "city": "San Francisco, CA",
      "country": "United States",
      "region": "North America"
    },
    "ownership": "Public (Listed)",
    "dealReadiness": "Approachable (Warm Intro)",
    "tagline": "Independent Identity Operating System for the Enterprise (SEC Form 10-K Audited)",
    "executiveSummary": "Okta provides cloud identity solutions for both enterprise workforces (Single Sign-On, Multi-Factor Authentication, Lifecycle Management) and customer applications through its Auth0 developer platform.",
    "investmentThesis": "Essential identity infrastructure. Generates $2.61B in revenue, 79.4% gross margin, $570M in free cash flow, with unmatched market penetration across 19,300 organizations worldwide.",
    "keyCustomers": [
      "FedEx",
      "Major League Baseball",
      "JetBlue",
      "Nordstrom",
      "Western Union"
    ],
    "techStack": [
      "Java",
      "React",
      "OIDC/SAML",
      "Redis",
      "AWS KMS",
      "Zero Trust Architecture"
    ],
    "patentsCount": 68,
    "financials": {
      "arr": 2610,
      "revenueLTM": 2610,
      "revenueGrowthYoY": 14.5,
      "grossMargin": 79.4,
      "ebitdaLTM": 340,
      "ebitdaMargin": 13,
      "fcfLTM": 570,
      "ruleOf40": 27.5,
      "netDollarRetention": 111,
      "cacPaybackMonths": 16,
      "ltvCac": 5.2,
      "customerCount": 19300,
      "top3CustomerConcentration": 1.9
    },
    "historicalFinancials": [
      {
        "year": "FY2021",
        "revenue": 838,
        "ebitda": 45,
        "grossProfit": 620.1,
        "fcf": 111
      },
      {
        "year": "FY2022",
        "revenue": 1300.2,
        "ebitda": 85,
        "grossProfit": 962.1,
        "fcf": 87
      },
      {
        "year": "FY2023",
        "revenue": 1858,
        "ebitda": 145,
        "grossProfit": 1374.9,
        "fcf": 65
      },
      {
        "year": "FY2024",
        "revenue": 2263,
        "ebitda": 280,
        "grossProfit": 1787.8,
        "fcf": 490
      },
      {
        "year": "FY2025",
        "revenue": 2610,
        "ebitda": 340,
        "grossProfit": 2072.3,
        "fcf": 570
      }
    ],
    "valuation": {
      "evArrMultiple": 5.6,
      "evEbitdaMultiple": 42.6,
      "targetEnterpriseValue": 14500,
      "dcfImpliedEv": 14800,
      "precedentTransactionMultiple": 6.5,
      "suggestedOfferRange": {
        "low": 13800,
        "midpoint": 14500,
        "high": 15600
      }
    },
    "strategicFit": {
      "overallScore": 91,
      "techStackSynergy": 92,
      "marketExpansion": 93,
      "culturalCompatibility": 89,
      "talentIPRetention": 91,
      "potentialSynergiesRunRateM": 95
    },
    "synergies": [
      {
        "id": "syn-09-1",
        "type": "Revenue",
        "title": "Identity Governance (OIG) Cross-Sell",
        "annualValueM": 60,
        "timeToRealizeMonths": 12,
        "difficulty": "Medium",
        "description": "Deploy Okta Identity Governance (OIG) into acquirer core corporate IT portfolio."
      },
      {
        "id": "syn-09-2",
        "type": "Cost",
        "title": "KMS & Token Verification Cluster Savings",
        "annualValueM": 22,
        "timeToRealizeMonths": 6,
        "difficulty": "Low",
        "description": "Consolidate AWS KMS and auth token session verification clusters."
      },
      {
        "id": "syn-09-3",
        "type": "Cost",
        "title": "Corporate Administrative Harmonization",
        "annualValueM": 13,
        "timeToRealizeMonths": 9,
        "difficulty": "Low",
        "description": "Harmonize public company administrative and marketing operations."
      }
    ],
    "risks": [
      {
        "id": "r-09-1",
        "category": "Valuation Gap",
        "severity": "Medium",
        "title": "Microsoft Entra ID Bundling Pressure",
        "description": "Microsoft aggressively bundling Entra ID with Microsoft 365 E5 enterprise license tiers.",
        "mitigation": "Lead with cross-platform identity neutrality and best-of-breed developer Auth0 APIs."
      }
    ],
    "logoColor": "#2563eb",
    "logoAccent": "#60a5fa"
  },
  {
    "id": "tgt-10",
    "name": "Zscaler, Inc.",
    "codeName": "Project Perimeter",
    "ticker": "ZS",
    "foundedYear": 2007,
    "headcount": 6700,
    "sector": "Cybersecurity",
    "subSector": "Zero Trust Exchange, Cloud Security Service Edge (SSE) & SASE Architecture",
    "headquarters": {
      "city": "San Jose, CA",
      "country": "United States",
      "region": "North America"
    },
    "ownership": "Public (Listed)",
    "dealReadiness": "Approachable (Warm Intro)",
    "tagline": "Zero Trust Cloud Architecture and Secure Service Edge (SEC Form 10-K Audited)",
    "executiveSummary": "Zscaler operates the world’s largest security cloud, processing over 400 billion daily transactions. Its Zero Trust Exchange securely connects users, applications, and devices over any network without placing them on the corporate network.",
    "investmentThesis": "Global pioneer of Secure Access Service Edge (SASE). Generates $2.17B in revenue with 24.1% growth, 80.1% gross margin, and $480M in free cash flow, protecting 7,700 enterprise organizations.",
    "keyCustomers": [
      "United Airlines",
      "Siemens",
      "Fannie Mae",
      "AutoZone",
      "Sandvik"
    ],
    "techStack": [
      "C",
      "Linux Kernel",
      "Zero Trust Architecture",
      "Distributed Proxies",
      "SSE/SASE"
    ],
    "patentsCount": 112,
    "financials": {
      "arr": 2170,
      "revenueLTM": 2170,
      "revenueGrowthYoY": 24.1,
      "grossMargin": 80.1,
      "ebitdaLTM": 290,
      "ebitdaMargin": 13.4,
      "fcfLTM": 480,
      "ruleOf40": 37.5,
      "netDollarRetention": 116,
      "cacPaybackMonths": 14.5,
      "ltvCac": 6.1,
      "customerCount": 7700,
      "top3CustomerConcentration": 2.3
    },
    "historicalFinancials": [
      {
        "year": "FY2021",
        "revenue": 673.1,
        "ebitda": 78,
        "grossProfit": 539.1,
        "fcf": 146
      },
      {
        "year": "FY2022",
        "revenue": 1090.9,
        "ebitda": 142,
        "grossProfit": 873.8,
        "fcf": 231
      },
      {
        "year": "FY2023",
        "revenue": 1617,
        "ebitda": 215,
        "grossProfit": 1295.2,
        "fcf": 334
      },
      {
        "year": "FY2024",
        "revenue": 2170,
        "ebitda": 290,
        "grossProfit": 1738.2,
        "fcf": 480
      },
      {
        "year": "FY2025 (P)",
        "revenue": 2680,
        "ebitda": 410,
        "grossProfit": 2170.8,
        "fcf": 650
      }
    ],
    "valuation": {
      "evArrMultiple": 12.9,
      "evEbitdaMultiple": 96.5,
      "targetEnterpriseValue": 28000,
      "dcfImpliedEv": 27000,
      "precedentTransactionMultiple": 13.5,
      "suggestedOfferRange": {
        "low": 26000,
        "midpoint": 28000,
        "high": 30500
      }
    },
    "strategicFit": {
      "overallScore": 94,
      "techStackSynergy": 95,
      "marketExpansion": 95,
      "culturalCompatibility": 91,
      "talentIPRetention": 94,
      "potentialSynergiesRunRateM": 125
    },
    "synergies": [
      {
        "id": "syn-10-1",
        "type": "Revenue",
        "title": "Zero Trust Private Access Expansion",
        "annualValueM": 80,
        "timeToRealizeMonths": 12,
        "difficulty": "Medium",
        "description": "Deploy Zscaler Private Access (ZPA) across acquirer enterprise customers."
      },
      {
        "id": "syn-10-2",
        "type": "Cost",
        "title": "Global Transit Bandwidth Savings",
        "annualValueM": 30,
        "timeToRealizeMonths": 6,
        "difficulty": "Low",
        "description": "Optimize global transit bandwidth and colocation contracts."
      },
      {
        "id": "syn-10-3",
        "type": "Cost",
        "title": "Administrative Consolidation",
        "annualValueM": 15,
        "timeToRealizeMonths": 9,
        "difficulty": "Low",
        "description": "Eliminate duplicate public company administrative functions."
      }
    ],
    "risks": [
      {
        "id": "r-10-1",
        "category": "Valuation Gap",
        "severity": "Medium",
        "title": "Palo Alto Networks Prisma SASE Competition",
        "description": "Single-vendor SASE competition against Palo Alto Networks Strata and Prisma.",
        "mitigation": "Leverage pure-cloud 100% proxy multi-tenant scale advantages."
      }
    ],
    "logoColor": "#0284c7",
    "logoAccent": "#38bdf8"
  },
  {
    "id": "tgt-11",
    "name": "Infosys Limited",
    "codeName": "Project Topaz",
    "ticker": "INFY",
    "foundedYear": 1981,
    "headcount": 317000,
    "sector": "Enterprise AI",
    "subSector": "Global Digital Transformation, Generative AI Platforms (Topaz) & Cloud Infra",
    "headquarters": {
      "city": "Bengaluru, Karnataka",
      "country": "India",
      "region": "APAC"
    },
    "ownership": "Public (Listed)",
    "dealReadiness": "Approachable (Warm Intro)",
    "tagline": "Next-Generation Digital Services and Generative AI (SEC Form 20-F / NSE Audited)",
    "executiveSummary": "Infosys is a global leader in next-generation digital services, cloud transformation (Cobalt), and generative AI platforms (Topaz). Listed on both NSE India and NYSE, it enables enterprise clients across 56 countries to navigate digital transformation.",
    "investmentThesis": "Global delivery powerhouse with $18.7B in annual revenue, operating profit of $4.2B (22.5% margin), and $3.1B in annual free cash flow. Provides immediate global deployment capability for any enterprise software portfolio.",
    "keyCustomers": [
      "Daimler",
      "Vanguard",
      "British Telecom",
      "Rio Tinto",
      "HSBC"
    ],
    "techStack": [
      "Topaz Generative AI",
      "Cobalt Cloud",
      "Java",
      "Python",
      "SAP HANA",
      "AWS/Azure"
    ],
    "patentsCount": 110,
    "financials": {
      "arr": 18700,
      "revenueLTM": 18700,
      "revenueGrowthYoY": 5.8,
      "grossMargin": 30.5,
      "ebitdaLTM": 4200,
      "ebitdaMargin": 22.5,
      "fcfLTM": 3100,
      "ruleOf40": 28.3,
      "netDollarRetention": 104,
      "cacPaybackMonths": 8,
      "ltvCac": 9.2,
      "customerCount": 1870,
      "top3CustomerConcentration": 7.2
    },
    "historicalFinancials": [
      {
        "year": "FY2021",
        "revenue": 13561,
        "ebitda": 3350,
        "grossProfit": 4136.1,
        "fcf": 2450
      },
      {
        "year": "FY2022",
        "revenue": 16311,
        "ebitda": 3780,
        "grossProfit": 4974.8,
        "fcf": 2700
      },
      {
        "year": "FY2023",
        "revenue": 18212,
        "ebitda": 4100,
        "grossProfit": 5554.6,
        "fcf": 2850
      },
      {
        "year": "FY2024",
        "revenue": 18562,
        "ebitda": 4180,
        "grossProfit": 5661.4,
        "fcf": 3050
      },
      {
        "year": "FY2025",
        "revenue": 18700,
        "ebitda": 4200,
        "grossProfit": 5703.5,
        "fcf": 3100
      }
    ],
    "valuation": {
      "evArrMultiple": 4.4,
      "evEbitdaMultiple": 19.5,
      "targetEnterpriseValue": 82000,
      "dcfImpliedEv": 85000,
      "precedentTransactionMultiple": 4.8,
      "suggestedOfferRange": {
        "low": 77000,
        "midpoint": 82000,
        "high": 88000
      }
    },
    "strategicFit": {
      "overallScore": 92,
      "techStackSynergy": 91,
      "marketExpansion": 96,
      "culturalCompatibility": 90,
      "talentIPRetention": 91,
      "potentialSynergiesRunRateM": 350
    },
    "synergies": [
      {
        "id": "syn-11-1",
        "type": "Revenue",
        "title": "Global Delivery Implementation Services",
        "annualValueM": 260,
        "timeToRealizeMonths": 12,
        "difficulty": "High",
        "description": "Leverage Infosys 300,000+ delivery engineers to implement acquirer software solutions globally."
      },
      {
        "id": "syn-11-2",
        "type": "Cost",
        "title": "Offshore IT Maintenance Optimization",
        "annualValueM": 65,
        "timeToRealizeMonths": 6,
        "difficulty": "Medium",
        "description": "Offshore internal IT maintenance and operations to Bangalore centers."
      },
      {
        "id": "syn-11-3",
        "type": "Cost",
        "title": "Shared Services Procurement Synergy",
        "annualValueM": 25,
        "timeToRealizeMonths": 9,
        "difficulty": "Low",
        "description": "Consolidate global shared services and vendor procurement."
      }
    ],
    "risks": [
      {
        "id": "r-11-1",
        "category": "Key-Man",
        "severity": "Medium",
        "title": "Workforce Retention and AI Productivity Shift",
        "description": "Managing delivery automation transition to generative AI Topaz tooling.",
        "mitigation": "Comprehensive employee reskilling in AI agents and enterprise LLM prompt engineering."
      }
    ],
    "logoColor": "#0284c7",
    "logoAccent": "#38bdf8"
  },
  {
    "id": "tgt-12",
    "name": "Tata Consultancy Services",
    "codeName": "Project BaNCS",
    "ticker": "TCS",
    "foundedYear": 1968,
    "headcount": 612000,
    "sector": "DevOps & Cloud Infra",
    "subSector": "Global Enterprise Hyperscaler Integration, AI Platforms & Cyber Services",
    "headquarters": {
      "city": "Mumbai, Maharashtra",
      "country": "India",
      "region": "APAC"
    },
    "ownership": "Public (Listed)",
    "dealReadiness": "Approachable (Warm Intro)",
    "tagline": "Global IT Transformation & Enterprise Software Services (NSE Audited Annual Report)",
    "executiveSummary": "Tata Consultancy Services (TCS) is the flagship IT services company of the Tata Group. It delivers consulting-led, cognitive-powered technology solutions and proprietary software like TCS BaNCS (core banking) to leading global institutions.",
    "investmentThesis": "India’s most valuable IT enterprise. Generates $29.1B in annual revenue, operating profit of $7.6B (26.1% margin), and $5.4B in annual free cash flow, backed by a world-class balance sheet with zero net debt.",
    "keyCustomers": [
      "Citigroup",
      "General Electric",
      "Marks & Spencer",
      "Virgin Atlantic",
      "Walgreens"
    ],
    "techStack": [
      "TCS BaNCS",
      "Ignio AIOps",
      "Cloud Migration Platforms",
      "Enterprise SAP",
      "Oracle Cloud"
    ],
    "patentsCount": 195,
    "financials": {
      "arr": 29100,
      "revenueLTM": 29100,
      "revenueGrowthYoY": 6.8,
      "grossMargin": 41.2,
      "ebitdaLTM": 7600,
      "ebitdaMargin": 26.1,
      "fcfLTM": 5400,
      "ruleOf40": 32.9,
      "netDollarRetention": 106,
      "cacPaybackMonths": 7.5,
      "ltvCac": 10.5,
      "customerCount": 2400,
      "top3CustomerConcentration": 6.8
    },
    "historicalFinancials": [
      {
        "year": "FY2021",
        "revenue": 22174,
        "ebitda": 6100,
        "grossProfit": 9135.6,
        "fcf": 4300
      },
      {
        "year": "FY2022",
        "revenue": 25707,
        "ebitda": 6850,
        "grossProfit": 10591.2,
        "fcf": 4800
      },
      {
        "year": "FY2023",
        "revenue": 27889,
        "ebitda": 7150,
        "grossProfit": 11490.2,
        "fcf": 5100
      },
      {
        "year": "FY2024",
        "revenue": 28860,
        "ebitda": 7450,
        "grossProfit": 11890.3,
        "fcf": 5300
      },
      {
        "year": "FY2025",
        "revenue": 29100,
        "ebitda": 7600,
        "grossProfit": 11989.2,
        "fcf": 5400
      }
    ],
    "valuation": {
      "evArrMultiple": 5.8,
      "evEbitdaMultiple": 22.4,
      "targetEnterpriseValue": 170000,
      "dcfImpliedEv": 175000,
      "precedentTransactionMultiple": 6.2,
      "suggestedOfferRange": {
        "low": 160000,
        "midpoint": 170000,
        "high": 182000
      }
    },
    "strategicFit": {
      "overallScore": 93,
      "techStackSynergy": 92,
      "marketExpansion": 97,
      "culturalCompatibility": 91,
      "talentIPRetention": 92,
      "potentialSynergiesRunRateM": 420
    },
    "synergies": [
      {
        "id": "syn-12-1",
        "type": "Revenue",
        "title": "Core Banking (BaNCS) Platform Expansion",
        "annualValueM": 310,
        "timeToRealizeMonths": 12,
        "difficulty": "High",
        "description": "Deploy TCS BaNCS and Ignio AI into acquirer banking and capital markets relationships."
      },
      {
        "id": "syn-12-2",
        "type": "Cost",
        "title": "Internal Cognitive Automation",
        "annualValueM": 80,
        "timeToRealizeMonths": 6,
        "difficulty": "Medium",
        "description": "Leverage internal cognitive automation platform (Ignio) to reduce run-rate IT costs."
      },
      {
        "id": "syn-12-3",
        "type": "Cost",
        "title": "Global Vendor & Facilities Rationalization",
        "annualValueM": 30,
        "timeToRealizeMonths": 9,
        "difficulty": "Low",
        "description": "Optimize corporate real estate and global administrative services."
      }
    ],
    "risks": [
      {
        "id": "r-12-1",
        "category": "Regulatory",
        "severity": "Medium",
        "title": "Cross-Border Visa and Mobility Restrictions",
        "description": "Changes in US H-1B or European work permit regulations.",
        "mitigation": "Strong local hiring presence with innovation hubs in Cincinnati, Minneapolis, and London."
      }
    ],
    "logoColor": "#10b981",
    "logoAccent": "#34d399"
  }
];
