---
_Why security leaders need to understand PyTorch, model weights, training pipelines and the infrastructure behind AI._

AI security conversations have become heavily focused on prompt injection, jailbreaks, data leakage and the risks associated with autonomous agents. These are important concerns, but they're only part of the picture.

Before an AI model can respond to a prompt, generate code or make a prediction, it must first be built, trained and deployed. That process introduces an entirely different set of security considerations.

And that's where frameworks such as PyTorch become relevant.

As security leaders, we don't necessarily need to become machine learning researchers. But if we're responsible for securing organisations developing or operating AI models, we need to understand the technologies, processes and infrastructure involved.

# First, what exactly is PyTorch?
PyTorch is an open-source machine learning framework that developers and AI researchers use to build, train and run artificial intelligence models.

Think of it as a software toolkit for building the mathematical machinery behind AI.

Originally developed by Facebook AI Research (now part of Meta), PyTorch is currently governed by the PyTorch Foundation under the Linux Foundation.

At its core, PyTorch provides four fundamental capabilities:

1. **Tensors**: Store and manipulate numerical data in multidimensional arrays.

2. **Neural networks**: Define how AI models process information through interconnected layers of mathematical operations.

3. **Automatic differentiation (Autograd)**: Calculate the gradients needed to determine how model parameters should change during training.

4. **GPU acceleration**: Perform computationally intensive mathematical operations on GPUs, often significantly faster than CPUs for suitable workloads.

Individually, these capabilities might sound like mathematical or engineering concerns. Together, they provide much of the machinery used to train modern AI models.

## So, How does this work in practice?

Imagine you're building an AI model that predicts house prices.

You have thousands of examples containing information such as house size, number of bedrooms, location and actual sale prices.

Using PyTorch, you can:

- Define a neural network that takes these characteristics as inputs.

- Feed the training examples through the network to generate predicted prices.

- Calculate how far those predictions are from the actual sale prices.

- Determine how the model's internal parameters should change to reduce the prediction error.

- Repeatedly update those parameters until the model's predictions improve.

Those learned parameters, commonly referred to as model weights (along with biases and other parameters), are central to what the model has learned during training.

PyTorch facilitates the entire process, from initialising model parameters to calculating gradients and applying updates using an optimiser.

The important distinction is that PyTorch doesn't independently decide what the model should learn. The model architecture, training data, loss function and training configuration all influence the learning process.

This distinction becomes particularly important when we start thinking about security.

# PyTorch is not an AI model
It's easy to confuse the framework used to build an AI model with the model itself.

PyTorch is the toolkit used to define, train and execute neural networks. An AI model, in this context, consists of an architecture and learned parameters that enable it to process inputs and produce outputs.

An analogy from traditional software engineering might help.

- **PyTorch** is comparable to a development framework.

- **An AI model** is the resulting artifact containing a neural network architecture and learned parameters.

- **Model training** is somewhat analogous to a computationally intensive build process, except the output is learned from data rather than simply compiled from source code.

- **Inference** is comparable to executing the resulting application, where the trained model processes new inputs and produces predictions or responses.

The analogy isn't perfect, but it illustrates an important point.

The framework, the process used to develop the model, the resulting model artifact and the environment in which that model executes are different things.

And each introduces security considerations.

# Why should a security leader understand PyTorch?

Because protecting an AI application is not necessarily the same as protecting the process that creates the AI model.

Traditional application security programmes are generally familiar with protecting source code, dependencies, build pipelines, infrastructure and deployed applications.

Many of those principles remain applicable to machine learning.

However, AI development introduces additional assets, processes and trust boundaries that security leaders need to understand.

Consider five areas.

### 1. Training: Can we trust how the model was created? 

Training is the process through which a neural network learns from data.
But the output depends on more than the code defining the model.

It depends on the training data, model architecture, configuration, optimisation process and the integrity of the environment in which training takes place.
That raises several security questions:

- Who is authorised to introduce or modify training datasets?
- Can someone manipulate training data without modifying the model's source code?
- Who can change training configurations or model parameters?
- How do we establish the provenance and integrity of training inputs?
- Can we trace a particular model checkpoint back to the code, data and configuration used to produce it?

A compromised training process could produce a model that appears functional while behaving differently from what its developers intended.

For security leaders, this shifts some of the focus from merely protecting the deployed application to establishing trust in the process that produced the model.

### 2. GPU infrastructure: What are we actually securing?

Training modern AI models can require significant computational resources, often involving multiple GPUs and distributed computing environments.

These environments may contain valuable training datasets, intermediate computations, model parameters and checkpoints.

They also introduce familiar infrastructure security problems in a somewhat different context.

For example:

