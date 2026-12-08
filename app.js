const SHOTS = {
  step2: {
    src: 'assets/screen_step2_ai.jpg',
    title: 'STEP 2 · 파일 로드 즉시 AI 자동 튜닝 & 실시간 LUFS 모니터',
    desc: '음원을 불러오면 저음 뭉침·보컬 묻힘·고역 감쇠를 자동 진단하고 4가지 스타일(#1 스튜디오 밸런스 ~ #4 펀치&와이드)로 즉시 튜닝합니다. 실시간 음량 보정 비교(-X.X dB)와 단축키 B로 원본과 공정하게 비교하세요.',
  },
  presets: {
    src: 'assets/screen_step3_presets.jpg',
    title: 'STEP 3 · 60개 전용 마스터링 프리셋 & 나만의 프리셋 저장',
    desc: 'Suno AI 특화 10종을 비롯해 스트리밍 타겟, K-Pop/보컬, Hip-Hop/EDM, Rock/Jazz, 아날로그 콘솔까지 총 60개 프리셋을 원클릭으로 적용하고, 나만의 세팅을 ★ 내 프리셋에 영구 저장할 수 있습니다.',
  },
  dials: {
    src: 'assets/screen_step3_dials.jpg',
    title: 'STEP 3 · 9-Band 그래픽 이퀄라이저 & 18개 스튜디오 조그 다이얼',
    desc: '32Hz~12kHz 실시간 EQ 커브와 4개 섹션(톤·아날로그 컬러 4x OS·다이내믹 글루·M/S 공간감/브릭월 리미터) 18개 아날로그 조그 다이얼로 원하는 사운드를 정밀하게 조각합니다.',
  },
  qc: {
    src: 'assets/screen_step4_qc_pass.jpg',
    title: 'STEP 4 · 프리렌더 QC 100점 PASS · S-Curve 페이드 · 24-bit 무손실 WAV',
    desc: '통합 LUFS·트루 피크·디지털 클리핑·DC 오프셋·주파수 밸런스·위상 6항목을 실제 DSP 체인으로 검사하고, 원클릭 자동 보정으로 100점 PASS를 맞춘 뒤 24-bit / 44.1kHz 무손실 WAV로 렌더링합니다.',
  },
};

const activeImg = document.getElementById('activeShotImg');
const activeTitle = document.getElementById('activeShotTitle');
const activeDesc = document.getElementById('activeShotDesc');
const tabs = document.querySelectorAll('.shot-tab');
const thumbs = document.querySelectorAll('.thumb-card');

function selectShot(key) {
  const item = SHOTS[key];
  if (!item) return;
  activeImg.src = item.src;
  activeTitle.textContent = item.title;
  activeDesc.textContent = item.desc;
  tabs.forEach((el) => el.classList.toggle('active', el.dataset.shot === key));
  thumbs.forEach((el) => el.classList.toggle('active', el.dataset.shot === key));
}

tabs.forEach((el) => el.addEventListener('click', () => selectShot(el.dataset.shot)));
thumbs.forEach((el) => el.addEventListener('click', () => selectShot(el.dataset.shot)));

// Jump directly to 0:50 A/B Comparison in the embedded promo video
const video = document.getElementById('promoVideo');
const abVideo = document.getElementById('abExampleVideo');

function jumpToAbCompare() {
  if (!video) return;
  if (abVideo && !abVideo.paused) abVideo.pause();
  video.scrollIntoView({ behavior: 'smooth', block: 'center' });
  const seekAndPlay = () => {
    video.currentTime = 50.0;
    video.play().catch(() => {});
  };
  if (video.readyState >= 1) {
    seekAndPlay();
  } else {
    video.addEventListener('loadedmetadata', seekAndPlay, { once: true });
    video.load();
  }
}

document.getElementById('jumpAbBtn')?.addEventListener('click', jumpToAbCompare);
document.getElementById('jumpAbMini')?.addEventListener('click', jumpToAbCompare);

// Real Mastering 40s Vinyl LP A/B Example Player Controls
const abLiveBadge = document.getElementById('abLiveBadge');
const abLiveLabel = document.getElementById('abLiveLabel');
const abPlayBeforeBtn = document.getElementById('abPlayBefore');
const abPlayAfterBtn = document.getElementById('abPlayAfter');

