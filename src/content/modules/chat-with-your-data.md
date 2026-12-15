---
title: "Chat with Your Data — Grounded, Cited RAG on Azure AI Foundry"
slug: chat-with-your-data
excerpt: "Deploy a persona-branded RAG assistant with a single azd up that answers from your own documents with inline citations, in a web app, Microsoft 365 Copilot Chat and Teams. Built on Azure AI Foundry, Foundry IQ, Azure AI Search and Azure Container Apps."
level_range: "L200–L400"
duration_total: "~1 hour"
order: 36
color: "#5b5fc7"
source_site: "https://github.com/Azure-Samples/chat-with-your-data-solution-accelerator"
source_repo: "https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator"
conversations: [ubiquitous-innovation, amplify-intelligence]
solution_areas: [CAIP]
asset_type: "Demo"
products: [Azure AI Foundry, Foundry IQ, Azure AI Search, Azure Container Apps, Azure Functions, Azure Cosmos DB, Azure Database for PostgreSQL, Agent Framework, LangGraph, M365 Copilot, Microsoft Entra ID, Azure Developer CLI]
external_url: "https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator"
---

# Chat with Your Data — Grounded, Cited RAG on Azure AI Foundry

Ground a conversational assistant in your own documents and get answers with inline citations back to the source,
in a web app or in Microsoft 365 Copilot Chat and Teams.

