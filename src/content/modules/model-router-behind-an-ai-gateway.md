---
title: "Model router behind an AI gateway"
slug: model-router-behind-an-ai-gateway
excerpt: "Explore Microsoft Foundry model router behind an Azure API Management AI gateway, with approved access, token limits, and managed identity."
level_range: "L400"
duration_total: "4 hours"
order: 34
color: "#0078d4"
external_url: "https://ibranibeny.github.io/foundry-model-router-workshop/"
source_site: "https://ibranibeny.github.io/foundry-model-router-workshop/"
source_repo: "https://github.com/ibranibeny/foundry-model-router-workshop"
conversations: [ai-flow-human-ambition, trusted-secure-platform, agentify-processes, modernize-confidence]
solution_areas: [CAIP]
asset_type: "Workshop"
products: [AI Foundry, Model Router, APIM, AI Gateway, Claude, GPT, Grok, MAI, MicrosoftAIModelRouter]
---

# Model router behind an AI gateway

This workshop explores **Microsoft Foundry model router** behind an AI gateway using Contoso AI Studio, a browser-based demo. Applications send chat requests to one router deployment instead of choosing a model for each prompt.

The router selects a model suited to the request from a configured pool. The workshop covers custom model subsets including GPT, Claude, DeepSeek, Grok, and MAI, as well as balanced, quality, and cost routing modes; model availability and Claude deployment requirements depend on the subscription and region.

**Azure API Management** acts as the AI gateway. It validates Google or personal Microsoft account tokens, checks an approved subscription, applies token limits, and emits token metrics before forwarding requests to the backend.

Users request access through the demo, and authorized Contoso approvers approve, decline, or suspend requests in an administration console. The browser uses an API Management subscription key associated with the signed-in user; the gateway uses managed identity to call Foundry, where local authentication is disabled, so Foundry keys are not sent to the browser.

The demo also includes MAI-Image for image generation and MAI-Voice through Azure Speech for narration. Participants can explore the experience and follow the deployment runbook to provision Foundry, the gateway, identity registrations, policies, and smoke tests.

The guide discusses when to use model router and how to consider costs, then walks through changing the model pool and testing the deployed solution. Check current regional model availability, pricing, and subscription prerequisites before planning a deployment.

## Architecture

```mermaid
flowchart LR
    User[User] --> Browser[Contoso AI Studio on GitHub Pages]
    Browser -->|Sign in| Identity[Google or Microsoft account]
    Browser -->|Token and subscription key| APIM[Azure API Management AI gateway]
    Approver[Contoso approver] --> Admin[Approval console]
    Admin -->|Approve or suspend access| APIM
    APIM -->|Managed identity| Router[Foundry model router]
    Router --> Pool[Custom model pool]
    APIM -->|Managed identity| Image[Foundry MAI-Image]
    APIM --> Speech[Azure Speech MAI-Voice]
    APIM --> Metrics[Token metrics and logs]
```
