/**
 * 영화제 공통 상세 화면에 전달하는 데이터 모델.
 * @typedef {Object} Festival
 * @property {number} edition 회차
 * @property {string} name 영화제 명칭
 * @property {string} startDate YYYY-MM-DD
 * @property {string} endDate YYYY-MM-DD
 * @property {string} venue 장소
 * @property {string} slogan 슬로건
 * @property {string} description 줄바꿈을 포함한 소개 본문
 * @property {string} posterUrl 포스터 경로 또는 URL
 * @property {string} posterAlt 포스터 대체 텍스트
 */

// 현재 개최 회차는 연도 계산 없이 이 설정값으로 관리한다.
export const CURRENT_FESTIVAL_EDITION = 6;

export function getFestivalEditionLabel(edition) {
  const suffixes = { 1: 'st', 2: 'nd', 3: 'rd' };
  const suffix = edition % 100 >= 11 && edition % 100 <= 13 ? 'th' : suffixes[edition % 10] ?? 'th';
  return `${edition}${suffix} egoff`;
}

// 기존 6회 화면에서 옮긴 자료만 사용한다. 1~5회 자료는 임의로 추가하지 않는다.
/** @type {Festival[]} */
const festivals = [
  {
    edition: 6,
    name: "제6회 지구를 떠도는 유령영화제",
    startDate: "2026-11-28",
    endDate: "2026-11-29",
    bookingUrl: "https://booking.naver.com/booking/12/bizes/699912/items/8204718?tab=details",
    venue: "판씨네마 품 POOM",
    slogan: "통통통.. 내 신호가 느껴져요?",
    posterUrl: "/images/6th-poster.jpg",
    posterAlt: "제6회 지구를 떠도는 유령영화제 포스터",
    description: `지난 영화제에서 유령은 수많은 존재들을 만나며, 저마다 다른
                  방식으로 말을 건네는 법을 배웠어요. 그런데 문득, 유령은 신기한
                  사실을 깨달았어요. 모두가 같은 말을 쓰지 않아도, 서로를 알아볼 수 있었다는 것을요.

                  유령도 언제나 떨림으로, 밝기로, 흔들림으로 자신을 전해왔고, 누군가는 그걸 용케 알아채곤 했답니다.

                  “서로 다른 존재, 서로 다른 언어
                  그렇지만 우리는 신호로 서로를 통과한다.
                  통. 한. 다. 고로 소통한다!”

                  이번엔 유령도 그 신호를 따라가 보기로 했어요. 말이
                  통하지 않아도 괜찮아요. 파형으로, 빛의 세기로, 반복되는 진동으로
                  건네지는 것들을 가만히 느껴보고 싶거든요.

                  제6회 지구를떠도는유령영화제는, 저마다 다른 존재들이 "신호"로 서로를 알아보는 이야기를 스크린 위에 담고자 합니다.`,
  },
];

// 현재 개최 회차의 정적 데이터 조회. DB 회차 조회는 festivalApi.js에서 분리한다.
export function getFestivalByEdition(edition) {
  return festivals.find((festival) => String(festival.edition) === String(edition)) ?? null;
}

export function getFestivalSummaries() {
  return festivals.map((festival) => ({
    id: String(festival.edition),
    edition: festival.edition,
    poster: festival.posterUrl,
    posterAlt: festival.posterAlt,
    slogan: festival.slogan,
    editionLabel: festival.name,
  }));
}

// 회차 키로 중복을 제거하며 API가 정적 6회 데이터를 덮어쓰지 않도록 한다.
export function getFestivalArchiveEntries(records = []) {
  const merged = new Map(records.map((record) => [record.edition, record]))
  festivals.forEach((record) => merged.set(record.edition, record))
  return [...merged.values()].sort((a, b) => b.edition - a.edition)
    .map((record) => ({
      edition: record.edition,
      label: getFestivalEditionLabel(record.edition),
      year: record.year ?? record.startDate?.slice(0, 4) ?? null,
      record,
    }))
}
