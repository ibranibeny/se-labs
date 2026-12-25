---
title: "L400 workshop · Real deployment Account & subscription masked Azure Arc from zero: an Indonesian datacenter, managed from Southeast Asia"
slug: l400-workshop-real-deployment-account-subscription-masked-azure-arc-from-zero-an-indonesian-datacenter-managed-from-southeast-asia
excerpt: "A step-by-step account of a real deployment: three servers and a Kubernetes cluster in Indonesia Central connected to Azure Arc, monitored and assessed against best practices — with real screenshots, an animated architecture flow and Well-Architected Framework notes."
level_range: "L400"
duration_total: "4 hours"
order: 37
color: "#0078d4"
external_url: "https://ibranibeny.github.io/azure-arc-real-deployment/"
source_site: "https://ibranibeny.github.io/azure-arc-real-deployment/"
source_repo: "https://github.com/ibranibeny/azure-arc-real-deployment"
conversations: [ubiquitous-innovation, amplify-intelligence, ai-ready-productivity, modernize-confidence]
solution_areas: [CAIP]
asset_type: "Demo"
products: [Azure Arc, Azure Kubernetes Service, SQL Server, Azure VM, Defender]
---

# L400 workshop · Real deployment Account & subscription masked Azure Arc from zero: an Indonesian datacenter, managed from Southeast Asia

This L400 workshop follows a real Azure Arc deployment, using Azure VMs in Indonesia Central to represent an on-premises datacenter. The environment includes Windows Server 2025, Ubuntu 24.04, SQL Server 2022 Enterprise, and a three-node AKS cluster.

The machines and cluster are connected to Azure Arc and managed from Southeast Asia, illustrating how Azure's control plane can extend management across a hybrid estate. Installing Azure Arc on Azure VMs is supported for evaluation and testing only; this guide is not a production deployment endorsement.

```mermaid
flowchart LR
    Operator[Operator in Southeast Asia] --> Arc[Azure Arc]
    subgraph IndonesiaCentral["Indonesia Central · simulated datacenter"]
        Windows[Windows Server 2025]
        Ubuntu[Ubuntu 24.04]
        SQL[SQL Server 2022 Enterprise]
        AKS[Three-node AKS cluster]
    end
    Arc --> Windows
    Arc --> Ubuntu
    Arc --> SQL
    Arc --> AKS
    Windows --> Monitor[Azure Monitor Agent · data collection rules · VM insights]
    Ubuntu --> Monitor
    SQL --> Assessment[SQL monitoring · best-practices assessment]
```

Real lab screenshots show the deployment while masking account, tenant, and subscription details. The guide is available in Bahasa Indonesia and English and walks through the deployment from its landing zone onward.

The walkthrough covers Azure Monitor Agent with data collection rules, VM insights, SQL Server monitoring and best-practices assessment, Windows Server Management enabled by Azure Arc, and machine-configuration security baselines.

An animated architecture with six data flows, a guided tour, and an animated onboarding sequence make the management paths easier to follow. Well-Architected Framework notes add a design lens, and the timeline reports elapsed time from the landing zone rather than calendar dates.
