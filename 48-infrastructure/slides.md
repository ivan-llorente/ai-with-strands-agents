---
marp: true
paginate: true
---

# Can another shift rebuild our service?

Make a training environment reproducible.

<!-- The voice rehearsal is over. Someone removed the test runtime overnight. The team remembers the image name but nobody recorded which role the console used. A successful demonstration is hard to repeat without a resource inventory. -->

---

# Deploy and probe twice

Infrastructure as code describes the desired resources in a versioned file. A CloudFormation stack manages their lifecycle. A role and an image supplied as parameters remain external dependencies after deletion. Compare logical resources across runs because physical identifiers can change.

<!-- Which properties describe a runtime, and which supplied resources outlive the stack? -->

---

# Compare inventories

| Case | Observed result |
|---|---|
| 1 | REBUILT |
| 2 | RESIDUE |
| 3 | DRIFT |

A successful health check cannot excuse a resource left behind after deletion.

<!-- Read runtime.json. Compare its logical resource names with two simulated inventories taken after creation. Require successful probes on both deployments and an empty managed inventory after each deletion. Stop on the first failure. -->

---

# Review the decision

Why could two deployments from the same template use different code if a tag is reused?

[Read the official section](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-bedrockagentcore-runtime.html#aws-resource-bedrockagentcore-runtime-syntax.json)

<!-- Complete the deployment drill below in a training account for cloud evidence. The offline checks only evaluate supplied inventories. Neither a passing fixture nor a successful template validation proves the container will start. -->
