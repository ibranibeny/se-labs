import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const BUILD_INDEX = path.join(ROOT, 'scripts', 'build-index.mjs');
const CATALOG_INDEX = path.join(ROOT, 'src', 'generated', 'catalog-index.json');

async function buildIndexAndReadModules() {
  execFileSync(process.execPath, [BUILD_INDEX], {
    cwd: ROOT,
    stdio: 'pipe',
  });

  const catalog = JSON.parse(await readFile(CATALOG_INDEX, 'utf8'));
  return catalog.modules;
}

function getModule(modules, slug) {
  const moduleEntry = modules.find((item) => item.slug === slug);
  assert.ok(moduleEntry, `Expected module ${slug} to exist in catalog-index.json`);
  return moduleEntry;
}

test('build-index includes Model router behind an AI gateway as an external workshop', async () => {
  const modules = await buildIndexAndReadModules();
  const slug = 'model-router-behind-an-ai-gateway';
  const asset = getModule(modules, slug);

  assert.equal(modules.filter((item) => item.slug === slug).length, 1);
  assert.equal(asset.title, 'Model router behind an AI gateway');
  assert.equal(asset.assetType, 'Workshop');
  assert.equal(asset.durationTotal, '4 hours');
  assert.equal(asset.externalUrl, 'https://ibranibeny.github.io/foundry-model-router-workshop/');
  assert.equal(asset.sourceSite, asset.externalUrl);
  assert.equal(asset.sourceRepo, 'https://github.com/ibranibeny/foundry-model-router-workshop');
  assert.deepStrictEqual(asset.levels, [400]);
  assert.deepStrictEqual(asset.solutionAreas, ['CAIP']);
  assert.deepStrictEqual(asset.conversations, [
    'ai-flow-human-ambition',
    'trusted-secure-platform',
    'agentify-processes',
    'modernize-confidence',
  ]);
  assert.deepStrictEqual(asset.products, [
    'AI Foundry', 'Model Router', 'APIM', 'AI Gateway', 'Claude', 'GPT', 'Grok', 'MAI',
    'MicrosoftAIModelRouter',
  ]);
  assert.deepStrictEqual(asset.labSlugs, []);
});

test('build-index includes MAI, Explain from Zero as an external draft L300 demo', async () => {
  const modules = await buildIndexAndReadModules();
  const slug = 'mai-explain-from-zero';
  const asset = getModule(modules, slug);

  assert.equal(modules.filter((item) => item.slug === slug).length, 1);
  assert.equal(asset.title, 'MAI, Explain from Zero');
  assert.equal(asset.assetType, 'Demo');
  assert.equal(asset.draft, true);
  assert.equal(asset.levelRange, 'L300');
  assert.equal(asset.durationTotal, '~2 hours');
  assert.equal(asset.order, 35);
  assert.equal(asset.externalUrl, 'https://ibranibeny.github.io/mai-explained/#/1');
  assert.equal(asset.sourceSite, asset.externalUrl);
  assert.equal(asset.sourceRepo, 'https://github.com/ibranibeny/mai-explained');
  assert.deepStrictEqual(asset.levels, [300]);
  assert.deepStrictEqual(asset.solutionAreas, ['CAIP']);
  assert.deepStrictEqual(asset.conversations, [
    'ubiquitous-innovation',
    'amplify-intelligence',
    'ai-ready-productivity',
  ]);
  assert.deepStrictEqual(asset.labSlugs, []);
});

test('build-index includes the real-deployment Azure Arc L400 demo', async () => {
  const modules = await buildIndexAndReadModules();
  const slug =
    'l400-workshop-real-deployment-account-subscription-masked-azure-arc-from-zero-an-indonesian-datacenter-managed-from-southeast-asia';
  const asset = getModule(modules, slug);

  assert.equal(modules.filter((item) => item.slug === slug).length, 1);
  assert.equal(asset.assetType, 'Demo');
  assert.equal(asset.levelRange, 'L400');
  assert.equal(asset.durationTotal, '4 hours');
  assert.equal(asset.order, 37);
  assert.equal(asset.externalUrl, 'https://ibranibeny.github.io/azure-arc-real-deployment/');
  assert.equal(asset.sourceSite, asset.externalUrl);
  assert.equal(asset.sourceRepo, 'https://github.com/ibranibeny/azure-arc-real-deployment');
  assert.deepStrictEqual(asset.levels, [400]);
  assert.deepStrictEqual(asset.solutionAreas, ['CAIP']);
  assert.deepStrictEqual(asset.conversations, [
    'ubiquitous-innovation',
    'amplify-intelligence',
    'ai-ready-productivity',
    'modernize-confidence',
  ]);
  assert.deepStrictEqual(asset.products, [
    'Azure Arc',
    'Azure Kubernetes Service',
    'SQL Server',
    'Azure VM',
    'Defender',
  ]);
  assert.deepStrictEqual(asset.labSlugs, []);
});

