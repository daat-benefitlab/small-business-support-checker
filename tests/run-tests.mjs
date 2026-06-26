import assert from 'node:assert/strict';
import { getSupportResult } from '../logic.js';

const base = {
  status: 'operating',
  needs: [],
  businessYears: 'over3',
  revenue: 'under100m',
  businessType: 'service',
  digitalStatus: 'none',
  hardships: [],
  region: '서울'
};

function getIds(result) {
  return result.primary.map((item) => item.id);
}

function getAllIds(result) {
  return [...result.primary, ...result.conditionCheck].map((item) => item.id);
}

function run(name, answers, check) {
  const result = getSupportResult({ ...base, ...answers });
  check(result);
  console.log(`✓ ${name}`);
}

run('T01 예비창업은 창업 경로가 최우선', {
  status: 'prestartup',
  needs: ['unknown'],
  businessYears: 'prestartup',
  revenue: 'none'
}, (result) => assert.equal(getIds(result)[0], 'startup'));

run('T02 운영자금 수요는 정책자금 경로', {
  needs: ['funding']
}, (result) => assert.ok(getIds(result).includes('policyFund')));

run('T03 온라인·디지털 수요는 두 경로를 함께 제시', {
  needs: ['sales', 'digital'],
  digitalStatus: 'growOnline'
}, (result) => {
  const ids = getIds(result);
  assert.ok(ids.includes('online'));
  assert.ok(ids.includes('digital'));
});

run('T04 경영위기와 운영자금은 정책·긴급 경로', {
  status: 'crisis',
  needs: ['funding']
}, (result) => {
  const ids = getAllIds(result);
  assert.ok(ids.includes('policyFund'));
  assert.ok(ids.includes('emergency'));
});

run('T05 재해·피해는 긴급경로 최우선', {
  hardships: ['disaster']
}, (result) => assert.equal(getIds(result)[0], 'emergency'));

run('T06 대출상환 부담은 채무부담 경로 최우선', {
  needs: ['debt'],
  hardships: ['loanBurden']
}, (result) => assert.equal(getIds(result)[0], 'debt'));

run('T07 폐업 예정은 폐업지원 경로 최우선', {
  status: 'closing',
  needs: ['closure_restart']
}, (result) => assert.equal(getIds(result)[0], 'closure'));

run('T08 이미 폐업한 경우 재기 경로 최우선', {
  status: 'closed',
  needs: ['closure_restart']
}, (result) => assert.equal(getIds(result)[0], 'restart'));

run('T09 체납·연체는 자동 탈락이 아니라 경고', {
  needs: ['funding'],
  hardships: ['arrears']
}, (result) => {
  assert.ok(getIds(result).includes('policyFund'));
  assert.ok(result.alerts.length > 0);
});

run('T10 무엇부터 볼지 모를 때도 기본 경로 출력', {
  needs: ['unknown']
}, (result) => assert.ok(getIds(result).includes('policyFund')));

run('T11 지역 선택은 중앙 결과에 영향 없음', {
  needs: ['funding'],
  region: '제주'
}, (result) => {
  assert.ok(getIds(result).includes('policyFund'));
  assert.match(result.regionGuide.title, /제주/);
});

run('T12 제조·디지털 수요는 소공인 경로 포함', {
  needs: ['digital'],
  businessType: 'manufacturing',
  digitalStatus: 'digitalNeed'
}, (result) => assert.ok(getIds(result).includes('manufacturing')));

run('T13 고정비 부담은 경영부담 경로', {
  needs: ['cost'],
  hardships: ['fixedCost']
}, (result) => assert.ok(getIds(result).includes('cost')));

run('T14 온라인 시작 준비는 판로 경로', {
  needs: ['sales'],
  digitalStatus: 'startOnline'
}, (result) => assert.ok(getIds(result).includes('online')));

run('T15 매출 없음은 정책자금 카드 조건확인 표시', {
  needs: ['funding'],
  revenue: 'none'
}, (result) => {
  const policy = result.primary.find((item) => item.id === 'policyFund');
  assert.equal(policy.condition, true);
});

run('T16 빈 선택값에도 안전한 기본 결과', {
  status: 'operating',
  needs: [],
  hardships: []
}, (result) => assert.ok(result.primary.length >= 1));

console.log('\n16개 핵심 로직 테스트 통과');
