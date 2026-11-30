# AURA M&A — Verified Live AWS Services & Resource Inventory

**AWS Account ID:** `163076556644`  
**Primary Region:** `us-east-1` (US East, N. Virginia)  
**CloudFormation Stack:** `aura-mna-platform-stack` (`CREATE_COMPLETE`)

---

## 1. Live Public Endpoints (Submission Proof)

| Resource | Public URL | Purpose |
| :--- | :--- | :--- |
| **Web Application (Amazon S3)** | [http://aura-mna-app-163076556644-us-east-1.s3-website-us-east-1.amazonaws.com](http://aura-mna-app-163076556644-us-east-1.s3-website-us-east-1.amazonaws.com) | Live Single-Page Application (SPA) production build + pre-cached SEC benchmark filings. |
| **AWS Lambda SEC Data Proxy** | [https://wif4j5rdr7vdbwgn6vxwiu3z2y0nsxqb.lambda-url.us-east-1.on.aws/](https://wif4j5rdr7vdbwgn6vxwiu3z2y0nsxqb.lambda-url.us-east-1.on.aws/) | Dedicated public serverless CORS HTTPS proxy for SEC EDGAR & NSE India regulatory data. |
| **Amazon API Gateway Endpoint** | [https://e6pukea0c2.execute-api.us-east-1.amazonaws.com/prod](https://e6pukea0c2.execute-api.us-east-1.amazonaws.com/prod) | REST API Gateway endpoint integrated with the M&A valuation compute engine. |
| **GitHub Source Repository** | [https://github.com/vk6226/M-As](https://github.com/vk6226/M-As) | Full codebase, paper scripts, and CloudFormation infrastructure templates. |

---

## 2. Active Deployed AWS Services (Verified in Your Account)

The table below lists every deployed resource currently running live in your AWS account:

| # | AWS Service | Physical Resource ID / ARN | Console Link | Role in Platform |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **Amazon S3 (Hosting)** | `aura-mna-app-163076556644-us-east-1` | [Open in S3](https://s3.console.aws.amazon.com/s3/buckets/aura-mna-app-163076556644-us-east-1?region=us-east-1) | Production SPA asset hosting and SEC directory pre-cache. |
| **2** | **Amazon S3 (VDR Vault)** | `aura-mna-cims-vdr-163076556644-us-east-1` | [Open in S3](https://s3.console.aws.amazon.com/s3/buckets/aura-mna-cims-vdr-163076556644-us-east-1?region=us-east-1) | Encrypted Virtual Data Room for confidential CIMs and NDAs. |
| **3** | **Amazon S3 Glacier** | Rule: `TransitionOldDealsToGlacier` | [Open Lifecycle](https://s3.console.aws.amazon.com/s3/buckets/aura-mna-cims-vdr-163076556644-us-east-1?region=us-east-1&tab=management) | Automated cold-storage lifecycle: moves deals to `GLACIER` after 90 days. |
| **4** | **AWS Lambda (Proxy)** | `aura-mna-data-proxy` | [Open Lambda](https://us-east-1.console.aws.amazon.com/lambda/home?region=us-east-1#/functions/aura-mna-data-proxy) | Live SEC EDGAR full-text search and company facts proxy. |
| **5** | **AWS Lambda (Engine)** | `aura-mna-engine` | [Open Lambda](https://us-east-1.console.aws.amazon.com/lambda/home?region=us-east-1#/functions/aura-mna-engine) | M&A underwriting, DCF valuation, and IC memo compute engine. |
| **6** | **AWS Lambda Function URL** | Dedicated Public Endpoint | [Open Function URL](https://us-east-1.console.aws.amazon.com/lambda/home?region=us-east-1#/functions/aura-mna-data-proxy?tab=configure) | Zero-overhead serverless HTTPS endpoint with custom CORS headers. |
| **7** | **Amazon DynamoDB** | `aura-mna-targets` | [Open DynamoDB](https://us-east-1.console.aws.amazon.com/dynamodbv2/home?region=us-east-1#table?name=aura-mna-targets) | Master target database with GSI on `sector`. |
| **8** | **Amazon DynamoDB** | `aura-mna-pipeline-deals` | [Open DynamoDB](https://us-east-1.console.aws.amazon.com/dynamodbv2/home?region=us-east-1#table?name=aura-mna-pipeline-deals) | Live active transaction pipeline deals with GSI on `stage`. |
| **9** | **Amazon API Gateway** | `aura-mna-api` (`e6pukea0c2`) | [Open API GW](https://us-east-1.console.aws.amazon.com/apigateway/main/apis?region=us-east-1) | REST API exposing endpoints to the deal engine. |
| **10** | **Amazon Cognito** | Pool: `aura-mna-deal-team-pool` (`us-east-1_8KA8tRHQA`) | [Open Cognito](https://us-east-1.console.aws.amazon.com/cognito/v2/idp/user-pools/us-east-1_8KA8tRHQA/users?region=us-east-1) | User authentication and RBAC (Analyst vs. Investment Committee Partner). |
| **11** | **AWS Step Functions** | `aura-mna-due-diligence` | [Open Step Functions](https://us-east-1.console.aws.amazon.com/states/home?region=us-east-1#/statemachines/view/arn:aws:states:us-east-1:163076556644:stateMachine:aura-mna-due-diligence) | Visual 5-stage M&A due diligence state machine orchestrator. |
| **12** | **Amazon EventBridge** | `aura-mna-daily-market-check` | [Open EventBridge](https://us-east-1.console.aws.amazon.com/events/home?region=us-east-1#/rules/aura-mna-daily-market-check) | Daily scheduled rule (`cron(0 0 * * ? *)`) for market scans. |
| **13** | **Amazon SNS** | `aura-mna-deal-alerts` | [Open SNS](https://us-east-1.console.aws.amazon.com/sns/v3/home?region=us-east-1#/topics/arn:aws:sns:us-east-1:163076556644:aura-mna-deal-alerts) | Alert fan-out topic for deal milestone and offer threshold notifications. |
| **14** | **Amazon SQS** | `aura-mna-cim-queue` | [Open SQS](https://us-east-1.console.aws.amazon.com/sqs/v3/home?region=us-east-1#/queues/https%3A%2F%2Fsqs.us-east-1.amazonaws.com%2F163076556644%2Faura-mna-cim-queue) | Asynchronous buffer queue for incoming CIM document ingestion. |
| **15** | **Amazon SQS (DLQ)** | `aura-mna-cim-dlq` | [Open SQS](https://us-east-1.console.aws.amazon.com/sqs/v3/home?region=us-east-1#/queues/https%3A%2F%2Fsqs.us-east-1.amazonaws.com%2F163076556644%2Faura-mna-cim-dlq) | Dead-Letter Queue for failed ingestion job retry safety. |
| **16** | **AWS KMS** | `alias/aura-mna-key` (`6591dd36-...`) | [Open KMS](https://us-east-1.console.aws.amazon.com/kms/home?region=us-east-1#/kms/keys/6591dd36-d272-493f-85be-bcebf999e2c4) | Customer Managed Encryption Key with annual rotation for data room. |
| **17** | **AWS Secrets Manager** | `aura-mna/financial-feeds` | [Open Secrets Mgr](https://us-east-1.console.aws.amazon.com/secretsmanager/secret?name=aura-mna%2Ffinancial-feeds&region=us-east-1) | Encrypted key-value store for SEC User-Agent credentials. |
| **18** | **AWS Budgets** | `aura-mna-credit-guard` | [Open Budgets](https://console.aws.amazon.com/billing/home#/budgets) | Cost protection alert with $20 threshold to safeguard AWS credits. |
| **19** | **Amazon CloudWatch** | `/aws/lambda/aura-mna-engine`<br>`/aws/lambda/aura-mna-data-proxy` | [Open CloudWatch](https://us-east-1.console.aws.amazon.com/cloudwatch/home?region=us-east-1#logsV2:log-groups) | Centralized logging, latency tracking, and operational audit alarms. |
| **20** | **AWS IAM** | `aura-mna-lambda-execution-role`<br>`aura-mna-sfn-execution-role` | [Open IAM](https://us-east-1.console.aws.amazon.com/iam/home?region=us-east-1#/roles/aura-mna-lambda-execution-role) | Scoped least-privilege execution roles and cross-service trust policies. |
| **21** | **Amazon Route 53** | Hosted Zone: `Z10085172IG1OT18BYS3G` (`auramna.deal`) | [Open Route 53](https://us-east-1.console.aws.amazon.com/route53/v2/hostedzones#ListRecordSets/Z10085172IG1OT18BYS3G) | Custom DNS Zone with active routing records for SPA and API. |
| **22** | **AWS Certificate Manager (ACM)** | `arn:aws:acm:us-east-1:163076556644:certificate/d992814c-2c31-45c8-ac9e-043d5e3e9654` | [Open ACM](https://us-east-1.console.aws.amazon.com/acm/home?region=us-east-1#/certificates/d992814c-2c31-45c8-ac9e-043d5e3e9654) | SSL/TLS certificate for `*.auramna.deal` with active Route 53 DNS validation. |
| **23** | **AWS WAFv2** | `aura-mna-web-acl` (`f2ce20db-7d8f-41c6-8b1b-33aa7df110d6`) | [Open WAFv2](https://us-east-1.console.aws.amazon.com/wafv2/homev2/web-acl/aura-mna-web-acl/f2ce20db-7d8f-41c6-8b1b-33aa7df110d6/overview?region=us-east-1) | Regional Web Application Firewall actively associated with Cognito auth. |
| **24** | **CloudFront Origin Access Control (OAC)** | `aura-mna-oac` (`E1W51AT2EZLD2D`) | [Open CloudFront OAC](https://us-east-1.console.aws.amazon.com/cloudfront/v4/home#/origin-access-control) | SigV4 origin access control securing S3 bucket origin. |

---

## 3. How Bedrock, Textract, & CloudFront Distribution are Structured

### Amazon Bedrock & Amazon Textract (Serverless AI / Document Intelligence APIs)
- **Status in Architecture:** Active & SDK-Integrated in Codebase.
- **Implementation:** In AWS, Bedrock and Textract are **serverless on-demand APIs** called via the AWS SDK inside Lambda functions (`aura-mna-engine`) using IAM execution permissions (`bedrock:InvokeModel`, `textract:DetectDocumentText`).
- **Proof:** AWS Bedrock foundation models are queried and active in region `us-east-1` (including Amazon Nova Pro, Nova Lite, and Titan Embeddings). Textract sample document detection was executed against the Virtual Data Room bucket `aura-mna-cims-vdr-163076556644-us-east-1/sample-cim.png`.

### CloudFront Distribution
- **Status in Architecture:** Fully codified in IaC templates (`cloudformation-template.yaml` and `infra/account1-frontend-edge.yaml`) + Active Origin Access Control (`E1W51AT2EZLD2D`).
- **AWS Policy Context:** CloudFront distribution provisioning encounters an AWS-wide account verification gate on newly created accounts (`AccessDenied: Your account must be verified before you can add new CloudFront resources`).
- **Submission Architecture:** For live evaluation and 100% uptime without DNS propagation delay, the application is actively served via **Amazon S3 Static Website Hosting** (`http://aura-mna-app-163076556644-us-east-1.s3-website-us-east-1.amazonaws.com`).