- How are training workloads isolated from one another?
- Can a compromised workload access another workload's data or model artifacts?
- Who can schedule jobs and execute code on shared compute infrastructure?
- How are researcher identities, service accounts and privileged access managed?
- What monitoring exists to identify suspicious activity across training infrastructure?

The security concerns aren't necessarily unique to PyTorch. Many are familiar challenges involving infrastructure isolation, identity, access control and workload security.

However, the sensitivity of the assets being processed, together with the architecture of distributed AI training, makes understanding this environment particularly important.

### 3. Model checkpoints: Are we protecting the actual intellectual property?

During training, models can be periodically saved as checkpoints.

These artifacts may contain the learned model parameters and, depending on how they are saved, additional information such as optimiser state, training progress and configuration.

Checkpoints allow researchers to resume training, evaluate earlier model versions or prepare models for deployment.

But they also represent a potentially significant security concern.

For an organisation developing proprietary AI models, the learned weights may be among its most valuable intellectual property.

This raises questions such as:

- Who can read or export model checkpoints?
- Where are they stored, and how are they protected?
- Can researchers access checkpoints beyond their authorised projects?
- How do we detect unauthorised copying or modification?
- How do we verify that a checkpoint hasn't been tampered with before it is used?

Encryption at rest and access controls are important, but they are not the whole answer. A compromised workload with legitimate access to model weights may still be able to read them.

Understanding how PyTorch creates, saves and restores model state helps security leaders identify where those risks arise.

### 4. Model loading: Can the artifact itself become an attack vector?

There is another security consideration that is easy to overlook.

A model artifact isn't necessarily just a harmless collection of numerical values.

Depending on the serialization format and how the artifact is loaded, processing an untrusted model file can introduce security risks, including code execution.

PyTorch supports saving and loading model state, and Python's pickle-based serialization has historically required particular care because deserializing untrusted objects can execute code.

Safer loading approaches, including restricted loading modes and formats such as SafeTensors, help reduce this attack surface.

But safe serialization alone doesn't prove that the model weights are authentic, unmodified or free from malicious behaviour.

Security leaders therefore need to consider:

- Where did the model artifact originate?
- Who produced and approved it?
- Has its integrity been verified?
- What permissions does the model-loading process have?
- Can an untrusted artifact be introduced into the training or deployment pipeline?

This starts to look like a software supply-chain security problem, except the artifacts now include trained model parameters as well as conventional code and dependencies.

### 5. Inference: What happens after the model is deployed?

Inference is the process of using a trained model to produce outputs from new inputs.

Once deployed, a model may be exposed through an API, incorporated into an application or executed locally on a device.

At this stage, many familiar application security considerations return: authentication, authorisation, isolation, monitoring, availability and protection of sensitive information.

But model-specific risks must also be considered.

For example:

- Can attackers systematically query a model to extract information about its behaviour?
- Could inputs or outputs expose sensitive information?
- Who can replace or modify the deployed model?
- How are model versions controlled and rolled back?
- How do we monitor model usage for suspicious or abusive activity?

Securing inference therefore requires more than protecting an API endpoint.

It requires understanding the model being served, the infrastructure running it and the trust boundaries surrounding its inputs, outputs and associated data.

# The bigger picture: AI security begins before inference

What makes PyTorch interesting from a security perspective isn't that it introduces an entirely new category of security principles.

It's that it exposes security leaders to parts of the AI lifecycle that conventional application security discussions don't always cover.

- Training data becomes a critical integrity concern.
- Compute infrastructure becomes part of the intellectual property protection boundary.
- Model weights become valuable artifacts requiring access control, integrity assurance and protection against exfiltration.
- Model loading introduces supply-chain considerations.
- And inference introduces its own collection of application, infrastructure and model-specific risks.

These are interconnected concerns. A weakness in one stage can undermine the security assurances established in another.

# Do security leaders need to become PyTorch experts?
I don't think so.

A CISO or Security Lead doesn't need to know every tensor operation, implement custom GPU kernels or understand the mathematical details behind every machine learning algorithm.

But there is a meaningful difference between not needing to become an ML engineer and not understanding how ML systems work.

> Security leaders responsible for AI research or development environments should understand enough to ask informed questions, challenge architectural assumptions and recognise where security controls need to exist.

That means understanding how training works, how model weights are created and stored, how compute environments are organised, and how models move from research into production.

For me, that's the real value of understanding frameworks such as PyTorch.

You don't need to be the person training the model. But you should understand **what you're being asked to protect**, **how it was created** and **what could compromise it**.

This is the first article in my exploration of AI research infrastructure security, examining the technologies, architectures and trust boundaries involved in building and operating AI models.
