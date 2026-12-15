---
title: "Chat with Your Data — Grounded, Cited RAG on Azure AI Foundry"
slug: chat-with-your-data
excerpt: "Demonstrate document-grounded conversations with inline citations on Azure AI Foundry, with live ingestion, interchangeable orchestrators, and optional Microsoft 365 Copilot and Teams channels."
order: 36
color: "#0078D4"
conversations: [ubiquitous-innovation, amplify-intelligence]
solution_areas: [CAIP]
asset_type: "Demo"
products: [Azure AI Foundry, Foundry IQ, Azure AI Search, Azure Container Apps, Azure Functions, Azure Cosmos DB, Azure Database for PostgreSQL, Agent Framework, LangGraph, M365 Copilot, Microsoft Entra ID, Azure Developer CLI]
external_url: "https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator"
source_site: "https://github.com/Azure-Samples/chat-with-your-data-solution-accelerator"
source_repo: "https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator"
---

# Chat with Your Data — Grounded, Cited RAG on Azure AI Foundry

Explore retrieval-augmented generation (RAG) through a conversational assistant that
answers questions using your documents and links its answers to source passages.
This community accelerator extends the MIT-licensed
[Azure-Samples Chat with your data solution accelerator](https://github.com/Azure-Samples/chat-with-your-data-solution-accelerator)
with persona-based branding, an animated AI Office view, live ingestion progress,
and optional Microsoft 365 Copilot Chat and Teams integration.

> This is a community project, not an official Microsoft product or a
> Microsoft-supported service. It is an accelerator baseline, not a turnkey
> production system. Review the repository's
> [support policy](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/SUPPORT.md)
> and assess retrieval quality, answer accuracy, security, and responsible-AI risks
> against your own data before relying on it.

## What the demo shows

- **Grounded answers and citations:** stream an answer, inspect its cited passages,
  and follow the answer trace to see retrieval and generation steps.
- **Document ingestion:** upload documents or provide public web pages, then watch
  parsing, chunking, embedding, and indexing progress.
- **Orchestration choices:** use Agent Framework with Foundry IQ or LangGraph with
  a shared grounding and citation pipeline.
- **Retrieval and history stores:** choose Azure AI Search with Azure Cosmos DB,
  or Azure Database for PostgreSQL with pgvector, at deployment time.
- **Presentation and channels:** customize a persona, compare classic chat with
  the AI Office view, and optionally expose the same backend through Microsoft
  365 Copilot Chat and Teams.
- **Administration:** demonstrate Microsoft Entra ID sign-in, an Admin app role,
  configuration changes, and an activity log.

## Screenshots

The repository's screenshots use its default persona and synthetic sample data.
Images are hosted in the source repository; no binaries are bundled here.

![AI Office view alongside the assistant's chat panel](https://raw.githubusercontent.com/jon-soong-msft/chat-with-your-data-solution-accelerator/main/docs/images/screenshot-office.png)

![Chat answer with inline citations and the source passage panel](https://raw.githubusercontent.com/jon-soong-msft/chat-with-your-data-solution-accelerator/main/docs/images/screenshot-chat.png)

![Live document ingestion pipeline](https://raw.githubusercontent.com/jon-soong-msft/chat-with-your-data-solution-accelerator/main/docs/images/screenshot-ingestion.png)

## Architecture

Azure Container Apps hosts the React frontend, FastAPI backend, Azure Functions
ingestion worker, and optional Microsoft 365 agent. Uploaded content passes through
Azure Storage queues to the ingestion worker, which prepares the retrieval index.
The backend uses Azure AI Foundry and the selected retrieval store to generate
streaming answers with citations.

The accelerator uses a user-assigned managed identity and Azure RBAC for service
access. Its default topology includes private networking, monitoring, and
autoscaling; an Application Gateway WAF edge is optional. Consult the
[architecture guide](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/architecture.md)
for the deployment boundaries and supported configurations.

## Prepare and run

1. Review the [deployment guide](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/DeploymentGuide.md)
   for current Azure CLI and Azure Developer CLI requirements, model availability,
   regional quota, topology choices, and Azure resource costs.
2. Arrange an Azure subscription with resource-creation and role-assignment
   permissions, plus the Microsoft Entra permissions needed for sign-in setup.
3. Follow the repository's [quick deploy instructions](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator#quick-deploy)
   to configure the environment and deploy with `azd up`.
4. Start with synthetic sample documents. Ask a question, inspect its citations
   and trace, then ingest another document and ask a question grounded in it.
5. If required, follow the [Microsoft 365 agent guide](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/m365_copilot_agent.md)
   for channel prerequisites, tenant policies, and publishing steps.
6. Follow the deployment guide's cleanup instructions when finished to avoid
   ongoing Azure charges.

## Source and attribution

This overview is adapted from the community accelerator's
[README](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/README.md).
See its [license](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/LICENSE.md)
and [Responsible AI Transparency FAQ](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/transparency_faq.md).

**[Open the Chat with Your Data repository ↗](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator)**
