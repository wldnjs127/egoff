import PageTitle from "../components/PageTitle.jsx";
import { supportInfo } from "../data/support.js";
import "./SupportPage.css";

export default function SupportPage({ data = supportInfo }) {
  return (
    <article className="support-page">
      <PageTitle title="후원" description={data.introduction} />

      <div className="support-paper">
        <section className="support-section" aria-labelledby="support-purpose-title">
          <div className="support-section-heading">
            <svg className="support-ghost" viewBox="0 0 28 32" fill="none" aria-hidden="true" focusable="false">
              <path d="M4 29V13a10 10 0 0 1 20 0v16l-5-3-5 3-5-3-5 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <circle cx="10" cy="13" r="1.5" fill="currentColor" />
              <circle cx="18" cy="13" r="1.5" fill="currentColor" />
            </svg>
            <h2 id="support-purpose-title">단편영화 곁에, 함께</h2>
          </div>
          {data.purposeParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>

        <section className="support-section" aria-labelledby="support-benefits-title">
          <h2 id="support-benefits-title">후원 혜택</h2>
          <ol className="support-benefits">
            {data.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
          </ol>
        </section>

        <section className="support-section" aria-labelledby="support-method-title">
          <h2 id="support-method-title">후원 방법</h2>
          <p>아래 링크에 접속하시어 후원 신청서를 작성해 주세요. 제출해 주신 내용을 바탕으로 담당자가 확인 후 후원 안내 메일을 보내드릴 예정입니다.</p>
          <div className="support-action">
            <a className="support-donate" href={data.formUrl} target="_blank" rel="noopener noreferrer">
              후원 신청 링크
            </a>
          </div>
        </section>

        <section className="support-section support-contact" aria-labelledby="support-contact-title">
          <h2 id="support-contact-title">공식 문의</h2>
          {data.contactEmail && <a href={`mailto:${data.contactEmail}`}>{data.contactEmail}</a>}
        </section>
      </div>
    </article>
  );
}
