<script setup lang="ts">
// 랜딩페이지(index.md 의 `layout: landing`).
// 움직임: 처음 한 번(제목, 패널, 화면, 카드는 CSS), 들어올 때 한 번(IntersectionObserver),
// 스크롤에 맞춘 것(선, 강조, 패널 속 화면은 rAF 하나). JS 가 없거나 움직임을 줄였으면 마지막 상태로 보인다.
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { withBase } from 'vitepress';
import Shot from './Shot.vue';

const issues = 'https://github.com/sizzlei/rampart/issues';
const title = ['필요한 DB 계정만,', '필요한 사람에게'];
const people = [
  ['개발자', '내 그룹에 허용된 DB의 주소와 계정을 봅니다'],
  ['DBA', '계정을 여러 DB에 한 번에 적용하고 실제 DB와 비교합니다'],
  ['관리자', '그룹과 역할로 권한을 정하고 기록을 확인합니다'],
];
const engines = [
  ['mysql', 'My', 'MySQL', '계정, 점검, 스키마 수집'],
  ['postgres', 'Pg', 'PostgreSQL', '계정, 점검, 스키마 수집'],
  ['oracle', 'Or', 'Oracle', '계정, 점검, 스키마 수집'],
];
const wide = '(max-width: 1000px) calc(100vw - 40px), 760px';

const root = ref<HTMLElement>();
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
let io: IntersectionObserver | undefined;
let raf = 0;
let lastY = -1;
let lastVh = -1;
let panel: HTMLElement | null = null;
let rules: HTMLElement[] = [];
let marks: HTMLElement[] = [];
// 요소의 위쪽이 화면 높이의 a 배에 있으면 0, b 배에 있으면 1.
const prog = (el: HTMLElement, vh: number, a: number, b: number) => clamp((vh * a - el.getBoundingClientRect().top) / (vh * (a - b)));

function tick() {
  raf = requestAnimationFrame(tick);
  const y = scrollY;
  const vh = innerHeight;
  if (y === lastY && vh === lastVh) return;
  lastY = y;
  lastVh = vh;
  panel?.style.setProperty('--sp', clamp(y / vh).toFixed(3));
  for (const el of rules) el.style.setProperty('--rx', ease(prog(el, vh, 0.95, 0.55)).toFixed(3));
  marks.forEach((el, j) => el.style.setProperty('--m', ease(clamp(prog(el, vh, 0.85, 0.5) * 1.4 - j * 0.25)).toFixed(3)));
}

onMounted(() => {
  const motion =
    document.documentElement.classList.contains('rp-js') &&
    'IntersectionObserver' in window &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!motion || !root.value) return;
  const q = (s: string) => [...root.value!.querySelectorAll<HTMLElement>(s)];
  panel = q('.rp-panel')[0];
  rules = q('[data-rule]');
  marks = q('[data-mk]');
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        io?.unobserve(e.target);
      }
    },
    { threshold: 0.2 },
  );
  q('.rp-rise, .rp-hh').forEach((e) => io!.observe(e));
  raf = requestAnimationFrame(tick);
});
onBeforeUnmount(() => {
  io?.disconnect();
  cancelAnimationFrame(raf);
});
</script>

