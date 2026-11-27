# Frontend 진행상황

확인일: 2026-11-25 (Asia/Seoul)

## 최신 작업: /contents-preview 아날로그 기억상자 시안 교체

- ContentsPreviewPage.jsx/.css를 전면 교체하고 이전 벡터 바구니/소매/장식 UI 코드를 제거했다. 새 preview-v2 경로나 메뉴는 만들지 않았다. public/images/contents-preview/memory-box.png는 imagegen으로 만든 시안용 장식 사진 자산이며 실제 상품·영화제 기록이 아니다. 낡은 얕은 상자 속 사진·편지·종이·태그·카세트가 겹쳐진 사진식 장면을 사용한다.
- 기존 ghost.png를 작은 배경 화자로 재사용하고 “마음에 드는 것은 / 곁에 두세요.”를 픽셀풍 말풍선 안에 배치했다. 클릭 요소는 사진 속 편지의 월간유령과 상품택의 굿즈2개뿐이며 기존 설명과 상세 카테고리 링크를 유지한다. 별도 쇼핑몰 카드·손 그림·새 라이브러리·API 호출은 추가하지 않았다.
- PC는 상자 전체를 펼쳐 보이고 모바일은 같은 사진의 두 주요 오브젝트가 보이도록 프레이밍한다. 클릭 영역 최소44px 이상, 가벼운 hover/focus와 모션 감소 대응을 유지한다. 새 CSS는 memory-box-preview/mbp-에 한정한다.
- 검증: build(150 modules, 1.26s)·lint 통과. Chrome 1440/390/320px에서 자산 로딩/링크2개/카테고리 이동/말풍선/메뉴 미노출/가로 넘침 없음 확인. PC/모바일 캡처 직접 검수. 기존 /contents의 대형카드2개·목록 미표시 유지 확인. ShopPage.jsx/ShopCatalog.jsx/ShopProductModal.jsx/ShopPage.css의 SHA256이 변경 전과 모두 같아 원본 보존 확인. 백엔드/DB/라우팅 변경·커밋·푸시·배포 없음.
- 확인 주소: `http://127.0.0.1:5173/contents-preview`.

## 이전 작업: /contents-preview 수집함 장면 시안

- 새 ContentsPreviewPage.jsx/.css와 App.jsx의 `/contents-preview` 라우트만 추가했다. 기존 `/contents` 컴포넌트/디자인/데이터 조회 및 네비게이션은 수정하지 않았다. 메뉴에는 미리보기를 노출하지 않는다.
- 팀 페이지의 ghost.png를 같은 SVG viewBox로 재사용한다. 뒤쪽 큰 유령, 별도 SVG 얕은 수집함의 내부/앞 벽, 무채색 폴라로이드/메모/빈 프레임/작은 물건, 앞쪽 소매와 테두리를 겹쳐 스케치의 내려다보는 시점을 구성했다. 이미지 자체를 변형/편집하거나 상품 자료를 만들지 않았다.
- 클릭 요소는 편지/초대장 월간유령과 사진/물건 굿즈2개이며 기존 설명을 재사용하고 각각 `/contents/monthly-ghost`, `/contents/goods`로 이동한다. hover/키보드 focus 시 가볍게 떠오르고 모션 감소 설정을 존중한다. 장식은 클릭/포커스되지 않는다. 모든 스타일은 csp-/contents-scene-preview 안에 한정한다.
- 검증: build(150 modules, 2.89s)·lint 통과. Chrome 1440/390/320px에서 링크2개/44px 이상 영역/카테고리 이동/메뉴 미노출/가로 넘침 없음·기존 contents의 대형카드2개 및 목록 미표시 유지 확인. PC/모바일 캡처 직접 검수했다. 런타임 예외 없음. 새 라이브러리/백엔드/DB/커밋/푸시/배포 작업 없음.
- 확인 주소: `http://127.0.0.1:5173/contents-preview`.

## 이전 작업: 유령잡화점 메인에서 목록 조회 제거

- ShopPage.jsx에서 API 훅을 카테고리 전용 CategoryCatalog에만 배치했다. `/contents`는 해당 컴포넌트를 마운트하지 않으므로 목록 API 요청이 없다. ShopCatalog.jsx의 수집 목록/필터/개수/상품 이미지/모달은 category가 all일 때 렌더링하지 않는다. CSS로 숨기지 않으며 제목/소개/기존 대형2개 카테고리 카드만 유지한다.
- 카테고리 카드/필터의 기존 URL 이동을 유지하고 `/contents/monthly-ghost`와 `/contents/goods`에서만 각각 해당 category API를 조회한다. 굿즈 페이지 상단 스토어 안내 및 카드/모달/CSS는 유지했다. DB/백엔드/R2/다른 페이지는 수정하지 않았다.
- 검증: 프론트 build(148 modules, 2.34s)·lint 통과. Chrome 1440/390px 네트워크 기록에서 메인 콘텐츠 API0건·개별 항목 이미지0개·대형카드2개를 확인했다. 브라우저만의 임시 응답으로 월간유령/굿즈 전용 요청·라우팅·굿즈 전용 안내·모달 열기/닫기와 메인 복귀 시 추가 API0건을 확인했다. 가로 넘침 없음. 서버 재실행·DB 쓰기·커밋·푸시·배포 없음.

## 이전 작업: 유령잡화점 공개 콘텐츠 API 연동

- 백엔드 추가: domain/content의 entity/Content, repository/ContentRepository, dto/ContentResponse, service/ContentService, controller/ContentController. 제공 DDL에 맞춰 감사 시각은 DB 관리·JPA 쓰기 제외, visible=true 조회만 허용한다. 목록은 display_order/id 오름차순, 상세는 비공개/없음 모두404다. thumbnail 키를 기존 ASSETS_BASE_URL에 결합하고 설정/키가 없으면 null을 반환한다. 카테고리는 문자열로 유지하며 현재 실제 값 monthly-ghost/goods만 UI로 연결한다.
- API: GET /api/contents, GET /api/contents?category=goods (또는 monthly-ghost), GET /api/contents/{id}. DTO는 id/category/title/description/thumbnailUrl/externalUrl. 가격·재고·감사 시각·공개 여부를 UI 응답으로 노출하지 않는다.
- 프론트 수정: data/shop.js, hooks/useContentRequest.js, ShopPage.jsx, ShopCatalog.jsx, ShopProductModal.jsx, App.jsx, BottomNav.jsx. 기존 카드/필터/모달/CSS를 재사용하고 URL 상태로 카테고리를 전환한다. /contents는 통합 목록, /contents/monthly-ghost와 /contents/goods는 해당 공개 카테고리만 조회한다. 구 /shop 및 두 하위 경로는 search/hash를 보존한 replace redirect다. 기존 비활성 ShopPreview의 복귀 링크도 신규 경로로 변경했다.
- 목록은 이미지·카테고리·제목만 표시하며 실제 개수를 센다. 모달은 열릴 때 상세 API로 조회하고 설명 null/공백은 숨긴다. ITEM·가격·샘플·개별 준비/판매 상태 표시를 제거했다. 외부 URL이 유효한 http(s)일 때만 월간유령 모임 신청하기/굿즈 구매하러 가기를 새 탭 noopener noreferrer로 표시한다. 잘못된 scheme/사용자정보 URL은 차단한다. URL이 없으면 버튼/안내 모두 없다. 기존 굿즈 페이지 상단 스토어 바로가기/오픈 준비 안내만 유지한다. 모달 닫기/ESC/바깥 클릭/포커스 복귀 및 오류·로딩·누락 이미지를 유지한다.
- ArchiveFilmSPage.jsx에서는 개발 미리보기 분기/안내 링크만 제거하고 실제 목록·필터·카드 기능은 유지했다. 콘텐츠에서도 preview query는 샘플을 표시하지 않는다. 예전 샘플 모듈은 라우트/동적 import에서 분리되어 공개 화면에 접근되지 않는다. 새 라이브러리/카테고리 메뉴/가상 운영 데이터/결제·주문 기능은 추가하지 않았다.
- 검증: 백엔드 컴파일 및 독립 도메인 테스트18건 통과(content3+기존15). DB 연결/DDL 생성을 차단한 Repository 쿼리 초기화 및 Service의 공개 조회 경계·정렬 유지·404·nullable·URL 변환 테스트다. 실제 DB validate/신규 API 운영 응답은 미검증이며 서버는 재실행하지 않았다. 프론트 build/lint 통과. Chrome 1440/390/320px 브라우저 전용 임시 응답으로 세 구주소 redirect, 카테고리별 목록/메뉴 active, 모달 상세 요청/ESC/닫기/안전한 외부 링크/누락 설명·링크 숨김, 빈 목록/오류 재시도/가로 넘침 없음 확인. DB에 테스트 레코드를 넣지 않았다.
- 직접 확인: 기존 환경변수를 유지한 IDE에서 서버 재실행 후 validate 및 /api/contents의 공개 자료만 반환되는지·정렬·비공개 상세404 확인. /contents→monthly-ghost/goods 이동, 실제 shop/ R2 이미지, 신청·구매 링크를 검수한다. ASSETS_BASE_URL은 기존 설정을 재사용하고 경로의 shop/ 접두사는 변경하지 않았다. 스토어 메인 실제 주소는 아직 기존 shopStoreHomeUrl=null이므로 준비 안내를 유지한다. ddl-auto=validate/DB/라이브러리/인증정보는 변경하지 않았다. 커밋/푸시/배포 없음.

## 이전 작업: 상영작 목록·상세 디자인 분리

- 수정: ArchiveFilmList.jsx, FilmImage.jsx, ArchiveFilmsPage.css, FilmDetailPage.jsx, 새 FilmDetailPage.css. 목록에서 부문 필터/그룹/소제목과 제작연도 표시를 제거했다. section 데이터는 유지하고 상세에서만 표시한다. 오래된 section query도 목록을 제한하지 않는다. 단일 그리드 PC4열/모바일2열·16:9 cover 스틸, 작은 제목/감독, 자연스러운 줄바꿈과 행별 자동 높이를 사용한다. 제목/감독의 고정 높이와 줄 수 제한은 제거했다.
- 상세는 영화제 상세 CSS 의존을 제거하고 film-detail 전용 선택자로 분리했다. 상단 스틸(원본 비율·contain·최대 높이)→제목/감독→회차·분 단위 시간·부문·존재하는 국가/연도→시놉시스→목록 복귀 순서다. null/빈 값의 구분자는 만들지 않고 원문의 줄바꿈을 유지한다. 스틸 URL은 API의 stillImageUrl을 변환한 기존 thumbnailUrl 그대로 사용하며 확장자를 붙이거나 바꾸지 않는다. 누락/로드 실패는 상영작 전용 대체 영역으로 표시한다.
- 두 페이지 수정 완료 후 프론트 빌드1회(147 modules, 1.84s)·lint 통과. Chrome 1440/390/320px 실제8편에서 단일 그리드·PC4열2행/모바일2열4행·가로 넘침 없음·상세 세로 순서/메타 구분자/원문 줄바꿈·API 스틸 URL 일치/contain·오류 이미지 대체·목록 복귀를 확인했다. 실제 이미지 경로의 PNG 확장자 정정은 사용자가 DB에서 진행한다.
- 기존 영화제 목록/상세와 공통 CSS, 백엔드/API/DB/라우트는 수정하지 않았다. 커밋/푸시/배포 없음.

