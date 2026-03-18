export default function SummaryMore() {
  return (
    <section id="more">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">03</div>
          <h2 className="section-heading">Summary &amp; More</h2>
        </div>

        <div className="summary-row stagger-group">
          <div className="summary-card reveal">
            <div className="summary-card__value">5 Projects</div>
            <div className="summary-card__label">
              물류 플랫폼 백엔드 시스템 개선
            </div>
          </div>
          <div className="summary-card reveal">
            <div className="summary-card__value">99.86%</div>
            <div className="summary-card__label">최대 API 응답 시간 개선율</div>
          </div>
          <div className="summary-card reveal">
            <div className="summary-card__value">Series B</div>
            <div className="summary-card__label">
              BEP 개선 기여로 투자 유치 달성
            </div>
          </div>
          <div className="summary-card reveal">
            <div className="summary-card__value">0건 오류</div>
            <div className="summary-card__label">
              분산락 도입 후 재고 중복 반영 제거
            </div>
          </div>
        </div>

        <div className="bottom-grid">
          <div className="reveal">
            <h3 className="section-label section-label--spaced">Activities</h3>
            <div className="activity-item">
              <div className="activity-item__title">
                AWS Certified Cloud Practitioner
              </div>
              <div className="activity-item__org">Amazon Web Services</div>
            </div>
            <div className="activity-item">
              <div className="activity-item__title">사내 해커톤 1등</div>
              <div className="activity-item__org">
                Techtaka · 가상 센터 시뮬레이션으로 물량 예측 및 테스트 비용 절감
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-item__title">
                DDD IT 연합 동아리 9기
              </div>
              <div className="activity-item__org">
                개발자 커뮤니티 활동 및 네트워킹
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-item__title">기술 블로그 운영</div>
              <div className="activity-item__org">
                <a
                  href="https://blog.hyunjun.org"
                  target="_blank"
                  rel="noopener"
                >
                  blog.hyunjun.org
                </a>
              </div>
            </div>
          </div>

          <div className="reveal">
            <h3 className="section-label section-label--spaced">Education</h3>
            <div className="edu-card">
              <div className="edu-card__school">광운대학교</div>
              <div className="edu-card__period">2020.03 — 2026.02</div>
              <div className="edu-card__major">
                소프트웨어학부 · GPA 4.15 / 4.5
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