<template>
  <div ref="root" class="rp-landing">
    <main id="main">
      <section class="rp-hero">
        <div class="rp-wrap rp-g12">
          <h1 :aria-label="title.join(' ')">
            <span aria-hidden="true"><span v-for="(t, i) in title" :key="i" class="ln" :style="{ '--i': i }"><span>{{ t }}</span></span></span>
          </h1>
          <div class="rp-copy">
            <p class="rp-lede">여러 DB의 접속 주소와 계정, 비밀번호, 권한을 한곳에서 관리합니다. 직접 운영하는 서버에 설치하고, 데이터도 직접 운영하는 MySQL에 저장합니다.</p>
            <div class="rp-ctas">
              <a class="rp-btn" :href="withBase('/getting-started/install')">설치 안내</a>
              <a class="rp-link" :href="withBase('/guide')">설명서 읽기 <span aria-hidden="true">→</span></a>
            </div>
            <p class="rp-note">설치형 · MySQL, PostgreSQL, Oracle · 첫 배포 준비 중</p>
          </div>
          <div class="rp-panel">
            <div class="rp-scr"><Shot k="my-accounts" alt="나의 DB 계정 정보 화면: 그룹에 허용된 DB 3개의 주소와 계정 4개가 보이고 비밀번호는 가려져 있음" sizes="(max-width: 1000px) 125vw, 900px" eager /></div>
            <div class="rp-alert rp-alert--hero" role="note">
              <div class="h"><i class="ok" aria-hidden="true"></i>order-dev 그룹에 허용된 계정 4개</div>
              <span class="s">orders-db · members-db · delivery-db</span>
              <div class="acts" aria-hidden="true"><span>SERVICE</span><span>BATCH</span><span>GENERAL</span></div>
            </div>
          </div>
        </div>
      </section>

      <div class="rp-rule" data-rule></div>

      <section class="rp-say">
        <div class="rp-wrap rp-g12">
          <p>비밀번호를 메신저로 주고받는 대신 <span class="rp-mk" data-mk>허용된 사람이 화면에서 직접 확인합니다</span>. 누가 언제 무엇을 바꿨는지는 <span class="rp-mk" data-mk>감사 로그에 남습니다</span>.</p>
        </div>
      </section>

      <section class="rp-ch">
        <div class="rp-wrap rp-g12">
          <div class="rp-txtL">
            <h2 class="rp-hh"><span class="ln"><span>그룹에 한 번만</span></span> <span class="ln"><span>허용합니다</span></span></h2>
            <p class="rp-d rp-rise">계정을 사람마다 나눠 주지 않습니다. 사용자를 그룹에 넣거나 빼면 볼 수 있는 계정도 함께 바뀝니다.</p>
            <table class="rp-et rp-et--wide rp-rise">
              <thead><tr><th scope="col">사용자</th><th scope="col">하는 일</th></tr></thead>
              <tbody><tr v-for="p in people" :key="p[0]"><td>{{ p[0] }}</td><td>{{ p[1] }}</td></tr></tbody>
            </table>
          </div>
          <div class="rp-picR rp-rise"><Shot k="group-access" alt="그룹 DB 접근 제어 화면: order-dev 그룹에 DB 3개의 계정이 유형별로 허용된 상태" :sizes="wide" /></div>
        </div>
      </section>

      <section class="rp-ch">
        <div class="rp-wrap rp-g12">
          <div class="rp-txtR">
            <h2 class="rp-hh"><span class="ln"><span>어디에 있는 DB든</span></span> <span class="ln"><span>한 목록에서</span></span></h2>
            <p class="rp-d rp-rise">IDC나 직접 운영하는 서버의 DB를 주소만으로 등록합니다. AWS 계정이 없어도 쓸 수 있습니다.</p>
            <table class="rp-et rp-rise">
              <thead><tr><th scope="col">엔진</th><th scope="col">지원 기능</th></tr></thead>
              <tbody>
                <tr v-for="e in engines" :key="e[0]" :data-engine="e[0]">
                  <td><span class="rp-eng"><span class="rp-tile" aria-hidden="true">{{ e[1] }}</span>{{ e[2] }}</span></td>
                  <td>{{ e[3] }}</td>
                </tr>
              </tbody>
            </table>
            <ul class="rp-pts rp-rise">
              <li>접속 암호화와 CA 인증서 확인을 DB마다 설정합니다</li>
              <li>AWS 계정을 등록하면 AWS 전용 메뉴가 열립니다</li>
            </ul>
          </div>
          <div class="rp-picL rp-ord2 rp-rise rp-lo1"><Shot k="register" alt="데이터베이스 등록 창: 단독 인스턴스와 클러스터 선택, 소속, 엔진, 엔드포인트 입력" :sizes="wide" /></div>
        </div>
      </section>

      <section class="rp-ch">
        <div class="rp-wrap rp-g12">
          <div class="rp-txtL">
            <h2 class="rp-hh"><span class="ln"><span>등록되지 않은</span></span> <span class="ln"><span>계정을 찾아냅니다</span></span></h2>
            <p class="rp-d rp-rise">실제 DB의 계정 목록과 Rampart에 등록된 계정을 비교합니다.</p>
            <div class="rp-steps">
              <div class="rp-rise"><b>미등록</b><span>DB에만 있는 계정입니다</span></div>
              <div class="rp-rise"><b>DB에 없음</b><span>Rampart에만 있는 계정입니다</span></div>
              <div class="rp-rise"><b>비밀번호 불일치</b><span>저장된 비밀번호로 접속되지 않는 계정입니다</span></div>
              <div class="rp-rise"><b>검증 이력</b><span>검증할 때마다 결과를 저장합니다</span></div>
            </div>
          </div>
          <div class="rp-picR rp-over rp-rise rp-lo4">
            <Shot k="verify" alt="계정 검증 결과 화면: 정상 3개, orders-db의 old_report 계정이 미등록으로 표시됨" :sizes="wide" />
            <div class="rp-alert rp-card rp-c3" role="note">
              <div class="h"><i aria-hidden="true"></i>미등록 계정 1개</div>
              <span class="s">orders-db · old_report@%</span>
            </div>
          </div>
        </div>
      </section>

      <section class="rp-ch">
        <div class="rp-wrap rp-g12">
          <div class="rp-txtR">
            <h2 class="rp-hh"><span class="ln"><span>정기 점검을</span></span> <span class="ln"><span>자동으로 실행합니다</span></span></h2>
            <p class="rp-d rp-rise">점검 항목에 엔진별 SQL을 등록하면 선택한 DB에서 실행하고 결과를 저장합니다.</p>
            <ul class="rp-pts rp-rise">
              <li>매일, 매주, 매월, N일 간격으로 예약합니다</li>
              <li>결과를 Excel로 내려받습니다</li>
              <li>점검 증적 파일을 서버나 S3에 보관합니다</li>
            </ul>
          </div>
          <div class="rp-picL rp-ord2 rp-rise rp-lo2"><Shot k="inspection" alt="DB 정기 점검 화면: 1회차 성공, 대상 2개에서 항목 8건 성공" :sizes="wide" /></div>
        </div>
      </section>

      <section class="rp-ch">
        <div class="rp-wrap">
          <div class="rp-g12"><div class="rp-txtL"><h2 class="rp-hh"><span class="ln"><span>반복 작업을 줄입니다</span></span></h2><p class="rp-d rp-rise">DB마다 접속해서 하던 작업을 한 화면에서 처리합니다.</p></div></div>
          <div class="rp-mods">
            <div class="rp-mod rp-rise">
              <div class="rp-demo" aria-hidden="true"><div class="rp-mini"><b>비밀번호 일괄 변경</b><div><span>승인 티켓</span><code>DEV-120</code></div><div><span>OTP</span><code>••• •••</code></div></div></div>
              <h3>비밀번호 일괄 변경</h3>
              <p>승인 티켓 번호와 OTP를 확인한 뒤 변경하고, 결과를 이력으로 남깁니다.</p>
            </div>
            <div class="rp-mod rp-rise">
              <div class="rp-demo" aria-hidden="true"><div class="rp-mini"><b>dba_audit</b><div><span>orders-db</span><span>적용됨</span></div><div><span>analytics-pg</span><span>적용됨</span></div></div></div>
              <h3>공통 계정</h3>
              <p>점검용 계정을 한 번 정의해 여러 DB에 만들고, 필요 없으면 한 번에 지웁니다.</p>
            </div>
            <div class="rp-mod rp-rise">
              <div class="rp-demo" aria-hidden="true"><div class="rp-mini"><b>임시 계정 페이지</b><div><span>기간</span><span>2027-01-31까지</span></div><div><span>열 때</span><span>인증 코드 확인</span></div></div></div>
              <h3>임시 계정 페이지</h3>
              <p>외부 사용자에게 정한 기간 동안만 계정을 공유합니다.</p>
            </div>
            <div class="rp-mod rp-rise">
              <div class="rp-demo" aria-hidden="true"><div class="rp-mini"><b>키스토어</b><div><span>결제 API 키</span><code>••••••••</code></div><div><span>공유 그룹</span><span>order-dev</span></div></div></div>
              <h3>키스토어</h3>
              <p>API 키 같은 비밀값을 암호화해 저장하고 그룹과 공유합니다.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="rp-ch">
        <div class="rp-wrap rp-g12">
          <div class="rp-txtL">
            <h2 class="rp-hh"><span class="ln"><span>DB 목록과 구조를</span></span> <span class="ln"><span>자동으로 수집합니다</span></span></h2>
            <p class="rp-d rp-rise">애드온을 켜면 AWS의 DB 목록과 테이블 구조를 주기적으로 수집합니다. 테이블의 데이터는 읽지 않습니다.</p>
            <ul class="rp-pts rp-rise">
              <li>「주문」처럼 코멘트에 있는 단어로 테이블을 검색합니다</li>
              <li>중복된 인덱스와 구조 변경 이력을 보여 줍니다</li>
              <li>유지 관리 예정과 만료되는 DB를 Slack으로 알립니다</li>
            </ul>
            <p class="rp-more rp-rise"><a class="rp-link" :href="withBase('/addons/overview')">애드온 7종 보기 <span aria-hidden="true">→</span></a></p>
          </div>
          <div class="rp-picR rp-rise"><Shot k="schema-search" alt="스키마 메타 화면: 「주문」으로 찾은 테이블 5개가 DB, 코멘트, 행 수, 크기와 함께 보임" :sizes="wide" /></div>
        </div>
      </section>

      <section class="rp-ch rp-ch--tight">
        <div class="rp-wrap rp-g12">
          <div class="rp-txtR">
            <h2 class="rp-hh"><span class="ln"><span>비밀번호는</span></span> <span class="ln"><span>암호화해 저장합니다</span></span></h2>
            <p class="rp-d rp-rise">DB 비밀번호와 OTP는 마스터 키로 암호화하고, 마스터 키는 패스프레이즈나 AWS KMS로 한 번 더 암호화합니다.</p>
            <ul class="rp-pts rp-rise">
              <li>이메일과 OTP로 로그인하고, 연속으로 틀리면 잠깁니다</li>
              <li>실제 DB를 한꺼번에 바꾸는 작업은 OTP를 다시 확인합니다</li>
              <li>외부 CDN을 사용하지 않습니다</li>
            </ul>
            <p class="rp-more rp-rise"><a class="rp-link" :href="withBase('/concepts/security')">보안 자세히 보기 <span aria-hidden="true">→</span></a></p>
          </div>
          <div class="rp-picL rp-ord2 rp-rise rp-lo3"><Shot k="audit" alt="감사 로그 화면: 최근 7일 활동과 로그인 실패 수, 시각과 수행자와 대상이 적힌 목록" :sizes="wide" /></div>
        </div>
      </section>

      <section class="rp-ch">
        <div class="rp-wrap">
          <div class="rp-g12"><div class="rp-txtL"><h2 class="rp-hh"><span class="ln"><span>설치에 필요한 것</span></span></h2></div></div>
          <div class="rp-cols3">
            <div class="rp-rise"><b>서버 1대</b><p>실행 파일 하나만 있으면 됩니다. CPU 1개, 메모리 512MB로 시작할 수 있습니다.</p></div>
            <div class="rp-rise"><b>MySQL</b><p>8.0 이상이 필요합니다. 테이블은 설치 마법사가 만듭니다.</p></div>
            <div class="rp-rise"><b>OTP 앱</b><p>비밀번호 대신 OTP로 로그인합니다. Slack과 AWS 연동은 선택입니다.</p></div>
          </div>
        </div>
      </section>

      <section class="rp-endb">
        <h2 class="rp-rise">첫 배포를 준비하고 있습니다</h2>
        <p class="rp-rise">아직 내려받을 수 있는 파일은 없습니다. 준비할 것과 설치 순서는 설명서에서 미리 볼 수 있습니다.</p>
        <div class="rp-ctas rp-rise">
          <a class="rp-btn" :href="withBase('/getting-started/install')">설치 안내</a>
          <a class="rp-btn rp-btn--o" :href="issues">문의하기</a>
        </div>
      </section>
    </main>

    <footer class="rp-foot">
      <div class="in">
        <span class="rp-brand"><img :src="withBase('/favicon.svg')" alt="" width="20" height="20" /><span class="rp-wordmark">Rampart</span></span>
        <nav aria-label="아래쪽 메뉴">
          <a :href="withBase('/guide')">설명서</a>
          <a :href="withBase('/addons/overview')">애드온</a>
          <a :href="withBase('/faq')">자주 묻는 질문</a>
          <a :href="issues">문의</a>
        </nav>
        <p class="fine">화면은 예시 데이터로 찍었습니다. MySQL, Oracle, PostgreSQL, Amazon Web Services, Slack은 각 소유자의 상표이며, Rampart는 이들과 제휴하거나 보증을 받은 제품이 아닙니다.</p>
      </div>
    </footer>
  </div>
</template>