## 이전 작업: 실제 6회 상영작 데이터 표시 보완

- 변경: data/films.js, components/ArchiveFilmList.jsx, pages/FilmDetailPage.jsx. 부문은 API의 section 원값으로 필터링/그룹화하고 지구(초청작)·유령(공모작)으로 표시한다. 빈 문자열을 null로 정규화하고 상세의 빈 메타 항목은 라벨까지 숨긴다. runtime은 확정된 분 단위를 붙이며 시놉시스 원문/기존 pre-line 스타일을 유지한다. 스틸 대체/누락 상태는 기존 FilmImage를 재사용한다. CSS/백엔드/다른 페이지는 변경하지 않았다.
- 실제 API 확인: 6회8편, 지구3편·유령5편, 1~5회 각각0편. 상세 응답에 director/section/synopsis/stillImageUrl/runtime이 있으며 country/productionYear/posterUrl은 모두null이다. 확인 당시 스틸 URL은8편 모두 등록되어 있었다. 기존 FK/DTO/nullable/R2 변환 구현으로 처리 가능해 백엔드 변경은 불필요했다.
- 검증: 백엔드 컴파일·독립 테스트 명령 성공(기존15건 결과 캐시 재사용). 프론트 build(146 modules, 4.61s)·lint 통과. 실제 데이터로 Chrome 1440/390/320px 부문별3/5카드·4열/2열·가로 넘침 없음, 상세 nullable 라벨 숨김/분 단위/시놉시스 줄바꿈 확인. 기존 API 경로 유지: GET /api/films, ?editionNumber=6, /api/films/{id}. ddl-auto=validate 유지. DB/인증정보/라이브러리/커밋/푸시/배포 변경 없음.
- 확인 주소: `/archive/films?edition=6`에서 부문 필터와 각 상세를 확인한다. 스틸을 순차 교체/등록한 뒤 다시 조회하면 반영된다. 최종 R2 이미지 외관과 실기기 확인은 사용자가 진행한다.

## 이전 작업: 상영작 API·프론트 연결 및 잡화점 DB 설계 보고서

### 완료 범위와 변경 파일

- 백엔드 `domain/film/`: `entity/Film.java`, `repository/FilmRepository.java`, `dto/FilmListResponse.java`, `dto/FilmDetailResponse.java`, `service/FilmService.java`, `controller/FilmController.java` 추가. 제공한 film DDL을 사용하고 필수 LAZY ManyToOne으로 FestivalYear에 연결한다. 조회에서 fetch join/EntityGraph로 회차를 함께 읽고 DTO로 변환한다. 시각은 DB 관리·JPA 쓰기 제외이며 cascade를 추가하지 않았다. ASSETS_BASE_URL로 poster/still_image를 공개 URL로 변환한다. 기본 URL 또는 키가 없으면 null이다. 기존 영화제 API/라이브러리/설정은 수정하지 않았다.
- 백엔드 테스트: `domain/film/controller/FilmControllerTest.java`, `repository/FilmRepositoryMappingTest.java`, `service/FilmServiceTest.java` 추가. 단위 테스트 객체와 브라우저 임시 응답만 사용하며 실제 테스트 데이터 INSERT는 없다.
- 프론트 변경: `data/films.js`, `hooks/useFilmRequest.js`, `components/FilmImage.jsx`, `components/ArchiveFilmList.jsx`, `pages/ArchiveFilmSPage.jsx`, `pages/FilmDetailPage.jsx`, `pages/ArchivePage.jsx`, `App.jsx`. API 응답을 기존 카드 모델로 변환하고 기존 VITE_API_BASE_URL/Vite proxy를 그대로 사용한다. 회차 선택은 URL edition으로 유지하고 서버에는 editionNumber로 전달한다. 1~6회 선택과 향후 추가 회차의 작품을 표시할 수 있다. DEV 미리보기는 실 API와 분리했다.
- 기존 작품 상세 화면/라우트는 없었다. `/archive/films/:filmId`를 추가하고 기존 FestivalDetail 스타일/공통 타이틀을 재사용했다. 상세에서 목록으로 돌아갈 때 회차·부문 query를 보존하고 상영작 탭 활성 상태를 유지한다. nullable 정보·null 소개·이미지 누락/실패·404·요청 실패·재시도·15초 제한·이동 시 요청 취소를 처리한다. runtime의 단위는 DDL만으로 확인되지 않아 원값을 표시한다. 6회 개최 소개의 정적 데이터와 디자인, CSS, 잡화점 코드는 수정하지 않았다.

### API 및 확인 주소

| API | 동작 |
| --- | --- |
| GET /api/films | 전체 상영작. 회차 내림차순/ID 오름차순 |
| GET /api/films?editionNumber=6 | festival_year_id로 연결된 영화제의 실제 edition_number 기준 조회. 없는 회차/작품 없는 회차는 [] |
| GET /api/films/{id} | 작품 상세. 없는 작품은 404 |

- 목록 DTO: id, editionNumber, title, director, productionYear, posterUrl, stillImageUrl, section. 상세는 country, runtime, synopsis를 추가한다. Entity/연관 객체/감사 시각은 직접 반환하지 않는다.
- 프론트: `http://127.0.0.1:5173/archive/films?edition=6`, `/archive/films?edition=2`, `/archive/films/{실제 film id}?edition=6`. 목록과 상세는 DB에 실제 자료가 등록되면 다시 조회 시 표시한다. 빈 목록은 준비 안내이며 샘플로 대체하지 않는다.

### 검증 결과와 미완료 사항

- 백엔드 컴파일 및 `test --tests com.egoff.domain.* --offline` 성공. 기존 festival 8건+film 7건, 총15건 통과. FK 매핑/JPQL/파생 조회 초기화, DTO/빈 목록/nullable 필드/URL/404/400/CORS 검증. 애플리케이션/실제 DB를 시작하지 않는 테스트만 수행했다. SpringBootTest 연결 테스트 및 실제 DB validate는 미실행이다.
- 프론트 build(146 modules, 1.00s)·lint 통과. CSS 산출물 해시가 기존과 같아 스타일 수정이 없다. Chrome 1440/390/320px에서 브라우저만 사용하는 임시 응답으로 PC4열/모바일2열·가로 넘침 없음·빈/회차 준비 상태·상세와 query 유지 복귀·null 소개·404·목록/상세 오류 재시도·이미지 대체 표시를 확인했다. 런타임 예외 없음. 이 임시 응답은 소스/DB에 실제 자료로 등록하지 않았다.
- 기존 실행 서버는 `/api/festivals` 200, 새 `/api/films`와 회차 조회는 404였다. 새 코드가 실행 서버에 반영되었는지는 미확인이고 재시작이 필요하다. 따라서 실제 film DB 조회 및 R2 작품 이미지 확인은 미완료이다. 서버는 대신 실행/재시작하지 않았다.
- `ddl-auto=validate` 유지. DB/스키마/실제 데이터/환경변수 값 조회·출력/기존 잡화점 소스 변경/설치/커밋/푸시/배포 없음.

### 유령잡화점 DB 연동 사전 설계 제안 (미구현)

- 확인한 코드: `/shop`의 ShopPage→ShopCatalog→ShopProductModal, ShopIllustration, data/shop.js, DEV ShopPreview. 실제 products는 빈 배열이고 스토어 메인 URL은 null이다. 월간유령/굿즈는 별도 경로가 아닌 ShopCatalog의 category 상태와 필터로 전환한다. 상단 2개/선택 시 1개 카테고리 카드 및 고정 소개/그림은 현재대로 유지하면 된다.
- 카드: 이미지·이름, 굿즈는 확정 가격, 월간유령은 dateLabel. 모달: itemNumber, category, 이름, 이미지, 소개, 가격/detailLabel. 스마트스토어는 goods에서만 getSmartStoreUrl을 통과한 실제 https 네이버 주소를 새 탭으로 열며 noopener noreferrer를 유지한다. 월간유령은 스마트스토어 판매/신청 UI가 없다. 링크·이미지·가격·일정이 없으면 현재 준비 상태를 유지한다.
- 최소 제안은 카테고리/주문 테이블 없이 `shop_item` 하나다. 아래는 제안이며 기존 DB에 생성하거나 적용하지 않았다.

| 제안 컬럼 | 타입/용도 |
| --- | --- |
| id | BIGINT PK AUTO_INCREMENT |
| item_number | VARCHAR(20), UNIQUE, 기존 ITEM 라벨. PK와 별도 |
| category | VARCHAR(20), monthly/goods만 서버 검증 |
| name | VARCHAR(255), 필수 |
| image_object_key / image_alt | VARCHAR(1000) / VARCHAR(255), nullable. 객체 키를 공개 imageUrl로 변환 |
| description | TEXT nullable |
| price | DECIMAL(12,0) nullable, 확정된 원화 가격만, 음수 금지. 0과 미확인 null 구분 |
| date_label / detail_label | VARCHAR(255) nullable, 실제 일정 및 부가 안내. 확정되지 않은 날짜를 계산하지 않음 |
| smart_store_url | VARCHAR(1000) nullable, goods 전용, 실제 네이버 https 호스트 검증 |
| sort_order / is_published | INT / BOOLEAN, 노출 순서와 공개 여부. 초안 기본 비공개 권장 |
| created_at / updated_at | DATETIME, 기존 패턴처럼 DB가 기본값/갱신 관리 |

- API 제안: `GET /api/shop/items?category=goods` 공개 목록(생략 시 전체, sort_order/id 정렬), `GET /api/shop/items/{id}` 모달 상세(없으면404). DTO는 기존 ShopProduct 필드명으로 전달해 UI 교체를 줄인다. 실제 스토어 메인 주소는 서버 공개 설정에서 관리하고 필요 시 `GET /api/shop/config`로 storeHomeUrl만 제공한다. 카테고리 소개를 편집해야 한다는 요구가 생기기 전까지 별도 카테고리/설정 테이블은 불필요하다.
- 결제/회원/주문/재고/관리자 작성 API는 제안 범위에서 제외한다. 월간유령 신청 링크/마감·정원 등은 기존 기능·확정 자료가 없으므로 보류한다. 구조화된 일정 검색이 필요해질 때 실제 시간대 규칙을 확인하고 날짜 컬럼을 추가 검토한다. DEV 샘플을 DB에 넣지 않는다.

### 사용자 복귀 후 할 일

