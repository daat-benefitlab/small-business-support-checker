export const UPDATED_AT = '2026-06-27';

export const OFFICIAL_PORTALS = {
  policyFund: {
    label: '소상공인 정책자금 공식 안내',
    url: 'https://ols.semas.or.kr/'
  },
  semas: {
    label: '소상공인시장진흥공단 공식 안내',
    url: 'https://www.semas.or.kr/'
  },
  bizinfo: {
    label: '기업마당 지원사업 공고',
    url: 'https://www.bizinfo.go.kr/'
  },
  startup: {
    label: 'K-Startup 창업지원포털',
    url: 'https://www.k-startup.go.kr/'
  }
};

export const BLOG_LINKS = {
  policyFund: 'https://daat-benefitlab.tistory.com/27',
  refinance: null,
  cost: null,
  digital: null,
  online: null,
  manufacturing: null,
  closure: null,
  restart: null,
  startup: null,
  regionalGuide: null
};

export const QUESTIONS = [
  {
    id: 'status',
    title: '현재 사업 상태는 어떤가요?',
    helper: '가장 가까운 하나를 선택하세요.',
    type: 'single',
    required: true,
    options: [
      { value: 'prestartup', label: '예비창업' },
      { value: 'operating', label: '현재 영업 중' },
      { value: 'crisis', label: '매출 감소·경영위기' },
      { value: 'closing', label: '폐업 예정' },
      { value: 'closed', label: '이미 폐업함' }
    ]
  },
  {
    id: 'needs',
    title: '지금 도움이 필요한 분야를 모두 선택하세요.',
    helper: '복수 선택 가능 · 최대 3개',
    type: 'multiple',
    required: true,
    maxSelect: 3,
    exclusiveValues: ['unknown'],
    options: [
      { value: 'funding', label: '운영자금·대출' },
      { value: 'debt', label: '기존 대출 부담 완화' },
      { value: 'cost', label: '공과금·보험료 등 고정비 부담' },
      { value: 'sales', label: '온라인 판매·홍보' },
      { value: 'digital', label: '디지털·AI 도입' },
      { value: 'closure_restart', label: '폐업·재기' },
      { value: 'unknown', label: '무엇부터 봐야 할지 모르겠음' }
    ]
  },
  {
    id: 'businessYears',
    title: '사업 기간은 어느 정도인가요?',
    helper: '예비창업자는 사업자등록 전 단계도 포함합니다.',
    type: 'single',
    required: true,
    options: [
      { value: 'prestartup', label: '예비창업' },
      { value: 'under1', label: '1년 미만' },
      { value: 'under3', label: '1년 이상 3년 미만' },
      { value: 'over3', label: '3년 이상' }
    ]
  },
  {
    id: 'revenue',
    title: '최근 연매출은 어느 구간인가요?',
    helper: '정확하지 않아도 괜찮습니다. 대략적인 구간만 선택하세요.',
    type: 'single',
    required: true,
    options: [
      { value: 'none', label: '매출이 거의 없거나 아직 없음' },
      { value: 'under50m', label: '5천만원 미만' },
      { value: 'under100m', label: '5천만원 이상 1억원 미만' },
      { value: 'over100m', label: '1억원 이상' },
      { value: 'unknown', label: '정확히 모르겠음' }
    ]
  },
  {
    id: 'businessType',
    title: '사업 형태는 무엇에 가까운가요?',
    helper: '정확한 업종코드가 아니어도 됩니다.',
    type: 'single',
    required: true,
    options: [
      { value: 'food', label: '음식점·카페' },
      { value: 'retail', label: '도소매·온라인 판매' },
      { value: 'service', label: '서비스업' },
      { value: 'manufacturing', label: '제조·소공인' },
      { value: 'market', label: '전통시장·상점가 점포' },
      { value: 'other', label: '기타' }
    ]
  },
  {
    id: 'digitalStatus',
    title: '온라인 판매 또는 디지털 도입 상황은 어떤가요?',
    helper: '현재 계획이 없다면 해당 없음에 가까운 항목을 고르세요.',
    type: 'single',
    required: true,
    options: [
      { value: 'none', label: '온라인 판매·디지털 도입 계획이 없음' },
      { value: 'startOnline', label: '온라인 판매를 시작하고 싶음' },
      { value: 'growOnline', label: '온라인 판매 중이며 매출 확대가 필요함' },
      { value: 'digitalNeed', label: 'AI·자동화·디지털 도구 도입이 필요함' }
    ]
  },
  {
    id: 'hardships',
    title: '현재 해당하는 상황이 있나요?',
    helper: '복수 선택 가능',
    type: 'multiple',
    required: false,
    exclusiveValues: ['none'],
    options: [
      { value: 'salesDown', label: '최근 매출이 줄었음' },
      { value: 'fixedCost', label: '임대료·공과금 등 고정비 부담이 큼' },
      { value: 'loanBurden', label: '기존 대출 상환 부담이 큼' },
      { value: 'arrears', label: '세금 체납 또는 금융 연체가 있음' },
      { value: 'disaster', label: '재해·피해 등 긴급 상황이 있음' },
      { value: 'none', label: '해당 없음' }
    ]
  },
  {
    id: 'region',
    title: '사업장 지역은 어디인가요?',
    helper: '지역 선택은 중앙정부 지원 경로를 바꾸지 않고, 지역 추가 지원 안내에만 사용됩니다.',
    type: 'single',
    required: false,
    options: [
      { value: '', label: '선택하지 않음' },
      { value: '서울', label: '서울' },
      { value: '부산', label: '부산' },
      { value: '대구', label: '대구' },
      { value: '인천', label: '인천' },
      { value: '광주', label: '광주' },
      { value: '대전', label: '대전' },
      { value: '울산', label: '울산' },
      { value: '세종', label: '세종' },
      { value: '경기', label: '경기' },
      { value: '강원', label: '강원' },
      { value: '충북', label: '충북' },
      { value: '충남', label: '충남' },
      { value: '전북', label: '전북' },
      { value: '전남', label: '전남' },
      { value: '경북', label: '경북' },
      { value: '경남', label: '경남' },
      { value: '제주', label: '제주' }
    ]
  }
];

