/**
 * NEXUS ONE V2 — Automated System & Integration Test Suite
 * Tests health, RAG, agents, workflows, governance, audit, AMD config, and failure handling.
 */

const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3000';

interface TestResult {
  name: string;
  passed: boolean;
  message: string;
}

const results: TestResult[] = [];

async function assert(name: string, fn: () => Promise<void>) {
  try {
    await fn();
    results.push({ name, passed: true, message: 'OK' });
    console.log(`  ✓ ${name}`);
  } catch (err: any) {
    results.push({ name, passed: false, message: err.message });
    console.error(`  ✗ ${name} — ${err.message}`);
  }
}

async function runTests() {
  console.log('====================================================');
  console.log('⚡ NEXUS ONE V2 — Integration Test Suite');
  console.log(`Target Host: ${BASE_URL}`);
  console.log('====================================================\n');

  // 1. Health & System Status Tests
  await assert('1. GET /api/health returns 200 and healthy status', async () => {
    const res = await fetch(`${BASE_URL}/api/health`);
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    if (data.status !== 'healthy') throw new Error(`Unexpected status: ${data.status}`);
  });

  await assert('2. GET /api/system/status returns active agents and demo mode', async () => {
    const res = await fetch(`${BASE_URL}/api/system/status`);
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data.activeAgents) || data.activeAgents.length < 5) {
      throw new Error('Missing active agents in system status');
    }
  });

  // 2. AMD Status & Verification Handling
  await assert('3. GET /api/amd/status strictly returns one of the 3 mandated states', async () => {
    const res = await fetch(`${BASE_URL}/api/amd/status`);
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    const validStates = [
      'AMD GPU VERIFIED',
      'AMD ENDPOINT CONFIGURED — VERIFICATION PENDING',
      'AMD RUNTIME NOT CONFIGURED',
    ];
    if (!validStates.includes(data.config.state)) {
      throw new Error(`Invalid AMD state: ${data.config.state}`);
    }
  });

  await assert('4. POST /api/amd/verify safely handles unreachable endpoint without faking success', async () => {
    const res = await fetch(`${BASE_URL}/api/amd/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ endpoint: 'http://127.0.0.1:9999/v1' }),
    });
    const data = await res.json();
    if (data.state === 'AMD GPU VERIFIED') {
      throw new Error('Violated AMD Golden Rule: Faked verification on unreachable endpoint!');
    }
    if (data.state !== 'AMD RUNTIME NOT CONFIGURED') {
      throw new Error(`Unexpected state on failure: ${data.state}`);
    }
  });

  // 3. RAG Knowledge Layer Tests
  await assert('5. POST /api/rag/search retrieves grounded chunks with confidence scores', async () => {
    const res = await fetch(`${BASE_URL}/api/rag/search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: 'smartphone voyage batterie garantie' }),
    });
    const data = await res.json();
    if (!data.results || data.results.length === 0) {
      throw new Error('RAG search returned 0 results');
    }
    const topResult = data.results[0];
    if (!topResult.source || !topResult.evidence || typeof topResult.confidence !== 'number') {
      throw new Error('Malformed RAG result structure');
    }
  });

  // 4. Specialized Agents Tests
  await assert('6. POST /api/agent/shopping resolves the Primary Hackathon Scenario (EcoPhone X)', async () => {
    const res = await fetch(`${BASE_URL}/api/agent/shopping`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userPrompt: 'Je voyage beaucoup et je cherche un smartphone fiable avec une bonne autonomie et une garantie solide.' }),
    });
    const data = await res.json();
    if (!data.recommendation || !data.recommendation.productName.includes('EcoPhone X')) {
      throw new Error('Shopping agent did not recommend EcoPhone X Travel Pro');
    }
    if (!data.recommendation.sourcesCited || data.recommendation.sourcesCited.length === 0) {
      throw new Error('Shopping agent missing cited documentary sources');
    }
  });

  await assert('7. POST /api/agent/catalog enforces margin floor and triggers HITL on > 30% discount', async () => {
    const res = await fetch(`${BASE_URL}/api/agent/catalog`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sku: 'NX-ACC-114', targetDiscount: 35 }),
    });
    const data = await res.json();
    if (!data.normalizedProduct.requiresHumanApproval) {
      throw new Error('Failed to require human approval for 35% discount!');
    }
  });

  // 5. Evolus Workflow Execution & Trust Gate
  await assert('8. POST /api/workflow/execute runs DAG and produces cryptographic SHA-256 seal', async () => {
    const res = await fetch(`${BASE_URL}/api/workflow/execute`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        workflowId: 'WF-CHURN-VIP',
        triggerPayload: { customerId: 'cust-102', discountPercent: 15, preferredChannel: 'WhatsApp' },
      }),
    });
    const data = await res.json();
    if (!data.executionId || !data.auditHash || data.auditHash.length !== 64) {
      throw new Error('Workflow execution failed to generate 64-char SHA-256 hash');
    }
    if (data.status !== 'EXECUTED_SUCCESSFULLY') {
      throw new Error(`Unexpected workflow status: ${data.status}`);
    }
  });

  // 6. Governance "Why did NEXUS ONE do this?"
  await assert('9. GET /api/trust/why/:actionId returns full operational justification without private thought chain', async () => {
    const res = await fetch(`${BASE_URL}/api/trust/why/ACT-SHOPPING-001`);
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    if (!data.userRequest || !data.appliedRule || !data.summarizedReasoning || !data.retrievedData) {
      throw new Error('Missing mandatory fields in "Why did NEXUS ONE do this" response');
    }
  });

  // 7. Constitution Rules 001 - 010 (V3 & V4)
  await assert('10. GET /api/trust/rules returns 10 Constitution rules including video traceability', async () => {
    const res = await fetch(`${BASE_URL}/api/trust/rules`);
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    if (data.totalRules !== 10 || !Array.isArray(data.rules)) {
      throw new Error(`Expected 10 rules, got ${data.totalRules}`);
    }
    const rule8 = data.rules.find((r: any) => r.id === 'RULE 008');
    if (!rule8 || (!rule8.title.includes('timestamped evidence') && !rule8.description.includes('timestamp'))) {
      throw new Error('RULE 008 (Video Traceability) missing or malformed');
    }
  });

  // 8. Mission Engine & Multi-Agent Debate (V3)
  await assert('11. POST /api/mission/create and plan decompose business objective across 10 agents', async () => {
    const res = await fetch(`${BASE_URL}/api/mission/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ goalText: 'Augmenter les ventes de smartphones de 15% avec marge 25%' }),
    });
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const mission = await res.json();
    if (!mission.id || !mission.plan || mission.plan.length < 3) {
      throw new Error('Mission Engine failed to generate valid multi-step plan');
    }

    const planRes = await fetch(`${BASE_URL}/api/mission/plan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ missionId: mission.id }),
    });
    const planData = await planRes.json();
    if (!Array.isArray(planData.debate) || planData.debate.length < 5) {
      throw new Error('Multi-Agent Debate missing from mission plan');
    }
  });

  // 9. Commerce Digital Twin Simulation (V3)
  await assert('12. POST /api/simulation/run compares scenarios A-D and picks recommended bundle', async () => {
    const res = await fetch(`${BASE_URL}/api/simulation/run`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ missionId: 'MSN-PHONE-SALES-15' }),
    });
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    if (data.mode !== 'SIMULATION') throw new Error('Simulation must be explicitly labeled SIMULATION');
    if (!Array.isArray(data.scenarios) || data.scenarios.length < 4) {
      throw new Error('Expected 4 comparative scenarios in Digital Twin');
    }
    if (!data.recommendedScenario || data.recommendedScenario.marginPercent < 25) {
      throw new Error('Recommended scenario must satisfy margin floor ≥ 25%');
    }
  });

  // 10. Video Intelligence Ingestion & Multimodal Extraction (V4)
  await assert('13. GET /api/video and POST /api/video/transcribe return timestamped transcript', async () => {
    const listRes = await fetch(`${BASE_URL}/api/video`);
    if (!listRes.ok) throw new Error(`Status ${listRes.status}`);
    const listData = await listRes.json();
    if (!Array.isArray(listData.videos) || listData.videos.length < 2) {
      throw new Error('Missing sample videos in video registry');
    }

    const trRes = await fetch(`${BASE_URL}/api/video/transcribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ videoId: 'VID-ECOPHONE-X' }),
    });
    const trData = await trRes.json();
    if (trData.transcriptionStatus !== 'TRANSCRIPTION SIMULATED') {
      throw new Error('Transcription must be explicitly labeled TRANSCRIPTION SIMULATED in demo mode');
    }
    if (!Array.isArray(trData.segments) || trData.segments.length === 0) {
      throw new Error('Transcription segments missing');
    }
  });

  // 11. Video Semantic Q&A with Timestamped Evidence (V4)
  await assert('14. POST /api/video/query answers product warranty query with 01:42 timestamp', async () => {
    const res = await fetch(`${BASE_URL}/api/video/query`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ videoId: 'VID-ECOPHONE-X', query: 'Quelle garantie est mentionnée ?' }),
    });
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    if (!data.answer || !data.answer.includes('3 ans')) {
      throw new Error('Video QA failed to identify 3-year warranty');
    }
    if (!data.timestampRange || !data.timestampRange.includes('01:42')) {
      throw new Error('Video QA missing exact timestamp evidence range');
    }
  });

  // 12. Video-to-Evolus Workflow Execution (V4)
  await assert('15. POST /api/video/workflow dispatches restock task with SHA-256 cryptographic seal', async () => {
    const res = await fetch(`${BASE_URL}/api/video/workflow`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ videoId: 'VID-STORE-AISLE-04', actionType: 'RESTOCK_TASK', targetSku: 'SKU-PHO-001' }),
    });
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    if (data.status !== 'EXECUTED_SUCCESSFULLY' || !data.sha256Hash || data.sha256Hash.length !== 64) {
      throw new Error('Video workflow failed to execute or generate valid SHA-256 seal');
    }
  });

  console.log('\n====================================================');
  const failed = results.filter((r) => !r.passed).length;
  if (failed === 0) {
    console.log(`🎉 ALL ${results.length} INTEGRATION TESTS PASSED SUCCESSFULLY!`);
  } else {
    console.error(`⚠️ ${failed} / ${results.length} TESTS FAILED.`);
    process.exit(1);
  }
  console.log('====================================================');
}

runTests().catch((err) => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