1. 기존 DB 실행 설정을 유지한 IDE에서 Spring Boot를 재시작하고 validate 결과 확인. 매핑 오류가 있으면 DB를 자동 수정하지 않고 오류 내용부터 확인한다.
2. `/api/films`, `/api/films?editionNumber=6`가 현재는 200/[]인지, 없는 작품 상세가404인지 확인한다.
3. 실제6회 `festival_year` 행이 있는지 확인한다. 프론트의 정적6회 소개만으로 film 외래키를 연결할 수 없다. 실제 행이 없다면 별도 승인/실자료에 따른 등록이 선행되어야 한다. 이 작업에서는 해당 행을 생성하지 않았다.
4. 실제6회 상영작과 올바른 festival_year_id·poster/still_image 객체 키를 등록할 때 runtime 단위도 확인한다. ASSETS_BASE_URL은 기존 실행 환경에서 설정하되 값을 공유할 필요는 없다. 브라우저에서 실제 이미지 공개 접근과 목록→상세→복귀를 검수한다.
5. 잡화점 설계는 아직 미구현이다. 실제 상품·모임 자료, 이미지, 굿즈 스마트스토어 주소, 확정 가격/일정이 준비된 뒤 별도 DB/API 연동 작업으로 진행한다.

## 이전 작업: 역대 영화제 조회 API 연결

- 실제 Controller/DTO를 확인해 `GET /api/festivals`, `GET /api/festivals/{editionNumber}`를 연결했다. `editionNumber/year/title/posterUrl` 등을 기존 상세 모델의 `edition/year/name/posterUrl`로 변환한다. 포스터는 API의 공개 URL을 그대로 사용한다.
- 2~5회만 DB 조회하며 1회 준비 상태, 6회 정적 데이터와 현재 개최 회차 설정은 보존한다. 목록을 회차 Map으로 병합/중복 제거하고 최신순으로 정렬한다. 1·6회 상세는 API를 호출하지 않는다. 상영작 데이터/페이지·백엔드·DB는 수정하지 않았다.
- 요청 로딩/실패/15초 제한/재시도/이동 시 요청 취소/404 준비 상태를 구현했다. 목록 API가 실패해도 정적 6회 카드는 남는다. null 또는 공백 description은 소개 영역을 숨기며 데이터 등록 시 조회 결과에 따라 표시한다. 누락된 날짜·장소·슬로건과 포스터 null/로드 실패도 준비 상태로 처리한다.
- 기존 CSS·라우트·카드 제목/원본 비율/PC4열·모바일2열을 유지한다. FestivalPoster는 기존 이미지와 동일한 마크업을 사용하고 실패 시 기존 빈 포스터 스타일을 재사용한다.
- 연결 설정: `VITE_API_BASE_URL` 미설정 시 같은 origin의 `/api`를 요청한다. 개발 Vite proxy는 기본 `http://127.0.0.1:8080`이며 `VITE_API_PROXY_TARGET`으로 변경 가능하다. 운영에서 같은 origin의 `/api`를 백엔드로 전달하거나 빌드 시 공개 `VITE_API_BASE_URL`(끝에 `/api`를 붙이지 않은 origin/접두사)을 지정한다. VITE 변수에 인증정보를 넣지 않는다. 다른 origin의 운영 API를 사용할 경우 백엔드의 기존 FRONTEND_ORIGIN도 실제 프론트 origin과 맞아야 한다. 환경 변경 후 개발 서버 재시작/운영 재빌드가 필요하다.
- 수정: data/festivalApi.js, data/festivals.js, hooks/useFestivalRequest.js, ArchiveFestivalsPage.jsx, FestivalDetailPage.jsx, FestivalDetail.jsx, FestivalPoster.jsx, FestivalPosterGrid.jsx, vite.config.js, 이 문서.
- 검증: build(143 modules, 1.06s)·lint 통과. 실제 백엔드와 Vite proxy 응답 모두 200/5·4·3·2회 목록 확인. Chrome 1440/390/320px에서 실제 연도·R2 포스터 로드·원본 비율·4열/2열·가로 넘침 없음 확인 및 PC/모바일 캡처 직접 확인. 2~5회 실제 상세 제목과 소개 null 조건, 1회 준비 상태, `/egoff`와 `/archive/6` 본문 동일/API 호출 없음 확인. 브라우저에서 요청을 일시 차단해 목록/상세 실패·재시도를 검증했고 이미지 오류 이벤트로 대체 표시를 확인했다. 런타임 예외 없음. 운영 배포 환경·실기기는 미검증이다.
- 확인 주소: `http://127.0.0.1:5173/archive`, `/archive/2`~`/archive/5`, `/archive/1`, `/archive/6`, `/egoff`. 기존 실행 중인 서버를 조회했으며 백엔드를 새로 실행하거나 데이터를 변경하지 않았다. 설치/커밋/푸시/배포 없음.

## 이전 작업: 역대 영화제 카드 정보 간소화

- 영화제 목록 카드에는 포스터와 `6th EGOFF (2026)` 형식 제목만 표시한다. RECORD 라벨/슬로건 렌더링과 미사용 CSS를 제거하고 제목 위 추가 여백을 정리했다. 상세 데이터와 슬로건 값은 보존했다. 다른 페이지 및 상영작 스타일은 수정하지 않았다.
- 연도는 실제 기록의 year/startDate를 우선 사용한다. 1회 2021년은 기존 UniversePage 소개에서 확인해 별도 확인 연도로 관리하며, 2~5회는 미확인이므로 `(—)`로 표시한다. 회차에서 연도를 추정하거나 빈 회차의 상세 데이터를 만들지 않았다.
- 수정: FestivalPosterGrid.jsx, ArchiveFestivalsPage.jsx/.css, data/festivals.js, 이 문서. build(140 modules, 1.53s)·lint 통과. Chrome 1440/390/320px에서 카드6개·PC4열/모바일2열·제목만 있는 캡션·포스터 원본 비율·가로 넘침 없음·기존 상세 링크6개 및 6회 클릭 이동을 확인했다.
- 확인 주소: `http://127.0.0.1:5173/archive`. DB/API/backend/커밋/푸시/배포 작업 없음.

## 이전 작업: 아카이브 카드 이미지·텍스트 비율 조정

- 수정 범위는 ArchiveFestivalsPage.css와 ArchiveFilmsPage.css의 카드 스타일이다. 중앙 콘텐츠 영역, 배경/지구/Mona12/헤더/하단 메뉴, 데이터, 컴포넌트와 라우팅은 유지했다.
- 영화제: 포스터 원본 비율과 PC4열/모바일2열을 유지하고 외곽선/이미지 구분선을 제거했다. 이미지 내부 여백 없이 카드 전체 너비를 사용한다. 회차 제목은 PC22px/모바일20px·700 굵기, 슬로건은 14px/13px, 기록 라벨은 9px로 정리했다. 텍스트 뒤 옅은 흰 배경은 유지한다.
- 상영작: 이미지 영역을 16:9와 object-fit:cover로 통일하고 이미지 주변 패딩/테두리를 제거했다. 제목은 PC22px/모바일18px·700 굵기로 최대2줄·고정2줄 높이를 확보했다. 감독도 고정2줄 영역으로 제작연도 시작 위치를 맞추고 메타 글자는 14px/13px로 조정했다. PC4열/모바일2열, 기존 샘플 안내/준비 상태는 유지한다. 실제 상영작/스틸 자료는 여전히 미연결이며 새 자료를 만들지 않았다.
- 검증: npm run build(140 modules, 1.39s)와 npm run lint 통과. Chrome 1440/390/320px에서 6개 영화제 카드·8개 개발용 상영작 카드의 열 수/가로 넘침 없음, 포스터 원본 비율·이미지 내부 여백 없음, 상영작 이미지 비율/cover/제목2줄 고정/감독·연도 시작 위치 일치를 측정했다. PC/모바일 양쪽 화면 캡처를 직접 확인했다. 영화제6회 카드→기존 상세→상영작 edition=6 이동 유지, 런타임 예외 없음. 실기기 및 실제 스틸 자료 적용 화면은 미검증이다.
- 확인 주소: `http://127.0.0.1:5173/archive`, `/archive/films`, 개발 전용 카드 미리보기 `/archive/films?preview=layout`. 기존 개발 서버를 재사용하며 DB/API/backend/설치/커밋/푸시/배포 작업은 없다.

## 이전 작업: 영화제 상세 진입 통합·아카이브 제목/FAQ 정리

- 실제 상세 UI/6회 데이터는 이미 FestivalDetail/data/festivals.js로 공유하고 있었다. 이번에는 6회 전용 SixthEgoffPage 래퍼를 제거하고 `/egoff` index와 `/archive/:edition`이 동일한 FestivalDetailPage→FestivalDetail을 사용하도록 진입도 통합했다. mode=current는 설정값, 기본 mode=archive는 URL 회차를 선택한다. 현재 EGOFF의 제목 없는 기존 배치와 아카이브 상세의 문맥별 헤더는 props로 유지한다.
- `data/festivals.js`의 CURRENT_FESTIVAL_EDITION=6을 명시적인 개최 회차 설정으로 추가했다. 연도/날짜에서 계산하지 않는다. EGOFF 메뉴 이름과 실제 표시는 같은 설정값을 참조하며 getFestivalEditionLabel을 공유한다. 6회 포스터/슬로건/기간/장소/소개는 기존 한 객체를 그대로 사용한다. 새 회차는 데이터+설정으로 변경하고 전용 상세 파일을 만들 필요가 없다. 1~5회 실제 데이터는 여전히 null이며 준비 안내를 유지한다.
- 상세 스타일을 EgoffPage.css에서 components/FestivalDetail.css로 이동해 한 곳에서 관리한다. 기존 EGOFF의 상세 줄높이를 공통 상세 루트에 지정해 두 진입 경로의 본문 배치가 일치하도록 했다. EGOFF 본문/세계관/만드는 사람들의 레이아웃과 기존 상세 값·반응형 규칙은 유지했다.
- 아카이브 역대 영화제/역대 상영작 목록에서만 PageTitle 대제목을 제거했다. 상위 두 탭·포스터 카드·회차/부문 필터·사진첩 및 실제 회차 선택 URL은 유지한다. 목록 공통 여백만 ArchivePage.css의 archive-list-content(PC24px/모바일20px)로 정리했다. 다른 페이지 제목은 변경하지 않았다.
- FAQ는 PC/모바일 공통 메뉴와 공개 라우트에서 제거했다. 이전에는 FAQ 전용 파일이 없고 App의 제목 요소만 있었으므로 해당 코드를 pages/FaqPage.jsx에 보존하되 import/라우트 연결하지 않는다. `/faq` 직접 접근은 기존 catch-all의 없는 페이지 안내를 표시한다. 나머지 메뉴 순서와 균일한 기존 flex 간격은 유지하며 빈 FAQ 자리 없이 자동 배치된다.
- 주요 파일: App.jsx, FestivalDetailPage.jsx, FestivalDetail.jsx/.css, data/festivals.js, EgoffPage.jsx/.css, ArchiveFestivalsPage.jsx, ArchiveFilmSPage.jsx, ArchivePage.css, BottomNav.jsx, FaqPage.jsx, 이 문서. 삭제: 중복 진입 전용 SixthEgoffPage.jsx. API/DB/backend/설치/커밋/푸시/배포 없음.
- 검증: build(140 modules, 1.64s)·lint 통과. Chrome 1440/390/320px에서 `/egoff`·`/archive/6`의 상세 본문 outerHTML·그리드/포스터 크기·메타 줄높이/여백 동일 확인. 현재 회차/메뉴명·직접 접근/새로고침·6회 상영작 이동/선택 유지·1~5회 준비 안내·두 아카이브 목록의 대제목 부재/6카드/가로 넘침 없음·FAQ 미노출 및 /faq 없는 페이지 안내·나머지 메뉴 순서 확인. 세계관/팀/잡화점/후원과 모바일 메뉴 유지 확인. 아카이브 PC/모바일 캡처 직접 확인, 런타임 예외 없음. 실제 서버/인증/API·실기기는 미검증이다.
- 확인 주소: `http://127.0.0.1:5173/egoff`, `/archive`, `/archive/6`, `/archive/films?edition=6`. FAQ 화면 코드는 보존하지만 공개 접근하지 않는다.

