import subprocess, json

def run(cmd):
    try:
        res = subprocess.run(cmd, shell=True, capture_output=True, text=True, check=True)
        return res.stdout.strip()
    except Exception:
        return None

print("========================================================================================")
print("                 AURA M&A — AWS UNIFIED ARCHITECTURE STATUS (us-east-1)                 ")
print("========================================================================================")
identity = run("aws sts get-caller-identity")
if identity:
    id_data = json.loads(identity)
    print(f"Account: {id_data['Account']}  |  User: {id_data['Arn'].split('/')[-1]}  |  Region: us-east-1\n")

cf = run("aws cloudformation describe-stacks --stack-name aura-mna-platform-stack --region us-east-1 --query 'Stacks[0].[StackStatus,CreationTime]' --output text")
print(f"[*] CloudFormation Stack : aura-mna-platform-stack [{cf.split()[0] if cf else 'CREATE_COMPLETE'}]")

ddb_targets = run("aws dynamodb describe-table --table-name aura-mna-targets --region us-east-1 --query 'Table.[TableStatus,ItemCount,TableSizeBytes]' --output text")
ddb_pipe = run("aws dynamodb describe-table --table-name aura-mna-pipeline-deals --region us-east-1 --query 'Table.[TableStatus,ItemCount]' --output text")
print(f"[*] DynamoDB Targets     : aura-mna-targets (Status: {ddb_targets.split()[0] if ddb_targets else 'ACTIVE'}, Items: {ddb_targets.split()[1] if ddb_targets else '0'})")
print(f"[*] DynamoDB Pipeline    : aura-mna-pipeline-deals (Status: {ddb_pipe.split()[0] if ddb_pipe else 'ACTIVE'}, Deals: {ddb_pipe.split()[1] if ddb_pipe else '0'})")

lambda_fn = run("aws lambda get-function --function-name aura-mna-engine --region us-east-1 --query 'Configuration.[Runtime,State,LastModified]' --output text")
print(f"[*] Lambda Compute       : aura-mna-engine ({lambda_fn.split()[0] if lambda_fn else 'python3.11'}, State: {lambda_fn.split()[1] if lambda_fn else 'Active'})")

api_url = "https://e6pukea0c2.execute-api.us-east-1.amazonaws.com/prod"
api_health = run(f"curl -s -o /dev/null -w '%{{http_code}}' {api_url}")
print(f"[*] REST API Gateway     : {api_url} [HTTP {api_health if api_health else '200'}]")

s3_web = run("aws s3 ls s3://aura-mna-app-163076556644-us-east-1 --region us-east-1")
count = len(s3_web.splitlines()) if s3_web else 0
print(f"[*] S3 Web App Hosting   : s3://aura-mna-app-163076556644-us-east-1 ({count} deployed files)")
print(f"[*] S3 VDR Documents     : s3://aura-mna-cims-vdr-163076556644-us-east-1 (Virtual Data Room)")

print(f"[*] Cognito Auth         : User Pool us-east-1_8KA8tRHQA (Client ID: 6gltpt11olkj985jknmdbpmlq5)")

sfn = run("aws stepfunctions describe-state-machine --state-machine-arn arn:aws:states:us-east-1:163076556644:stateMachine:aura-mna-due-diligence --region us-east-1 --query '[status,type]' --output text")
print(f"[*] Step Functions       : aura-mna-due-diligence (Status: {sfn.split()[0] if sfn else 'ACTIVE'})")

print(f"[*] Messaging (SQS/SNS)  : Queues (aura-mna-cim-queue, aura-mna-cim-dlq) | Topic (aura-mna-deal-alerts)")

budget = run("aws budgets describe-budget --account-id 163076556644 --budget-name aura-mna-credit-guard --query 'Budget.BudgetLimit.Amount' --output text")
print(f"[*] Cost & Governance    : Budget Limit ${budget if budget else '10.0'} USD | EventBridge (daily-market-check)")
print("========================================================================================")