function updateAbUiState(currentTime) {
  const isAfter = currentTime >= 20.0;
  if (abLiveBadge) {
    abLiveBadge.classList.toggle('is-after', isAfter);
    abLiveBadge.classList.toggle('is-before', !isAfter);
  }
  if (abLiveLabel) {
    abLiveLabel.textContent = isAfter
      ? '00:20 ~ 00:40 · 마스터링 후 (리믹스 사운드 마스터링 v1.0.2)'
      : '00:00 ~ 00:20 · 마스터링 전(원본)';
  }
  abPlayBeforeBtn?.classList.toggle('active', !isAfter);
  abPlayAfterBtn?.classList.toggle('active', isAfter);
}

function seekAbExample(seconds) {
  if (!abVideo) return;
  if (video && !video.paused) video.pause();
  const runSeek = () => {
    abVideo.currentTime = seconds;
    updateAbUiState(seconds);
    abVideo.play().catch(() => {});
  };
  if (abVideo.readyState >= 1) {
    runSeek();
  } else {
    abVideo.addEventListener('loadedmetadata', runSeek, { once: true });
    abVideo.load();
  }
}

abPlayBeforeBtn?.addEventListener('click', () => seekAbExample(0.0));
abPlayAfterBtn?.addEventListener('click', () => seekAbExample(20.0));

abVideo?.addEventListener('timeupdate', () => updateAbUiState(abVideo.currentTime));
abVideo?.addEventListener('seeked', () => updateAbUiState(abVideo.currentTime));
abVideo?.addEventListener('play', () => {
  if (video && !video.paused) video.pause();
});
video?.addEventListener('play', () => {
  if (abVideo && !abVideo.paused) abVideo.pause();
});

// Fullscreen Lightbox for crisp screenshot inspection
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

activeImg?.addEventListener('click', () => {
  lightboxImg.src = activeImg.src;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
});

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}

lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// =========================================================================
// Live Visitor (Total & KST Daily) & Download Counter (Abacus Free Counter API)
// =========================================================================
const COUNTER_NS = 'lebicybereun-remix-sound-mastering-v1';
const COUNTER_API = 'https://abacus.jasoncameron.dev';

function getKstDateKey() {
  const kst = new Date(Date.now() + 9 * 60 * 60 * 1000);
  return kst.toISOString().slice(0, 10); // YYYY-MM-DD
}

function renderStat(name, value) {
  const text = typeof value === 'number' && Number.isFinite(value)
    ? value.toLocaleString('ko-KR')
    : '—';
  document.querySelectorAll(`[data-stat="${name}"]`).forEach((el) => {
    el.textContent = text;
  });
}

async function counterRequest(action, key, keepalive = false) {
  const url = `${COUNTER_API}/${action}/${COUNTER_NS}/${key}`;
  try {
    const res = await fetch(url, { mode: 'cors', keepalive });
    if (res.status === 404) return 0;
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data?.value === 'number' ? data.value : null;
  } catch {
    return null;
  }
}

async function initLiveStats() {
  const todayKey = `visits_${getKstDateKey()}`;
  const sessionFlag = `rsm_counted_${todayKey}`;
  const alreadyCounted = sessionStorage.getItem(sessionFlag) === '1';

  const visitAction = alreadyCounted ? 'get' : 'hit';
  const [totalVisits, todayVisits, totalDownloads] = await Promise.all([
    counterRequest(visitAction, 'visits'),
    counterRequest(visitAction, todayKey),
    counterRequest('get', 'downloads'),
  ]);

  if (!alreadyCounted && totalVisits !== null) {
    sessionStorage.setItem(sessionFlag, '1');
  }

  if (totalVisits !== null) renderStat('visits', totalVisits);
  if (todayVisits !== null) renderStat('today', todayVisits);
  if (totalDownloads !== null) renderStat('downloads', totalDownloads);
}

// Track every Google Drive download button click
document.querySelectorAll('[data-track="download"]').forEach((btn) => {
  btn.addEventListener('click', () => {
    counterRequest('hit', 'downloads', true).then((val) => {
      if (val !== null) renderStat('downloads', val);
    });
  });
});

initLiveStats();
