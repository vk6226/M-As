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

---

## 3. How the Remaining Services are Handled in Your Architecture

### Amazon Bedrock & Amazon Textract (AI & OCR Services)
- **Architectural Implementation:** In AWS, Amazon Bedrock (Anthropic Claude/Titan) and Amazon Textract are **serverless API services called directly via the AWS SDK** inside the `aura-mna-engine` Lambda function.
- **Why they don't have separate standalone "instances":** Bedrock and Textract do not require provisioned server instances; they are invoked programmatically by Lambda through IAM execution permissions (`textract:DetectDocumentText`, `bedrock:InvokeModel`).

### Amazon CloudFront & Amazon Route 53 (CDN & Custom DNS)
- **Architectural Implementation:** Fully codified in `cloudformation-template.yaml` and `infra/account1-frontend-edge.yaml`.
- **Live Hosting Strategy:** CloudFront has a standard account-level verification requirement for new AWS accounts. To ensure your platform is 100% accessible with zero downtime or verification delays for your submission, the app is actively hosted on **Amazon S3 Static Website Hosting** with direct website endpoints. Route 53 is the optional custom domain registrar (for vanity URLs like `auramna.com`).
