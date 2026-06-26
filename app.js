import { QUESTIONS, UPDATED_AT, DISCLAIMERS } from './policy-data.js';
import { getSupportResult } from './logic.js';

const state = {
  step: 0,
  answers: Object.fromEntries(
    QUESTIONS.map((question) => [question.id, question.type === 'multiple' ? [] : ''])
  )
};

const app = document.querySelector('#app');
const appUrl = window.location.href.split('?')[0].split('#')[0];

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function buttonOption(question, option) {
  const current = state.answers[question.id];
  const selected = question.type === 'multiple'
    ? current.includes(option.value)
    : current === option.value;

  return `
    <button class="option-button ${selected ? 'is-selected' : ''}" type="button"
      data-option="${escapeHtml(option.value)}" aria-pressed="${selected}">
      <span class="option-mark" aria-hidden="true">${question.type === 'multiple' ? '✓' : '•'}</span>
      <span>${escapeHtml(option.label)}</span>
    </button>`;
}

function getQuestionMarkup(question) {
  const currentStep = state.step + 1;
  const totalSteps = QUESTIONS.length;
  return `
    <section class="question-card" aria-live="polite">
      <div class="progress-row">
        <span>질문 ${currentStep} / ${totalSteps}</span>
        <span>${Math.round((currentStep / totalSteps) * 100)}%</span>
      </div>
      <div class="progress-track"><span style="width:${(currentStep / totalSteps) * 100}%"></span></div>
      <h2>${escapeHtml(question.title)}</h2>
      <p class="helper">${escapeHtml(question.helper || '')}</p>
      <div class="options ${question.type === 'multiple' ? 'multiple' : ''}" role="group" aria-label="${escapeHtml(question.title)}">
        ${question.options.map((option) => buttonOption(question, option)).join('')}
      </div>
      <p class="validation-message" id="validation-message" aria-live="polite"></p>
      <div class="action-row">
        <button class="secondary-button" id="previous-button" type="button" ${state.step === 0 ? 'disabled' : ''}>이전</button>
        <button class="primary-button" id="next-button" type="button">${state.step === totalSteps - 1 ? '결과 보기' : '다음'}</button>
      </div>
    </section>`;
}

function renderQuestion() {
  const question = QUESTIONS[state.step];
  app.innerHTML = getQuestionMarkup(question);
  document.querySelectorAll('[data-option]').forEach((button) => {
    button.addEventListener('click', () => selectOption(question, button.dataset.option));
  });
  document.querySelector('#previous-button').addEventListener('click', previousStep);
  document.querySelector('#next-button').addEventListener('click', nextStep);
}

function selectOption(question, value) {
  if (question.type === 'single') {
    state.answers[question.id] = value;
  } else {
    const selected = [...state.answers[question.id]];
    const exclusive = question.exclusiveValues || [];

    if (exclusive.includes(value)) {
      state.answers[question.id] = [value];
    } else {
      let next = selected.filter((item) => !exclusive.includes(item));
      next = next.includes(value) ? next.filter((item) => item !== value) : [...next, value];
      if (question.maxSelect && next.length > question.maxSelect) {
        document.querySelector('#validation-message').textContent = `최대 ${question.maxSelect}개까지 선택할 수 있습니다.`;
        return;
      }
      state.answers[question.id] = next;
    }
  }
  renderQuestion();
}

function isAnswered(question) {
  const answer = state.answers[question.id];
  return question.type === 'multiple' ? answer.length > 0 : Boolean(answer);
}

function nextStep() {
  const question = QUESTIONS[state.step];
  if (question.required && !isAnswered(question)) {
    document.querySelector('#validation-message').textContent = '선택 후 다음 단계로 이동할 수 있습니다.';
    return;
  }
  if (state.step === QUESTIONS.length - 1) {
    renderResult();
    return;
  }
  state.step += 1;
  renderQuestion();
}

function previousStep() {
  if (state.step > 0) {
    state.step -= 1;
    renderQuestion();
  }
}

