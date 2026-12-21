export type Locale = 'en' | 'ko';
export type ToolMode = 'compress' | 'resize' | 'images-to-pdf' | 'heic-to-jpg' | 'pdf-to-jpg';
export type ToolCategory = 'compress' | 'id-sign' | 'pdf-heic' | 'sns';

export const TOOL_CATEGORIES: { id: ToolCategory | 'all'; label: LocalizedText }[] = [
  { id: 'compress', label: { en: 'Compress', ko: '용량 압축' } },
  { id: 'id-sign', label: { en: 'ID & Sign', ko: '증명·서명' } },
  { id: 'pdf-heic', label: { en: 'PDF & HEIC', ko: 'PDF·HEIC' } },
  { id: 'sns', label: { en: 'SNS & Shop', ko: 'SNS·쇼핑몰' } },
  { id: 'all', label: { en: 'All', ko: '전체' } },
];

export interface LocalizedText {
  en: string;
  ko: string;
}

export interface PresetFAQ {
  q: LocalizedText;
  a: LocalizedText;
}

export interface ToolPreset {
  slug: string;
  category: ToolCategory;
  mode: ToolMode;
  badge: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  h1: LocalizedText;
  subtitle: LocalizedText;
  defaults: {
    targetKb?: number;
    width?: number;
    height?: number;
    format?: 'image/jpeg' | 'image/webp' | 'image/png';
    fit?: 'cover' | 'contain';
    pageSize?: 'A4';
  };
  faqs: PresetFAQ[];
}

