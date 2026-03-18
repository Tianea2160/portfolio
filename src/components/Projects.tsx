export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">02</div>
          <h2 className="section-heading">Projects</h2>
        </div>

        {/* Project 01 */}
        <article className="project reveal">
          <div className="project__top">
            <span className="project__num">01</span>
            <h3 className="project__title">
              당일입고 처리유형별 수용량 관리 시스템
            </h3>
            <span className="project__period">2024.11 — 2025.01</span>
          </div>
          <div className="project__meta">
            <div className="project__meta-item">
              <span className="project__meta-label">Team</span> 6명 (프론트 3 ·
              백엔드 2 · PM 1)
            </div>
            <div className="project__meta-item">
              <span className="project__meta-label">Role</span> 스쿼드 리더 및
              백엔드 개발
            </div>
            <div className="project__meta-item">
              <span className="project__meta-label">Client</span> 네이버 직계약
            </div>
            <div className="project__meta-item">
              <span className="project__meta-label">Tech</span> Java, Spring
              Boot, PostgreSQL
            </div>
          </div>
          <p className="project__desc">
            네이버 직계약 SLA 준수를 위해 처리유형별 수용량 관리 체계와 물량 초과
            시 주문 차단 기능을 구현한 프로젝트입니다.
          </p>
          <div className="project__grid">
            <div className="detail-col">
              <div className="detail-col__label">Problem</div>
              <ul className="detail-col__list">
                <li>센터별 당일입고 물량 관리 체계 부재</li>
                <li>입고 처리 부하 예측/제어 불가</li>
                <li>
                  처리유형별 수용량 제한 없이 주문 생성 → 센터 과부하 위험
                </li>
              </ul>
            </div>
            <div className="detail-col">
              <div className="detail-col__label">Solution</div>
              <ul className="detail-col__list">
                <li className="solution-step">
                  <span className="solution-step__num">1.</span>스쿼드 리더로서
                  에픽 기획 참여 및 개발 주도
                </li>
                <li className="solution-step">
                  <span className="solution-step__num">2.</span>
                  처리유형별(당일/네이버/내일/일반) 수용량 관리 체계 구축
                </li>
                <li className="solution-step">
                  <span className="solution-step__num">3.</span>수용량 초과 시
                  추가 주문 생성 차단 로직 구현
                </li>
                <li className="solution-step">
                  <span className="solution-step__num">4.</span>입고 캘린더
                  기능을 통한 데이터 기반 리소스 분배
                </li>
              </ul>
            </div>
            <div className="detail-col">
              <div className="detail-col__label">Result</div>
              <ul className="detail-col__list">
                <li>운영일 31%에서 물량 초과 차단으로 센터 과부하 방지</li>
                <li>네이버 직계약 납기 약속 준수 달성</li>
                <li>처리유형별 맞춤 관리로 커뮤니케이션 비용 감소</li>
              </ul>
            </div>
          </div>
          <div className="metrics-row">
            <div className="metric">
              <div className="metric__value">31%</div>
              <div className="metric__label">
                전체 운영일 중 물량 초과 차단
              </div>
            </div>
            <div className="metric">
              <div className="metric__value">SLA 달성</div>
              <div className="metric__label">네이버 직계약 납기 약속 준수</div>
            </div>
          </div>
        </article>

        {/* Project 02 */}
        <article className="project reveal">
          <div className="project__top">
            <span className="project__num">02</span>
            <h3 className="project__title">물류 피킹 작업 생명주기 개선</h3>
            <span className="project__period">2024.06 — 2024.11</span>
          </div>
          <div className="project__meta">
            <div className="project__meta-item">
              <span className="project__meta-label">Team</span> 2명 (백엔드 2)
            </div>
            <div className="project__meta-item">
              <span className="project__meta-label">Role</span> 백엔드 개발
            </div>
            <div className="project__meta-item">
              <span className="project__meta-label">Client</span> 내부 프로젝트
            </div>
            <div className="project__meta-item">
              <span className="project__meta-label">Tech</span> Java, Spring
              Boot, Kafka, Saga Pattern, EDA
            </div>
          </div>
          <p className="project__desc">
            주문 취소 시 불필요한 상품 재배치 작업을 줄이기 위해 작업 생성 지연
            전략과 Kafka 기반 실시간 재고 위치 추천 시스템을 구현한
            프로젝트입니다.
          </p>
          <div className="project__grid">
            <div className="detail-col">
              <div className="detail-col__label">Problem</div>
              <ul className="detail-col__list">
                <li>
                  미리 작업 데이터를 생성하는 방식으로 주문 취소 시 재배치 작업
                  대량 발생
                </li>
                <li>불필요한 작업 증가 및 작업자 리소스 낭비</li>
              </ul>
            </div>
            <div className="detail-col">
              <div className="detail-col__label">Solution</div>
              <ul className="detail-col__list">
                <li className="solution-step">
                  <span className="solution-step__num">1.</span>남은 작업 개수
                  기반 작업 생성 지연 로직
                </li>
                <li className="solution-step">
                  <span className="solution-step__num">2.</span>크론 배치 →
                  이벤트 스트림 형식으로 전환
                </li>
                <li className="solution-step">
                  <span className="solution-step__num">3.</span>JIT 형식의 작업
                  형태 최적화
                </li>
                <li className="solution-step">
                  <span className="solution-step__num">4.</span>Choreography
                  기반 Saga 패턴으로 추천 실패 시 자동 복구
                </li>
              </ul>
            </div>
            <div className="detail-col">
              <div className="detail-col__label">Result</div>
              <ul className="detail-col__list">
                <li>주문당 2시간 10분의 재적치 없는 취소 시간 확보</li>
                <li>JIT 최적화로 재배치 작업 40% 감소</li>
                <li>
                  이벤트 기반 분산 트랜잭션으로 추천 실패 시 자동 복구
                </li>
              </ul>
            </div>
          </div>
          <div className="metrics-row">
            <div className="metric">
              <div className="metric__value">2h 10m</div>
              <div className="metric__label">주문 취소 가능 시간 확보</div>
            </div>
            <div className="metric">
              <div className="metric__value">40%↓</div>
              <div className="metric__label">
                동일 물량 대비 재배치 작업 감소
              </div>
            </div>
          </div>
        </article>

        {/* Project 03 */}
        <article className="project reveal">
          <div className="project__top">
            <span className="project__num">03</span>
            <h3 className="project__title">작업 지시 처리 기능 성능 개선</h3>
            <span className="project__period">2024.06</span>
          </div>
          <div className="project__meta">
            <div className="project__meta-item">
              <span className="project__meta-label">Team</span> 1명 (백엔드 1)
            </div>
            <div className="project__meta-item">
              <span className="project__meta-label">Role</span> 개선 방안 제안
              및 적용
            </div>
            <div className="project__meta-item">
              <span className="project__meta-label">Client</span> 내부 프로젝트
            </div>
            <div className="project__meta-item">
              <span className="project__meta-label">Tech</span> Java, Spring
              Boot, Kafka, State Machine, EDA
            </div>
          </div>
          <p className="project__desc">
            300건 주문 처리 시 동기 API 내 순차 처리로 10–15분이 소요되어
            클라이언트 타임아웃이 발생하는 문제를 Kafka 기반 비동기 처리로
            전환하여 해결한 프로젝트입니다.
          </p>
          <div className="project__grid">
            <div className="detail-col">
              <div className="detail-col__label">Problem</div>
              <ul className="detail-col__list">
                <li>300건 동기 처리 시 10–15분 소요</li>
                <li>클라이언트 타임아웃(1분) 초과로 연속 오류</li>
                <li>
                  상태머신 기반 로직이 CPU 100% 점유 → 다른 요청 처리 불가
                </li>
              </ul>
            </div>
            <div className="detail-col">
              <div className="detail-col__label">Solution</div>
              <ul className="detail-col__list">
                <li className="solution-step">
                  <span className="solution-step__num">1.</span>동기 API → Kafka
                  기반 비동기 이벤트 처리 전환
                </li>
                <li className="solution-step">
                  <span className="solution-step__num">2.</span>API는 Kafka
                  메시지 발행 후 즉시 응답
                </li>
                <li className="solution-step">
                  <span className="solution-step__num">3.</span>Consumer에서
                  partition/concurrency 기반 병렬 처리
                </li>
                <li className="solution-step">
                  <span className="solution-step__num">4.</span>기존 상태머신
                  로직 유지로 비즈니스 변경 최소화
                </li>
              </ul>
            </div>
            <div className="detail-col">
              <div className="detail-col__label">Result</div>
              <ul className="detail-col__list">
                <li>API 응답 시간: 12분 → 1초 (99.86% 개선)</li>
                <li>실제 처리 시간: 10–12분 → 3초 (97.5% 개선)</li>
                <li>CPU 정상화로 POD 장애 가능성 제거</li>
                <li>기존 로직 보존으로 기술 부채 없이 개선</li>
              </ul>
            </div>
          </div>
          <div className="compare-row">
            <div className="compare-card compare-card--before">
              <div className="compare-card__label">Before</div>
              Client → API → 동기 순차 처리 (10–15min) → Timeout Error
              <br />
              CPU 100% → 전체 시스템 장애
            </div>
            <div className="compare-card compare-card--after">
              <div className="compare-card__label">After</div>
              Client → API → Kafka 발행 (~1초) → OK
              <br />
              Consumer → 병렬 처리 (~3초) → Complete
            </div>
          </div>
          <div className="metrics-row">
            <div className="metric">
              <div className="metric__value">99.86%</div>
              <div className="metric__label">
                API 응답 시간 개선 (12분 → 1초)
              </div>
            </div>
            <div className="metric">
              <div className="metric__value">97.5%</div>
              <div className="metric__label">
                실제 처리 시간 개선 (12분 → 3초)
              </div>
            </div>
          </div>
        </article>

        {/* Project 04 */}
        <article className="project reveal">
          <div className="project__top">
            <span className="project__num">04</span>
            <h3 className="project__title">분산락 공통 모듈 설계 및 적용</h3>
            <span className="project__period">2024.01</span>
          </div>
          <div className="project__meta">
            <div className="project__meta-item">
              <span className="project__meta-label">Team</span> 1명 (백엔드 1)
            </div>
            <div className="project__meta-item">
              <span className="project__meta-label">Role</span> 설계 및 구현
              전체
            </div>
            <div className="project__meta-item">
              <span className="project__meta-label">Client</span> 내부 프로젝트
            </div>
            <div className="project__meta-item">
              <span className="project__meta-label">Tech</span> Java, Spring
              Boot, Redis, Redisson, AOP, SpEL
            </div>
          </div>
          <p className="project__desc">
            동시성 문제로 인한 재고 중복 반영을 방지하기 위해 Redis 기반 커스텀
            어노테이션 분산락을 설계하고 구현한 프로젝트입니다.
          </p>
          <div className="project__grid">
            <div className="detail-col">
              <div className="detail-col__label">Problem</div>
              <ul className="detail-col__list">
                <li>
                  작업 완료 이벤트가 간헐적으로 2회 이상 발생 → 재고 이중 반영
                </li>
                <li>
                  비즈니스 로직의 수량 초과 방어로는 동시성 문제 해결 불가
                </li>
              </ul>
            </div>
            <div className="detail-col">
              <div className="detail-col__label">Solution</div>
              <ul className="detail-col__list">
                <li className="solution-step">
                  <span className="solution-step__num">1.</span>로컬락, Kafka
                  멱등성, 낙관적락 등 검토 후 Redis 분산락 결정
                </li>
                <li className="solution-step">
                  <span className="solution-step__num">2.</span>@DistributedLock
                  커스텀 어노테이션 기반 AOP 추상화
                </li>
                <li className="solution-step">
                  <span className="solution-step__num">3.</span>SpEL 기반 동적 키
                  구성으로 재사용성 확보
                </li>
                <li className="solution-step">
                  <span className="solution-step__num">4.</span>어노테이션 한
                  줄로 락 적용 가능하도록 사용성 개선
                </li>
              </ul>
            </div>
            <div className="detail-col">
              <div className="detail-col__label">Result</div>
              <ul className="detail-col__list">
                <li>4개 이상 도메인에서 실사용 중, 재고 중복 오류 0건</li>
                <li>한 줄 어노테이션으로 개발자 생산성 향상</li>
                <li>사내 발표를 통한 기술 공유 및 지식 전파</li>
              </ul>
            </div>
          </div>
          <div className="chart-wrap">
            <div className="chart-wrap__title">재고 중복 오류 발생 추이</div>
            <svg
              viewBox="0 0 560 170"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="분산락 도입 전후 재고 중복 오류 발생 추이 그래프"
            >
              {/* Grid */}
              <line
                x1="40"
                y1="30"
                x2="530"
                y2="30"
                style={{ stroke: 'var(--c-divider)' }}
              />
              <line
                x1="40"
                y1="60"
                x2="530"
                y2="60"
                style={{ stroke: 'var(--c-divider)' }}
              />
              <line
                x1="40"
                y1="90"
                x2="530"
                y2="90"
                style={{ stroke: 'var(--c-divider)' }}
              />
              <line
                x1="40"
                y1="120"
                x2="530"
                y2="120"
                style={{ stroke: 'var(--c-divider)' }}
              />
              <line
                x1="40"
                y1="140"
                x2="530"
                y2="140"
                style={{ stroke: 'var(--c-border)' }}
              />
              {/* Y label */}
              <text
                x="14"
                y="90"
                style={{ fill: 'var(--c-text-4)', fontSize: '10px' }}
                textAnchor="middle"
                transform="rotate(-90, 14, 90)"
              >
                오류 건수
              </text>
              {/* Before: intermittent error bars */}
              <rect
                x="60"
                y="82"
                width="14"
                height="58"
                rx="2"
                style={{ fill: 'var(--c-danger)', opacity: 0.4 }}
              />
              <rect
                x="95"
                y="108"
                width="14"
                height="32"
                rx="2"
                style={{ fill: 'var(--c-danger)', opacity: 0.35 }}
              />
              <rect
                x="165"
                y="62"
                width="14"
                height="78"
                rx="2"
                style={{ fill: 'var(--c-danger)', opacity: 0.45 }}
              />
              <rect
                x="200"
                y="98"
                width="14"
                height="42"
                rx="2"
                style={{ fill: 'var(--c-danger)', opacity: 0.38 }}
              />
              <rect
                x="235"
                y="118"
                width="14"
                height="22"
                rx="2"
                style={{ fill: 'var(--c-danger)', opacity: 0.32 }}
              />
              {/* Divider */}
              <line
                x1="285"
                y1="14"
                x2="285"
                y2="145"
                style={{
                  stroke: 'var(--c-text-4)',
                  strokeDasharray: '4 3',
                  opacity: 0.45,
                }}
              />
              <text
                x="285"
                y="10"
                style={{
                  fill: 'var(--c-accent)',
                  fontSize: '10px',
                  fontWeight: 500,
                }}
                textAnchor="middle"
              >
                분산락 도입
              </text>
              {/* After: zero errors */}
              <line
                x1="310"
                y1="140"
                x2="520"
                y2="140"
                style={{
                  stroke: 'var(--c-success)',
                  strokeWidth: 2,
                  opacity: 0.55,
                }}
              />
              <circle
                cx="330"
                cy="140"
                r="3"
                style={{ fill: 'var(--c-success)', opacity: 0.45 }}
              />
              <circle
                cx="365"
                cy="140"
                r="3"
                style={{ fill: 'var(--c-success)', opacity: 0.45 }}
              />
              <circle
                cx="400"
                cy="140"
                r="3"
                style={{ fill: 'var(--c-success)', opacity: 0.45 }}
              />
              <circle
                cx="435"
                cy="140"
                r="3"
                style={{ fill: 'var(--c-success)', opacity: 0.45 }}
              />
              <circle
                cx="470"
                cy="140"
                r="3"
                style={{ fill: 'var(--c-success)', opacity: 0.45 }}
              />
              <circle
                cx="505"
                cy="140"
                r="3"
                style={{ fill: 'var(--c-success)', opacity: 0.45 }}
              />
              {/* X labels */}
              <text
                x="160"
                y="158"
                style={{ fill: 'var(--c-text-4)', fontSize: '10px' }}
                textAnchor="middle"
              >
                도입 전
              </text>
              <text
                x="415"
                y="158"
                style={{ fill: 'var(--c-text-4)', fontSize: '10px' }}
                textAnchor="middle"
              >
                도입 후
              </text>
              <text
                x="525"
                y="136"
                style={{
                  fill: 'var(--c-success)',
                  fontSize: '10px',
                  fontWeight: 500,
                }}
              >
                0건
              </text>
            </svg>
          </div>
          <div className="metrics-row">
            <div className="metric">
              <div className="metric__value">0건</div>
              <div className="metric__label">
                재고 중복 반영 오류 완전 제거
              </div>
            </div>
            <div className="metric">
              <div className="metric__value">4+ 도메인</div>
              <div className="metric__label">사내 전사 실사용 중</div>
            </div>
          </div>
        </article>

        {/* Project 05 */}
        <article className="project reveal">
          <div className="project__top">
            <span className="project__num">05</span>
            <h3 className="project__title">
              단일 상품 이동 작업 최적화 시스템 구축
            </h3>
            <span className="project__period">2023.11 — 2024.01</span>
          </div>
          <div className="project__meta">
            <div className="project__meta-item">
              <span className="project__meta-label">Team</span> 2명 (백엔드 2)
            </div>
            <div className="project__meta-item">
              <span className="project__meta-label">Role</span> 백엔드 개발
            </div>
            <div className="project__meta-item">
              <span className="project__meta-label">Client</span> 내부 프로젝트
            </div>
            <div className="project__meta-item">
              <span className="project__meta-label">Tech</span> Java, Spring
              Boot, 데이터 분석, A/B 테스트
            </div>
          </div>
          <p className="project__desc">
            물류센터 단일 상품 선별 작업 시 작업 컨테이너당 상품 종류 제한이 없어
            발생하는 효율성 저하를 해결하기 위해 실험 기반으로 최적 파라미터를
            도출한 프로젝트입니다.
          </p>
          <div className="project__grid">
            <div className="detail-col">
              <div className="detail-col__label">Problem</div>
              <ul className="detail-col__list">
                <li>
                  작업 컨테이너당 상품 종류 제한 없음 → 수집/포장 시간 증가
                </li>
                <li>과도한 상품 종류로 인력 낭비 발생</li>
              </ul>
            </div>
            <div className="detail-col">
              <div className="detail-col__label">Solution</div>
              <ul className="detail-col__list">
                <li className="solution-step">
                  <span className="solution-step__num">1.</span>단계적 확장 실험
                  (1개 → 3개 → 5개 종류)
                </li>
                <li className="solution-step">
                  <span className="solution-step__num">2.</span>컨테이너별 상품
                  종류/수량/주문 건수 데이터 수집 분석
                </li>
                <li className="solution-step">
                  <span className="solution-step__num">3.</span>수집 및 포장 소요
                  시간 측정을 통한 효율성 검증
                </li>
              </ul>
            </div>
            <div className="detail-col">
              <div className="detail-col__label">Result</div>
              <ul className="detail-col__list">
                <li>처리시간: 1분 10초 → 40초 (42.86% 단축)</li>
                <li>수집 작업: 2,388개 → 505개 (78.9% 감소)</li>
                <li>하루 당 약 1.33명 인력 절감</li>
              </ul>
            </div>
          </div>
          <div className="experiment-flow">
            <span className="experiment-flow__step experiment-flow__step--accent">
              Baseline
            </span>
            <span className="experiment-flow__arrow">→</span>
            <span className="experiment-flow__step">1종류 제한</span>
            <span className="experiment-flow__arrow">→</span>
            <span className="experiment-flow__step experiment-flow__step--muted">
              측정
            </span>
            <span className="experiment-flow__arrow">→</span>
            <span className="experiment-flow__step">3종류 제한</span>
            <span className="experiment-flow__arrow">→</span>
            <span className="experiment-flow__step experiment-flow__step--muted">
              측정
            </span>
            <span className="experiment-flow__arrow">→</span>
            <span className="experiment-flow__step">5종류 제한</span>
            <span className="experiment-flow__arrow">→</span>
            <span className="experiment-flow__step experiment-flow__step--muted">
              측정
            </span>
            <span className="experiment-flow__arrow">→</span>
            <span className="experiment-flow__step experiment-flow__step--accent">
              최적값 도출
            </span>
          </div>
          <div className="chart-wrap">
            <div className="chart-wrap__title">
              상품 종류 제한에 따른 이동 소요 시간 변화
            </div>
            <svg
              viewBox="0 0 560 195"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="컨테이너당 상품 종류 수에 따른 상품당 이동 소요 시간 변화 그래프. 종류 수가 증가할수록 소요 시간이 감소하며, 감소폭이 점차 줄어드는 형태"
            >
              {/* Grid */}
              <line
                x1="55"
                y1="32"
                x2="510"
                y2="32"
                style={{ stroke: 'var(--c-divider)' }}
              />
              <line
                x1="55"
                y1="65"
                x2="510"
                y2="65"
                style={{ stroke: 'var(--c-divider)' }}
              />
              <line
                x1="55"
                y1="98"
                x2="510"
                y2="98"
                style={{ stroke: 'var(--c-divider)' }}
              />
              <line
                x1="55"
                y1="131"
                x2="510"
                y2="131"
                style={{ stroke: 'var(--c-divider)' }}
              />
              <line
                x1="55"
                y1="160"
                x2="510"
                y2="160"
                style={{ stroke: 'var(--c-border)' }}
              />
              {/* Y label */}
              <text
                x="16"
                y="96"
                style={{ fill: 'var(--c-text-4)', fontSize: '10px' }}
                textAnchor="middle"
                transform="rotate(-90, 16, 96)"
              >
                상품당 이동 소요 시간
              </text>
              <text
                x="48"
                y="36"
                style={{ fill: 'var(--c-text-4)', fontSize: '9px' }}
                textAnchor="end"
              >
                길다
              </text>
              <text
                x="48"
                y="164"
                style={{ fill: 'var(--c-text-4)', fontSize: '9px' }}
                textAnchor="end"
              >
                짧다
              </text>
              {/* Vertical guides */}
              <line
                x1="120"
                y1="36"
                x2="120"
                y2="168"
                style={{
                  stroke: 'var(--c-divider)',
                  strokeDasharray: '2 2',
                }}
              />
              <line
                x1="300"
                y1="128"
                x2="300"
                y2="168"
                style={{
                  stroke: 'var(--c-divider)',
                  strokeDasharray: '2 2',
                }}
              />
              <line
                x1="480"
                y1="144"
                x2="480"
                y2="168"
                style={{
                  stroke: 'var(--c-divider)',
                  strokeDasharray: '2 2',
                }}
              />
              {/* Area fill */}
              <path
                d="M 120,36 C 150,112 258,128 300,128 C 342,128 450,142 480,144 L 480,160 L 120,160 Z"
                style={{ fill: 'var(--c-accent)', opacity: 0.06 }}
              />
              {/* Curve */}
              <path
                d="M 120,36 C 150,112 258,128 300,128 C 342,128 450,142 480,144"
                style={{
                  fill: 'none',
                  stroke: 'var(--c-accent)',
                  strokeWidth: 2.5,
                  strokeLinecap: 'round',
                }}
              />
              {/* Dashed extension */}
              <path
                d="M 480,144 C 500,145 525,146 540,146"
                style={{
                  fill: 'none',
                  stroke: 'var(--c-accent)',
                  strokeWidth: 1.5,
                  strokeDasharray: '4 3',
                  opacity: 0.35,
                }}
              />
              {/* Data points */}
              <circle
                cx="120"
                cy="36"
                r="4.5"
                style={{
                  fill: 'var(--c-bg)',
                  stroke: 'var(--c-accent)',
                  strokeWidth: 2,
                }}
              />
              <circle
                cx="300"
                cy="128"
                r="4.5"
                style={{
                  fill: 'var(--c-bg)',
                  stroke: 'var(--c-accent)',
                  strokeWidth: 2,
                }}
              />
              <circle
                cx="480"
                cy="144"
                r="4.5"
                style={{
                  fill: 'var(--c-bg)',
                  stroke: 'var(--c-accent)',
                  strokeWidth: 2,
                }}
              />
              {/* X labels */}
              <text
                x="120"
                y="182"
                style={{ fill: 'var(--c-text-3)', fontSize: '10px' }}
                textAnchor="middle"
              >
                1종류
              </text>
              <text
                x="300"
                y="182"
                style={{ fill: 'var(--c-text-3)', fontSize: '10px' }}
                textAnchor="middle"
              >
                3종류
              </text>
              <text
                x="480"
                y="182"
                style={{ fill: 'var(--c-text-3)', fontSize: '10px' }}
                textAnchor="middle"
              >
                5종류
              </text>
              <text
                x="300"
                y="195"
                style={{ fill: 'var(--c-text-4)', fontSize: '9px' }}
                textAnchor="middle"
              >
                컨테이너당 상품 종류 수
              </text>
            </svg>
          </div>
          <div className="metrics-row">
            <div className="metric">
              <div className="metric__value">42.86%</div>
              <div className="metric__label">
                처리시간 단축 (70초 → 40초)
              </div>
            </div>
            <div className="metric">
              <div className="metric__value">78.9%</div>
              <div className="metric__label">수집 작업 수 감소</div>
            </div>
            <div className="metric">
              <div className="metric__value">1.33명/일</div>
              <div className="metric__label">작업자 인력 절감</div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