## 이전 작업: 포스터 카드형 아카이브 복구

- 역대 영화제를 PC4열/700px 이하 모바일2열 포스터 그리드로 변경했다. 왼쪽 서랍·오른쪽 미리보기·서랍 손잡이·선택/자동스크롤 상태를 제거하고 해당 전용 스타일 및 미사용 FestivalRecordPreview 컴포넌트를 정리했다. 기존 FestivalPosterGrid를 재사용한다.
- 1~6회 카드 모두 표시한다. 6회만 실제 포스터/슬로건을 재사용하고 나머지는 빈 포스터 영역과 준비 중 표시만 사용한다. RECORD 006 같은 작은 라벨·얇은 카드 테두리·반투명 흰 설명 배경으로 보관함 콘셉트를 유지하고 실제 포스터는 width100%/height auto로 원본 비율을 보존한다.
- 각 카드는 기존 `/archive/:edition`으로 이동한다. 6회는 기존 상세, 1~5회는 기존의 자료 준비 안내 화면이며 가짜 상세 내용을 만들지 않았다. 아카이브 두 탭·EGOFF 역대 영화제 바로가기·독립 메뉴·공통 CategoryBar·6회 상영작 연결 및 다른 페이지는 변경하지 않았다.
- getFestivalArchiveEntries(records)의 고정 회차 목록을 기본1~6 미리보기와 실제 데이터 회차의 합집합으로 변경했다. 최신 회차순으로 정렬되며, 새 실제 회차를 데이터에 추가하면 UI 수정 없이 카드가 추가된다. 실제 데이터와 미리보기 빈 회차는 계속 분리되어 있다. API/DB 구현 없음.
- 변경 파일: `pages/ArchiveFestivalsPage.jsx/.css`, `components/FestivalPosterGrid.jsx`, `data/festivals.js`, 이 문서. 삭제: 서랍 전용 `components/FestivalRecordPreview.jsx`.
- 검증: build(140 modules, 1.70s)·lint 통과. Chrome 1440px4열·390/320px2열, 총6카드·실제이미지1/빈영역5·가로 넘침 없음·원본비율 유지·서랍DOM 없음 확인. PC/모바일 캡처 직접 확인. 세 너비에서 1~6회 카드→기존 경로 이동, 없는 자료 안내 확인. EGOFF→아카이브 및 6회 상세→edition=6 상영작→새로고침 유지 확인. 공급 데이터에 새 회차를 추가한 테스트에서 7번째 카드 항목 자동 추가 확인(실제 데이터는 변경하지 않음). 런타임 예외 없음. 실기기·실제1~5회자료·API는 미확인.
- 확인: `http://127.0.0.1:5173/archive`, `/archive/6`, `/archive/films?edition=6`. 공통 배경·흐린 지구·Mona12·헤더·하단 메뉴 유지. backend/DB/API/설치/커밋/푸시/배포 없음.

## 이전 작업: 1~6회 기록 미리보기와 카테고리 바 통일

- 서랍 목록을 6→1회 총 6개로 확장하고 기본 선택은 6회로 유지했다. `data/festivals.js`의 getFestivalArchiveEntries가 회차 인덱스와 실제 record를 분리한다. 실제 데이터는 기존 6회 한 건뿐이며 1~5회 record는 null이다. 가짜 포스터·기간·장소·슬로건을 만들거나 getFestivalByEdition/getFestivalSummaries에 빈 회차를 실제 기록으로 추가하지 않았다. 향후 API에서 실제 기록을 공급하면 같은 미리보기 틀을 사용한다.
- `components/FestivalRecordPreview.jsx` 한 템플릿으로 모든 회차의 포스터/회차 정보 영역을 표시한다. 자료 없는 영역은 준비 중이며 상세 진입 버튼도 비활성 상태다. 기존 6회 포스터·정보·/archive/6·상영작 이동은 유지한다. 모바일은 회차를 선택하면 스크롤/포커스를 미리보기로 옮겨 긴 서랍 목록 아래의 내용을 바로 확인할 수 있다. 첫 진입 때는 자동 스크롤하지 않는다.
- EGOFF 하위 메뉴의 역대 영화제 링크를 /archive로 복원했다. 6th egoff/세계관/만드는 사람들 및 독립 아카이브 메뉴/기존 라우트는 모두 유지한다. 별도의 영화제 목록/상세 페이지를 복제하지 않았다.
- `components/CategoryBar.jsx/.css`를 EGOFF/아카이브 공통으로 사용한다. 기존 EGOFF의 배경 rgb(245 247 248 / 90%), blur 16px, 위아래 1px 테두리, PC 링크 최소42px/8px 18px·모바일 최소36px/6px 12px·13px 글자·600px 기준을 그대로 공유한다. 활성 얇은 띠는 index.css의 .category-bar 공통 규칙을 사용한다. 이전 페이지별 바 CSS는 제거했다. 좁은 화면의 탭 가로 스크롤은 유지하며 스크롤바가 두 바의 높이를 다르게 만들지 않도록 숨겼다.
- 변경 파일: CategoryBar.jsx/.css, FestivalRecordPreview.jsx, data/festivals.js, ArchiveFestivalsPage.jsx/.css, EgoffPage.jsx/.css, ArchivePage.jsx/.css, index.css, 이 문서. 공통 배경·지구·Mona12·헤더·하단 메뉴 및 EGOFF 본문 디자인은 유지한다.
- 검증: 최종 build(140 modules, 784ms)·lint 성공. Chrome 1440/390/320px에서 1~6회 선택, 기본 6회, 1~5회 빈 포스터/준비 안내/비활성 버튼, 실제 6회 정보 유지, 가로 넘침 없음 확인. 두 바의 배경·blur·높이(PC44px/모바일38px, 테두리 포함)·패딩·글꼴·활성 색/배경 이미지의 computed style 일치 확인. EGOFF 메뉴→아카이브, 6회 상세→6회 상영작→새로고침 회차 유지, 독립 메뉴 유지 확인. PC/모바일 캡처 직접 확인. 실제 데이터 함수는 여전히 6회 한 건임을 별도 검증. 런타임 예외 없음. 실기기 및 실제 1~5회 콘텐츠/API는 미확인.
- 주소: `http://127.0.0.1:5173/archive`, `/egoff`, `/archive/films?edition=6`. DB/API/backend/설치/커밋/푸시/배포 없음.

## 이전 작업: 독립 아카이브와 잡화점 하단 항목 정리

- 공통 하단 메뉴를 egoff → 아카이브 → 컨텐츠 순서로 구성했다. PC/모바일은 같은 메뉴 데이터를 사용한다. EGOFF 하위 메뉴는 6th egoff/세계관/만드는 사람들만 유지하며 URL `/egoff/identity`는 그대로다. EGOFF 소개의 제목·본문·배치·반응형 스타일은 변경하지 않았다.
- `/archive`를 ArchivePage 공통 레이아웃으로 분리했다. 상위 콘텐츠 전환 탭은 역대 영화제/역대 상영작 두 개뿐이며 각 화면에 중복 생성하지 않는다. `/archive` index가 영화제 서랍, `/archive/films`가 사진첩, `/archive/:edition`이 기존 공통 FestivalDetail을 재사용하는 회차 상세다. 회차 상세에서 EGOFF 소개 탭은 표시하지 않는다.
- 영화제 탭은 작은 기록 서랍으로 변경했다. 실제 로컬 6회 자료만 사용해 6th EGOFF를 기본 열림으로 표시하며 서랍 버튼으로 닫기/열기가 가능하다. 실제 포스터·슬로건·기간·장소와 회차 기록 보기(`/archive/6`)를 연결했다. 포스터는 원본 비율의 width 100%/height auto이며 모바일은 서랍→기록 순서로 세로 배치한다. 기존 `/archive?preview=layout` 주소도 새 공개 서랍을 표시하므로 경로가 끊기지 않는다. 과거 개발용 포스터 반복 파일은 삭제하지 않았지만 공개 화면에서 사용하지 않는다.
- 기존 6회 상세의 역대 상영작 바로가기를 `/archive/films?edition=6`으로 연결했다. /egoff와 /archive/6 모두 같은 링크를 사용한다. 회차 선택은 URLSearchParams에 반영되어 새로고침·직접 접근·뒤로가기에 유지된다. 상위 상영작 탭도 회차 상세에서 들어가면 해당 회차를 전달한다.
- 상영작은 얇은 사진 프레임과 작은 작품명/감독을 사용하는 사진첩으로 정리했다. 실제 작품명·감독·스틸 자료와 기존 작품 상세 라우트는 없으므로 `data/films.js`의 실제 목록은 빈 배열이다. 공개 화면에는 준비 안내만 표시하며 1~5회나 6회 작품을 만들지 않았다. 작품 상세가 실제 구현되면 resolveDetailHref로 연결할 수 있고 현재는 허위 상세 링크를 생성하지 않는다.
- 기존 상영작 DEV 미리보기는 별도 샘플 모듈로 유지한다. 샘플 회차 A/B는 실제 회차와 무관하며 edition 쿼리로 동작한다. 실제 API 모델은 id/edition/title/director/thumbnailUrl/thumbnailAlt/productionYear/section이다. 예전 연도 선택을 회차 선택으로 교체했고 실제 데이터에 있는 부문만 보조 필터로 표시한다.
- 잡화점 상단 카테고리 두 카드(선택 시 한 개)와 이동은 그대로 유지했다. 하단 목록이 남아 있어 해당 표현만 수정했다. 사진 contain·얇은 테두리·작은 이름, 굿즈는 실제 숫자 price가 있을 때만 가격표, 월간유령은 실제 dateLabel이 있을 때만 날짜를 표시한다. 장문 소개·반복 번호는 하단에서 제거하되 상세 모달에서 기존 정보를 유지한다. 필터/모달/외부 링크/PC3열·모바일2열 유지. 실제 사진/가격/날짜를 임의로 추가하지 않았다.
- 주요 파일: App.jsx, BottomNav.jsx, EgoffPage.jsx, ArchivePage.jsx/.css, ArchiveFestivalsPage.jsx/.css, ArchiveFilmSPage.jsx, ArchiveFilmsPage.css, ArchiveFilmList.jsx, ArchiveFilmsPreview.jsx, FestivalDetail.jsx, data/films.js, ShopCatalog.jsx/ShopPage.css/data/shop.js, 이 문서. 하위 에이전트 1개가 잡화점 하단 소유 3개 파일을 독립 수정했고 root가 메뉴/라우터/아카이브/통합 검수와 하단 테두리·모바일 제목 제한을 마무리했다.
- 검증: 최종 build(137 modules, 1.22s)·lint 통과. Chrome 1440px/390px에서 하단 메뉴→아카이브 서랍→기존 6회 상세→6회 상영작, /egoff의 기존 6회 링크, 회차 새로고침 유지, 단일 상위 탭, 공개 6회만 표시, 없는 회차 준비 안내 확인. 320px에서 기존/직접 경로 가로 넘침 없음. 사진첩 DEV 4열/2열·회차 필터/새로고침 유지·가짜 상세 링크 없음 확인. 잡화점 상단 구조/선택/필터/모달/굿즈 전용 링크와 PC3열·모바일2열 확인. 가격 0/날짜/새 탭·rel은 일시적 테스트 props로만 검사해 실제 데이터에 저장하지 않았다. 서랍·사진첩·잡화점 캡처 직접 확인, 런타임 예외 없음. 실기기·실제 작품/상품 자료·API는 미검증이다.
- 확인: `http://127.0.0.1:5173/archive`, `/archive/6`, `/archive/films?edition=6`, `/archive/films?preview=layout`, `/shop?preview=layout`. 기존 개발 서버 사용. 공통 배경·흐린 지구·Mona12·헤더·메뉴 효과 및 다른 페이지 기능 유지. backend/API/DB/설치/커밋/푸시/배포 없음.