export const TOOL_PRESETS: ToolPreset[] = [
  {
    slug: 'compress-image/to-50kb',
    category: 'compress',
    mode: 'compress',
    badge: { en: 'Target Size', ko: '목표 용량 압축' },
    title: {
      en: 'Compress Image to 50KB Online (100% Local & Private)',
      ko: '이미지 50KB 이하 압축 (서버 업로드 없음 · 무료)',
    },
    description: {
      en: 'Compress JPG, PNG, or WebP images under 50KB directly in your browser. Zero server uploads, instant batch ZIP download.',
      ko: 'JPG, PNG, WebP 이미지를 50KB 이하로 브라우저에서 바로 압축하세요. 서버 전송 없이 개인정보가 안전합니다.',
    },
    h1: { en: 'Compress Image to 50KB', ko: '이미지 50KB 이하로 압축' },
    subtitle: {
      en: 'Automatically finds the sharpest quality under 50KB. Processed 100% locally in your browser.',
      ko: '50KB 이하 조건을 맞추면서 가장 선명한 화질을 자동으로 찾습니다. 파일은 서버로 전송되지 않습니다.',
    },
    defaults: { targetKb: 50, format: 'image/jpeg' },
    faqs: [
      {
        q: { en: 'Are my photos uploaded to a server?', ko: '사진이 서버에 업로드되나요?' },
        a: {
          en: 'No. All compression runs locally inside your browser using HTML5 Canvas. Your files never leave your device.',
          ko: '아니요. 모든 압축은 브라우저 내부(HTML5 Canvas)에서 처리되며 파일이 외부 서버로 전송되지 않습니다.',
        },
      },
      {
        q: { en: 'Can I compress multiple images at once?', ko: '여러 장을 한 번에 압축할 수 있나요?' },
        a: {
          en: 'Yes. Drop multiple images and download them individually or as a single ZIP file.',
          ko: '네. 여러 이미지를 한 번에 올리면 순차 처리 후 개별 다운로드 또는 ZIP 묶음 다운로드가 가능합니다.',
        },
      },
    ],
  },
  {
    slug: 'compress-image/to-100kb',
    category: 'compress',
    mode: 'compress',
    badge: { en: 'Target Size', ko: '목표 용량 압축' },
    title: {
      en: 'Compress Image to 100KB Online (100% Local & Private)',
      ko: '이미지 100KB 이하 압축 (서버 업로드 없음 · 무료)',
    },
    description: {
      en: 'Reduce image file size under 100KB for job applications, portals, and forms. Fast, free, and 100% browser-based.',
      ko: '입사지원서·관공서 제출용 이미지를 100KB 이하로 빠르게 압축하세요. 회원가입 없이 100% 브라우저 로컬 처리.',
    },
    h1: { en: 'Compress Image to 100KB', ko: '이미지 100KB 이하로 압축' },
    subtitle: {
      en: 'Ideal for portal uploads and forms. Keeps maximum clarity under 100KB.',
      ko: '각종 지원서·포털 제출 규격에 맞춘 100KB 이하 고화질 압축 도구입니다.',
    },
    defaults: { targetKb: 100, format: 'image/jpeg' },
    faqs: [
      {
        q: { en: 'How does it stay under 100KB?', ko: '어떻게 100KB 이하로 정확히 맞추나요?' },
        a: {
          en: 'It runs a binary search across JPEG/WebP quality levels and scales dimensions only if needed to guarantee the target size.',
          ko: '품질(Quality) 값을 이진 탐색으로 조절하고, 필요할 때만 해상도를 최소화해 목표 용량 이하를 보장합니다.',
        },
      },
    ],
  },
  {
    slug: 'compress-image/to-200kb',
    category: 'compress',
    mode: 'compress',
    badge: { en: 'Target Size', ko: '목표 용량 압축' },
    title: {
      en: 'Compress Image to 200KB Online (100% Local)',
      ko: '이미지 200KB 이하 압축 (브라우저 로컬 처리)',
    },
    description: {
      en: 'Shrink photos under 200KB without losing visual sharpness. Runs offline in your browser.',
      ko: '화질 저하를 최소화하며 이미지를 200KB 이하로 줄여줍니다. 서버 저장 없이 안전하게 변환하세요.',
    },
    h1: { en: 'Compress Image to 200KB', ko: '이미지 200KB 이하로 압축' },
    subtitle: {
      en: 'High-clarity compression under 200KB for web uploads, resumes, and listings.',
      ko: '웹 업로드, 이력서, 상품 이미지에 적합한 200KB 이하 고화질 압축입니다.',
    },
    defaults: { targetKb: 200, format: 'image/jpeg' },
    faqs: [
      {
        q: { en: 'Which formats are supported?', ko: '어떤 파일 형식을 지원하나요?' },
        a: {
          en: 'Input JPG, PNG, or WebP and export as JPG or WebP under your target KB.',
          ko: 'JPG, PNG, WebP 이미지를 입력받아 원하는 목표 용량 이하의 JPG 또는 WebP로 저장할 수 있습니다.',
        },
      },
    ],
  },
  {
    slug: 'resize-photo/35x45-mm',
    category: 'id-sign',
    mode: 'resize',
    badge: { en: 'ID & Passport', ko: '증명·여권 사진' },
    title: {
      en: 'Resize Passport Photo 3.5x4.5 cm (413x531 px) Online',
      ko: '증명사진·여권사진 3.5x4.5cm 규격 변환 (413x531px)',
    },
    description: {
      en: 'Convert any photo to 3.5x4.5 cm (413x531 px at 300 DPI) and under 100KB in one step. 100% private in-browser processing.',
      ko: '사진을 3.5×4.5cm (300 DPI 기준 413×531px) 규격과 100KB 이하 용량으로 한 번에 변환하세요. 서버 업로드 없음.',
    },
    h1: { en: 'Passport Photo Resize (3.5×4.5 cm)', ko: '증명·여권사진 규격 변환 (3.5×4.5cm)' },
    subtitle: {
      en: 'Auto-crops to 413×531 px (300 DPI) and optionally compresses under 100KB in one click.',
      ko: '300 DPI 기준 413×531px 비율로 자동 크롭하고, 필요 시 용량 제한까지 한 번에 맞춥니다.',
    },
    defaults: { width: 413, height: 531, targetKb: 100, format: 'image/jpeg', fit: 'cover' },
    faqs: [
      {
        q: { en: 'Why 413×531 pixels?', ko: '왜 413×531 픽셀인가요?' },
        a: {
          en: 'At standard 300 DPI print resolution, 35×45 mm equals 413×531 pixels.',
          ko: '표준 인쇄 해상도인 300 DPI 기준으로 3.5×4.5cm를 환산하면 413×531px입니다.',
        },
      },
    ],
  },
  {
    slug: 'resize-signature/to-20kb',
    category: 'id-sign',
    mode: 'resize',
    badge: { en: 'Signature', ko: '서명 이미지' },
    title: {
      en: 'Resize Signature to 20KB (140x60 px) Online',
      ko: '서명 이미지 20KB 이하·140x60 규격 변환',
    },
    description: {
      en: 'Resize and compress signature images to 140x60 px under 20KB for exam and government forms. 100% local.',
      ko: '시험·공공 포털 제출용 서명 이미지를 140×60px, 20KB 이하로 한 번에 맞춰줍니다. 100% 브라우저 처리.',
    },
    h1: { en: 'Signature Resize to 20KB', ko: '서명 이미지 20KB 규격 변환' },
    subtitle: {
      en: 'Fits your signature cleanly into 140×60 px on a white background under 20KB.',
      ko: '흰 배경 기준 140×60px 비율에 맞추고 20KB 이하로 자동 압축합니다.',
    },
    defaults: { width: 140, height: 60, targetKb: 20, format: 'image/jpeg', fit: 'contain' },
    faqs: [
      {
        q: { en: 'Will my signature be cropped?', ko: '서명이 잘리지 않나요?' },
        a: {
          en: 'No. Contain mode fits the entire signature inside the frame with clean white padding.',
          ko: '아니요. Contain 모드로 전체 서명이 잘리지 않게 여백을 채워 맞춥니다.',
        },
      },
    ],
  },
  {
    slug: 'images-to-pdf/a4',
    category: 'pdf-heic',
    mode: 'images-to-pdf',
    badge: { en: 'PDF', ko: 'PDF 변환' },
    title: {
      en: 'Multiple Images to PDF (A4) Online — 100% Local',
      ko: '여러 사진을 A4 PDF로 합치기 (서버 업로드 없음)',
    },
    description: {
      en: 'Combine multiple JPG or PNG images into a single A4 PDF directly in your browser. Fast, private, and free.',
      ko: '여러 장의 JPG·PNG 이미지를 깔끔한 A4 PDF 한 파일로 합쳐줍니다. 파일이 서버로 전송되지 않습니다.',
    },
    h1: { en: 'Multiple Images to A4 PDF', ko: '여러 사진을 A4 PDF로 합치기' },
    subtitle: {
      en: 'Each image is neatly centered on an A4 page. Generated 100% offline in your browser.',
      ko: '각 이미지를 A4 페이지에 여백과 함께 깔끔하게 배치해 PDF로 생성합니다.',
    },
    defaults: { pageSize: 'A4' },
    faqs: [
      {
        q: { en: 'Is there a file limit?', ko: '파일 개수 제한이 있나요?' },
        a: {
          en: 'No artificial server limits—processing happens using your device memory.',
          ko: '서버 제한이 없으며 기기 메모리가 허용하는 범위에서 자유롭게 합칠 수 있습니다.',
        },
      },
    ],
  },
  {
    slug: 'heic-to-jpg/batch',
    category: 'pdf-heic',
    mode: 'heic-to-jpg',
    badge: { en: 'HEIC → JPG', ko: 'HEIC 일괄 변환' },
    title: {
      en: 'Batch HEIC to JPG Converter Offline (100% Local)',
      ko: 'HEIC JPG 일괄 변환 (서버 업로드 없음 · 무료)',
    },
    description: {
      en: 'Convert iPhone HEIC photos to standard JPG in batch directly inside your browser. Zero uploads, instant ZIP download.',
      ko: '아이폰 HEIC 사진을 브라우저에서 바로 JPG로 일괄 변환하세요. 서버 전송 없이 ZIP으로 한 번에 저장됩니다.',
    },
    h1: { en: 'Batch HEIC to JPG Converter', ko: 'HEIC → JPG 일괄 변환기' },
    subtitle: {
      en: 'Converts iPhone HEIC/HEIF photos to compatible JPG files 100% locally.',
      ko: '아이폰 HEIC/HEIF 사진을 호환성 높은 JPG로 서버 업로드 없이 변환합니다.',
    },
    defaults: { format: 'image/jpeg' },
    faqs: [
      {
        q: { en: 'Does it work with iPhone photos?', ko: '아이폰 사진도 바로 되나요?' },
        a: {
          en: 'Yes. Drop multiple .heic or .heif files and download them all as JPG or a single ZIP.',
          ko: '네. .heic/.heif 파일을 여러 장 올려도 순차 변환 후 ZIP으로 묶어 받을 수 있습니다.',
        },
      },
    ],
  },
  {
    slug: 'pdf-to-jpg/300dpi',
    category: 'pdf-heic',
    mode: 'pdf-to-jpg',
    badge: { en: 'PDF → JPG', ko: 'PDF 이미지 추출' },
    title: {
      en: 'PDF to JPG Converter High Resolution (100% Local)',
      ko: 'PDF 페이지별 고화질 JPG 추출 (서버 업로드 없음)',
    },
    description: {
      en: 'Extract every PDF page as a crisp high-resolution JPG image in your browser. Zero uploads, instant ZIP download.',
      ko: 'PDF 각 페이지를 선명한 JPG 이미지로 브라우저에서 바로 추출하세요. 민감한 문서도 안전합니다.',
    },
    h1: { en: 'PDF to High-Res JPG Extractor', ko: 'PDF 페이지별 고화질 JPG 추출' },
    subtitle: {
      en: 'Renders each PDF page locally in your browser and exports as JPG or ZIP.',
      ko: 'PDF의 모든 페이지를 로컬에서 렌더링해 고화질 JPG 또는 ZIP으로 저장합니다.',
    },
    defaults: { format: 'image/jpeg' },
    faqs: [
      {
        q: { en: 'Are confidential PDFs safe?', ko: '보안 문서 PDF도 안전한가요?' },
        a: {
          en: 'Yes. PDF rendering runs 100% inside your browser—nothing is ever sent to a server.',
          ko: '네. PDF 렌더링이 브라우저 내부에서만 실행되므로 문서가 외부로 유출되지 않습니다.',
        },
      },
    ],
  },
  {
    slug: 'sns-resize/youtube-thumbnail',
    category: 'sns',
    mode: 'resize',
    badge: { en: 'SNS & E-Commerce', ko: 'SNS · 쇼핑몰' },
    title: {
      en: 'YouTube Thumbnail Resizer 1280x720 (Under 2MB, Local)',
      ko: '유튜브 썸네일 1280x720 규격 변환 (2MB 이하)',
    },
    description: {
      en: 'Resize and compress any image to YouTube thumbnail specs (1280x720 px, under 2MB) in one click.',
      ko: '이미지를 유튜브 썸네일 권장 규격(1280×720px, 2MB 이하)으로 한 번에 맞춰줍니다.',
    },
    h1: { en: 'YouTube Thumbnail Resizer (1280×720)', ko: '유튜브 썸네일 규격 변환 (1280×720)' },
    subtitle: {
      en: 'Auto-crops to 16:9 (1280×720 px) and keeps file size under 2MB.',
      ko: '16:9 비율(1280×720px)로 자동 크롭하고 유튜브 업로드 제한(2MB) 이하로 맞춥니다.',
    },
    defaults: { width: 1280, height: 720, targetKb: 1900, format: 'image/jpeg', fit: 'cover' },
    faqs: [
      {
        q: { en: 'What is the official YouTube thumbnail size?', ko: '유튜브 썸네일 공식 권장 규격은?' },
        a: {
          en: '1280×720 pixels (16:9 aspect ratio) and under 2MB.',
          ko: '1280×720 픽셀(16:9 비율), 2MB 이하입니다.',
        },
      },
    ],
  },
  {
    slug: 'sns-resize/instagram-square',
    category: 'sns',
    mode: 'resize',
    badge: { en: 'SNS & E-Commerce', ko: 'SNS · 쇼핑몰' },
    title: {
      en: 'Instagram Square Photo Resizer 1080x1080 Online',
      ko: '인스타그램 정사각형 1080x1080 규격 변환',
    },
    description: {
      en: 'Resize photos to 1080x1080 px for Instagram posts directly in your browser. Zero uploads.',
      ko: '인스타그램 피드 정사각형 규격(1080×1080px)으로 브라우저에서 바로 변환하세요.',
    },
    h1: { en: 'Instagram Square Resizer (1080×1080)', ko: '인스타그램 정사각형 변환 (1080×1080)' },
    subtitle: {
      en: 'Clean 1:1 crop at 1080×1080 px for crisp Instagram uploads.',
      ko: '1:1 비율 1080×1080px로 깔끔하게 맞춰줍니다.',
    },
    defaults: { width: 1080, height: 1080, targetKb: 800, format: 'image/jpeg', fit: 'cover' },
    faqs: [
      {
        q: { en: 'Can I batch resize multiple post images?', ko: '여러 장을 한 번에 변환할 수 있나요?' },
        a: {
          en: 'Yes. Upload multiple photos and download them all in one ZIP file.',
          ko: '네. 여러 장을 올려 한 번에 변환하고 ZIP으로 받을 수 있습니다.',
        },
      },
    ],
  },
  {
    slug: 'sns-resize/smartstore-product',
    category: 'sns',
    mode: 'resize',
    badge: { en: 'SNS & E-Commerce', ko: 'SNS · 쇼핑몰' },
    title: {
      en: 'E-Commerce Product Image Resizer 1000x1000 (SmartStore / Shopify)',
      ko: '스마트스토어·쿠팡 대표이미지 1000x1000 규격 변환',
    },
    description: {
      en: 'Resize product photos to 1000x1000 px on a clean white background for SmartStore, Coupang, and Shopify.',
      ko: '스마트스토어·쿠팡·쇼피파이 대표이미지 권장 규격(1000×1000px, 흰 배경)으로 일괄 변환하세요.',
    },
    h1: { en: 'Product Image Resizer (1000×1000)', ko: '쇼핑몰 대표이미지 변환 (1000×1000)' },
    subtitle: {
      en: 'Fits products cleanly inside 1000×1000 px with white padding and fast web compression.',
      ko: '상품이 잘리지 않게 흰 배경 1000×1000px에 맞추고 웹 최적화 용량으로 압축합니다.',
    },
    defaults: { width: 1000, height: 1000, targetKb: 500, format: 'image/jpeg', fit: 'contain' },
    faqs: [
      {
        q: { en: 'Will my product be cropped?', ko: '상품 이미지가 잘리지 않나요?' },
        a: {
          en: 'No. It uses contain mode with white padding so the entire product stays visible.',
          ko: '아니요. 여백 맞춤(Contain) 모드로 상품 전체가 잘리지 않게 흰 배경에 배치됩니다.',
        },
      },
    ],
  },
];

export function getPreset(slug: string): ToolPreset | undefined {
  return TOOL_PRESETS.find((p) => p.slug === slug);
}