test('build-index derives levels for external assets from level_range', async () => {
  const modules = await buildIndexAndReadModules();

  assert.deepStrictEqual(getModule(modules, 'azure-localbox-deployment-guide').levels, [300, 400]);
  assert.deepStrictEqual(getModule(modules, 'apim-aca-openai-workshop').levels, [400]);
  assert.deepStrictEqual(
    getModule(modules, 'explore-the-schema-optimize-in-ssms-using-github-copilot').levels,
    [300],
  );
  assert.deepStrictEqual(
    getModule(modules, 'content-understanding-build-a-document-app-that-can-explain-itself').levels,
    [400],
  );
  assert.deepStrictEqual(getModule(modules, 'foundry-agent-service-portal').levels, [100, 200, 300]);
});

test('build-index includes Fabric NL2GQL as an external L400 workshop', async () => {
  const modules = await buildIndexAndReadModules();
  const asset = getModule(modules, 'fabric-nl2gql');

  assert.equal(asset.title, 'Fabric NL2GQL');
  assert.equal(asset.assetType, 'Workshop');
  assert.equal(asset.draft, true);
  assert.equal(asset.externalUrl, 'https://ibranibeny.github.io/fabric-nl2gql-demo/');
  assert.equal(asset.sourceSite, asset.externalUrl);
  assert.equal(asset.sourceRepo, 'https://github.com/ibranibeny/fabric-nl2gql-demo');
  assert.deepStrictEqual(asset.levels, [400]);
  assert.deepStrictEqual(asset.solutionAreas, ['CAIP']);
  assert.deepStrictEqual(asset.conversations, ['unified-data-ai-estate', 'ubiquitous-innovation']);
  assert.ok(asset.products.includes('Microsoft Fabric'));
  assert.deepStrictEqual(asset.labSlugs, []);
});

test('build-index includes Understanding the Agent Harness as an external workshop', async () => {
  const modules = await buildIndexAndReadModules();
  const asset = getModule(modules, 'understanding-the-agent-harness');

  assert.equal(asset.title, 'Workshop: Understanding the Agent Harness');
  assert.equal(asset.assetType, 'Workshop');
  assert.equal(asset.externalUrl, 'https://ibranibeny.github.io/agent-harness-workshop/');
  assert.equal(asset.sourceSite, asset.externalUrl);
  assert.equal(asset.sourceRepo, 'https://github.com/ibranibeny/agent-harness-workshop');
  assert.equal(asset.durationTotal, '150 minutes + optional 60-minute L400 extension');
  assert.deepStrictEqual(asset.levels, [400]);
  assert.deepStrictEqual(asset.solutionAreas, ['CAIP']);
  assert.deepStrictEqual(asset.conversations, ['ubiquitous-innovation', 'trusted-secure-platform']);
  assert.ok(asset.products.includes('Microsoft Foundry'));
  assert.deepStrictEqual(asset.labSlugs, []);
});

test('build-index includes GitHub Copilot: from AI pair programmer to agentic SDLC', async () => {
  const modules = await buildIndexAndReadModules();
  const asset = getModule(modules, 'github-copilot-from-ai-pair-programmer-to-agentic-sdlc');

  assert.equal(asset.title, 'GitHub Copilot: from AI pair programmer to agentic SDLC');
  assert.equal(asset.assetType, 'Workshop');
  assert.equal(asset.order, 29);
  assert.equal(asset.durationTotal, '4 hours');
  assert.equal(
    asset.externalUrl,
    'https://ibranibeny.github.io/contoso-ghcp-l400-workshop/',
  );
  assert.equal(asset.sourceSite, asset.externalUrl);
  assert.deepStrictEqual(asset.levels, [400]);
  assert.deepStrictEqual(asset.solutionAreas, ['CAIP']);
  assert.deepStrictEqual(asset.conversations, [
    'ai-flow-human-ambition',
    'ubiquitous-innovation',
    'amplify-intelligence',
    'ai-ready-productivity',
    'agentify-processes',
    'modernize-confidence',
  ]);
  assert.deepStrictEqual(asset.labSlugs, []);
});