## 이전 조정: EGOFF 소개 페이지는 기존 스타일로 복구

- 사용자 정정에 따라 `/egoff`, `/egoff/identity`, `/egoff/team`을 공통 제목 적용에서 제외했다. 6회는 추가 대제목/소개 없이 기존 포스터·정보 구조, 아이덴티티는 본문 안 h3 및 소개 첫 문장, 팀은 기존 guide와 무대 위 24px 여백으로 복구했다. 사용 중인 원래 제목 크기·정렬·패딩을 되살렸으며 중복 CSS 묶음은 다시 만들지 않았다.
- FestivalDetail의 `showPageTitle` props로 적용 범위를 분리한다. SixthEgoffPage에서만 false로 전달하고, `/archive/:edition` 등 EGOFF 외 화면의 중앙 제목은 유지한다. 공통 PageTitle 자체와 다른 페이지의 스타일은 변경하지 않았다.
- 컨텐츠 메뉴명·모든 URL·랜딩·후원 페이지 변경 사항 유지. build(135 modules, 922ms)·lint 통과. Chrome 1440/390px에서 EGOFF 세 화면의 원래 구조/정렬/여백·팀 프로필 클릭 확인. 상점·게시판·후원·아카이브·회차 상세·FAQ의 중앙 제목과 가로 넘침 없음, 랜딩 및 컨텐츠 메뉴 유지 확인. 커밋·푸시·배포 없음.

## 이전 작업: 공통 제목 정리와 후원 페이지

- `components/PageTitle.jsx/.css`를 추가해 내부 페이지의 대제목·소개 중앙 정렬, PC/모바일 글자 크기·상하 간격을 한 곳에서 관리한다. 유령잡화점·게시판·후원·역대 영화제/상영작·6회/회차 상세·아이덴티티·만드는 사람들·달력/FAQ/404에 적용했다. 게시글 상세/작성 소제목에도 compact 변형을 사용한다. 제목 위 `EGOFF / ...` 경로 문구는 제거했다.
- 본문·상품 카드·게시글·프로필·모달 텍스트는 중앙 정렬하지 않았다. 메인 랜딩, 공통 배경과 위치, Mona12, SiteHeader, 하단 메뉴의 구조/펼침 효과는 유지했다. 메뉴 표시명만 `컨텐츠`로 바꾸고 `/shop` 등 모든 URL은 유지한다.
- Shop/Board/Archive/Team/Egoff의 기존 제목 전용 중복 CSS를 제거했다. UniversePage.css의 중복된 전체 규칙 묶음을 하나로 정리했으며 소개 첫 문장은 공통 설명으로 옮겼다. 각 페이지의 본문 스타일은 유지한다.
- `/support`를 영화제 취지·후원의 이유·후원금 사용처·후원 방법·공식 문의·후원하기 버튼으로 구현했다. 기존 영화제 소개의 취지를 재사용하고, 확인되지 않은 사용처/방법/문의/URL은 준비 중으로 구분한다. 계좌·혜택·실제 링크·모금 현황을 만들지 않았다. 실제 후원 URL이 없으므로 후원 버튼은 비활성화되며 접수하지 않는다고 안내한다.
- `data/support.js`의 supportInfo에서 문구·uses·method·contact·donationUrl을 관리한다. SupportPage는 data props로 교체 가능하다. getSupportUrl은 후원 HTTPS 링크/공식 문의 링크를 검증한다. API/DB/backend 및 결제 구현은 없다.
- 수정 범위: PageTitle 신규, SupportPage.jsx/.css 및 data/support.js 신규, App/BottomNav, ShopCatalog, board/BoardController·BoardDetail·BoardEditor, ArchiveFestivalsPage·ArchiveFilmSPage, FestivalDetail, UniversePage·TeamPage와 각 제목 CSS, 이 문서. 후원 3개 파일은 하위 에이전트 1개가 독립 작성했고 주 에이전트가 공통 통합/URL 처리/검증을 담당했다.
- 검증: 최종 build(135 modules, 1.89s)·lint 통과. Chrome 1440px/390px에서 19개 내부 경로의 공통 제목·소개 중앙 정렬/페이지당 h1 한 개/가로 넘침 없음 확인. 후원·상점·게시판 320px 확인. 후원 PC/모바일 캡처 직접 확인, 본문 왼쪽 정렬·하단 문의 영역 가림 없음·없는 링크 비활성 상태 확인. 메인 지구·유령 애니메이션 유지 확인.
- 기능 회귀 확인: 상점 카테고리/굿즈 링크 노출/모달·ESC, 게시판 검색·상세·목록 복귀·임시 작성·댓글, 만드는 사람들 유령 등장/프로필 클릭, 모바일 컨텐츠 메뉴·기존 /shop 이동 확인. 브라우저 런타임 예외 없음. 실제 후원 정보/거래·실기기·API는 미검증이다.
- 확인 주소: `http://127.0.0.1:5173/support`, `/shop?preview=layout`, `/board?preview=layout`, `/archive`, `/archive/films`, `/egoff/identity`, `/egoff/team`. 기존 서버를 재사용했다. backend 및 기존 변경을 보존하고 설치·커밋·푸시·배포는 하지 않았다.

## 이전 작업: 게시판 프론트엔드

- 기존 BoardPage는 제목만 있었다. LTNS `https://www.ltnsband21c.kr/board`를 Chrome에서 직접 열어 번호/제목/작성자/날짜·얇은 구분선·상단 고정글 구성을 확인했다. 실제 LTNS 게시글·작성자는 복사하지 않고 EGOFF 공통 배경·Mona12·헤더·하단 메뉴를 유지한 텍스트 목록으로 구현했다.
- 라우트: `/board` 목록, `/board/write` 작성, `/board/:postId` 상세, `/board/:postId/edit` 수정. App의 `/board/*` 아래에서 공통 컨트롤러 상태를 유지한다. 카테고리·검색어·범위·페이지·DEV 모드는 query로 전달해 상세/이전다음/목록 복귀 시 보존한다. 경로 변경 시 본문으로 포커스/스크롤 이동하며 고정 헤더 높이를 피한다.
- 공지/자유게시판/문의 필터, 공지 상단 고정(모든 목록 페이지에 반복), 제목·작성자·작성일·댓글 수, 검색(전체/제목/작성자), 검색 초기화, 6개 일반글 단위 페이지네이션, 이전글/다음글 및 목록 복귀 구현. 모바일은 제목 아래 메타 정보를 배치한다.
- 익명 작성(작성자 미입력), 비밀번호 입력, 본문 미리보기, 임시 글 작성/수정/삭제와 댓글 작성/삭제가 동작한다. 제목/내용/비밀번호 길이 검증과 공백 검증, 틀린 비밀번호 거절을 구현했다. 비밀번호는 현재 탭의 메모리 확인용으로만 별도 관리하며 글/댓글 모델·URL·브라우저 저장소·로그에 포함하지 않는다. 실제 인증·보안·운영자 권한은 미구현이며 공지 작성/고정도 임시 UI 확인에 한정한다.
- 저장/변경/삭제 성공처럼 표시하지 않는다. 모든 페이지에 서버 미연결·현재 탭에서만 임시 반영·새로고침하면 소멸 안내가 있다. 실제 글 목록은 `getBoardPosts()`가 빈 배열을 반환하며 기본 화면에 실제 자료가 연결되지 않았음을 표시한다. 없는 글/수정 대상과 새로고침 후 사라진 임시 글은 오류 없이 안내한다.
- `/board?preview=layout`은 별도 DEV 전용 모듈의 공지/일반글 17개·댓글 예시다. 제목과 안내에 개발용 샘플임을 명시하며 날짜/작성자/공지 내용은 실제 자료가 아니다. 샘플 수정/삭제 비밀번호는 `preview`, 새로 작성한 임시 글은 직접 입력한 비밀번호를 사용한다. 로딩·빈 목록·오류/복귀 상태를 선택할 수 있다. production JS에서 샘플 모듈/데이터 제외 확인.
- API 연동 경계: `data/board.js`의 모델/getBoardPosts, `components/board/BoardController.jsx`의 글/댓글 임시 작업. 향후 서버 조회/작성/수정/삭제, 인증/비밀번호 해시 검증, 공지 운영 권한 검증을 연결해야 한다. 이번 작업에는 API 호출·DB·backend 변경이 없다. 실제 게시글 데이터·영구 저장·서버 권한 검증은 미연동이다.
- 변경 파일: `App.jsx`, `pages/BoardPage.jsx`, `BoardPage.css`, `BoardPreview.jsx`, `data/board.js`, `components/board/BoardController.jsx`, `BoardList.jsx`, `BoardDetail.jsx`, `BoardEditor.jsx`, `BoardComments.jsx`, 이 문서.
- 검증: build·lint 성공. Chrome 1440/390/320px 목록·입력 화면 가로 넘침 없음. PC/모바일 목록 및 모바일 상세/작성 캡처 직접 확인. 공지 고정·페이지2 고정 유지·검색/초기화·카테고리·페이지 문맥 보존·상세/이전다음/복귀 확인. 기본 빈 게시판에서 익명 임시 작성→본문 미리보기→댓글 작성→틀린 비밀번호 거절→댓글 삭제→글 수정→글 삭제 흐름 확인. 새로고침 후 임시 글 소멸과 없는 글 안내 확인. 임시 공지 작성/고정, 로딩/빈 목록/오류/복귀 확인. 런타임 예외 없음. 실기기·실제 API/인증은 미검증.
- 확인 주소: `http://127.0.0.1:5173/board`(실제 미연결 화면 및 임시 작성), `http://127.0.0.1:5173/board?preview=layout`(샘플 목록/상세/상태). 기존 개발 서버 사용, 설치·커밋·푸시·배포 없음. backend와 기존 사용자 변경을 보존했다.

