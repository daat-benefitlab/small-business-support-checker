# 소상공인 지원정책 조회기

소상공인의 현재 사업 상태와 필요 분야를 바탕으로, 먼저 확인할 만한 **중앙정부 지원 경로**를 안내하는 정적 웹 조회기입니다.

## 이 도구가 하는 일

- 정책자금·기존 대출 부담·고정비·디지털·온라인 판로·소공인·폐업·재기·창업 경로를 우선순위로 안내합니다.
- 결과는 `지원 가능` 판정이 아니라 `공식 공고를 우선 확인할 경로`입니다.
- 지역 선택값은 중앙정부 결과를 바꾸지 않고, 지역 추가 지원 안내 문구에만 사용됩니다.
- 입력값은 서버로 전송하거나 저장하지 않습니다.

## 파일 구조

```text
index.html          조회기 화면
styles.css          반응형 스타일
policy-data.js      질문·정책 경로·공식 포털 데이터
logic.js             결과 우선순위 계산 로직
app.js               화면 동작·공유·iframe 높이 알림
tests/run-tests.mjs 로직 검증 16개
```

## 로컬 테스트

Node.js 18 이상에서 아래 명령으로 실행합니다.

```bash
npm test
```

## 배포

GitHub Pages에서 `main` 브랜치의 `/ (root)`를 배포 소스로 선택합니다.

배포 주소 예시:

```text
https://daat-benefitlab.github.io/small-business-support-checker/
```

## 티스토리 iframe 삽입 예시

GitHub Pages 주소가 생성된 뒤 아래 URL을 실제 배포 주소로 바꿔 넣습니다.

```html
<div style="max-width: 760px; margin: 20px auto;">
  <iframe
    id="small-business-support-checker-frame"
    src="https://daat-benefitlab.github.io/small-business-support-checker/"
    title="소상공인 지원정책 조회기"
    loading="lazy"
    style="width: 100%; min-height: 980px; border: 0; border-radius: 16px; overflow: hidden;"
  ></iframe>
</div>

<script>
window.addEventListener('message', function (event) {
  if (event.data && event.data.type === 'small-business-checker-height') {
    var frame = document.getElementById('small-business-support-checker-frame');
    if (frame && Number.isFinite(event.data.height)) {
      frame.style.height = Math.max(760, event.data.height + 24) + 'px';
    }
  }
});
</script>
```

## 검증 원칙

- 공고가 열렸는지·마감됐는지·예산이 남았는지는 코드가 판정하지 않습니다.
- 정책명과 세부 요건은 바뀔 수 있으므로, 각 결과 카드에서 공식 시작 경로를 제공합니다.
- 세금 체납·금융 연체는 자동 탈락으로 처리하지 않고, 제한 사유 가능성을 안내합니다.
- 정책 데이터는 월 1회 또는 주요 공고 변경 시 검토합니다.