test('build-index includes From business requirement to production with GitHub and AI', async () => {
  const modules = await buildIndexAndReadModules();
  const asset = getModule(modules, 'from-business-requirement-to-production-with-github-and-ai');

  assert.equal(asset.title, 'From business requirement to production with GitHub and AI');
  assert.equal(asset.assetType, 'Workshop');
  assert.equal(asset.order, 30);
  assert.equal(asset.levelRange, 'L400');
  assert.equal(asset.durationTotal, '4 hours');
  assert.equal(asset.color, '#0078d4');
  assert.equal(asset.draft, true);
  assert.equal(
    asset.externalUrl,
    'https://ibranibeny.github.io/contoso-github-ai-workshop/index.html',
  );
  assert.equal(asset.sourceSite, asset.externalUrl);
  assert.deepStrictEqual(asset.levels, [400]);
  assert.deepStrictEqual(asset.solutionAreas, ['CAIP']);
  assert.deepStrictEqual(asset.conversations, [
    'ai-flow-human-ambition',
    'ubiquitous-innovation',
    'amplify-intelligence',
    'ai-ready-productivity',
    'agentify-processes',
    'modernize-confidence',
    'unified-data-ai-estate',
  ]);
  assert.deepStrictEqual(asset.products, ['GitHub', 'GitHub Copilot']);
  assert.deepStrictEqual(asset.labSlugs, []);
});

test('build-index includes DNS Private Resolver as an external draft L400 demo', async () => {
  const modules = await buildIndexAndReadModules();
  const slug = 'replace-dns-forwarder-vms-with-azure-dns-private-resolver';
  const asset = getModule(modules, slug);

  assert.equal(modules.filter((item) => item.slug === slug).length, 1);
  assert.equal(asset.title, 'Replace DNS forwarder VMs with Azure DNS Private Resolver');
  assert.equal(asset.assetType, 'Demo');
  assert.equal(asset.order, 31);
  assert.equal(asset.levelRange, 'L400');
  assert.equal(asset.durationTotal, '4 hours');
  assert.equal(asset.color, '#0078d4');
  assert.equal(asset.draft, true);
  assert.equal(asset.externalUrl, 'https://ibranibeny.github.io/contoso-dns-private-resolver-lab/');
  assert.equal(asset.sourceSite, asset.externalUrl);
  assert.deepStrictEqual(asset.levels, [400]);
  assert.deepStrictEqual(asset.solutionAreas, ['CAIP']);
  assert.deepStrictEqual(asset.conversations, ['amplify-intelligence', 'modernize-confidence']);
  assert.deepStrictEqual(asset.products, ['GitHub', 'GitHub Copilot']);
  assert.deepStrictEqual(asset.labSlugs, []);
});

test('build-index includes the Ship It, Dewi! agent-native SDLC comic workshop', async () => {
  const modules = await buildIndexAndReadModules();
  const slug =
    'learn-github-github-copilot-and-the-agent-native-sdlc-then-live-the-hands-on-workshop-as-a-story-one-click-at-a-time';
  const asset = getModule(modules, slug);

  assert.equal(modules.filter((item) => item.slug === slug).length, 1);
  assert.equal(
    asset.title,
    'Learn GitHub, GitHub Copilot and the agent-native SDLC. Then live the hands-on workshop as a story, one click at a time.',
  );
  assert.equal(asset.assetType, 'Workshop');
  assert.equal(asset.order, 32);
  assert.equal(asset.levelRange, 'L400');
  assert.equal(asset.durationTotal, '~4 hours');
  assert.equal(asset.color, '#0040d6');
  assert.equal(asset.externalUrl, 'https://ibranibeny.github.io/gh-agentic-engineering-comic/');
  assert.equal(asset.sourceSite, asset.externalUrl);
  assert.equal(asset.sourceRepo, 'https://github.com/ibranibeny/gh-agentic-engineering-comic');
  assert.deepStrictEqual(asset.levels, [400]);
  assert.deepStrictEqual(asset.solutionAreas, ['CAIP']);
  assert.deepStrictEqual(asset.conversations, [
    'ai-flow-human-ambition',
    'ubiquitous-innovation',
    'amplify-intelligence',
    'ai-ready-productivity',
    'agentify-processes',
    'modernize-confidence',
    'unified-data-ai-estate',
  ]);
  assert.deepStrictEqual(asset.products, ['GitHub', 'GitHub Copilot', 'GitHub Codespaces']);
  assert.deepStrictEqual(asset.labSlugs, []);
});