[This repository](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator) is a reusable accelerator baseline built on Microsoft's open-source
[Chat with your data solution accelerator](https://github.com/Azure-Samples/chat-with-your-data-solution-accelerator).
It keeps the upstream architecture (FastAPI, React, Azure Functions, Azure AI Foundry and a pluggable retrieval layer)
and adds persona packages for rebranding, an animated **AI Office** view, a live document ingestion pipeline,
Microsoft 365 Copilot and Teams channels, Microsoft Entra ID sign-in with an Admin role and audit trail, an optional
Application Gateway WAF edge, and a fully automated `azd up`.

> **Note:** This is a community project. It is not an official Microsoft product and is not supported by Microsoft. See
> [SUPPORT.md](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/SUPPORT.md).

![The AI Office view: the assistant's isometric office beside the chat panel, with starter questions to begin a conversation](https://raw.githubusercontent.com/jon-soong-msft/chat-with-your-data-solution-accelerator/main/docs/images/screenshot-office.png)

> **Important:** With any AI solution you create using this accelerator, you are responsible for assessing all associated risks and
> complying with all applicable laws and safety standards. This accelerator is a starting point, not a turnkey
> production system. Evaluate retrieval quality, answer accuracy, and responsible-AI considerations against your own
> data before you rely on it. See the [Responsible AI Transparency FAQ](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/transparency_faq.md).

## Features

### From the upstream accelerator

- Answers grounded in your indexed documents, with inline citations back to the source.
- A document ingestion pipeline that parses, chunks, and embeds many [supported file types](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/supported_file_types.md), from uploads or public web pages.
- Azure AI Search with Cosmos DB, or PostgreSQL with pgvector, as the retrieval and chat-history store, chosen at deploy time.
- Two interchangeable orchestrators, Agent Framework (Foundry IQ) and LangGraph, sharing one grounding and citation pipeline.
- A streaming chat UI with a collapsible reasoning panel, [chat history](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/chat_history.md) and [speech-to-text](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/speech_to_text.md) input.
- Azure AI Content Safety screening, and a single user-assigned managed identity with Azure RBAC instead of application secrets.

### Added by this accelerator

| Feature | What it does | Guide |
|---|---|---|
| **Persona packages** | Every user-facing name, colour, image and line of copy, plus the deployment settings an organization needs, lives in one folder, so you can rebrand the accelerator without code changes. | [Persona packages](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/personas/README.md) |
| **AI Office view** | The assistant acts out each answer in an animated isometric office: it reads the question, pulls books from the knowledge library for each search, browses allow-listed websites, and writes the answer while pinning its sources. | [Admin and configuration](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/admin.md) |
| **Live ingestion pipeline** | Each uploaded file or URL gets an animated card that follows it through upload, parsing, chunking, embedding and indexing. | [Document ingestion](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/document_ingestion.md) |
| **Microsoft 365 Copilot and Teams** | An optional custom engine agent brings the same grounded, cited answers into Microsoft 365 Copilot Chat and Teams. | [Microsoft 365 Copilot agent](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/m365_copilot_agent.md) |
| **Sign-in, Admin role and audit trail** | `azd up` sets up Microsoft Entra ID sign-in. The admin console is limited to the Entra **Admin** app role, and an **Activity log** shows who changed the configuration or the documents, and when. | [Authentication setup](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/authentication_setup.md) |
| **Application Gateway WAF v2 edge** | Optional: the only way in from the internet, with the Microsoft Default Rule Set and Bot Manager rules, while every Container App stays private. | [Application Gateway WAF edge](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/app_gateway_waf.md) |
| **Domain-restricted web search** | The Agent Framework orchestrator can cite allow-listed websites alongside your documents. | [Customize azd parameters](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/customizing_azd_parameters.md#web-search) |
| **Answer traces** | "Show traces" opens an animated timeline of each step of an answer (thinking, each knowledge-base or web search, answer generation) with the end-to-end latency. | [Streaming responses](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/streaming_responses.md) |
| **Automated `azd up`** | A postprovision hook configures sign-in, builds the images in Azure Container Registry, rolls them out and runs the data-plane setup, so a deployment needs no manual steps. | [Deployment guide](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/DeploymentGuide.md) |
| **WAF-aligned by default** | Private networking, monitoring and autoscaling are on by default, with a one-line switch to a lighter development topology. | [Deployment guide](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/DeploymentGuide.md#31-choose-the-deployment-topology-optional) |

See [what this accelerator adds](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/fork_changes.md) for the architecture of each change, and the
[CHANGELOG](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/CHANGELOG.md) for the release notes.

## Screenshots

The screenshots use the default persona and the synthetic sample documents in [`data/`](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/tree/main/data).

| | |
|---|---|
| ![Chat answer with inline citations and the citation panel open](https://raw.githubusercontent.com/jon-soong-msft/chat-with-your-data-solution-accelerator/main/docs/images/screenshot-chat.png) | ![Answer trace timeline with the latency of each step](https://raw.githubusercontent.com/jon-soong-msft/chat-with-your-data-solution-accelerator/main/docs/images/screenshot-trace.png) |
| **Chat** — a grounded answer with inline citations; selecting a citation opens the source passage. | **Answer trace** — each step of the answer, with its latency. |
| ![Ingest data page with live pipeline cards for each document](https://raw.githubusercontent.com/jon-soong-msft/chat-with-your-data-solution-accelerator/main/docs/images/screenshot-ingestion.png) | ![Admin configuration page with the assistant type and orchestrator settings](https://raw.githubusercontent.com/jon-soong-msft/chat-with-your-data-solution-accelerator/main/docs/images/screenshot-admin-config.png) |
| **Document ingestion** — a live pipeline card per document, from upload to indexed. | **Configuration** — assistant type, instructions and orchestrator, changed at runtime. |
| ![Activity log listing admin actions with who, when and what](https://raw.githubusercontent.com/jon-soong-msft/chat-with-your-data-solution-accelerator/main/docs/images/screenshot-activity-log.png) | ![Welcome screen with the assistant greeting and starter questions](https://raw.githubusercontent.com/jon-soong-msft/chat-with-your-data-solution-accelerator/main/docs/images/screenshot-welcome.png) |
| **Activity log** — who changed the configuration or the documents, and when. | **Welcome** — the persona's greeting and "Try these next" starter questions. |

## Architecture

```mermaid
flowchart LR
  U[User browser] -->|HTTPS| AGW[Application Gateway WAF v2<br/>optional edge]
  U -.->|without the gateway| FE
  ENTRA[Microsoft Entra ID] -.sign-in.-> FE
  M365[Microsoft 365 Copilot Chat<br/>and Teams · optional] --> BOT[Azure Bot<br/>optional]
  AGW --> FE[Web app<br/>React SPA + /api proxy]
  BOT -->|/api/messages| AG
  subgraph ACA[Azure Container Apps environment]
    FE
    BE[Backend API<br/>FastAPI · internal]
    FN[Ingestion worker<br/>Azure Functions · internal]
    AG[Microsoft 365 agent<br/>optional]
  end
  FE -->|/api/* + SSE| BE
  AG -->|/api/conversation SSE| BE
  BE --> FDRY[Azure AI Foundry<br/>models · Foundry IQ ·<br/>Document Intelligence]
  BE --> CS[Content Safety]
  BE --> SPX[Speech]
  BE -->|upload + enqueue| STORE[(Azure Storage<br/>blobs + queues)]
  STORE -->|queue trigger| FN
  FN --> FDRY
  subgraph STORES[Retrieval + chat history: deploy-time choice]
    direction TB
    SEARCH[Azure AI Search<br/>knowledge base index]
    COSMOS[(Cosmos DB<br/>chat history + audit logs)]
    PG[(PostgreSQL + pgvector<br/>index, chat history + audit logs)]
  end
  BE -->|databaseType = cosmosdb| SEARCH
  BE -->|databaseType = cosmosdb| COSMOS
  BE -->|databaseType = postgresql| PG
  FN -->|index write| SEARCH
  FN -->|index write| PG
  MI[User-assigned managed identity + RBAC] -.-> FDRY
  MI -.-> SEARCH
  MI -.-> PG
  MI -.-> STORE
  MI -.-> ACR[Container Registry]
  ACR -.image pull.-> ACA
```

Everything runs on Azure Container Apps: a React web app with a small API proxy, a FastAPI backend, an Azure
Functions ingestion worker and, optionally, the Microsoft 365 agent. Only the web app (and the agent's messaging
endpoint) accept traffic from outside the environment; the backend and the ingestion worker are internal. The
backend calls Azure AI Foundry for models and retrieval, and stores its index, chat history and audit logs in either
Azure AI Search with Cosmos DB or PostgreSQL with pgvector. A user-assigned managed identity authorizes every call
through Azure RBAC, so there is no Key Vault and there are no application secrets to manage. With the default
WAF-aligned topology, the data-plane services sit behind private endpoints in a virtual network.

**How it works:** a signed-in user asks a question; the orchestrator retrieves the most relevant passages from the
index, screens the prompt with Content Safety, grounds the model on the retrieved context, and streams typed events
(`reasoning`, `tool`, `answer`, `citation`, `error`) back to the browser, which renders the answer with inline
citations and, in the AI Office view, acts the same events out. Ingestion runs separately: uploaded files and web
pages are queued, parsed, chunked, embedded and indexed, with live status on the admin page.

See the [architecture overview](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/architecture.md), and [what this accelerator adds](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/fork_changes.md) for
the full Azure deployment diagram.

## Channels

The same backend, grounding and citations serve every channel, so answers are consistent wherever people ask.

```mermaid
flowchart LR
  subgraph CH[Channels]
    WEB[Web app<br/>browser + Entra ID sign-in]
    COP[Microsoft 365 Copilot Chat]
    TEAMS[Microsoft Teams]
  end
  COP --> BOT[Azure Bot<br/>F0 · managed identity]
  TEAMS --> BOT
  BOT -->|POST /api/messages| AG[Microsoft 365 agent<br/>Microsoft 365 Agents SDK]
  WEB -->|/api/* + SSE| FE[Web app + API proxy]
  AG -->|POST /api/conversation · SSE| BE[CWYD backend]
  FE -->|POST /api/conversation · SSE| BE
  BE --> ORCH[Orchestrator + knowledge base<br/>grounded answer + citations]
```

| Channel | How to enable | Notes |
|---|---|---|
| Web app | On by default | Classic chat or the AI Office view, with Microsoft Entra ID sign-in. |
| Microsoft 365 Copilot Chat | `azd env set ENABLE_M365_AGENT true`, then `azd up` | A custom engine agent that works in Copilot Chat, also without a Microsoft 365 Copilot licence. |
| Microsoft Teams | Same agent as Copilot Chat | Installed for the deploying user through the Teams app catalog; Teams app-permission policies decide who else can see it. |

The Microsoft 365 agent is a thin client of the backend's conversation API: content safety, prompts, grounding and
chat history stay in the backend, and citations link back to the same documents as the web app. Its branding comes
from the persona package. See [Microsoft 365 Copilot custom engine agent](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/m365_copilot_agent.md) for the
prerequisites (the Teams **Upload custom apps** policy and the `Microsoft.BotService` resource provider) and the
publishing steps.

## Quick deploy

### Prerequisites

- An Azure subscription where you can create resources and assign roles (Contributor and User Access Administrator,
  or Owner). See [Azure account setup](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/azure_account_setup.md).
- Permission to create an app registration in Microsoft Entra ID for sign-in, and to assign its Admin app role
  (Application Administrator, Cloud Application Administrator or Global Administrator). See
  [Authentication setup](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/authentication_setup.md#admin-role).
- Model quota for `gpt-5.6-sol` (Global Standard) and `text-embedding-3-small` in your AI services region. See
  [Check quota](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/QuotaCheck.md).
- The [Azure Developer CLI](https://learn.microsoft.com/azure/developer/azure-developer-cli/install-azd) (1.18 or
  later, not 1.23.9) and the [Azure CLI](https://learn.microsoft.com/cli/azure/install-azure-cli) (2.87 or later),
  or open the repository in a ready-made environment:

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/jon-soong-msft/chat-with-your-data-solution-accelerator)
[![Open in Dev Containers](https://img.shields.io/static/v1?style=for-the-badge&label=Dev%20Containers&message=Open&color=blue&logo=visualstudiocode)](https://vscode.dev/redirect?url=vscode://ms-vscode-remote.remote-containers/cloneInVolume?url=https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator)

### Deploy

```shell
git clone https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator.git
cd chat-with-your-data-solution-accelerator
azd auth login
azd up
```

`azd up` asks for an environment name, a subscription and the regions, provisions the infrastructure with Bicep, and
then runs a postprovision hook that:

1. configures Microsoft Entra ID sign-in and makes you the first admin;
2. builds the images in Azure Container Registry and rolls them out;
3. creates the search index and knowledge base (or prepares pgvector);
4. with the Microsoft 365 agent enabled, publishes it to your Teams app catalog and installs it for you.

When it finishes, open the printed URL, sign in, select **Admin > Ingest data** and upload your documents (or the
samples in [`data/`](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/tree/main/data)), then ask a question. Select **Office view** in the header to watch the assistant work.

**For a quick demo or development deployment**, turn off the private network first. This skips the virtual network,
private endpoints, Azure Bastion and the jumpbox VM, so it deploys faster and costs much less:

```shell
azd env set ENABLE_PRIVATE_NETWORKING false
azd env set ENABLE_SCALABILITY false
```

Other common settings:

| Setting | Effect |
|---|---|
| `azd env set DATABASE_TYPE postgresql` | Use PostgreSQL with pgvector instead of Azure AI Search with Cosmos DB. |
| `azd env set ENABLE_M365_AGENT true` | Add the Microsoft 365 Copilot and Teams agent. |
| `azd env set ENABLE_APP_GATEWAY true` | Put an Application Gateway WAF v2 in front of the app (needs private networking). |
| `azd env set CWYD_WEB_SEARCH_ALLOWED_DOMAINS learn.microsoft.com` | Let the assistant cite these websites. |
| `azd env set CWYD_PERSONA <id>` | Use your own [persona package](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/personas/README.md). |

See the [deployment guide](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/DeploymentGuide.md) for every option, and
[customize azd parameters](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/customizing_azd_parameters.md) for the full list.

### Clean up

```shell
azd down --purge
```

Resources keep incurring charges until you delete them. `--purge` also releases the soft-deleted Azure AI accounts
and their model quota. The sign-in app registration is a tenant object; see
[deleting resources](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/delete_resource_group.md#3-delete-the-tenant-objects) to remove it.

### Costs

Pricing varies by region and usage. The [bill of materials](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/bom.md) prices a production-like deployment line
by line (≈ $1,760 / month for 30 users, including the Application Gateway, Bastion and the jumpbox). Most of the
fixed cost is the gateway, Azure AI Search S1, Bastion and the jumpbox; the variable cost is mostly model tokens,
about $0.09 per question. A development deployment without private networking, the gateway and the Microsoft 365
agent costs far less. Use the [Azure pricing calculator](https://azure.microsoft.com/pricing/calculator/) for your own
estimate.

| Service | Purpose | Pricing |
|---------|---------|---------|
| [Azure Container Apps](https://learn.microsoft.com/azure/container-apps/) | Hosts the web app, backend API, ingestion worker and Microsoft 365 agent. | [Pricing](https://azure.microsoft.com/pricing/details/container-apps/) |
| [Azure Container Registry](https://learn.microsoft.com/azure/container-registry/) | Builds and stores the container images. | [Pricing](https://azure.microsoft.com/pricing/details/container-registry/) |
| [Azure AI Foundry](https://learn.microsoft.com/azure/ai-foundry/) | Chat and embedding models, Foundry IQ retrieval, and Document Intelligence parsing. | [Pricing](https://azure.microsoft.com/pricing/details/cognitive-services/openai-service/) |
| [Azure AI Search](https://learn.microsoft.com/azure/search/) | Retrieval index in `cosmosdb` mode. | [Pricing](https://azure.microsoft.com/pricing/details/search/) |
| [Azure Cosmos DB](https://learn.microsoft.com/azure/cosmos-db/) | Chat history and audit logs in `cosmosdb` mode. | [Pricing](https://azure.microsoft.com/pricing/details/cosmos-db/) |
| [Azure Database for PostgreSQL](https://learn.microsoft.com/azure/postgresql/) | Index, chat history and audit logs in `postgresql` mode. | [Pricing](https://azure.microsoft.com/pricing/details/postgresql/flexible-server/) |
| [Azure Storage](https://learn.microsoft.com/azure/storage/) | Document blobs and ingestion queues. | [Pricing](https://azure.microsoft.com/pricing/details/storage/blobs/) |
| [Azure AI Content Safety](https://learn.microsoft.com/azure/ai-services/content-safety/) | Screens user prompts. | [Pricing](https://azure.microsoft.com/pricing/details/cognitive-services/content-safety/) |
| [Azure AI Speech](https://learn.microsoft.com/azure/ai-services/speech-service/) | Speech-to-text input. | [Pricing](https://azure.microsoft.com/pricing/details/cognitive-services/speech-services/) |
| [Azure Monitor / Application Insights](https://learn.microsoft.com/azure/azure-monitor/) | Logs, traces and diagnostics (on by default). | [Pricing](https://azure.microsoft.com/pricing/details/monitor/) |
| [Azure Virtual Network, Private Link and Bastion](https://learn.microsoft.com/azure/private-link/) | Private endpoints and in-network administration (on by default). | [Pricing](https://azure.microsoft.com/pricing/details/private-link/) |
| [Azure Bot Service](https://learn.microsoft.com/azure/bot-service/) | Microsoft 365 Copilot and Teams channels (optional, free tier). | [Pricing](https://azure.microsoft.com/pricing/details/bot-services/) |
| [Azure Application Gateway](https://learn.microsoft.com/azure/application-gateway/) | WAF v2 edge (optional). | [Pricing](https://azure.microsoft.com/pricing/details/application-gateway/) |

## Business scenario

Organizations hold large volumes of unstructured content, such as contracts, policies, product manuals and benefit
guides, that people search manually to answer questions or complete work. Chat with Your Data ingests that content
and provides a grounded chat experience, in the browser or in Microsoft 365, so employees get accurate, cited
answers in seconds.

> **Note:** The sample data shipped with this accelerator is synthetic and generated using Azure OpenAI Service. It is
> intended for demonstration purposes only.

| Use case | Persona | Challenge | Summary |
|---|---|---|---|
| Contract review and summarization | Legal professional, compliance officer | Reading and extracting key terms from large document sets is slow and error-prone. | Index contracts and query them in natural language, surfacing obligations, deadlines and clauses with citations. See [Contract assistant](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/contract_assistance.md). |
| Employee and HR assistance | HR professional, employee | Finding the right policy or benefits information across large knowledge bases takes too long. | Index HR policies and handbooks, then answer questions with citations, in the web app or in Teams. See [Employee assistant](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/employee_assistance.md). |
| Branded knowledge assistant | Any team or organization | Each deployment needs its own name, look, starter questions and settings. | Create a persona package for the assistant's identity, branding and AI Office copy, then deploy it with one setting. See [Persona packages](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/personas/README.md). |

## Documentation

| Guide | What it covers |
|-------|----------------|
| [Architecture overview](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/architecture.md) | How the solution is composed on Azure. |
| [What this accelerator adds](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/fork_changes.md) | The upstream baseline, each change layered on top, and the full Azure deployment diagram. |
| [Deployment guide](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/DeploymentGuide.md) | Full `azd up` walkthrough, topologies and clean-up. |
| [Customize azd parameters](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/customizing_azd_parameters.md) | Every setting you can change before deploying. |
| [Persona packages](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/personas/README.md) | Rebrand the assistant, web app, AI Office and Microsoft 365 app in one folder. |
| [Microsoft 365 Copilot agent](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/m365_copilot_agent.md) | The Copilot Chat and Teams channel: prerequisites, publishing and troubleshooting. |
| [Authentication setup](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/authentication_setup.md) | Microsoft Entra ID sign-in and the Admin app role. |
| [Application Gateway WAF edge](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/app_gateway_waf.md) | The optional WAF v2 edge with private Container Apps. |
| [Admin and configuration](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/admin.md) | Ingest data, configure the assistant, and review the activity log and audit trail. |
| [Document ingestion](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/document_ingestion.md) | How documents are parsed, chunked, indexed and tracked live. |
| [Supported file types](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/supported_file_types.md) | File formats the pipeline accepts. |
| [Streaming responses](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/streaming_responses.md) | How answers stream to the browser over typed SSE channels. |
| [Chat history](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/chat_history.md) | How conversations are stored and retrieved. |
| [Managed identity and RBAC](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/managed_identity.md) | The identity model and role assignments. |
| [Model configuration](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/model_configuration.md) | Configure models and prompts. |
| [Check quota](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/QuotaCheck.md) and [model quota settings](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/azure_openai_model_quota_settings.md) | Verify and manage model capacity. |
| [Bill of materials](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/bom.md) | A worked monthly cost estimate, line by line. |
| [PostgreSQL option](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/postgreSQL.md) | Deploy with PostgreSQL and pgvector. |
| [Speech-to-text](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/speech_to_text.md) | Voice input configuration. |
| [Local development](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/LocalDevelopmentSetup.md) | Run the stack locally with Docker Compose. |
| [Best practices](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/best_practices.md) | Retrieval, chunking, and production guidance. |
| [Troubleshooting](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/TroubleShootingSteps.md) | Common issues and fixes. |
| [Responsible AI FAQ](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/transparency_faq.md) | Responsible-AI transparency information. |

## Security

Chat with Your Data authenticates to Azure with a single user-assigned managed identity, and every downstream call
is authorized through Azure RBAC. There is no Key Vault and there are no application secrets to store or rotate. The
backend and ingestion worker are internal, sign-in is on by default, the admin API requires the Admin app role, and
the optional Application Gateway WAF makes every Container App private. See
[Managed identity and RBAC](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/managed_identity.md), [Authentication setup](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/authentication_setup.md) and
[Application Gateway WAF edge](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/app_gateway_waf.md).

Also consider:

- Enabling [GitHub secret scanning](https://docs.github.com/code-security/secret-scanning/about-secret-scanning) on any fork of this repository, and keeping environment-specific values in your azd environment (`.azure/<env>/.env`, git-ignored).
- Enabling [Microsoft Defender for Cloud](https://learn.microsoft.com/azure/defender-for-cloud) for continuous posture monitoring.

Report vulnerabilities privately as described in [SECURITY.md](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/SECURITY.md).

## Contributing and feedback

Contributions are welcome; see [CONTRIBUTING.md](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/CONTRIBUTING.md). Found a problem or have an idea?
[Open an issue](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/issues).

## Acknowledgements

This accelerator builds on the [Chat with your data solution accelerator](https://github.com/Azure-Samples/chat-with-your-data-solution-accelerator)
by Microsoft and its contributors, released under the MIT License. Check out related Microsoft solution accelerators:
[Document knowledge mining](https://github.com/microsoft/Document-Knowledge-Mining-Solution-Accelerator),
[Conversation knowledge mining](https://github.com/microsoft/Conversation-Knowledge-Mining-Solution-Accelerator) and
[Content processing](https://github.com/microsoft/content-processing-solution-accelerator).

## Responsible AI Transparency FAQ

Review how this accelerator handles responsible-AI considerations in the
[Responsible AI Transparency FAQ](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/docs/transparency_faq.md).

## License

This repository is licensed under the [MIT License](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/LICENSE.md). The dataset under the `data/` folder is licensed
under the [CDLA-Permissive-2 License](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/CDLA-Permissive-2.md).

See the repository [README](https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator/blob/main/README.md#trademarks) for trademarks and disclaimers.
