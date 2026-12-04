---
title: "Cloud PKI certificates as the key to a private company portal"
slug: cloud-pki-certificates-as-the-key-to-a-private-company-portal
excerpt: "An iPhone managed by Intune receives a certificate from Microsoft Cloud PKI, uses it to open an IKEv2/IPsec point-to-site tunnel to an Azure VPN gateway, and reaches a company portal on Azure Container Apps that is only published through Azure Private Link."
level_range: "L400"
duration_total: "4 hours"
color: "#0078d4"
external_url: "https://ibranibeny.github.io/contoso-cloudpki-vpn-lab/"
source_site: "https://ibranibeny.github.io/contoso-cloudpki-vpn-lab/"
source_repo: "https://github.com/ibranibeny/contoso-cloudpki-vpn-lab"
conversations: [ubiquitous-innovation, amplify-intelligence, unified-data-ai-estate]
solution_areas: [Security]
asset_type: "Demo"
products: [Intune, Cloud PKI]
---

# Cloud PKI certificates as the key to a private company portal

This demo follows an Intune-managed iPhone from certificate enrollment to a private company portal, showing how device identity and private networking work together without exposing the application to the public internet.

Start with the public key infrastructure concepts behind certificate authentication: a trusted root CA signs an issuing CA, which issues a client certificate, and a relying party verifies the certificate chain and the device's proof of possession.

Microsoft Cloud PKI provides the root and issuing CAs for the scenario, while Intune uses a SCEP certificate profile to enroll the iPhone. The device generates and holds its private key, and the issued certificate identifies it to services that trust the Cloud PKI CAs.

An Intune VPN profile configures the iPhone's native IKEv2 client to establish a point-to-site IPsec tunnel to an Azure VPN gateway. The gateway trusts the configured Cloud PKI CAs and uses the client certificate for authentication.

Once connected, the phone uses private DNS resolution to reach a company portal hosted on Azure Container Apps through Azure Private Link. Public network access for the Container Apps environment is disabled, so the portal is reachable through its private endpoint rather than a public application endpoint.

The published guide walks through the architecture, Bicep deployment, Cloud PKI and Intune configuration, iPhone connection, validation, troubleshooting, certificate revocation, and cleanup. [Open the Contoso Cloud PKI VPN lab ↗](https://ibranibeny.github.io/contoso-cloudpki-vpn-lab/).
