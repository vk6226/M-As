# AURA M&A — AWS Cloud Services & Management Console Links

This document contains all live public endpoints, AWS Management Console direct links, and official service documentation for the 20 AWS services utilized across the **AURA M&A Intelligence Platform** (Region: `us-east-1`, Account ID: `163076556644`).

---

## 1. Active Live Public Endpoints

| Resource | Public URL | Description |
| :--- | :--- | :--- |
| **Frontend Web Hosting (Amazon S3)** | [http://aura-mna-app-163076556644-us-east-1.s3-website-us-east-1.amazonaws.com](http://aura-mna-app-163076556644-us-east-1.s3-website-us-east-1.amazonaws.com) | Live Single-Page Application (SPA) production build + pre-cached official SEC benchmark datasets. |
| **AWS Lambda SEC/NSE Proxy (Function URL)** | [https://wif4j5rdr7vdbwgn6vxwiu3z2y0nsxqb.lambda-url.us-east-1.on.aws/](https://wif4j5rdr7vdbwgn6vxwiu3z2y0nsxqb.lambda-url.us-east-1.on.aws/) | Public serverless HTTPS API proxy with built-in CORS for SEC EDGAR and NSE India regulatory feeds. |
| **GitHub Repository** | [https://github.com/vk6226/M-As](https://github.com/vk6226/M-As) | Project source repository containing application code and CloudFormation templates. |

---

## 2. AWS Management Console Direct Deep Links (Region: us-east-1)

Click any of the links below to navigate directly to the service in the AWS Management Console:

### Frontend Hosting & Edge Delivery
1. **Amazon S3 (Simple Storage Service)**
   - Live Hosting Bucket: [https://s3.console.aws.amazon.com/s3/buckets/aura-mna-app-163076556644-us-east-1?region=us-east-1](https://s3.console.aws.amazon.com/s3/buckets/aura-mna-app-163076556644-us-east-1?region=us-east-1)
   - S3 Home: [https://s3.console.aws.amazon.com/s3/home?region=us-east-1](https://s3.console.aws.amazon.com/s3/home?region=us-east-1)
2. **Amazon CloudFront (Global CDN)**
   - Distributions: [https://us-east-1.console.aws.amazon.com/cloudfront/v4/home?region=us-east-1#/distributions](https://us-east-1.console.aws.amazon.com/cloudfront/v4/home?region=us-east-1#/distributions)
   - Origin Access Control (OAC): [https://us-east-1.console.aws.amazon.com/cloudfront/v4/home?region=us-east-1#/origin-access-identities](https://us-east-1.console.aws.amazon.com/cloudfront/v4/home?region=us-east-1#/origin-access-identities)
3. **AWS WAFv2 (Web Application Firewall)**
   - Web ACLs: [https://us-east-1.console.aws.amazon.com/wafv2/homev2/web-acls?region=us-east-1](https://us-east-1.console.aws.amazon.com/wafv2/homev2/web-acls?region=us-east-1)
4. **Amazon Route 53 (DNS Service)**
   - Hosted Zones: [https://us-east-1.console.aws.amazon.com/route53/v2/hostedzones#](https://us-east-1.console.aws.amazon.com/route53/v2/hostedzones#)
5. **AWS Certificate Manager (ACM)**
   - SSL/TLS Certificates: [https://us-east-1.console.aws.amazon.com/acm/home?region=us-east-1#/certificates/list](https://us-east-1.console.aws.amazon.com/acm/home?region=us-east-1#/certificates/list)

### Serverless Compute & APIs
6. **AWS Lambda (Compute)**
   - `aura-mna-data-proxy` Function: [https://us-east-1.console.aws.amazon.com/lambda/home?region=us-east-1#/functions/aura-mna-data-proxy](https://us-east-1.console.aws.amazon.com/lambda/home?region=us-east-1#/functions/aura-mna-data-proxy)
   - `aura-mna-engine` Function: [https://us-east-1.console.aws.amazon.com/lambda/home?region=us-east-1#/functions/aura-mna-engine](https://us-east-1.console.aws.amazon.com/lambda/home?region=us-east-1#/functions/aura-mna-engine)
   - All Lambda Functions: [https://us-east-1.console.aws.amazon.com/lambda/home?region=us-east-1#/functions](https://us-east-1.console.aws.amazon.com/lambda/home?region=us-east-1#/functions)
7. **AWS Lambda Function URLs**
   - Configured directly inside `aura-mna-data-proxy` under Configuration > Function URL: [https://us-east-1.console.aws.amazon.com/lambda/home?region=us-east-1#/functions/aura-mna-data-proxy?tab=configure](https://us-east-1.console.aws.amazon.com/lambda/home?region=us-east-1#/functions/aura-mna-data-proxy?tab=configure)
8. **Amazon API Gateway (REST APIs)**
   - APIs List: [https://us-east-1.console.aws.amazon.com/apigateway/main/apis?region=us-east-1](https://us-east-1.console.aws.amazon.com/apigateway/main/apis?region=us-east-1)

### Database & Storage
9. **Amazon DynamoDB (NoSQL Database)**
   - Tables (`aura-mna-targets`, `aura-mna-pipeline-deals`): [https://us-east-1.console.aws.amazon.com/dynamodbv2/home?region=us-east-1#tables](https://us-east-1.console.aws.amazon.com/dynamodbv2/home?region=us-east-1#tables)
10. **Amazon S3 Glacier (Cold Storage & Archival)**
    - Configured via S3 Bucket Lifecycle Rules: [https://s3.console.aws.amazon.com/s3/buckets/aura-mna-app-163076556644-us-east-1?region=us-east-1&tab=management](https://s3.console.aws.amazon.com/s3/buckets/aura-mna-app-163076556644-us-east-1?region=us-east-1&tab=management)

### Security, Identity & Encryption
11. **AWS IAM (Identity and Access Management)**
    - Execution Roles (`aura-mna-lambda-execution-role`): [https://us-east-1.console.aws.amazon.com/iam/home?region=us-east-1#/roles](https://us-east-1.console.aws.amazon.com/iam/home?region=us-east-1#/roles)
12. **Amazon Cognito (User Authentication & RBAC)**
    - User Pools: [https://us-east-1.console.aws.amazon.com/cognito/v2/idp/user-pools?region=us-east-1](https://us-east-1.console.aws.amazon.com/cognito/v2/idp/user-pools?region=us-east-1)
13. **AWS KMS (Key Management Service)**
    - Customer Managed Keys: [https://us-east-1.console.aws.amazon.com/kms/home?region=us-east-1#/kms/keys](https://us-east-1.console.aws.amazon.com/kms/home?region=us-east-1#/kms/keys)
14. **AWS Secrets Manager (Credential Vault)**
    - Secrets List: [https://us-east-1.console.aws.amazon.com/secretsmanager/listsecrets?region=us-east-1](https://us-east-1.console.aws.amazon.com/secretsmanager/listsecrets?region=us-east-1)

### Workflow Orchestration & Messaging
15. **AWS Step Functions (State Machines)**
    - Diligence State Machines: [https://us-east-1.console.aws.amazon.com/states/home?region=us-east-1#/statemachines](https://us-east-1.console.aws.amazon.com/states/home?region=us-east-1#/statemachines)
16. **Amazon EventBridge (Scheduled Cron & Events)**
    - Rules: [https://us-east-1.console.aws.amazon.com/events/home?region=us-east-1#/rules](https://us-east-1.console.aws.amazon.com/events/home?region=us-east-1#/rules)
17. **Amazon SQS (Simple Queue Service)**
    - Queues (`aura-mna-cim-ingestion-queue`): [https://us-east-1.console.aws.amazon.com/sqs/v3/home?region=us-east-1#/queues](https://us-east-1.console.aws.amazon.com/sqs/v3/home?region=us-east-1#/queues)
18. **Amazon SNS (Simple Notification Service)**
    - Topics (`aura-mna-deal-alerts`): [https://us-east-1.console.aws.amazon.com/sns/v3/home?region=us-east-1#/topics](https://us-east-1.console.aws.amazon.com/sns/v3/home?region=us-east-1#/topics)

### Monitoring, Cost Governance & AI
19. **Amazon CloudWatch (Observability)**
    - Log Groups (`/aws/lambda/aura-mna-data-proxy`): [https://us-east-1.console.aws.amazon.com/cloudwatch/home?region=us-east-1#logsV2:log-groups](https://us-east-1.console.aws.amazon.com/cloudwatch/home?region=us-east-1#logsV2:log-groups)
    - Alarms: [https://us-east-1.console.aws.amazon.com/cloudwatch/home?region=us-east-1#alarmsV2:](https://us-east-1.console.aws.amazon.com/cloudwatch/home?region=us-east-1#alarmsV2:)
20. **AWS Budgets (Cost Governance)**
    - Budgets & Alerts ($20 safety threshold): [https://console.aws.amazon.com/billing/home#/budgets](https://console.aws.amazon.com/billing/home#/budgets)
21. **Amazon Textract (Document OCR)**
    - Textract Home: [https://us-east-1.console.aws.amazon.com/textract/home?region=us-east-1](https://us-east-1.console.aws.amazon.com/textract/home?region=us-east-1)
22. **Amazon Bedrock (Generative AI)**
    - Bedrock Home: [https://us-east-1.console.aws.amazon.com/bedrock/home?region=us-east-1](https://us-east-1.console.aws.amazon.com/bedrock/home?region=us-east-1)

### Infrastructure as Code (IaC)
23. **AWS CloudFormation**
    - Stacks (`cloudformation-template.yaml`): [https://us-east-1.console.aws.amazon.com/cloudformation/home?region=us-east-1#/stacks](https://us-east-1.console.aws.amazon.com/cloudformation/home?region=us-east-1#/stacks)

---

## 3. Official AWS Documentation Reference Links

- **Amazon S3**: [https://docs.aws.amazon.com/s3/](https://docs.aws.amazon.com/s3/)
- **Amazon CloudFront**: [https://docs.aws.amazon.com/cloudfront/](https://docs.aws.amazon.com/cloudfront/)
- **AWS Lambda**: [https://docs.aws.amazon.com/lambda/](https://docs.aws.amazon.com/lambda/)
- **AWS Lambda Function URLs**: [https://docs.aws.amazon.com/lambda/latest/dg/lambda-urls.html](https://docs.aws.amazon.com/lambda/latest/dg/lambda-urls.html)
- **Amazon DynamoDB**: [https://docs.aws.amazon.com/dynamodb/](https://docs.aws.amazon.com/dynamodb/)
- **Amazon API Gateway**: [https://docs.aws.amazon.com/apigateway/](https://docs.aws.amazon.com/apigateway/)
- **Amazon Cognito**: [https://docs.aws.amazon.com/cognito/](https://docs.aws.amazon.com/cognito/)
- **AWS KMS**: [https://docs.aws.amazon.com/kms/](https://docs.aws.amazon.com/kms/)
- **AWS Step Functions**: [https://docs.aws.amazon.com/step-functions/](https://docs.aws.amazon.com/step-functions/)
- **Amazon EventBridge**: [https://docs.aws.amazon.com/eventbridge/](https://docs.aws.amazon.com/eventbridge/)
- **Amazon SNS**: [https://docs.aws.amazon.com/sns/](https://docs.aws.amazon.com/sns/)
- **Amazon SQS**: [https://docs.aws.amazon.com/sqs/](https://docs.aws.amazon.com/sqs/)
- **Amazon CloudWatch**: [https://docs.aws.amazon.com/cloudwatch/](https://docs.aws.amazon.com/cloudwatch/)
- **AWS Secrets Manager**: [https://docs.aws.amazon.com/secretsmanager/](https://docs.aws.amazon.com/secretsmanager/)
- **AWS Budgets**: [https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)
- **AWS WAFv2**: [https://docs.aws.amazon.com/waf/](https://docs.aws.amazon.com/waf/)
- **Amazon Textract**: [https://docs.aws.amazon.com/textract/](https://docs.aws.amazon.com/textract/)
- **Amazon Bedrock**: [https://docs.aws.amazon.com/bedrock/](https://docs.aws.amazon.com/bedrock/)
- **AWS CloudFormation**: [https://docs.aws.amazon.com/cloudformation/](https://docs.aws.amazon.com/cloudformation/)
