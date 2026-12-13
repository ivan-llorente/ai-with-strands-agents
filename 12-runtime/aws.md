# Optional workshop · Take the read-only agent to AgentCore Runtime

[Back to lesson 12](README.md) · 60–90 minutes · Instructor-supervised AWS training account only

Your partner can reproduce the local container result. Now the dashboard needs a managed endpoint. Our goal is to verify the same evidence across hosts and prove that the team can remove what it deployed.

## Learning goal

Learn to distinguish building a package, creating a managed runtime and invoking a session so you can diagnose failures at the correct step.

## What you will learn

- Identify which identity deploys the runtime and which role runs the application.
- Compare a local response with a fresh remote session.
- Remove the training deployment and confirm deletion.

## Exercise outcome

Keep a comparison of the two checkout responses and a cleanup record. Use synthetic data only. **AWS charges may apply** for Runtime, ECR image storage, logs and network usage. No model access is required. Without a prepared account, use the local Docker comparison in lesson 12 and mark remote checks untested.

## Before the session

The instructor supplies an isolated AWS profile, a supported commercial Region, a preapproved Runtime execution role ARN and a budget. The caller needs ECR access, Runtime create/get/invoke/delete and permission to pass that role. The execution role must trust AgentCore and allow the training image pull and logging. Review [the role setup](https://strandsagents.com/docs/user-guide/sdk/deploy/deploy_to_bedrock_agentcore/typescript/#step-5-create-iam-role) with your administrator. Which permissions does this scripted agent actually need? Keep the shared role unchanged.

Use a recent AWS CLI v2 with both bedrock-agentcore command groups, Docker Buildx with ARM64 support and Bash. From the repository root, set AWS_PROFILE, AWS_REGION and ROLE_ARN to the supplied values. One partner runs the commands, the other records identifiers. Solo, record each identifier before proceeding. Keep this terminal open for cleanup.

```bash
: "${AWS_PROFILE:?Set training profile}" "${AWS_REGION:?Set training region}" "${ROLE_ARN:?Set execution role}"
export AWS_PROFILE AWS_REGION AWS_PAGER=""
aws sts get-caller-identity
```

Check the account and role with the instructor. Stop on any unexpected identity or command error. If a later step fails, clean up only resources you successfully created.

## 1 · Publish one package

Amazon Elastic Container Registry (ECR) stores the image that Runtime will pull. Choose python or typescript. Find the repository URI in [create-repository](https://docs.aws.amazon.com/cli/latest/reference/ecr/create-repository.html#output) and follow [ECR authentication and push](https://docs.aws.amazon.com/AmazonECR/latest/userguide/docker-push-ecr-image.html#docker-push-ecr-image). Why would a local tag alone be insufficient?

```bash
TRACK=python
LAB="incident$(date +%s)$RANDOM"
URI=$(aws ecr create-repository --repository-name "$LAB" --query repository.repositoryUri --output text)
echo "$LAB $URI"
aws ecr get-login-password | docker login --username AWS --password-stdin "${URI%%/*}"
docker buildx build --platform linux/arm64 --provenance=false \
  -f "12-runtime/Dockerfile.$TRACK" -t "$URI:v1" --push .
```

## 2 · Create the runtime

The **control plane** manages resources. Compare the [creation arguments](https://docs.aws.amazon.com/cli/latest/reference/bedrock-agentcore-control/create-agent-runtime.html#synopsis) and [status fields](https://docs.aws.amazon.com/cli/latest/reference/bedrock-agentcore-control/get-agent-runtime.html#output). The runtime ID selects the resource to manage. The ARN identifies the invocation target. PUBLIC selects network mode. Invoking still requires authorization.

```bash
ID=$(aws bedrock-agentcore-control create-agent-runtime \
  --agent-runtime-name "$LAB" --role-arn "$ROLE_ARN" \
  --agent-runtime-artifact "containerConfiguration={containerUri=$URI:v1}" \
  --network-configuration networkMode=PUBLIC --query agentRuntimeId --output text)
echo "$ID"
aws bedrock-agentcore-control get-agent-runtime --agent-runtime-id "$ID" --query '[status, failureReason]'
```

Repeat only the get command until READY. If creation fails, inspect the reason, role and image platform before retrying.

## 3 · Invoke a new session

The **data plane** handles requests. Read [invoke-agent-runtime options](https://docs.aws.amazon.com/cli/latest/reference/bedrock-agentcore/invoke-agent-runtime.html#options). Which field selects a session? A fresh session ID avoids reusing prior session state. The outer CLI calls AWS. The container receives the JSON payload on its invocation route.

```bash
ARN=$(aws bedrock-agentcore-control get-agent-runtime --agent-runtime-id "$ID" --query agentRuntimeArn --output text)
SESSION=$(python3 -c 'import uuid; print(uuid.uuid4())')
aws bedrock-agentcore invoke-agent-runtime --agent-runtime-arn "$ARN" \
  --runtime-session-id "$SESSION" --content-type application/json \
  --cli-binary-format raw-in-base64-out --payload '{"service":"checkout"}' "$LAB.json"
cat "$LAB.json"
```

Use `node -p 'crypto.randomUUID()'` in the session assignment if Python is unavailable. Compare the checkout metrics (M1) and deployment log (D1) with your local capture. Repeat with catalog and a fresh session. If the caller receives AccessDenied, verify the AWS identity and target ARN before investigating the agent code.

## 4 · Clean up and verify

Check the recorded ID and repository name before [deleting the runtime](https://docs.aws.amazon.com/cli/latest/reference/bedrock-agentcore-control/delete-agent-runtime.html#synopsis). Use only this team's new, disposable repository. [ECR force deletion](https://docs.aws.amazon.com/cli/latest/reference/ecr/delete-repository.html#options) removes every image inside it.

```bash
echo "$ID $LAB $URI"
aws bedrock-agentcore-control delete-agent-runtime --agent-runtime-id "$ID"
aws bedrock-agentcore-control get-agent-runtime --agent-runtime-id "$ID"
```

Repeat get until ResourceNotFoundException. An authorization error does not confirm deletion. Then remove the dedicated repository.

```bash
aws ecr delete-repository --repository-name "$LAB" --force
aws ecr describe-repositories --repository-names "$LAB"
```

Expect RepositoryNotFoundException. Ask the instructor to check residual CloudWatch logs against the training retention policy. Remove your local response file after recording the results. Rehearse redeployment by repeating with a new LAB value and cleaning up again if the budget permits.

## Completion checklist

- [ ] I can distinguish the caller, execution role, resource ID and session ID.
- [ ] I matched both remote observations to the local response and checked the unknown case.
- [ ] I recorded both resource-specific deletion confirmations and checked log retention.
