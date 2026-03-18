export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">01</div>
          <h2 className="section-heading">About</h2>
        </div>

        <div className="about__text prose reveal">
          <p>
            물류 스타트업에서 2년간 약 월 30만 건의 출고를 처리하는 창고 관리
            시스템 백엔드 개발을 담당했습니다.
          </p>
          <p>
            복잡한 문제를 단순하게 해결하고, 정량적인 성과로 증명하는 것을
            중요하게 생각합니다.
          </p>
          <p>
            작업 프로세스 개선으로 손익분기점 달성에 기여하여 시리즈 B 투자
            유치에 기여했습니다.
          </p>
        </div>

        <div className="competency-row stagger-group">
          <div className="competency reveal">
            <div className="competency__title">분산 시스템 설계</div>
            <div className="competency__desc">
              Kafka 기반 이벤트 드리븐 아키텍처, Saga 패턴을 활용한 분산
              트랜잭션 설계 경험
            </div>
          </div>
          <div className="competency reveal">
            <div className="competency__title">성능 최적화</div>
            <div className="competency__desc">
              동기→비동기 전환, 배치→실시간 처리 전환을 통한 시스템 성능 개선
            </div>
          </div>
          <div className="competency reveal">
            <div className="competency__title">공통 모듈 개발</div>
            <div className="competency__desc">
              AOP 기반 분산락 어노테이션 등 재사용 가능한 공통 모듈 설계 및 구현
            </div>
          </div>
          <div className="competency reveal">
            <div className="competency__title">데이터 기반 의사결정</div>
            <div className="competency__desc">
              실험 설계 및 A/B 테스트를 통한 최적 파라미터 도출, 정량적 지표로
              성과 검증
            </div>
          </div>
        </div>

        <div className="tech-row reveal">
          <span className="tech-pill">Java</span>
          <span className="tech-pill">Spring Boot</span>
          <span className="tech-pill">JPA</span>
          <span className="tech-pill">JOOQ</span>
          <span className="tech-pill">PostgreSQL</span>
          <span className="tech-pill">Redis</span>
          <span className="tech-pill">Kafka</span>
          <span className="tech-pill">Elasticsearch</span>
          <span className="tech-pill">AWS</span>
          <span className="tech-pill">Docker</span>
          <span className="tech-pill tech-pill--outline">MSA</span>
          <span className="tech-pill tech-pill--outline">
            Event-Driven Architecture
          </span>
          <span className="tech-pill tech-pill--outline">Saga Pattern</span>
        </div>

        <div className="exp-bar reveal">
          <div>
            <div className="exp-bar__company">테크타카 (Techtaka)</div>
            <div className="exp-bar__detail">
              Software Engineer · Warehouse Platform Team · 산업기능요원 복무
            </div>
          </div>
          <div className="exp-bar__period">2023.07 — 2025.08</div>
        </div>
      </div>
    </section>
  );
}