test('build-index includes Fabric inbound and outbound private networking demo', async () => {
  const modules = await buildIndexAndReadModules();
  const asset = getModule(modules, 'fabric-inbound-outbound-private-networking');

  assert.equal(asset.title, 'Fabric inbound & outbound private networking');
  assert.equal(asset.assetType, 'Demo');
  assert.equal(asset.sourceSite, 'https://ibranibeny.github.io/workshops/fabric-private-networking-l400/');
  assert.equal(asset.durationTotal, '~4 hours');
  assert.deepStrictEqual(asset.levels, [400]);
  assert.deepStrictEqual(asset.solutionAreas, ['CAIP']);
  assert.deepStrictEqual(asset.conversations, [
    'ubiquitous-innovation',
    'amplify-intelligence',
    'modernize-confidence',
    'unified-data-ai-estate',
  ]);
  assert.deepStrictEqual(asset.products, ['Fabric', 'Private Endpoint', 'VM', 'SQL Server', 'Workspace']);
  assert.deepStrictEqual(asset.labSlugs, []);
});

test('build-index includes Content Processing Tower Inspection extension demo', async () => {
  const modules = await buildIndexAndReadModules();
  const asset = getModule(modules, 'content-processing-tower-inspection');

  assert.equal(asset.title, 'Content Processing Gold Standard — Tower Inspection extension');
  assert.equal(asset.assetType, 'Demo');
  assert.equal(asset.sourceSite, 'https://aka.ms/CSAGoldStandards/ContentProcessing');
  assert.equal(asset.sourceRepo, 'https://github.com/jon-soong-msft/content-processing-tower-inspection');
  assert.equal(asset.durationTotal, '~2 hours');
  assert.equal(asset.order, 28);
  assert.deepStrictEqual(asset.levels, [300]);
  assert.deepStrictEqual(asset.solutionAreas, ['CAIP']);
  assert.deepStrictEqual(asset.conversations, ['amplify-intelligence', 'agentify-processes']);
  assert.deepStrictEqual(asset.products, [
    'Azure AI Content Understanding',
    'Azure AI Foundry',
    'GPT-5.1',
    'Azure Container Apps',
    'Azure Cosmos DB',
    'Azure Storage',
    'Azure Developer CLI',
  ]);
  assert.equal(asset.draft, false);
  assert.deepStrictEqual(asset.labSlugs, []);
});

test('build-index includes Chat with Your Data as a non-draft external demo', async () => {
  const modules = await buildIndexAndReadModules();
  const slug = 'chat-with-your-data';
  const asset = getModule(modules, slug);

  assert.equal(modules.filter((item) => item.slug === slug).length, 1);
  assert.equal(asset.title, 'Chat with Your Data — Grounded, Cited RAG on Azure AI Foundry');
  assert.equal(asset.assetType, 'Demo');
  assert.equal(asset.draft, false);
  assert.equal(asset.levelRange, 'L200–L400');
  assert.equal(asset.durationTotal, '~1 hour');
  assert.equal(asset.order, 36);
  assert.equal(asset.color, '#5b5fc7');
  assert.equal(
    asset.externalUrl,
    'https://github.com/jon-soong-msft/chat-with-your-data-solution-accelerator',
  );
  assert.equal(asset.sourceRepo, asset.externalUrl);
  assert.equal(
    asset.sourceSite,
    'https://github.com/Azure-Samples/chat-with-your-data-solution-accelerator',
  );
  assert.deepStrictEqual(asset.levels, [200, 300, 400]);
  assert.deepStrictEqual(asset.solutionAreas, ['CAIP']);
  assert.deepStrictEqual(asset.conversations, ['ubiquitous-innovation', 'amplify-intelligence']);
  assert.deepStrictEqual(asset.products, [
    'Azure AI Foundry',
    'Foundry IQ',
    'Azure AI Search',
    'Azure Container Apps',
    'Azure Functions',
    'Azure Cosmos DB',
    'Azure Database for PostgreSQL',
    'Agent Framework',
    'LangGraph',
    'M365 Copilot',
    'Microsoft Entra ID',
    'Azure Developer CLI',
  ]);
  assert.deepStrictEqual(asset.labSlugs, []);
});
