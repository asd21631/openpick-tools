import type { Locale, LocalizedText } from './presets';

export interface GuideArticle {
  slug: string;
  publishedAt: string;
  category: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  ctaLabel: LocalizedText;
  ctaHref: Record<Locale, string>;
  sections: {
    heading: LocalizedText;
    body: LocalizedText;
  }[];
}

export const GUIDES: GuideArticle[] = [
  {
    slug: 'compress-image-under-100kb-without-losing-quality',
    publishedAt: '2026-12-22',
    category: { en: 'Image Guide', ko: '이미지 가이드' },
    title: {
      en: 'How to Compress Any Photo Under 100KB Without Looking Blurry',
      ko: '화질 깨짐 없이 사진 100KB 이하로 압축하는 가장 쉬운 방법',
    },
    description: {
      en: 'Step-by-step guide to shrinking JPG and PNG photos under 100KB for job portals, visas, and government forms—100% locally in your browser.',
      ko: '입사지원서·자격증·관공서 제출용 사진을 화질 저하 없이 100KB 이하로 줄이는 실전 방법과 주의사항을 정리했습니다.',
    },
    ctaLabel: {
      en: 'Open 100KB Image Compressor →',
      ko: '100KB 이미지 압축기 바로 쓰기 →',
    },
    ctaHref: {
      en: '/en/compress-image/to-100kb/',
      ko: '/ko/compress-image/to-100kb/',
    },
    sections: [
      {
        heading: {
          en: 'Why standard resizers ruin photo sharpness',
          ko: '일반 압축기가 사진을 뭉개는 이유',
        },
        body: {
          en: 'Many online compressors apply a fixed 50% quality setting. If your original photo is 4MB, 50% quality might still be 800KB—or if it is small, it becomes overly pixelated. Binary-search compression tests exact quality levels to find the highest possible clarity that fits under 100KB.',
          ko: '대부분의 무료 압축 사이트는 고정된 압축률(예: 50%)만 적용합니다. 원본이 크면 여전히 100KB를 넘고, 원본이 작으면 불필요하게 화질이 뭉개집니다. 목표 용량(KB)에 맞춰 품질을 이진 탐색으로 조절해야 100KB 이하에서 가장 선명한 결과물을 얻을 수 있습니다.',
        },
      },
      {
        heading: {
          en: 'Never upload ID photos to unknown servers',
          ko: '증명사진·서류 사진은 서버에 올리지 마세요',
        },
        body: {
          en: 'ID photos, signatures, and application documents contain sensitive personal data. Using a browser-local Canvas tool ensures your files never leave your device.',
          ko: '증명사진이나 서명, 신분증 사본은 민감한 개인정보입니다. 브라우저 내부(Canvas)에서 로컬로 처리되는 도구를 쓰면 파일이 외부 서버로 전송되거나 저장되지 않아 안전합니다.',
        },
      },
      {
        heading: {
          en: 'Quick 3-step checklist',
          ko: '3단계 제출 전 체크리스트',
        },
        body: {
          en: '1) Choose JPG format for photos (smaller than PNG). 2) Set target size to 95–100KB. 3) Verify both final KB size and pixel dimensions before uploading to the portal.',
          ko: '1) 사진은 PNG보다 용량이 작은 JPG 형식을 선택하세요. 2) 목표 용량을 95~100KB로 설정하세요. 3) 변환 후 표시되는 최종 용량(KB)과 가로×세로 픽셀 규격을 확인한 뒤 제출하세요.',
        },
      },
    ],
  },
  {
    slug: 'obs-browser-source-overlay-setup-guide',
    publishedAt: '2026-12-22',
    category: { en: 'Streaming', ko: '방송 세팅' },
    title: {
      en: 'How to Add Animated HTML5 Overlays to OBS Studio in 60 Seconds',
      ko: 'OBS 스튜디오에 애니메이션 HTML5 오버레이 1분 만에 적용하기',
    },
    description: {
      en: 'No heavy plugins or subscriptions needed. Learn how to load 1920x1080 animated countdown, Pomodoro, and webcam frame scenes using OBS Browser Source.',
      ko: '무거운 플러그인이나 월 구독 없이 OBS 브라우저 소스만으로 1920×1080 카운트다운·뽀모도로·웹캠 프레임을 적용하는 방법입니다.',
    },
    ctaLabel: {
      en: 'Try Free OBS Overlay Customizer →',
      ko: '무료 OBS 오버레이 미리보기 →',
    },
    ctaHref: {
      en: '/overlay/',
      ko: '/overlay/',
    },
    sections: [
      {
        heading: {
          en: 'Why HTML5 Browser Sources beat video overlays',
          ko: '영상 파일보다 HTML5 브라우저 소스가 좋은 이유',
        },
        body: {
          en: 'Looping MP4/WebM overlays consume heavy GPU memory and cannot update countdown timers dynamically. Lightweight HTML5 scenes render crisply at 1080p, support transparent backgrounds, and let you edit text or accent colors instantly via URL parameters.',
          ko: '영상(MP4/WebM) 오버레이는 용량이 크고 카운트다운 숫자를 실시간으로 바꿀 수 없습니다. HTML5 브라우저 소스는 CPU/GPU 점유율이 낮고, 투명 배경을 지원하며, URL 파라미터만으로 제목·색상·타이머 시간을 즉시 수정할 수 있습니다.',
        },
      },
      {
        heading: {
          en: 'Step-by-step OBS Studio setup',
          ko: 'OBS 스튜디오 적용 3단계',
        },
        body: {
          en: '1) Open OBS Studio and click "+" under Sources → Browser. 2) Paste your customized overlay URL (or select local HTML file). 3) Set Width to 1920 and Height to 1080, then check "Refresh browser when scene becomes active".',
          ko: '1) OBS 소스 목록에서 "+" → "브라우저"를 추가합니다. 2) 커스터마이징한 오버레이 URL(또는 로컬 HTML 파일)을 입력합니다. 3) 너비 1920, 높이 1080으로 맞추고 "장면이 활성화되면 브라우저 새로고침"을 체크하면 완료됩니다.',
        },
      },
    ],
  },
  {
    slug: 'compare-llm-api-and-cloud-hosting-costs-2026',
    publishedAt: '2026-12-22',
    category: { en: 'Dev & AI', ko: '개발 · AI 비용' },
    title: {
      en: 'How to Estimate Monthly AI API & Cloud Hosting Costs Before Launching',
      ko: '서비스 출시 전 AI API·클라우드 호스팅 월 비용 정확히 계산하는 법',
    },
    description: {
      en: 'Avoid surprise cloud bills. Compare OpenAI, Gemini, Claude, DeepSeek token costs alongside Cloudflare, Vercel, Railway, and Vultr hosting tiers.',
      ko: '예상치 못한 클라우드 요금 폭탄을 막기 위해 LLM 토큰 비용과 Cloudflare·Vercel·Railway·Vultr 호스팅 비용을 비교하는 기준을 정리했습니다.',
    },
    ctaLabel: {
      en: 'Open AI & Cloud Cost Simulator →',
      ko: 'AI·클라우드 비용 비교기 열기 →',
    },
    ctaHref: {
      en: '/cost/',
      ko: '/cost/',
    },
    sections: [
      {
        heading: {
          en: 'Input vs Output tokens: where costs really grow',
          ko: '입력(Input)보다 출력(Output) 토큰이 비용을 결정합니다',
        },
        body: {
          en: 'Most LLM APIs charge 3x to 5x more for output tokens than input tokens. Always estimate average response length per user request and test flash/mini models first before upgrading to flagship tiers.',
          ko: '대부분의 LLM API는 입력 토큰보다 출력 토큰 단가가 3~5배 비쌉니다. 1회 요청당 평균 응답 길이를 먼저 계산하고, 경량 모델(Flash/Mini)로 MVP를 검증한 뒤 필요한 구간에만 상위 모델을 쓰는 것이 유리합니다.',
        },
      },
      {
        heading: {
          en: 'Static edge hosting vs VPS compute',
          ko: '정적 엣지 호스팅 vs VPS 서버 선택 기준',
        },
        body: {
          en: 'For content sites and browser-local tools, Cloudflare Workers/Pages static assets keep bandwidth costs at $0. When you need persistent background jobs, databases, or custom containers, predictable flat-rate VPS providers like Vultr or Railway prevent runaway per-request billing.',
          ko: '콘텐츠 사이트나 브라우저 로컬 도구는 Cloudflare Workers/Pages 정적 배포로 트래픽 비용을 0원으로 유지할 수 있습니다. 반면 백그라운드 작업이나 상시 서버가 필요할 때는 Vultr나 Railway처럼 예측 가능한 정액형 클라우드가 유리합니다.',
        },
      },
    ],
  },
];