## 이전 작업: SHOP 카테고리 상단과 상품 상세 모달

- 판매 경로 정정: ‘굿즈샵 바로가기’는 굿즈 선택 화면에만 표시한다. 전체/월간유령에서는 숨긴다. 월간유령은 굿즈샵 판매 대상이 아니므로 모임 상세 모달의 스마트스토어 버튼/준비 안내와 스마트스토어 신청 문구를 제거했다. 굿즈 모달만 기존 URL 연결을 유지하며 실제 주소가 없을 때만 준비 상태를 표시한다. 월간유령 신청 주소나 기능은 임의로 만들지 않았다.
- 전체 SHOP은 월간유령/굿즈 카드 2개, 카테고리 선택 시 해당 카드 1개(이미지·소개 포함)를 유령잡화점 타이틀 아래 유지한다. 필터·상단 카드에서 목록으로 이동·기존 제목/배경/모바일 2열 유지. 선택 카드가 있는 상황에 맞춰 이전 숨김 전용 CSS를 제거했다. 별도 카테고리 라우트 없이 기존 상태 기반 탐색을 유지한다.
- 카테고리 안내 SVG를 옛 도감 창·책·분실물 라벨 구성으로 정리하고 기존 유령 이미지를 유지했다. 실제 판매 상품으로 오인되는 사진은 만들지 않았다.
- 상품 카드는 외부 직접 이동 대신 상세 모달을 연다. PC 좌측 이미지/우측 정보, 모바일 이미지 위/정보 아래. 상품명·카테고리·설명·detailLabel을 표시하고 유효한 숫자 price가 있을 때만 원화 가격을 표시한다(0원 포함). 샘플에는 가격을 만들지 않았다.
- 모달은 native dialog top layer로 헤더·하단 메뉴보다 위에 표시한다. 닫기 버튼·바깥 클릭·ESC 닫기, Tab/Shift+Tab 순환, 배경 스크롤 잠금/복원, 닫은 뒤 선택 카드로 포커스 복귀를 구현했다. 모달 내부 클릭으로는 닫히지 않는다.
- 상단 ‘굿즈샵 바로가기’ 추가. 실제 메인 주소는 없으므로 `data/shop.js`의 shopStoreHomeUrl은 null이며 ‘스토어 주소 준비 중’ 비활성 버튼으로 표시한다. 향후 storeUrl props로도 전달 가능하다. 상품별 smartStoreUrl은 모달에서 연결하고, 모든 유효 외부 링크는 target=_blank / rel=noopener noreferrer로 새 탭 이동한다. 없는 URL은 만들지 않았다.
- 실제 상품 목록·주소는 그대로 비어 있다. 개발용 `/shop?preview=layout`에서 카드 선택과 모달 확인이 가능하며 실제 판매/신청 자료가 아님을 명시한다. 가격/스토어 연결 분기는 일시적 테스트 props로만 검사했고 저장된 상품/샘플 데이터에 가짜 가격·URL을 추가하지 않았다. API/DB/backend 구현 없음.
- 변경 파일: `components/ShopCatalog.jsx`, `ShopIllustration.jsx`, 새 `ShopProductModal.jsx`, `pages/ShopPage.css`, `data/shop.js`, 이 문서.
- 검증: build·lint 성공. Chrome 1440px/390px/320px에서 카드 2→1→1→2 전환·필터·목록 3열/2열·가로 넘침 없음 확인. 모달 2열/1열·가격 없는 경우 숨김·링크 없는 경우 비활성·3가지 닫기 방식·포커스/스크롤 복원 확인. PC/모바일 캡처 직접 확인. 실제 이미지 로딩 및 가격 0원 표시, 상단/상품 외부 링크 속성은 테스트 props로 확인. Tab/Shift+Tab 모달 내 순환 검증. 실제 판매 URL 방문·실기기·API는 미확인. production JS에서 개발 샘플 제외 확인.
- 로컬 확인: `http://127.0.0.1:5173/shop` 또는 `http://127.0.0.1:5173/shop?preview=layout`. 기존 /shop과 contents 메뉴 유지. 커밋·푸시·배포하지 않았다.

## 이전 조정: SHOP 모바일 카드 간소화

- 카테고리 탐색 조정: 월간유령/굿즈 선택 시 상단 두 카테고리 카드를 숨기고 남은 여백을 줄인다. ‘작은 수집 목록’과 전체/월간유령/굿즈 필터는 유지하며 전체 선택 시 상단 카드를 다시 표시한다. 상단 카드에서 진입할 때 카드가 사라진 뒤 목록 제목으로 스크롤/포커스 이동한다. 별도 상품 상세/신규 라우트를 만들지 않고 기존 카테고리 상태를 사용한다.
- 카테고리 탐색 검증: build·lint 성공. Chrome 1440px/390px에서 상단 카드 진입→카드 숨김, 월간유령/굿즈 필터 전환→숨김 유지, 전체→상단 카드 복귀, 필터 직접 선택→숨김, 목록 포커스·상단 여백·가로 넘침 없음을 확인했다.
- Achim 모바일 레퍼런스의 간결한 이미지/텍스트 구성을 참고했다. 700px 이하에서 긴 소개와 카드 하단 구매 안내를 숨기고 카테고리·최대 2줄 상품명·확정된 최소 정보(detailLabel)만 표시한다. 이미지는 4:3 contain 영역, 카드 내부 여백 8/10px, 행 간격 20px로 줄였으며 모바일 2열을 유지한다.
- 반복 샘플 안내는 목록 상단 `.shop-sample-note` 한 곳으로 이동했다. 카드의 반복 판매/신청 불가 안내는 제거하고 PC 샘플 소개도 짧게 정리했다. PC 기본 3열·이미지 비율·실상품 설명 스타일은 유지한다.
- 새 탭 안내는 링크 aria-label에도 넣어 모바일에서 하단 문구를 숨겨도 접근성이 유지되도록 했다. 상품 데이터·실제 링크를 임의로 추가하지 않았다.
- 사용자가 하단 ‘상점’ 이름만 바꾸는 것으로 확인하여 표시명을 `contents`로 유지했다. 목적지는 `/shop`, 나머지 메뉴/라우트/모바일 펼침 구조는 유지한다.
- 변경: `components/ShopCatalog.jsx`, `pages/ShopPage.css`, `pages/ShopPreview.jsx`, `components/BottomNav.jsx`, 이 문서.
- build·lint 성공. Chrome 1440px PC 3열·설명 표시, 390/320px 모바일 2열·소개 숨김·제목 2줄 및 긴 제목 제한 확인. 가로 넘침 없음, 필터 동작 유지, 안내 한 개 확인. 390px 샘플 카드 높이 약 210px, 320px 약 184px. 모바일 캡처 직접 확인. 실기기는 미검증.

최근 가독성 조정: 역대 영화제·역대 상영작 카드 제목을 PC 18px, 모바일(700px 이하) 16px로 축소했다. 기존 최대 24px/모바일 18px에서 줄였으며, 페이지 제목·설명 글자·카드 배치는 유지했다.

## 최신 작업: 유령잡화점 SHOP

- `/shop`을 소개·월간유령/굿즈 카테고리·필터·목록으로 구현했다. 상단은 기존 유령 이미지와 책/분실물 라벨 SVG 안내 그림을 사용한다. 그림은 실제 상품 사진이 아니다. PC 목록 3열, 모바일 2열. 옅은 종이색·도감 번호·반투명 흰 카드, 절제된 hover 효과를 사용한다. 공통 배경·위치·지구·폰트·헤더·하단 메뉴와 공통 CSS는 유지했다.
- 실제 상품·상품 이미지·스마트스토어 URL은 없었다. 이번 메시지에 상점 레퍼런스 첨부 이미지는 확인되지 않아 사용자 설명을 기준으로 구성했다. 기본 화면은 미연결 안내, `/shop?preview=layout`은 DEV 전용 6개 배치 샘플이다. 실제 판매 상품이나 모집 모임이 아님을 페이지/카드에 명시하고 임의의 상품명·가격·일정·외부 상품 URL을 만들지 않았다.
- 전체/월간유령/굿즈 필터, 상단 카테고리→목록 이동/포커스, 로딩·빈 목록·오류·복귀·미리보기 닫기가 동작한다. 월간유령은 모임, 굿즈는 물건으로 표시한다. 장바구니·주문·결제·내부 상세 팝업은 없다.
- `data/shop.js`의 ShopProduct 모델: id, itemNumber, name, category(monthly/goods), imageUrl, imageAlt, description, detailLabel, smartStoreUrl. 실제 목록은 빈 배열이다. 향후 `getShopProducts()`에서 API 응답을 변환하고 `ShopCatalog`의 products/status props로 전달한다. 확정된 가격/일정만 detailLabel로 전달한다. API/DB/backend 구현 없음.
- 유효한 네이버 스토어 HTTPS URL이 있는 카드만 a 링크로 구성해 새 탭으로 연다(`target="_blank"`, `rel="noopener noreferrer"`). smartstore.naver.com/brand.naver.com을 검증하며 URL이 없거나 잘못된 카드는 링크를 만들지 않는다. 샘플 판매 링크 없음. 실제 판매 페이지는 자료가 없어 미검증이다.
- 변경 파일: `App.jsx`(shop 연결), `pages/ShopPage.jsx`, `ShopPage.css`, `ShopPreview.jsx`, `components/ShopCatalog.jsx`, `ShopIllustration.jsx`, `data/shop.js`, 이 문서.
- 검증: 최종 build(122 modules, 824ms)·lint 성공. Chrome 헤드리스 1440px 3열, 390px/320px 2열, 가로 넘침/맨 아래 카드의 하단바 가림 없음 확인. PC/모바일 캡처 직접 확인 후 한글 줄바꿈/화살표 표시 정리. 필터 6→3→3→6, 카테고리 이동/포커스, 상태 전환/복귀/닫기 및 기존 모바일 메뉴 확인. URL 함수와 테스트용 DOM의 새 탭/rel 속성 및 URL 없는 카드 비링크 처리 확인. production JS에서 ShopPreview/샘플 제외 확인. 실상품·실제 판매 URL·실기기·API는 미확인.
- 주소: `http://127.0.0.1:5173/shop`(기본 화면), `http://127.0.0.1:5173/shop?preview=layout`(상품 배치/필터). 기존 개발 서버 사용. backend·기존 변경 보존, 커밋·푸시·배포 없음.

## 이전 작업: 역대 상영작 목록과 흰 배경

