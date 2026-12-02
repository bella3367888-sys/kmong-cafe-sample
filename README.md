# 모퉁이 로스터스 · 동네 카페 원페이지 (샘플)

크몽 포트폴리오용으로 제작한 **동네 카페·브랜드 매장 원페이지 웹사이트 샘플**입니다.
스페셜티 드립과 수제 디저트를 파는 동네 카페가 자신의 공간·메뉴·영업 정보를 한 장으로 보여주는 형식을 담았습니다.

> ⚠️ **본 페이지는 데모용 가상 매장입니다.** 상호(모퉁이 로스터스), 주소, 전화번호, 가격, 후기,
> 영업시간은 모두 예시이며 실존하는 매장·인물과 무관합니다. 실제 개인정보는 포함되어 있지 않습니다.

## 미리보기

- 라이브: https://bella3367888-sys.github.io/kmong-cafe-sample/
- GitHub Pages로 배포됩니다.

### 데스크톱 (1440px)

![히어로 — 매장 전경과 영업 상태 배지](assets/img/preview-desktop.jpg)

![시그니처 메뉴 — 커피·논커피·디저트 탭](assets/img/preview-menu.jpg)

![매장 안내 — 영업시간·지도·단체 문의](assets/img/preview-visit.jpg)

### 모바일 (390px)

<p align="center">
  <img src="assets/img/preview-mobile.jpg" alt="모바일 히어로" width="260">
  <img src="assets/img/preview-mobile-menu.jpg" alt="모바일 시그니처 메뉴" width="260">
</p>

## 구성

| 섹션 | 내용 |
| --- | --- |
| Hero | 매장 분위기 사진, 감성 한 줄 소개, 실시간 영업 상태 배지(오늘·요일 기준 자동 계산), `메뉴 보기`·`오시는 길` 버튼 |
| Signature Menu | 커피 / 논커피·티 / 디저트 **탭 전환**(키보드 지원), 가격·설명·추천 태그 카드 |
| Space & Roasting | 로스팅 스토리, 이번 주 원두 3종(하우스 블렌드·싱글 오리진·디카페인), 좌석·콘센트·반려동물·주차 등 매장 포인트 6가지 |
| Visit | 영업시간(오늘 행 하이라이트), 휴무일, 주소, 주차 안내, 네이버 지도·카카오맵 버튼, 단체 주문·대관 CTA, FAQ 4문항 |
| Footer | 가상 매장 샘플 고지, 제작 크레딧 |

## 디자인·기술 포인트

- **컬러**: 크림/아이보리 `#FAF7F2` + 딥 에스프레소 브라운 `#2C221E` + 테라코타/캐러멜 포인트 `#B86B35`
- **타이포**: Noto Serif KR(제목) + Pretendard(본문) + Cormorant Garamond(영문 라벨)
- **이미지**: AI 생성 3장(매장 전경·라떼 아트·디저트), JPEG 최적화 약 740KB, 히어로 `srcset`·나머지 `loading="lazy"`
- **모바일 퍼스트** 반응형(360px~1440px), 880px 이하 드로어 메뉴
- **접근성**: 시맨틱 랜드마크, 스킵 링크, ARIA 탭/토스트, 키보드 화살표 탭 전환, `focus-visible` 링, `prefers-reduced-motion` 대응
- **JS 점진적 향상**: JS가 없어도 메뉴·본문·영업시간이 그대로 보이고, 탭은 첫 패널만 노출
- 토스트로 샘플 안내(지도·문의 버튼), 헤더 스크롤 상태, 스크롤 등장, 맨 위로 버튼

## 파일 구조

```
index.html
assets/
  css/style.css
  js/main.js
  img/  hero-store.jpg · hero-store-900.jpg · latte-art.jpg · dessert.jpg · og-cover.jpg · preview-*.jpg
  favicon.svg
.nojekyll
```

## 커스터마이즈 가이드

실제 매장에 맞출 때 바꾸는 곳:

1. `index.html` — 상호, 히어로 문구, 메뉴·가격, 주소·전화번호, 영업시간, FAQ
2. `assets/css/style.css` — `:root`의 컬러 변수(`--cream`, `--espresso`, `--terra`)만 바꿔도 전체 톤이 바뀝니다
3. `assets/img/` — 같은 파일명으로 실제 매장 사진 교체(히어로 1536×1024 권장)
4. `assets/js/main.js` — 상단 `OPEN_MIN`·`CLOSE_MIN`·`CLOSED_DAYS`로 영업 상태 배지 계산 기준 변경
5. 지도 버튼은 실제 네이버 플레이스·카카오맵 URL로 `data-sample` 대신 `href` 연결

## 배포 방식

`main` 브랜치 내용을 그대로 `gh-pages` 브랜치에도 올려 GitHub Pages로 서빙합니다.
(저장소 설정에서 Pages 소스를 `main` / root로 바꾸면 `main` 푸시만으로 자동 배포됩니다.)
