import { POLICIES } from './policy-data.js';

const POLICY_BY_ID = Object.fromEntries(POLICIES.map((policy) => [policy.id, policy]));

const has = (list, value) => Array.isArray(list) && list.includes(value);

function blankScoreMap() {
  return Object.fromEntries(
    POLICIES.map((policy) => [policy.id, { score: 0, reasons: [], condition: false }])
  );
}

function add(scoreMap, policyId, points, reason) {
  const entry = scoreMap[policyId];
  if (!entry) return;
  entry.score += points;
  if (reason && !entry.reasons.includes(reason)) entry.reasons.push(reason);
}

function markCondition(scoreMap, policyId) {
  if (scoreMap[policyId]) scoreMap[policyId].condition = true;
}

function normalizeMulti(value) {
  return Array.isArray(value) ? value : [];
}

export function getSupportResult(rawAnswers = {}) {
  const answers = {
    status: rawAnswers.status || '',
    needs: normalizeMulti(rawAnswers.needs),
    businessYears: rawAnswers.businessYears || '',
    revenue: rawAnswers.revenue || '',
    businessType: rawAnswers.businessType || '',
    digitalStatus: rawAnswers.digitalStatus || '',
    hardships: normalizeMulti(rawAnswers.hardships),
    region: rawAnswers.region || ''
  };

  const scoreMap = blankScoreMap();
  const excluded = new Set();
  const alerts = [];

  const addStatusExclusions = (...ids) => ids.forEach((id) => excluded.add(id));

  if (answers.status === 'prestartup') {
    add(scoreMap, 'startup', 30, '현재 예비창업 단계입니다.');
    addStatusExclusions('policyFund', 'emergency', 'debt', 'cost', 'digital', 'online', 'manufacturing', 'closure', 'restart');
  }

  if (answers.status === 'operating') {
    add(scoreMap, 'policyFund', 3, '현재 영업 중입니다.');
  }

  if (answers.status === 'crisis') {
    add(scoreMap, 'policyFund', 5, '매출 감소·경영위기 상황입니다.');
    add(scoreMap, 'emergency', 5, '경영위기 관련 지원 경로를 함께 확인할 필요가 있습니다.');
    add(scoreMap, 'restart', 2, '경영개선·재기 경로도 함께 확인할 수 있습니다.');
  }

  if (answers.status === 'closing') {
    add(scoreMap, 'closure', 30, '폐업을 준비 중입니다.');
    add(scoreMap, 'restart', 7, '폐업 이후 재기 계획도 함께 확인할 수 있습니다.');
    addStatusExclusions('cost', 'digital', 'online', 'manufacturing');
  }

  if (answers.status === 'closed') {
    add(scoreMap, 'restart', 30, '이미 폐업한 상태입니다.');
    add(scoreMap, 'startup', 5, '재창업을 계획한다면 창업지원도 확인할 수 있습니다.');
    addStatusExclusions('policyFund', 'emergency', 'debt', 'cost', 'digital', 'online', 'manufacturing', 'closure');
  }

  if (has(answers.needs, 'funding')) {
    add(scoreMap, 'policyFund', 12, '운영자금·대출 지원을 선택했습니다.');
  }
  if (has(answers.needs, 'debt')) {
    add(scoreMap, 'debt', 13, '기존 대출 부담 완화를 선택했습니다.');
  }
  if (has(answers.needs, 'cost')) {
    add(scoreMap, 'cost', 12, '고정비 부담 완화를 선택했습니다.');
  }
  if (has(answers.needs, 'sales')) {
    add(scoreMap, 'online', 12, '온라인 판매·홍보 지원을 선택했습니다.');
  }
  if (has(answers.needs, 'digital')) {
    add(scoreMap, 'digital', 12, '디지털·AI 도입을 선택했습니다.');
  }
  if (has(answers.needs, 'closure_restart')) {
    if (answers.status === 'closing') {
      add(scoreMap, 'closure', 10, '폐업·재기 지원을 선택했습니다.');
    } else {
      add(scoreMap, 'restart', 10, '폐업·재기 지원을 선택했습니다.');
    }
  }
  if (has(answers.needs, 'unknown')) {
    if (answers.status === 'operating') {
      add(scoreMap, 'policyFund', 4, '현재 사업 단계에서 기본적으로 확인할 자금 경로입니다.');
      add(scoreMap, 'cost', 2, '경영부담 완화 지원도 함께 확인할 수 있습니다.');
    }
    if (answers.status === 'crisis') {
      add(scoreMap, 'policyFund', 4, '경영안정 관련 자금 경로를 먼저 확인할 수 있습니다.');
      add(scoreMap, 'emergency', 3, '긴급 지원 공고 여부를 함께 확인할 수 있습니다.');
    }
  }

  if (answers.businessType === 'manufacturing') {
    add(scoreMap, 'manufacturing', 12, '제조·소공인 사업 형태를 선택했습니다.');
    if (has(answers.needs, 'digital') || answers.digitalStatus === 'digitalNeed') {
      add(scoreMap, 'manufacturing', 5, '공정개선·디지털 전환 수요가 있습니다.');
    }
  }

  if (['food', 'service', 'retail', 'market'].includes(answers.businessType)) {
    add(scoreMap, 'digital', 2, '매장형·생활밀착 업종에서 활용 가능한 디지털 경로입니다.');
  }

  if (answers.digitalStatus === 'startOnline') {
    add(scoreMap, 'online', 8, '온라인 판매 시작을 준비 중입니다.');
  }
  if (answers.digitalStatus === 'growOnline') {
    add(scoreMap, 'online', 9, '온라인 매출 확대가 필요합니다.');
  }
  if (answers.digitalStatus === 'digitalNeed') {
    add(scoreMap, 'digital', 9, 'AI·자동화·디지털 도입 수요가 있습니다.');
  }

  if (has(answers.hardships, 'salesDown')) {
    add(scoreMap, 'policyFund', 4, '최근 매출 감소 상황을 선택했습니다.');
    add(scoreMap, 'restart', 2, '경영개선·재기 경로를 함께 확인할 수 있습니다.');
  }
  if (has(answers.hardships, 'fixedCost')) {
    add(scoreMap, 'cost', 6, '고정비 부담이 큰 상황입니다.');
  }
  if (has(answers.hardships, 'loanBurden')) {
    add(scoreMap, 'debt', 8, '기존 대출 상환 부담이 큰 상황입니다.');
  }
  if (has(answers.hardships, 'disaster')) {
    add(scoreMap, 'emergency', 18, '재해·피해 등 긴급 상황을 선택했습니다.');
    markCondition(scoreMap, 'emergency');
  }
  if (has(answers.hardships, 'arrears')) {
    markCondition(scoreMap, 'policyFund');
    markCondition(scoreMap, 'debt');
    alerts.push('세금 체납 또는 금융 연체가 있다면 정책자금·대환 경로의 제한 사유가 될 수 있습니다. 자동으로 불가능하다고 단정하지 말고, 정리 가능 여부와 개별 공고의 제한 기준을 먼저 확인하세요.');
  }

  if (answers.revenue === 'none') {
    markCondition(scoreMap, 'policyFund');
    markCondition(scoreMap, 'cost');
  }
  if (answers.revenue === 'unknown') {
    markCondition(scoreMap, 'cost');
  }

  const sorted = Object.entries(scoreMap)
    .filter(([id, value]) => value.score > 0 && !excluded.has(id))
    .sort((a, b) => b[1].score - a[1].score)
    .map(([id, value]) => ({ ...POLICY_BY_ID[id], ...value }));

  let primary = sorted.filter((item) => item.score >= 7).slice(0, 3);
  let conditionCheck = sorted
    .filter((item) => item.score >= 2)
    .filter((item) => !primary.some((primaryItem) => primaryItem.id === item.id))
    .slice(0, 3);

  if (primary.length === 0) {
    const fallbackByStatus = {
      prestartup: 'startup',
      operating: 'policyFund',
      crisis: 'policyFund',
      closing: 'closure',
      closed: 'restart'
    };
    const fallbackId = fallbackByStatus[answers.status] || 'policyFund';
    const fallback = POLICY_BY_ID[fallbackId];
    primary = [{
      ...fallback,
      score: 1,
      condition: true,
      reasons: ['입력한 현재 상황을 기준으로 먼저 확인할 기본 지원 경로입니다.']
    }];
    conditionCheck = [];
  }

  const regionName = answers.region || '사업장 소재 지역';
  return {
    primary,
    conditionCheck,
    alerts,
    regionGuide: {
      title: `${regionName} 지역 추가 지원도 확인하세요`,
      description: '중앙정부 지원 외에도 시·도, 시·군·구, 지역신용보증재단에서 특례보증·임차료·판로·상권 활성화 사업을 별도로 공고할 수 있습니다.',
      officialUrl: 'https://www.bizinfo.go.kr/',
      blogUrl: null
    }
  };
}