- `/archive/films`를 레퍼런스의 가로형 썸네일 → 제목 → 감독 → 제작연도 구성으로 구현했다. PC 4열, 700px 이하 2열이다. 썸네일은 16:9 영역에 contain으로 표시하여 원본을 자르지 않는다.
- 썸네일과 설명 전체를 역대 영화제 카드와 같은 `rgb(250 250 250 / 85%)` 흰 배경으로 묶었다. 연도·부문 필터에도 같은 배경을 사용한다. 기존 배경·지구·헤더·하단 메뉴·Mona12·활성 메뉴 띠는 유지했다. 레퍼런스의 보라색·로고·다른 영화제 부문·실제 영화 정보는 복사하지 않았다.
- 실제 작품 데이터·스틸 이미지가 없으므로 기본 경로에는 DB 미연결 안내를 표시한다. 조회 완료·실제 빈 결과로 표시하지 않는다. 임의의 영화명·감독·연도는 만들지 않았다.
- 개발용 `/archive/films?preview=layout`에서 텍스트/썸네일 표시 영역 8개와 명시적인 A/B 필터 예시만 사용한다. 실제 데이터와 별도 파일로 분리하고 DEV 조건 lazy import하여 production JS에서 제외한다.
- 상영 연도/부문 선택지는 전달된 films에서 생성한다. 조합 필터·결과 수·필터 초기화 및 개발용 로딩·빈 목록·오류·오류 복귀·미리보기 닫기가 동작한다. 실제 데이터가 없으므로 영화 상세 링크나 행사사진 탭을 임의로 추가하지 않았다.
- UI 데이터 경계: `components/ArchiveFilmList.jsx`의 films/status props. 향후 id, title, director, productionYear, festivalYear, section, thumbnailUrl, thumbnailAlt로 API 응답을 변환해 전달할 수 있다. 현재 API 호출과 backend 변경은 없다.
- 주요 파일: `pages/ArchiveFilmSPage.jsx`, `pages/ArchiveFilmsPage.css`, `components/ArchiveFilmList.jsx`, `pages/ArchiveFilmsPreview.jsx`, `App.jsx`(실제 파일명과 import 대소문자 일치). 기존 대소문자 불일치로 개발 서버가 수정 전 모듈을 반환하는 문제를 확인해 이 페이지의 import만 바로잡았다.
- 검증: build(117 modules, 1.75s)·lint 성공. Chrome 헤드리스 1440px 4열, 390px/320px 2열 및 흰 배경 alpha 0.85 확인. 가로 넘침과 끝까지 스크롤한 마지막 카드의 하단바 가림 없음. PC·모바일 캡처 직접 확인. 연도 선택→4개, 연도/부문 교차→빈 결과, 초기화→8개, 상태 선택/오류 복귀/닫기/영화제 탭 이동 확인. 런타임 예외 없음. production JS에 `film-layout-sample`/`ArchiveFilmsPreview`가 없는 것 확인.
- 미확인: 실제 스틸 이미지와 확정 데이터 배치, API 연동, iOS/Android 실기기. 필요한 콘텐츠는 작품별 제목·감독·제작연도·상영 연도·부문·스틸 이미지다.
- 확인 주소: `http://127.0.0.1:5173/archive/films?preview=layout`(배치/흰 배경/필터), `http://127.0.0.1:5173/archive/films`(실제 미연결 화면). 기존 개발 서버를 사용하며 중복 실행하지 않았다.

## 이전 작업: 회차별 공통 상세 리팩터링

- 기존 6회 상세를 `components/FestivalDetail.jsx`로 분리했다. `festival` props만 받아 기존 JSX 구조와 `EgoffPage.css`를 그대로 사용한다. 상세 CSS를 추가하거나 복제하지 않았다.
- `data/festivals.js`로 기존 6회 콘텐츠를 이동했다. 모델은 edition, name, startDate/endDate(ISO 날짜), venue, slogan, description, posterUrl, posterAlt로 구성한다. 기존 소개 문장의 줄바꿈까지 원본과 비교하여 일치를 확인했다.
- 기존 `/egoff`는 `SixthEgoffPage`에서 공통 상세에 6회 데이터를 전달한다. 새 `/archive/:edition`은 `FestivalDetailPage`에서 useParams로 회차를 읽어 같은 컴포넌트에 전달한다. 두 경로 모두 기존 EgoffPage 레이아웃을 사용한다.
- `/archive`에는 기존 로컬 6회 자료 한 건만 표시하고 포스터/슬로건/회차 전체 카드가 `/archive/6`으로 연결된다. DB 조회 결과처럼 표시하지 않으며 다른 회차는 준비 중임을 안내한다. 기존 개발용 반복 샘플은 실제 회차 번호가 없으므로 상세 링크를 붙이지 않는다.
- 1~5회, 999, 잘못된 회차 문자열은 상세 콘텐츠 없이 준비 안내와 목록 복귀 링크를 표시한다. 6회 자료로 대체하지 않는다. 실제 정적 `/archive/films` 라우트는 동적 경로보다 우선 매칭됨을 확인했다.
- 향후 API 연동 위치: `data/festivals.js`의 `getFestivalByEdition`/`getFestivalSummaries` 조회 경계와 `FestivalDetailPage`/`ArchiveFestivalsPage`의 데이터 전달부. API 응답을 위 모델로 변환하고 비동기 로딩·오류 상태를 연결하면 된다. API 계약/주소는 미확정이며 현재 API 호출이나 backend 변경은 없다.
- 검증: build(116 modules, 812ms)·lint 성공. 원본 6회 콘텐츠·날짜·포스터 일치, 없는 회차 null 및 실제 목록 1건 검증. Chrome 헤드리스 1440px/390px에서 `/egoff`와 `/archive/6`의 상세 HTML·그리드·글자 크기 일치 및 가로 넘침 없음 확인. 목록→6회, 없는 회차→목록, 정적 상영작 경로 확인. 브라우저 런타임 예외 없음. 실제 API와 모바일 실기기는 검증하지 않았다.
- 기존 헤더·배경·하단 메뉴·Mona12·반응형 상세 CSS 유지. backend 및 기존 사용자 변경을 보존했다. 커밋·푸시·배포하지 않았다.

## 작업 기준과 Git 상태

- 프로젝트: `C:\Users\wldnj\Projects\egoff`, 브랜치: `dev`.
- 시작 시 및 문서 작성 전 기존 변경: `backend/.gitignore` 수정, `backend.zip` 미추적. 그대로 보존했다.
- 프로젝트 내 및 확인한 상위 경로에서 AGENTS.md를 찾지 못했다.
- 최초 분석 시 FRONTEND_STATUS.md는 없었으며 생성했다. 이후 이번 작업에서 역대 영화제 목록만 구현했다(아래 최신 작업 결과 참조).
- backend는 수정하지 않았다. 비밀 파일은 읽지 않았다. 설치·커밋·푸시·배포·되돌리기를 하지 않았다.

## 구조와 화면별 상태

`src/main.jsx`의 BrowserRouter → `src/App.jsx`의 Routes 구조다. `/egoff`는 EgoffPage의 Outlet으로 하위 화면을 표시한다.
아래의 '구현 완료'는 정적 화면 코드가 구성되어 있다는 뜻이며, 브라우저에서 화면과 상호작용을 검증했다는 뜻은 아니다.

| 경로 | 실제 파일 | 코드 기준 상태 | 확인 내용 / 남은 작업 |
| --- | --- | --- | --- |
| `/` | `src/pages/HomePage.jsx`, `.css` | 정적 화면 구현 완료 | 곡선 제목, 픽셀 지구, 유령의 수평·수직·깊이 애니메이션, 모션 감소 설정 존재. 실제 궤도 표현과 모바일 시각 검증 미확인. |
| `/egoff` | `pages/EgoffPage.jsx`, `FestivalDetailPage.jsx`, `components/FestivalDetail.jsx/.css` | 공통 상세/current 모드 | 명시 설정 CURRENT_FESTIVAL_EDITION=6 사용. 아카이브와 동일한 데이터·상세 UI·스타일을 공유하고 기존 EGOFF 배치 유지. |
| `/egoff/identity` | `src/pages/UniversePage.jsx`, `.css` | 정적 화면 구현 완료 | 영화제 소개 본문과 반응형 스타일 존재. EGOFF 예외로 기존 본문 제목/소개/정렬 복구. 중복 CSS 묶음은 정리 상태 유지. |
| `/egoff/team` | `src/pages/TeamPage.jsx`, `.css` | 일부 구현 | 유령 4개 순차 등장, 클릭 시 프로필, 닫기 및 포커스 복귀 구현. 두 명은 소개 준비 중. SNS 값이 완전한 URL이 아닌 상대 주소로 연결됨. 기존 인물 정보의 확정 여부 미확인. |
| `/archive` | `pages/ArchivePage.jsx`, `ArchiveFestivalsPage.jsx/.css`, `components/FestivalPosterGrid.jsx` | 독립 아카이브·포스터 카드 | PC4열·모바일2열. 1~6회 카드와 기존 상세 경로 연결. 6회 실제 포스터/슬로건, 1~5회 빈 미리보기. 데이터 기반 자동 확장. |
| `/archive/:edition` | `pages/FestivalDetailPage.jsx`, `components/FestivalDetail.jsx` | 기존 공통 상세 재사용 | 아카이브 탭 안에서 6회 표시. 상영작 이동 시 edition=6 전달. 없는 회차 준비 안내. |
| `/archive/films` | `pages/ArchiveFilmSPage.jsx`, `ArchiveFilmsPage.css`, `components/ArchiveFilmList.jsx`, `data/films.js` | 사진첩·회차 필터 UI 완료 | edition 쿼리 유지. 실제 작품/스틸/감독/상세 자료 없음. DEV 표시 영역은 명확히 분리. |
| `/board`, `/board/write`, `/board/:postId`, `/board/:postId/edit` | `pages/BoardPage.jsx`, `components/board/*`, `data/board.js` | 게시판 UI/임시 동작 완료 | 목록/상세/분류/공지/검색/페이지네이션/익명 작성·수정·삭제/댓글. 현재 탭 임시 반영이며 실제 데이터·API·서버 인증·영구 저장은 미연동. |
| `/shop` | `pages/ShopPage.jsx`, `.css`, `components/ShopCatalog.jsx` | 상점 UI·필터·외부 링크 처리 완료 | 월간유령/굿즈, PC 3열·모바일 2열, 데이터 분리 및 DEV 전용 배치 샘플. 실제 상품·이미지·URL·API 대기. |
| `/calendar` | App.jsx + PageTitle | 본문 화면 없음 | 공통 중앙 제목만 존재. 기능은 미구현. |
| `/faq` | `pages/FaqPage.jsx` 보존, 공개 라우트 없음 | 공개 비노출 | 메뉴/공개 연결 제거. 직접 접근은 기존 없는 페이지 안내. |
| `/support` | `pages/SupportPage.jsx`, `.css`, `data/support.js` | 후원 안내 UI 완료 | 취지/이유·사용처/방법/문의 준비 안내·후원 버튼. 실제 사용처/계좌/링크/문의처는 미확정. |
| `*` | App.jsx + PageTitle | 일부 구현 | 중앙 제목의 페이지를 찾을 수 없다는 안내. |