function policyCard(policy, variant) {
  const reasons = policy.reasons?.slice(0, 2) || [];
  const checkItems = policy.checks?.slice(0, 3) || [];
  const blogButton = policy.blogUrl
    ? `<a class="text-link" href="${escapeHtml(policy.blogUrl)}" target="_blank" rel="noopener">관련 글 보기</a>`
    : '';
  return `
    <article class="result-card ${variant}">
      <div class="card-topline"><span class="category-badge">${escapeHtml(policy.category)}</span>${policy.condition ? '<span class="condition-badge">조건 확인 필요</span>' : ''}</div>
      <h3>${escapeHtml(policy.title)}</h3>
      <p>${escapeHtml(policy.description)}</p>
      ${reasons.length ? `<div class="reason-box"><strong>이 결과가 나온 이유</strong><ul>${reasons.map((reason) => `<li>${escapeHtml(reason)}</li>`).join('')}</ul></div>` : ''}
      ${checkItems.length ? `<div class="check-box"><strong>공고에서 먼저 확인할 항목</strong><ul>${checkItems.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul></div>` : ''}
      <div class="card-actions">
        <a class="outline-link" href="${escapeHtml(policy.official.url)}" target="_blank" rel="noopener">${escapeHtml(policy.official.label)}</a>
        ${blogButton}
      </div>
    </article>`;
}

function renderResult() {
  const result = getSupportResult(state.answers);
  const primaryMarkup = result.primary.map((policy) => policyCard(policy, 'primary')).join('');
  const conditionMarkup = result.conditionCheck.length
    ? `<section class="result-section"><h2>함께 확인하면 좋은 지원 경로</h2><p class="section-helper">세부 요건과 현재 공고 여부에 따라 달라질 수 있습니다.</p>${result.conditionCheck.map((policy) => policyCard(policy, 'secondary')).join('')}</section>`
    : '';
  const alertMarkup = result.alerts.length
    ? `<section class="alert-box"><strong>신청 전 주의</strong><ul>${result.alerts.map((alert) => `<li>${escapeHtml(alert)}</li>`).join('')}</ul></section>`
    : '';

  app.innerHTML = `
    <section class="result-view">
      <div class="result-head">
        <span class="eyebrow">조회 결과</span>
        <h1>지금 먼저 확인할 지원 경로</h1>
        <p>현재 입력한 사업 상황을 바탕으로 우선순위를 정리했습니다.</p>
      </div>
      ${alertMarkup}
      <section class="result-section">
        <h2>가장 먼저 확인하세요</h2>
        <p class="section-helper">아래 항목은 지원 가능 확정이 아니라, 지금 상황에서 공식 공고를 먼저 확인할 만한 경로입니다.</p>
        ${primaryMarkup}
      </section>
      ${conditionMarkup}
      <section class="region-box">
        <h2>${escapeHtml(result.regionGuide.title)}</h2>
        <p>${escapeHtml(result.regionGuide.description)}</p>
        <a class="outline-link" href="${escapeHtml(result.regionGuide.officialUrl)}" target="_blank" rel="noopener">기업마당에서 지역 지원사업 찾기</a>
      </section>
      <section class="notice-box">
        <p><strong>안내</strong> ${escapeHtml(DISCLAIMERS.result)}</p>
        <p>${escapeHtml(DISCLAIMERS.privacy)}</p>
        <p>기준 확인일: ${UPDATED_AT}</p>
      </section>
      <div class="share-actions">
        <button class="primary-button" id="share-button" type="button">결과 공유하기</button>
        <a class="secondary-link" href="${escapeHtml(appUrl)}" target="_blank" rel="noopener">전체 화면에서 조회하기</a>
        <button class="link-button" id="restart-button" type="button">다시 조회하기</button>
      </div>
      <p id="share-message" class="share-message" aria-live="polite"></p>
    </section>`;

  document.querySelector('#share-button').addEventListener('click', shareResult);
  document.querySelector('#restart-button').addEventListener('click', restart);
  postHeight();
}

async function shareResult() {
  const message = `${DISCLAIMERS.shareText}\n${appUrl}`;
  const output = document.querySelector('#share-message');

  try {
    if (navigator.share) {
      await navigator.share({ title: '소상공인 지원정책 조회기', text: DISCLAIMERS.shareText, url: appUrl });
      output.textContent = '공유창을 열었습니다.';
      return;
    }
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(message);
      output.textContent = '조회기 링크와 안내 문구를 복사했습니다.';
      return;
    }
  } catch (error) {
    if (error?.name === 'AbortError') return;
  }

  window.prompt('아래 내용을 복사해 공유하세요.', message);
  output.textContent = '공유 문구를 직접 복사할 수 있도록 열었습니다.';
}

function restart() {
  state.step = 0;
  state.answers = Object.fromEntries(
    QUESTIONS.map((question) => [question.id, question.type === 'multiple' ? [] : ''])
  );
  renderQuestion();
  postHeight();
}

function postHeight() {
  if (window.parent !== window) {
    window.parent.postMessage({ type: 'small-business-checker-height', height: document.body.scrollHeight }, '*');
  }
}

window.addEventListener('load', () => {
  renderQuestion();
  postHeight();
});
window.addEventListener('resize', postHeight);