export const POLICIES = [
  {
    id: 'startup',
    category: '창업',
    title: '예비창업·창업사업화 지원 경로',
    description: '사업자등록 전이거나 초기 창업 단계라면 정책자금보다 창업교육·사업화·보육·사업모델 검증 공고를 먼저 확인하는 편이 좋습니다.',
    official: OFFICIAL_PORTALS.startup,
    blogUrl: BLOG_LINKS.startup,
    checks: ['사업자등록 시점', '업종·창업 분야', '중복수혜 제한', '모집 일정']
  },
  {
    id: 'policyFund',
    category: '자금',
    title: '소상공인 정책자금 경로',
    description: '운전자금·시설자금 등 사업 운영에 필요한 자금은 소상공인 정책자금 공고와 자금별 세부 요건을 먼저 확인하세요.',
    official: OFFICIAL_PORTALS.policyFund,
    blogUrl: BLOG_LINKS.policyFund,
    checks: ['업력·업종 요건', '제외·제한 사유', '직접·대리 융자방식', '현재 접수·예산 상태']
  },
  {
    id: 'emergency',
    category: '위기대응',
    title: '긴급경영·피해지원 경로',
    description: '재해·피해나 급격한 경영위기 상황이라면 일반 정책자금 외에 긴급 지원 공고와 관계기관 확인서 필요 여부를 함께 확인하세요.',
    official: OFFICIAL_PORTALS.policyFund,
    blogUrl: BLOG_LINKS.policyFund,
    checks: ['피해·위기 요건', '관계기관 확인서 필요 여부', '긴급 공고 유무', '접수 기간']
  },
  {
    id: 'debt',
    category: '채무부담',
    title: '기존 대출 부담 완화 경로',
    description: '기존 사업자대출의 이자·상환 부담이 크다면 대환·채무조정·정책자금 제한 사유를 함께 점검하는 경로가 필요합니다.',
    official: OFFICIAL_PORTALS.policyFund,
    blogUrl: BLOG_LINKS.refinance,
    checks: ['기존 대출의 취급 시점', '대상 채무 범위', '연체·체납 여부', '신용·부채 요건']
  },
  {
    id: 'cost',
    category: '고정비',
    title: '고정비·경영부담 완화 지원 경로',
    description: '공과금·보험료·임차료 등 고정비 부담이 크다면 중앙정부의 경영부담 완화 공고와 지역별 비용지원 사업을 함께 확인하세요.',
    official: OFFICIAL_PORTALS.bizinfo,
    blogUrl: BLOG_LINKS.cost,
    checks: ['영업 상태', '매출·사업 규모', '지원 항목', '공고·예산 상태']
  },
  {
    id: 'digital',
    category: '디지털',
    title: '디지털·스마트상점 지원 경로',
    description: '매장 운영 효율화, AI·자동화, 고객관리·홍보 도구 도입이 필요하다면 디지털 전환 관련 공고를 확인하세요.',
    official: OFFICIAL_PORTALS.bizinfo,
    blogUrl: BLOG_LINKS.digital,
    checks: ['정상 영업 여부', '지원 가능한 기술·서비스', '자부담 여부', '모집 일정']
  },
  {
    id: 'online',
    category: '판로',
    title: '온라인 판로·마케팅 지원 경로',
    description: '온라인 판매를 시작하거나 매출을 키우고 싶다면 입점·홍보·콘텐츠·판로개척 등 관련 공고를 확인하세요.',
    official: OFFICIAL_PORTALS.bizinfo,
    blogUrl: BLOG_LINKS.online,
    checks: ['판매 가능한 제품·서비스', '온라인 판매 준비도', '모집 유형별 대상', '공고 일정']
  },
  {
    id: 'manufacturing',
    category: '소공인',
    title: '소공인 제조·공정개선 지원 경로',
    description: '제조업·소공인이라면 공정개선, 스마트제조, 장비·소프트웨어, 판로개척 관련 지원을 별도로 확인하세요.',
    official: OFFICIAL_PORTALS.bizinfo,
    blogUrl: BLOG_LINKS.manufacturing,
    checks: ['소공인 해당 여부', '업종 코드', '지원 장비·서비스 범위', '현재 모집 일정']
  },
  {
    id: 'closure',
    category: '폐업',
    title: '원스톱 폐업지원 경로',
    description: '폐업을 준비 중이라면 사업정리, 법률·채무 관련 상담, 점포철거 등 폐업 부담을 줄이는 지원 경로를 먼저 확인하세요.',
    official: OFFICIAL_PORTALS.semas,
    blogUrl: BLOG_LINKS.closure,
    checks: ['폐업 예정·완료 여부', '지원 항목별 신청 순서', '증빙서류', '세부 공고']
  },
  {
    id: 'restart',
    category: '재기',
    title: '재기·재창업·재취업 지원 경로',
    description: '폐업 후 재취업·재창업을 준비하거나 경영위기 이후 재기를 계획한다면 교육·상담·사업화 지원 공고를 확인하세요.',
    official: OFFICIAL_PORTALS.semas,
    blogUrl: BLOG_LINKS.restart,
    checks: ['폐업·위기 상태', '재취업·재창업 계획', '교육·사업화 일정', '세부 모집 요건']
  }
];

export const DISCLAIMERS = {
  result: '입력한 조건을 기준으로 우선 확인할 만한 중앙정부 지원 경로를 안내합니다. 최종 지원 대상 여부, 접수 가능 여부, 금리·한도·지원금액은 개별 공고와 기관 심사에서 결정됩니다.',
  privacy: '입력한 사업 상태·매출 구간·어려움 정보는 이 브라우저 안에서 결과 계산에만 사용되며, 별도 저장하거나 전송하지 않습니다.',
  shareText: '내 사업 상황에 맞는 소상공인 지원정책을 1분 만에 확인해봤어요. 정책자금·고정비·판로·디지털·폐업·재기 지원 경로를 먼저 찾아보세요.'
};