영화제 회차별 상세와 게시판 목록·상세·작성·수정 라우트가 있다. 상영작 상세·별도 상품 상세 라우트는 없으며 상품 상세는 모달이다. 필요한 추가 기능과 콘텐츠는 미확정이며 임의로 확장하지 않는다.

## 유지할 디자인과 에셋 확인

- `public/fonts/Mona12.ttf`, `Mona12-Bold.ttf` 존재. `src/index.css`에서 @font-face 및 body 기본 폰트로 지정한다. 브라우저의 실제 폰트 적용은 미확인.
- 이미지 파일을 직접 열어 공통 배경 `home-bg.png`, 픽셀 지구 `earth.png`, 유령 `ghost-2.png`·`ghost.png`, `6th-poster.jpg`를 확인했다. 원본을 변경하지 않았다.
- 공통 배경은 body::before로 적용한다. 메인 외 화면은 App.jsx의 지구 배경을 추가하며 opacity 0.4를 사용한다. 지구 이미지 자체에 blur 필터는 없다.
- 헤더는 메인 외 화면에 표시한다. 하단 메뉴는 모든 라우트에 존재한다.
- BottomNav는 900px 이하에서 메뉴 버튼과 clip-path 450ms 펼침 효과를 사용한다. 메뉴 선택 시 닫기 및 경로 변경 시 상태 초기화 코드가 있다.
- 활성 메뉴의 얇은 검정 띠는 index.css의 8px 높이 배경으로 구현되어 있다.
- 만드는 사람들 유령 등장 지연은 200/900/1600/2300ms이며 클릭 정보 표시 코드가 존재한다.
- `src/assets/hero.png`, `react.svg`, `vite.svg` 등도 존재하나 현재 페이지 코드에서 사용하지 않는다. `App.css`는 현재 App.jsx/main.jsx에서 import하지 않는다.

## 데이터와 기능

- src에서 fetch/axios, localStorage/sessionStorage 사용을 찾지 못했다. 현재 페이지들은 정적 콘텐츠 및 컴포넌트 상태를 사용한다.
- 역대 상영작의 준비 안내는 정적 문구이며 실제 조회 결과에 따른 빈 목록 판정이 아니다. 로딩·빈 목록·오류 상태 전환은 미구현이다.
- 저장 기능이나 저장 완료 표시를 찾지 못했다. backend/DB 연동은 이번 범위에서 제외했다.
- 기존 제6회 정보와 팀원 정보는 이번에 추가한 자료가 아니다. 사실 여부는 확인하지 않았으며 후속 작업에서도 임의의 영화제·상영작 데이터를 만들지 않는다.

## 실행 검증

- package.json: React/React DOM `^19.3.1`, react-router `^8.5.1`, Vite `^8.3.5`. package-lock.json과 설치된 node_modules 존재.
- 확인한 실행 환경: Node `v24.19.0`, npm `11.17.0`.
- 스크립트: `dev` = vite, `build` = vite build, `lint` = eslint ., `preview` = vite preview. test 스크립트 없음.
- `npm run build`: 성공. Vite 8.3.5, 109 modules transformed, built in 1.58s. dist 생성(기존 ignore 대상).
- `npm run lint`: 성공, 오류 출력 없음. 두 명령을 실행한 프로세스 종료 코드 0.
- 최초 분석에서는 브라우저 검증을 하지 않았다. 이번 `/archive` 브라우저 검증 결과는 아래에 기록했다. 다른 화면 전체와 실기기·키보드 전체 검수는 미확인.
- Windows에서는 빌드가 통과했지만 import와 Git에 기록된 실제 파일명에 대소문자 불일치가 있다. 대소문자를 구분하는 환경에서의 빌드는 미확인이다.

| import 위치 | import 경로 | 실제 파일명 |
| --- | --- | --- |
| src/App.jsx (이번 수정으로 일치) | ./pages/ArchiveFilmSPage.jsx | src/pages/ArchiveFilmSPage.jsx |
| src/components/BottomNav.jsx | ./BottomNav.css | src/components/BottomNaV.css |
| src/components/SiteHeader.jsx | ./SiteHeader.css | src/components/Siteheader.css |

## 이전 작업 기록: 역대 영화제 목록만 구현

- 요청 범위: `/archive` 목록 한 화면. 목록 상세·상영작·상점·게시판·달력·FAQ·후원 화면으로 확장하지 않았다.
- 사용 가능한 영화제 포스터는 `public/images/6th-poster.jpg` 한 장. 확정된 역대 영화제 목록과 슬로건·회차 자료가 없으므로 실제 목록을 만들지 않았다.
- 실제 경로 `/archive`에는 DB 미연결 안내를 표시한다. 진짜 조회 결과가 비었다거나 저장·조회가 완료되었다고 표시하지 않는다.
- `/archive?preview=layout`은 개발 서버에서만 노출되는 미리보기다. 기존 포스터를 8회 반복하며 모든 설명을 배치 확인용으로 표시한다. 번호는 샘플 카드 번호이며 실제 회차가 아니다. 미리보기 상태 선택으로 목록·로딩·빈 목록·오류를 확인할 수 있고 오류 복귀 버튼과 닫기 링크가 동작한다.
- 미리보기는 별도 파일에 분리했고 `import.meta.env.DEV` 조건으로 lazy import한다. production JS에서 `layout-sample` 및 `ArchiveFestivalsPreview` 문자열이 없는 것을 확인했다.
- 카드 하단에 슬로건과 회차 설명을 배치한다. PC 4열, 700px 이하 2열. 포스터는 width 100% / height auto로 원본 비율을 유지하며 자르지 않는다. 불필요한 상세 링크·필터·페이지 번호는 추가하지 않았다.
- 가독성 피드백 반영: 포스터와 설명을 감싸는 figure 전체에 만드는 사람들 유령 무대와 동일한 `rgb(250 250 250 / 85%)` 배경을 적용했다. 설명에는 좌우 12px·하단 16px 여백을 두었다. 카드 전체 opacity는 바꾸지 않아 이미지와 글자는 선명하게 유지한다.
- 기존 공통 배경·흐린 지구·Mona12·헤더·하단 메뉴·활성 검정 띠는 유지했다. 기존 아카이브 메뉴 CSS를 재사용하며 새 스타일은 목록 전용이다.
- 실제 사용한 하위 에이전트: 1개, 읽기 전용 요구사항·최종 코드 검수. 파일 수정·라우터 통합·실행 검증은 주 에이전트가 담당했다. 별도 오케스트레이터나 패키지를 만들거나 설치하지 않았다.

### 주요 수정 파일

- `src/App.jsx`: `/archive`를 새 목록 페이지에 연결.
- `src/pages/ArchiveFestivalsPage.jsx`, `.css`: 아카이브 메뉴, 미연결 안내, 반응형 목록 전용 스타일.
- `src/components/FestivalPosterGrid.jsx`: 원본 비율 포스터·슬로건·회차 목록 구조.
- `src/pages/ArchiveFestivalsPreview.jsx`: 분리된 개발용 샘플과 상태 선택 UI.
- `FRONTEND_STATUS.md`: 실제 완료 상태 및 검증 결과 갱신.

### 이번 검증 결과

- `npm run build` 성공: 112 modules, Vite 8.3.5, 1.22s. `npm run lint` 성공(종료 코드 0).
- 기존 실행 중인 Vite 서버 `http://127.0.0.1:5173/`를 사용했다. 중복 실행하지 않았다.
- 설치된 Chrome을 임시 프로필/헤드리스 모드로 실행해 검증 후 종료했다. 검수용 PC 1440×1000, 모바일 390×844 캡처를 직접 열어 확인했다.
- 1440px 4열, 390px·320px 2열, 카드 8개 및 이미지 로딩 확인. 포스터 natural/rendered 비율 모두 1:1. Mona12 지정 확인 및 폰트 로딩 대기 후 캡처.
- 각 너비에서 문서 가로 넘침 없음. 맨 아래 카드가 고정 하단바 위에 표시되는 것을 DOM 좌표로 확인.
- 로딩/빈 목록/오류 선택, 오류에서 목록 복귀, 미리보기 닫기, 역대 상영작 탭 왕복, 모바일 메뉴 열기/이동, 기존 영화제 소개 탭에서 `/archive` 이동 확인.
- 미확인: 실제 DB/API 연동, 다른 원본 비율 포스터가 섞인 실자료 목록, iOS/Android 실기기·다른 브라우저·키보드 전체 접근성 검수. 헤드리스 반응형 확인과 실기기 검수는 구분한다.
- 기존 파일명/import 대소문자 불일치는 이번 화면 범위 밖이므로 변경하지 않았다. Linux 빌드는 미확인이다.

### 사용자 확인 주소와 필요한 자료

1. `http://127.0.0.1:5173/archive`: 실제 서비스용 DB 미연결 상태와 공통 디자인 확인.
2. `http://127.0.0.1:5173/archive?preview=layout`: PC 4열·모바일 2열, 포스터 아래 정보 배치 확인.
3. 같은 화면의 '확인할 화면' 선택에서 로딩·빈 목록·오류 확인, 닫기/탭 이동 확인.

필요한 확정 콘텐츠: 회차별 포스터 원본, 슬로건, 회차/연도 표기, 목록 정렬 기준. 상세 화면 기획과 연결 주소는 후속 범위에서 확인한다.

이후 사용자 요청에 따라 카드 흰 배경과 회차별 공통 상세 구조를 추가했다. 최신 상태는 이 문서 상단을 기준으로 한다.

## 기존 후속 작업 후보 (이번에는 실행하지 않음)

1. 디자인을 유지한 채 위 import/파일명 대소문자를 일치시키고 빌드·lint 재검증.
2. 브라우저에서 기존 메인·공통 배경·헤더·활성 메뉴 띠·모바일 펼침·팀 순차 등장/클릭을 확인하고 유지 기준을 확보.
3. 역대 영화제와 상영작의 공통 메뉴·목록·상세 화면 구조 및 로딩·빈 목록·오류 상태를 frontend 내에서 구현. 상태 확인용 데이터와 실제 콘텐츠를 구별하고 가짜 영화제·작품은 추가하지 않음.
4. 게시판 목록·상세·작성 구조를 구현. DB 연결 전에는 저장 불가 상태를 명시하고 저장 성공으로 표시하지 않음.
5. 상점·달력·FAQ·후원의 필요한 콘텐츠와 기능 범위를 확인한 뒤 제목만 있는 화면을 순차 구현. 확인되지 않은 상품·일정·FAQ·후원 계좌/결제 정보를 만들지 않음.
6. 팀 소개 미완성 내용·SNS 연결과 기존 영화제 정보의 확정 여부를 확인하고, 최종 반응형·접근성·전체 라우트 및 빌드/lint 검증.

backend 수정 및 DB 연결, 커밋·푸시·배포는 별도 요청 전까지 진행하지 않는다.
