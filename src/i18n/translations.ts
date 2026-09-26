import type { Lang } from './ui';

export interface LocalizedSeoMeta {
  title: string;
  description: string;
  keywords: string;
  ogLocale: string;
}

export interface LocalizedPresetInfo {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  features: string[];
  useCases: string[];
}

export const SEO_TRANSLATIONS: Record<Lang, LocalizedSeoMeta> = {
  en: {
    title: "Print Graph Paper Free · Printable Graph Paper PDF & Generator Online",
    description: "Print graph paper free online with exact 100% 1:1 scale. Generate custom printable graph paper PDF templates: 5mm metric, 1/4 inch quad, dot grid, isometric 3D, hex, & Cornell notes. Free instant vector PDF download.",
    keywords: "Print Graph Paper, print graph paper free, print graph paper pdf, how to print graph paper, free print graph paper, print graph paper online, Graph Paper Printer, Printable Graph Paper, printable graph paper pdf, graph paper template, 5mm graph paper, 1/4 inch grid, isometric graph paper, dot grid paper, hex grid, polar graph paper, cornell notes template, vector pdf graph paper",
    ogLocale: "en_US"
  },
  es: {
    title: "Imprimir Papel Milimetrado Gratis · Generador de Papel Cuadriculado PDF",
    description: "Imprime papel milimetrado y cuadriculado gratis online a escala física 100% 1:1 exacta. Genera plantillas PDF personalizadas: 5mm métrico, 1/4 pulgada, cuadrícula de puntos, isométrica 3D, hexagonal y notas Cornell. Descarga instantánea en vector PDF.",
    keywords: "imprimir papel milimetrado, papel milimetrado pdf, papel milimetrado para imprimir, descargar papel milimetrado, papel cuadriculado para imprimir, generador de papel milimetrado, papel milimetrado 5mm, papel punteado imprimir, papel isometrico pdf, imprimir cuadrícula gratis, plantilla papel cuadriculado",
    ogLocale: "es_ES"
  },
  ja: {
    title: "方眼紙 印刷 無料 · 方眼紙 PDF 作成・ダウンロード（1:1実寸出力）",
    description: "登録不要で方眼紙を無料作成＆印刷！正確な1:1実寸スケールで5mm方眼紙、ドット方眼、アイソメトリック（等角投影）、六角形ヘックス、コーネル式ノートなどのPDFを瞬時に作成・ダウンロードできます。",
    keywords: "方眼紙 印刷, 方眼紙 無料, 方眼紙 PDF, 方眼紙 印刷 無料, 5mm 方眼紙 印刷, ドット方眼紙 印刷, アイソメトリック 用紙 印刷, 方眼紙 作成, 方眼紙 テンプレート, 六角形 方眼紙, コーネル式ノート PDF",
    ogLocale: "ja_JP"
  },
  fr: {
    title: "Imprimer Papier Millimétré Gratuit · Générateur Papier Quadrillé PDF",
    description: "Imprimez du papier millimétré et quadrillé gratuit en ligne à l'échelle physique 1:1 exacte. Générez des modèles PDF personnalisés : 5mm métrique, quadrillage 5x5, points, 3D isométrique, hexagonal et notes Cornell. Téléchargement vectoriel instantané.",
    keywords: "imprimer papier millimetre, papier millimetre gratuit, papier millimetre pdf, papier quadrille a imprimer, feuille a petits carreaux pdf, generateur papier millimetre, papier millimetre 5mm, papier pointille pdf, papier isometrique a imprimer",
    ogLocale: "fr_FR"
  },
  de: {
    title: "Millimeterpapier Drucken Kostenlos · Kariertes Papier PDF Generator",
    description: "Millimeterpapier und kariertes Papier kostenlos online drucken im exakten 1:1 Maßstab. Erstelle individuelle PDF-Vorlagen: 5mm Millimeterpapier, kariert, Punktraster (Dot Grid), Isometrie 3D, Hexagon und Cornell-Notizen. Sofortiger Vektor-PDF Download.",
    keywords: "millimeterpapier drucken, millimeterpapier kostenlos, millimeterpapier pdf, kariertes papier drucken, millimeterpapier 5mm pdf, punktraster papier drucken, isometrisches papier pdf, karo papier vorlage drucken, millimeterpapier generator",
    ogLocale: "de_DE"
  },
  pt: {
    title: "Imprimir Papel Milimetrado Grátis · Gerador de Papel Quadriculado PDF",
    description: "Imprima papel milimetrado e quadriculado grátis online na escala física 1:1 exata. Crie modelos PDF personalizados: 5mm métrico, 1/4 polegada, papel pontilhado, isométrico 3D, hexagonal e notas Cornell. Download instantâneo de PDF vetorial.",
    keywords: "imprimir papel milimetrado, papel milimetrado pdf, papel milimetrado para imprimir gratis, folha quadriculada para imprimir, papel quadriculado pdf, gerador de papel milimetrado, papel milimetrado 5mm, papel pontilhado imprimir, papel isometrico pdf",
    ogLocale: "pt_PT"
  },
  ko: {
    title: "모눈종이 인쇄 무료 · 방안지 모눈종이 PDF 생성기 (1:1 실측 축척)",
    description: "정확한 1:1 실측 축척으로 모눈종이와 방안지를 온라인에서 무료로 인쇄하세요. 5mm 모눈종이, 도트 방안지, 등각 투영 3D 그리드, 육각형 헥스, 코넬식 노트 양식 PDF를 즉시 생성 및 다운로드할 수 있습니다.",
    keywords: "모눈종이 인쇄, 모눈종이 무료, 모눈종이 PDF, 방안지 인쇄, 5mm 모눈종이 출력, 도트 모눈종이 인쇄, 아이소메트릭 방안지, 모눈종이 만들기, 코넬노트 양식 PDF, 모눈종이 다운로드",
    ogLocale: "ko_KR"
  },
  it: {
    title: "Stampa Carta Millimetrata Gratis · Generatore Carta a Quadretti PDF",
    description: "Stampa carta millimetrata e a quadretti gratis online in scala fisica 1:1 esatta. Genera modelli PDF vettoriali personalizzati: 5mm metrica, 1/4 di pollice, carta a puntini, isometrica 3D, esagonale e appunti Cornell. Download immediato.",
    keywords: "stampa carta millimetrata, carta millimetrata pdf, carta millimetrata gratis da stampare, carta a quadretti da stampare, foglio a quadretti pdf, generatore carta millimetrata, carta millimetrata 5mm, carta a puntini pdf, carta isometrica da stampare",
    ogLocale: "it_IT"
  }
};

export const LOCALIZED_PRESETS: Record<string, Record<Lang, LocalizedPresetInfo>> = {
  '5mm-graph-paper': {
    en: {
      name: '5mm Metric Graph Paper',
      shortName: '5mm Metric',
      tagline: 'Standard 5mm engineering quadrille grid with 25mm major subdivision accents.',
      description: 'The global standard 5mm metric graph paper. Features fine 5mm square boxes with accentuated major grid lines every 5 squares (25mm / 2.5cm) for rapid mathematical calculations, scientific lab notes, and architectural drafting.',
      features: ['Exact 5.0 mm square box dimensions', 'Major subdivision accents every 5th line (2.5 cm)', 'Engineering green or classic blueprint line options', 'Standard 10mm print-safe margin'],
      useCases: ['High School & College Math', 'Engineering Lab Notebooks', 'Physics Data Plots', 'Technical Diagrams']
    },
    es: {
      name: 'Papel Milimetrado 5mm',
      shortName: '5mm Métrico',
      tagline: 'Cuadrícula estándar de 5mm con líneas principales acentuadas cada 25mm.',
      description: 'El estándar mundial de papel milimetrado de 5mm. Presenta cuadrículas precisas de 5mm con líneas principales cada 5 casillas (2,5 cm) para cálculos matemáticos rápidos, física y dibujo técnico.',
      features: ['Dimensiones exactas de 5,0 mm por casilla', 'Líneas principales cada 5 casillas (2,5 cm)', 'Opciones en verde técnico o azul plano', 'Margen estándar de 10mm'],
      useCases: ['Matemáticas de Secundaria y Universidad', 'Cuadernos de Laboratorio de Ingeniería', 'Gráficos de Física', 'Diagramas Técnicos']
    },
    ja: {
      name: '5mm方眼紙（ミリ方眼）',
      shortName: '5mm方眼',
      tagline: '25mmごとの太線アクセントが入った標準5mmエンジニアリング方眼紙。',
      description: '世界標準の5mmミリメートル方眼紙です。正確な5mmマス目に加え、5マス（25mm / 2.5cm）ごとに太線が入っており、計算、実験ノート、製図、スケッチに最適です。',
      features: ['正確な5.0mm正方形マス目寸法', '5マス（25mm）ごとの太線強調', '製図用グリーンやクラシックブルーのカラー選択', '標準10mm印刷セーフマージン'],
      useCases: ['高校・大学の数学・物理', '工学・実験ノート', 'データプロット', '技術図面・スケッチ']
    },
    fr: {
      name: 'Papier Millimétré 5mm',
      shortName: '5mm Métrique',
      tagline: 'Quadrillage standard 5mm avec lignes d\'accentuation tous les 25mm.',
      description: 'Le papier millimétré standard international 5mm. Comprend un quadrillage précis de 5mm avec des lignes majeures toutes les 5 cases (2,5 cm) pour calculs mathématiques, physique et dessin technique.',
      features: ['Dimensions exactes de 5,0 mm par case', 'Accents majeurs toutes les 5 lignes (2,5 cm)', 'Options vert d\'ingénieur ou bleu classique', 'Marge d\'impression standard de 10mm'],
      useCases: ['Mathématiques Collège & Lycée', 'Cahiers de Laboratoire', 'Graphiques de Physique', 'Dessin Technique']
    },
    de: {
      name: '5mm Millimeterpapier',
      shortName: '5mm Metrisch',
      tagline: 'Standard 5mm Ingenieur-Raster mit 25mm Hauptakzentlinien.',
      description: 'Das weltweite Standard-5mm-Millimeterpapier. Mit präzisen 5mm-Quadraten und hervorgehobenen Hauptlinien alle 5 Kästchen (25mm / 2,5cm) für mathematische Berechnungen, Laborberichte und technische Zeichnungen.',
      features: ['Exakte 5,0 mm Kästchenabmessungen', 'Hauptlinien alle 5 Kästchen (2,5 cm)', 'Ingenieur-Grün oder klassisches Blau', 'Standard 10mm Druckrand'],
      useCases: ['Schul- und Hochschulmathematik', 'Laborhefte & Ingenieurwesen', 'Physik-Diagramme', 'Technische Skizzen']
    },
    pt: {
      name: 'Papel Milimetrado 5mm',
      shortName: '5mm Métrico',
      tagline: 'Grade quadriculada padrão de 5mm com linhas principais a cada 25mm.',
      description: 'O papel milimetrado métrico padrão global de 5mm. Possui quadrados exatos de 5mm com linhas principais a cada 5 blocos (2,5 cm) para cálculos matemáticos, física e desenho técnico.',
      features: ['Dimensões exatas de 5,0 mm por quadrado', 'Linhas principais a cada 5 linhas (2,5 cm)', 'Cores verde engenharia e azul técnico', 'Margem de impressão padrão de 10mm'],
      useCases: ['Matemática Escolar e Universitária', 'Cadernos de Laboratório', 'Gráficos de Física', 'Diagramas Técnicos']
    },
    ko: {
      name: '5mm 표준 모눈종이',
      shortName: '5mm 모눈',
      tagline: '25mm 주요 강조선이 포함된 표준 5mm 엔지니어링 방안지.',
      description: '가장 널리 쓰이는 표준 5mm 메트릭 모눈종이입니다. 정확한 5mm 정사각형 격자와 5칸(25mm / 2.5cm)마다 굵은 강조선이 배치되어 수학 풀이, 실험 노트, 기술 도면에 최적입니다.',
      features: ['정확한 5.0mm 정사각 격자 치수', '5칸(25mm)마다 주요 눈금선 강조', '공학용 그린 및 블루프린트 색상 선택', '표준 10mm 인쇄 안전 여백'],
      useCases: ['중고등 및 대학교 수학·물리', '공학 실험 노트', '데이터 그래프 작성', '설계 스케치']
    },
    it: {
      name: 'Carta Millimetrata 5mm',
      shortName: '5mm Metrica',
      tagline: 'Griglia standard da 5mm con linee principali ogni 25mm.',
      description: 'La carta millimetrata standard globale da 5mm. Dotata di quadretti precisi da 5mm con linee principali accentuate ogni 5 caselle (2,5 cm) per calcoli matematici, fisica e disegno tecnico.',
      features: ['Dimensioni esatte dei quadretti di 5,0 mm', 'Accenti principali ogni 5 caselle (2,5 cm)', 'Colorazioni verde tecnico o ciano classico', 'Margine di sicurezza standard da 10mm'],
      useCases: ['Matematica per Scuole e Università', 'Quaderni di Laboratorio di Ingegneria', 'Grafici di Fisica', 'Schemi Tecnici']
    }
  },
  'quarter-inch-quad': {
    en: {
      name: '1/4" Inch Quad Paper',
      shortName: '1/4" Quad',
      tagline: 'Standard 4 squares per inch quadrille paper with 1-inch major accents.',
      description: 'Classic American 1/4 inch quad rule paper (4 squares per inch). Ideal for geometry, standard algebra plotting, floor plan sketches, and general note-taking with major line highlights every 4 squares (1 full inch).',
      features: ['Exact 0.25 inch (6.35 mm) square grid', 'Major 1-inch accent lines every 4th box', 'Classic drafting cyan line color', 'Optimized for US Letter and Legal formats'],
      useCases: ['Algebra & Geometry Class', 'Woodworking & DIY Plans', 'Home Floor Plans', 'Cross-Stitch Patterns']
    },
    es: {
      name: 'Papel Cuadriculado 1/4 de Pulgada',
      shortName: '1/4" Quad',
      tagline: 'Papel cuadriculado clásico de 4 cuadros por pulgada con líneas principales cada 1 pulgada.',
      description: 'Papel cuadriculado tradicional de 1/4 de pulgada (4 cuadros por pulgada). Ideal para geometría, álgebra, bocetos de planos y manualidades con marcas cada pulgada.',
      features: ['Cuadrícula exacta de 0,25 pulgadas (6,35 mm)', 'Líneas principales cada 4 cuadros (1 pulgada)', 'Color cian clásico de dibujo', 'Optimizado para formatos Carta y Oficio'],
      useCases: ['Clases de Álgebra y Geometría', 'Carpintería y Proyectos DIY', 'Planos de Casas', 'Patrones de Punto de Cruz']
    },
    ja: {
      name: '1/4インチ方眼紙（4マス/インチ）',
      shortName: '1/4" Quad',
      tagline: '1インチごとの太線が入ったアメリカ標準の1/4インチ方眼紙。',
      description: 'アメリカ等で定番の1/4インチ（約6.35mm）方眼紙です。4マス（1インチ）ごとに太線が配置され、木工DIY、間取り図、図形学習に便利です。',
      features: ['正確な0.25インチ（6.35mm）マス目', '4マス（1インチ）ごとの太線アクセント', 'クラシックな製図用シアンカラー', 'レター・A4サイズ最適化'],
      useCases: ['代数・幾何学の学習', 'DIY・木工図面作成', '住宅の間取りスケッチ', 'クロスステッチ図案']
    },
    fr: {
      name: 'Papier Quadrillé 1/4 Pouce',
      shortName: '1/4" Quad',
      tagline: 'Papier quadrillé classique 4 carreaux par pouce avec accents à 1 pouce.',
      description: 'Papier quadrillé traditionnel au quart de pouce (4 carreaux par pouce). Parfait pour la géométrie, l\'algèbre, les plans d\'architecture et les projets de bricolage.',
      features: ['Grille carrée exacte de 0,25 pouce (6,35 mm)', 'Lignes principales tous les 4 carreaux (1 pouce)', 'Couleur cyan classique', 'Optimisé pour formats Lettre et A4'],
      useCases: ['Algèbre & Géométrie', 'Plans de Menuiserie et Bricolage', 'Plans de Maison', 'Point de Croix']
    },
    de: {
      name: '1/4-Zoll Kariertes Papier',
      shortName: '1/4" Quad',
      tagline: 'Klassisches 4-Kästchen-pro-Zoll Papier mit 1-Zoll-Hauptlinien.',
      description: 'Traditionelles 1/4-Zoll-Rasterpapier (4 Kästchen pro Zoll). Ideal für Geometrie, Algebra, Baupläne und Heimwerker-Skizzen mit Akzenten bei jedem vollen Zoll.',
      features: ['Exaktes 0,25-Zoll-Gitter (6,35 mm)', 'Hauptlinien alle 4 Kästchen (1 Zoll)', 'Klassische Cyan-Zeichenfarbe', 'Optimiert für Letter und A4'],
      useCases: ['Algebra- & Geometrieunterricht', 'Holzarbeiten & DIY-Skizzen', 'Grundrisse', 'Kreuzstich-Muster']
    },
    pt: {
      name: 'Papel Quadriculado 1/4" de Polegada',
      shortName: '1/4" Quad',
      tagline: 'Papel quadriculado clássico de 4 quadrados por polegada com marcas a cada 1 polegada.',
      description: 'Papel quadriculado clássico de 1/4 de polegada (4 quadrados por polegada). Ideal para geometria, álgebra, plantas baixas e projetos DIY com destaque a cada polegada.',
      features: ['Grade quadrada exata de 0,25 pol (6,35 mm)', 'Linhas principais a cada 4 quadrados (1 pol)', 'Cor ciano clássica de desenho técnico', 'Otimizado para formatos Carta e A4'],
      useCases: ['Aulas de Álgebra e Geometria', 'Marcenaria e Projetos Faça Você Mesmo', 'Plantas Baixas', 'Bordado em Ponto Cruz']
    },
    ko: {
      name: '1/4인치 방안지 (쿼드 그리드)',
      shortName: '1/4" Quad',
      tagline: '1인치마다 굵은 선이 들어간 인치 표준 4칸/인치 방안지.',
      description: '인치 단위 국가에서 널리 사용되는 1/4인치(6.35mm) 방안지입니다. 4칸(1인치)마다 주요 강조선이 있어 목공 도면, 인테리어 평면도, 기하학 계산에 적합합니다.',
      features: ['정확한 0.25인치(6.35mm) 격자 치수', '4칸(1인치)마다 굵은 강조선', '클래식 청록 드래프팅 라인', 'Letter 및 A4 포맷 완벽 대응'],
      useCases: ['기하학 및 대수학 풀이', '목공 및 DIY 제작 도면', '실내 평면도 스케치', '십자수 도안']
    },
    it: {
      name: 'Carta a Quadretti da 1/4 di Pollice',
      shortName: '1/4" Quad',
      tagline: 'Classica carta a 4 quadretti per pollice con accenti ogni pollice.',
      description: 'Classica carta quadrettata da 1/4 di pollice (4 quadretti per pollice). Ideale per geometria, calcoli, planimetrie e progetti fai-da-te con evidenziazioni ogni pollice.',
      features: ['Griglia quadrata esatta da 0,25 pollici (6,35 mm)', 'Linee principali ogni 4 quadretti (1 pollice)', 'Colore ciano da disegno tecnico', 'Ottimizzato per formati Lettera e A4'],
      useCases: ['Lezioni di Algebra e Geometria', 'Falegnameria e Progetti Fai-da-te', 'Planimetrie della Casa', 'Schemi Punto Croce']
    }
  },
  'dot-grid-bullet-journal': {
    en: {
      name: '5mm Dot Grid Journal Paper',
      shortName: 'Dot Grid',
      tagline: 'Subtle 5mm dot matrix for bullet journaling, UI sketching, and calligraphy.',
      description: 'Clean, distraction-free 5mm dot grid paper. Offers structure without the visual noise of solid lines, making it the top choice for bullet journalers, hand lettering artists, UX/UI designers, and wireframe sketching.',
      features: ['5.0 mm dot pitch in horizontal and vertical directions', 'Precision 1.2pt dot diameter for minimal ink distraction', 'Soft slate gray color palette', 'Border-free or print-safe margin options'],
      useCases: ['Bullet Journaling (BuJo)', 'Wireframing & Web UI Design', 'Calligraphy & Hand Lettering', 'Creative Doodling']
    },
    es: {
      name: 'Papel de Puntos 5mm (Bullet Journal)',
      shortName: 'Puntos Dot Grid',
      tagline: 'Matriz sutil de puntos de 5mm para bullet journal, diseño UI y caligrafía.',
      description: 'Papel punteado de 5mm limpio y sin distracciones. Ofrece una guía geométrica perfecta sin la sobrecarga visual de las líneas sólidas, ideal para agendas, lettering y wireframing.',
      features: ['Paso de puntos exacto de 5,0 mm en ambas direcciones', 'Diámetro de punto preciso de 1,2pt', 'Paleta suave gris pizarra', 'Opciones con margen o sin bordes'],
      useCases: ['Bullet Journaling (BuJo)', 'Diseño de Interfaces UI/UX', 'Caligrafía y Lettering', 'Bocetos Creativos']
    },
    ja: {
      name: '5mmドット方眼紙（バレットジャーナル用紙）',
      shortName: 'ドット方眼',
      tagline: '手帳、バレットジャーナル、UIデザイン、レタリングのための5mmドットグリッド。',
      description: '罫線の圧迫感がない、クリーンな5mmピッチのドット方眼紙です。手帳術（バレットジャーナル）、UI/UXワイヤーフレーム作成、カリグラフィーに世界中で選ばれています。',
      features: ['縦横正確な5.0mmドット間隔', '目立ちすぎない精細な1.2ptドット径', '落ち着いたスレートグレー色', '余白あり・なしを選択可能'],
      useCases: ['バレットジャーナル（手帳・日記）', 'Web/アプリのUIワイヤーフレーム', 'レタリング・カリグラフィー練習', '自由なアイデアスケッチ']
    },
    fr: {
      name: 'Papier Pointillé 5mm (Bullet Journal)',
      shortName: 'Papier Pointé',
      tagline: 'Matrice de points 5mm subtile pour bullet journal, croquis UI et lettrage.',
      description: 'Papier à points 5mm épuré et sans distraction. Donne une structure invisible sans l\'encombrement visuel des lignes pleines, parfait pour le bullet journal et le design d\'interfaces.',
      features: ['Pas de points exact de 5,0 mm', 'Diamètre de point fin de 1,2pt', 'Teinte gris ardoise douce', 'Options avec ou sans marges'],
      useCases: ['Bullet Journaling (BuJo)', 'Wireframing & Design UI', 'Calligraphie & Lettrage', 'Croquis Artistiques']
    },
    de: {
      name: '5mm Punktraster Papier (Dot Grid)',
      shortName: 'Punktraster',
      tagline: 'Dezente 5mm Punktmatrix für Bullet Journaling, UI-Skizzen und Handlettering.',
      description: 'Klares, ablenkungsfreies 5mm-Punktrasterpapier. Bietet Orientierung ohne visuelle Überladung durch durchgezogene Linien – perfekt für Bullet Journals und UX-Wireframes.',
      features: ['5,0 mm Punktabstand in beide Richtungen', 'Präziser 1,2pt Punktdurchmesser', 'Dezentes Schiefergrau', 'Mit oder ohne Rand druckbar'],
      useCases: ['Bullet Journaling (BuJo)', 'UI/UX-Wireframing', 'Kalligrafie & Handlettering', 'Kreatives Skizzieren']
    },
    pt: {
      name: 'Papel Pontilhado 5mm (Bullet Journal)',
      shortName: 'Pontilhado',
      tagline: 'Matriz sutil de pontos de 5mm para bullet journal, design de UI e caligrafia.',
      description: 'Papel pontilhado de 5mm elegante e sem distrações visuais. Oferece orientação precisa sem a poluição de linhas sólidas, sendo ideal para bullet journal e wireframes.',
      features: ['Espaçamento exato de 5,0 mm entre pontos', 'Diâmetro de ponto delicado de 1,2pt', 'Tonalidade cinza grafite suave', 'Opção com ou sem margens'],
      useCases: ['Bullet Journaling (BuJo)', 'Wireframing e Design de Interfaces', 'Caligrafia e Hand Lettering', 'Desenho Livre']
    },
    ko: {
      name: '5mm 도트 방안지 (불렛저널 모눈)',
      shortName: '도트 방안지',
      tagline: '불렛저널 다이어리, UI 와이어프레임, 캘리그라피를 위한 5mm 도트 매트릭스.',
      description: '선이 시야를 가리지 않는 깔끔한 5mm 도트 방안지입니다. 실선보다 시각적 피로감이 적어 다이어리 작성(불렛저널), UI/UX 화면 설계, 캘리그라피 연습에 최적입니다.',
      features: ['상하좌우 정확한 5.0mm 점 간격', '시각적 방해를 줄인 1.2pt 초미세 점 크기', '차분한 슬레이트 그레이 컬러', '여백 포함 또는 풀페이지 인쇄 지원'],
      useCases: ['불렛저널 다이어리 (BuJo)', '웹/앱 UI 와이어프레임 설계', '캘리그라피 및 손글씨 연습', '아이디어 스케치']
    },
    it: {
      name: 'Carta a Puntini 5mm (Bullet Journal)',
      shortName: 'Carta a Puntini',
      tagline: 'Sottile matrice di puntini da 5mm per bullet journal, bozzetti UI e calligrafia.',
      description: 'Carta a puntini da 5mm pulita e minimale. Fornisce struttura senza l\'ingombro visivo delle linee piene, ideale per bullet journal, hand lettering e wireframe di siti web.',
      features: ['Passo esatto di 5,0 mm tra i puntini', 'Diametro preciso di 1,2pt', 'Elegante tonalità grigio ardesia', 'Opzioni con margine o a pagina piena'],
      useCases: ['Bullet Journaling (BuJo)', 'Design di Interfacce UI/UX', 'Calligrafia e Hand Lettering', 'Schizzi e Bozzetti']
    }
  },
  'isometric-3d-grid': {
    en: {
      name: 'Isometric 3D Drafting Paper',
      shortName: 'Isometric 3D',
      tagline: '30° / 60° equilateral triangular grid for 3D projections and architectural sketching.',
      description: 'Specialized 3D drafting graph paper featuring a 60-degree triangular grid. Perfect for creating 3D isometric projections, piping/mechanical schematics, architectural mockups, and voxel art.',
      features: ['True 30° / 60° / 90° equilateral isometric triangles', 'Adjustable 5mm or fractional inch spacing', 'Balanced line weight for effortless 3D rendering', 'Printable in both Portrait and Landscape'],
      useCases: ['Isometric Architectural Drawings', 'Mechanical & Piping Drafting', '3D Game Level Design', 'Voxel & Geometric Art']
    },
    es: {
      name: 'Papel Isométrico 3D de Dibujo Técnico',
      shortName: 'Isométrico 3D',
      tagline: 'Cuadrícula triangular equilátera de 30°/60° para proyecciones 3D y dibujo arquitectónico.',
      description: 'Papel especializado para dibujo técnico tridimensional con triángulos equiláteros de 60 grados. Perfecto para proyecciones isométricas, tuberías, maquetas arquitectónicas y arte voxel.',
      features: ['Triángulos isométricos exactos de 30° / 60°', 'Espaciado configurable en mm o pulgadas', 'Grosor de línea calibrado para dibujo 3D', 'Imprimible en vertical u horizontal'],
      useCases: ['Planos Isométricos de Arquitectura', 'Tuberías y Esquemas Mecánicos', 'Diseño de Niveles de Videojuegos 3D', 'Arte Voxel y Geométrico']
    },
    ja: {
      name: 'アイソメトリック用紙（等角投影 3D方眼紙）',
      shortName: 'アイソメトリック',
      tagline: '立体図面・建築スケッチのための30°/60°正三角形グリッド用紙。',
      description: '3次元立体を正確に描写するための等角投影（アイソメトリック）方眼紙です。正三角形グリッドにより、配管図、建築パース、3Dゲームマップ、ボクセルアートの作図が容易に行えます。',
      features: ['正確な30°/60°等角正三角形グリッド', 'ミリ・インチ単位での自由なグリッド間隔調整', '3D描画が引き立つ最適化された線幅', '縦向き・横向き両対応'],
      useCases: ['アイソメトリック建築パース', '機械・配管設備の立体図面', '3Dゲームのレベルデザイン', 'ボクセル・立体幾何学アート']
    },
    fr: {
      name: 'Papier Isométrique 3D',
      shortName: 'Isométrique 3D',
      tagline: 'Grille triangulaire équilatérale 30°/60° pour projections 3D et croquis.',
      description: 'Papier millimétré isométrique spécialisé pour le dessin en 3 dimensions. Parfait pour les perspectives axonométriques, la tuyauterie industrielle, l\'architecture et l\'art voxel.',
      features: ['Véritables triangles équilatéraux 30° / 60°', 'Espacement ajustable en mm ou pouces', 'Épaisseur de trait idéale pour le rendu 3D', 'Imprimable en portrait ou paysage'],
      useCases: ['Dessin d\'Architecture Isométrique', 'Schémas Mécaniques & Tuyauterie', 'Level Design de Jeux 3D', 'Art Géométrique et Voxel']
    },
    de: {
      name: 'Isometrisches 3D-Zeichenpapier',
      shortName: 'Isometrie 3D',
      tagline: '30° / 60° Dreiecksraster für 3D-Projektionen und Architektur-Skizzen.',
      description: 'Spezialisiertes 3D-Millimeterpapier mit 60-Grad-Dreiecksraster. Ideal für isometrische Projektionen, Rohrleitungspläne, mechanische Skizzen und Voxel-Art.',
      features: ['Echte 30° / 60° gleichseitige Dreiecke', 'Anpassbarer Abstand in mm oder Zoll', 'Ausgewogene Linienstärke für 3D-Skizzen', 'Druckbar im Hoch- und Querformat'],
      useCases: ['Isometrische Architekturzeichnungen', 'Maschinenbau & Rohrleitungspläne', '3D-Spieleentwicklung', 'Geometrische & Voxel-Kunst']
    },
    pt: {
      name: 'Papel Isométrico 3D de Desenho',
      shortName: 'Isométrico 3D',
      tagline: 'Grade triangular equilátera de 30°/60° para projeções 3D e esboços.',
      description: 'Papel gráfico especializado para desenho técnico em três dimensões. Excelente para projeções isométricas, tubulações industriais, modelos arquitetônicos e arte voxel.',
      features: ['Triângulos isométricos reais de 30° / 60°', 'Espaçamento ajustável em mm ou polegadas', 'Espessura de linha otimizada para desenho 3D', 'Imprimível em orientação Retrato e Paisagem'],
      useCases: ['Desenho Arquitetônico Isométrico', 'Projetos Mecânicos e Hidráulicos', 'Level Design de Jogos 3D', 'Arte Voxel e Geométrica']
    },
    ko: {
      name: '등각 투영 3D 방안지 (아이소메트릭 그리드)',
      shortName: '아이소메트릭 3D',
      tagline: '3D 입체 투시도 및 건축 스케치를 위한 30°/60° 정삼각형 방안지.',
      description: '3차원 입체 형상을 왜곡 없이 정확하게 그릴 수 있는 60도 정삼각형 그리드 용지입니다. 배관도, 건축 스케치, 3D 게임 맵 디자인, 복셀 아트 제작에 필수적입니다.',
      features: ['정확한 30°/60° 정삼각형 등각 투영 격자', '밀리미터 및 인치 단위 간격 조절 지원', '입체 스케치를 돋보이게 하는 정밀 선 굵기', '세로 및 가로 인쇄 완벽 지원'],
      useCases: ['아이소메트릭 건축 투시도', '기계 및 배관 입체 도면', '3D 게임 맵 레벨 디자인', '복셀 및 입체 기하학 아트']
    },
    it: {
      name: 'Carta Isometrica 3D per Disegno Tecnico',
      shortName: 'Isometrica 3D',
      tagline: 'Griglia a triangoli equilateri 30°/60° per proiezioni 3D e architettura.',
      description: 'Carta millimetrata tridimensionale speciale con reticolo di triangoli a 60 gradi. Ideale per proiezioni assonometriche isometriche, schemi di tubazioni, architettura e pixel/voxel art.',
      features: ['Veri triangoli isometrici 30° / 60°', 'Spaziatura regolabile in mm o pollici', 'Spessore linea calibrato per rendering 3D', 'Stampabile sia in Verticale che in Orizzontale'],
      useCases: ['Disegni Architettonici Isometrici', 'Schemi Meccanici e Idraulici', 'Level Design per Videogiochi 3D', 'Arte Geometrica e Voxel']
    }
  },
  'hexagonal-gaming-grid': {
    en: {
      name: 'Hexagonal Grid Paper',
      shortName: 'Hex Grid',
      tagline: 'Regular hexagon tessellation for tabletop RPGs, D&D battlemaps, and organic chemistry.',
      description: 'Multi-purpose regular hexagonal graph paper. Highly sought after by tabletop RPG game masters (Dungeons & Dragons, Warhammer, BattleTech) for terrain maps, as well as organic chemistry students drawing benzene rings and carbon chains.',
      features: ['Uniform regular hexagon tessellation', 'Pointy-top and flat-top orientation support', 'Scalable from fine 6mm chemistry hexes to 1-inch battlemap hexes', 'Crisp high-contrast vector lines'],
      useCases: ['D&D & Tabletop RPG Battlemaps', 'Worldbuilding & Hex Crawls', 'Organic Chemistry Benzene Rings', 'Quilting & Mosaic Design']
    },
    es: {
      name: 'Papel Hexagonal (Mapas de Rol y Química)',
      shortName: 'Hexagonal',
      tagline: 'Teselado de hexágonos regulares para juegos de rol, mapas D&D y química orgánica.',
      description: 'Papel con cuadrícula hexagonal regular. Muy utilizado por directores de rol (Dungeons & Dragons, Warhammer) para mapas de combate y por estudiantes de química orgánica para dibujar anillos de benceno.',
      features: ['Teselado uniforme de hexágonos regulares', 'Orientación de vértice superior o lado superior', 'Escalable desde 6mm (química) hasta 1 pulgada (mapas de rol)', 'Líneas vectoriales de alto contraste'],
      useCases: ['Mapas de Combate D&D y Rol', 'Construcción de Mundos (Hex Crawl)', 'Química Orgánica (Anillos de Benceno)', 'Diseño de Mosaicos y Patchwork']
    },
    ja: {
      name: '六角形方眼紙（ヘックスグリッド・TRPGマップ用紙）',
      shortName: 'ヘックスグリッド',
      tagline: 'TRPGバトルマップ、世界地図作成、有機化学のベンゼン環描画用正六角形グリッド。',
      description: '正六角形のタイルが隙間なく並んだヘックス方眼紙です。D&Dやウォーハンマー等のTRPGダンジョンマップ作成、ボードゲーム設計、有機化学のベンゼン環構造式の描写に最適です。',
      features: ['均一な正六角形タイリング', '頂点上（縦）または辺上（横）の向き切り替え', '化学用6mmからTRPG用1インチまで自由にサイズ変更', '高コントラストなシャープ印刷'],
      useCases: ['TRPG・D&Dの戦闘バトルマップ', 'ヘクスクロール世界地図の作製', '有機化学のベンゼン環・炭素骨格', 'キルト・モザイクパターンの設計']
    },
    fr: {
      name: 'Papier Hexagonal (Jeux de Rôle & Chimie)',
      shortName: 'Grille Hex',
      tagline: 'Pavage d\'hexagones réguliers pour JdR, battlemaps D&D et chimie organique.',
      description: 'Papier millimétré à maillage hexagonal régulier. Très apprécié des maîtres de jeu de rôle (Donjons & Dragons, Warhammer) pour les cartes tactiques, et des étudiants en chimie pour les cycles aromatiques.',
      features: ['Pavage hexagonal régulier et uniforme', 'Orientation pointe en haut ou bord plat en haut', 'Échelle réglable de 6mm (chimie) à 1 pouce (JdR)', 'Tracés vectoriels précis et nets'],
      useCases: ['Battlemaps pour Jeux de Rôle (D&D)', 'Cartographie & Hex Crawl', 'Chimie Organique (Molécules Aromatiques)', 'Patchwork et Mosaïques']
    },
    de: {
      name: 'Sechseckiges Rasterpapier (Hex-Grid)',
      shortName: 'Hex-Raster',
      tagline: 'Regelmäßiges Sechseck-Muster für Tabletop-RPGs, D&D Battlemaps und organische Chemie.',
      description: 'Vielseitiges sechseckiges Millimeterpapier. Unverzichtbar für Spielleiter von Tabletop-Rollenspielen (D&D, Warhammer) für Geländekarten sowie für Chemiestudenten zum Zeichnen von Benzolringen.',
      features: ['Gleichmäßiges regelmäßiges Sechseckmuster', 'Spitze oben oder flache Kante oben wählbar', 'Skalierbar von 6mm (Chemie) bis 1 Zoll (Battlemaps)', 'Gestochen scharfe Vektorlinien'],
      useCases: ['D&D & Tabletop Battlemaps', 'Worldbuilding & Hex-Crawl-Karten', 'Organische Chemie (Benzolringe)', 'Patchwork & Mosaikmuster']
    },
    pt: {
      name: 'Papel Hexagonal (RPG e Química)',
      shortName: 'Grade Hex',
      tagline: 'Malha de hexágonos regulares para mapas de RPG, D&D e química orgânica.',
      description: 'Papel com grade hexagonal regular de alta precisão. Excelente para mestres de RPG (Dungeons & Dragons, Warhammer) criarem mapas de batalha táticos e para estudantes de química desenharem anéis de benzeno.',
      features: ['Tesselação uniforme de hexágonos regulares', 'Orientação com vértice ou lado no topo', 'Escala ajustável de 6mm (química) a 1 polegada (RPG)', 'Linhas vetoriais de alto contraste'],
      useCases: ['Mapas de Batalha de RPG e D&D', 'Criação de Mundos e Hex Crawl', 'Química Orgânica (Anéis Aromáticos)', 'Mosaicos e Patchwork']
    },
    ko: {
      name: '육각형 방안지 (헥스 그리드 / TRPG 맵 용지)',
      shortName: '헥스 그리드',
      tagline: 'TRPG 배틀맵, 유기화학 벤젠고리, 보드게임 설계를 위한 정육각형 격자 방안지.',
      description: '정육각형 타일이 빈틈없이 이어지는 헥스 방안지입니다. TRPG(D&D, 워해머) 마스터들의 지형 맵 및 전투 맵 제작과 유기화학 전공자들의 벤젠 고리 및 화학 구조식 그리기에 널리 활용됩니다.',
      features: ['균일한 정육각형 타일 구조', '뾰족한 위쪽(세로) 또는 평평한 위쪽(가로) 방향 전환', '화학용 6mm부터 TRPG용 1인치까지 자유로운 크기 조절', '선명한 고대비 벡터 인쇄 출력'],
      useCases: ['TRPG 및 D&D 전투 배틀맵 제작', '헥스 크롤 월드빌딩 지도', '유기화학 벤젠고리 및 분자 구조식', '패치워크 및 모자이크 패턴 설계']
    },
    it: {
      name: 'Carta Esagonale (Mappe RPG e Chimica)',
      shortName: 'Griglia Hex',
      tagline: 'Tassellatura di esagoni regolari per giochi di ruolo, mappe D&D e chimica organica.',
      description: 'Carta a griglia esagonale regolare ad alta precisione. Utilizzata dai Game Master di giochi di ruolo (Dungeons & Dragons, Warhammer) per mappe tattiche e dagli studenti di chimica per gli anelli benzenici.',
      features: ['Tassellatura uniforme con esagoni perfetti', 'Orientamento con vertice o lato orizzontale in alto', 'Scalabile da 6mm (chimica) a 1 pollice (D&D)', 'Linee vettoriali nitide ad alto contrasto'],
      useCases: ['Battlemap per D&D e Giochi di Ruolo', 'Creazione Mappe e Hex Crawl', 'Chimica Organica (Anelli di Benzene)', 'Disegno di Mosaici e Patchwork']
    }
  },
  'cornell-notes-grid': {
    en: {
      name: 'Cornell Note-Taking Grid Paper',
      shortName: 'Cornell Notes',
      tagline: 'Systematic note-taking layout with Cue column, Notes grid, and Summary zone.',
      description: 'The proven Cornell Note-Taking method printed onto custom graph paper. Divides the page into a 2.5-inch left recall/cue column, a wide grid notes body, and a dedicated 2-inch bottom summary box for active study and retention.',
      features: ['Standardized Cornell layout with bold section dividers', 'Inner 5mm quad grid for equations, diagrams, and bullet notes', 'Top metadata header for course name, date, and page number', 'Maximizes study efficiency and active recall'],
      useCases: ['University Lectures & Seminars', 'Medical & STEM Study Notes', 'Meeting Minutes & Action Items', 'Exam Preparation']
    },
    es: {
      name: 'Plantilla de Notas Cornell Cuadriculada',
      shortName: 'Notas Cornell',
      tagline: 'Diseño sistemático de toma de notas con columna de claves, cuerpo cuadriculado y resumen.',
      description: 'El eficaz método de notas Cornell combinado con cuadrícula milimetrada. Divide la hoja en columna de claves a la izquierda, área de notas con cuadrícula de 5mm y bloque de resumen inferior.',
      features: ['Estructura Cornell estandarizada con divisores claros', 'Cuadrícula interior de 5mm para fórmulas y diagramas', 'Encabezado superior para asignatura, fecha y tema', 'Optimizado para estudio activo y memorización'],
      useCases: ['Clases Universitarias y Conferencias', 'Apuntes de Medicina y Ciencias', 'Actas de Reuniones', 'Preparación de Exámenes']
    },
    ja: {
      name: 'コーネル式ノート用紙（方眼タイプ）',
      shortName: 'コーネルノート',
      tagline: '重要語句（キュー列）、ノート方眼枠、要約欄を備えた高効率ノートシステム。',
      description: '世界的ノート術「コーネル式」と5mm方眼を融合した学習用シートです。左側のキーワード欄、中央の方眼ノート欄、下部のまとめ（要約）欄により、記憶定着と復習効率を最大化します。',
      features: ['標準化されたコーネル式3分割レイアウト', '数式や図を描きやすい5mm方眼グリッド', '科目名・日付・ページ番号を記入できる上部ヘッダー', 'アクティブリコールと試験対策に最適'],
      useCases: ['大学の講義・ゼミのノート', '資格試験・医学・理系学習', 'ビジネス会議の議事録', '読書記録・要約']
    },
    fr: {
      name: 'Feuille de Notes Cornell Quadrillée',
      shortName: 'Notes Cornell',
      tagline: 'Méthode de prise de notes structurée avec colonne indices, grille et zone résumé.',
      description: 'La célèbre méthode de prise de notes Cornell intégrée sur papier quadrillé. Divise la page en colonne de rappel à gauche, corps de notes quadrillé 5mm et zone de résumé en bas.',
      features: ['Structure Cornell normalisée avec séparateurs nets', 'Grille intérieure 5mm pour formules et schémas', 'En-tête pour matière, date et numéro de page', 'Maximise la mémorisation et les révisions'],
      useCases: ['Cours Universitaires & Conférences', 'Notes de Médecine & Sciences', 'Comptes-Rendus de Réunions', 'Préparation aux Examens']
    },
    de: {
      name: 'Cornell-Notizpapier mit Raster',
      shortName: 'Cornell-Notizen',
      tagline: 'Strukturiertes Notizsystem mit Stichwortspalte, Notizenraster und Zusammenfassung.',
      description: 'Die bewährte Cornell-Notizmethode kombiniert mit präzisem 5mm-Kariertraster. Unterteilt die Seite in linke Stichwortspalte, Notizenbereich und unteres Zusammenfassungsfeld.',
      features: ['Standardisiertes Cornell-Layout mit klaren Trennlinien', '5mm Raster für Formeln, Skizzen und Stichpunkte', 'Kopfzeile für Fach, Datum und Seitennummer', 'Fördert aktives Lernen und Wiederholen'],
      useCases: ['Vorlesungen & Seminare', 'Medizin- & MINT-Studium', 'Meeting-Protokolle', 'Prüfungsvorbereitung']
    },
    pt: {
      name: 'Folha de Notas Cornell Quadriculada',
      shortName: 'Notas Cornell',
      tagline: 'Layout sistemático com coluna de tópicos, grade de anotações e área de resumo.',
      description: 'O método comprovado de Anotações Cornell combinado com papel quadriculado de 5mm. Divide a folha em coluna de palavras-chave, área de notas quadriculada e caixa de resumo inferior.',
      features: ['Layout Cornell padronizado com divisores nítidos', 'Grade interna de 5mm para equações e diagramas', 'Cabeçalho para matéria, data e número de página', 'Maximiza a retenção de conteúdo e estudo ativo'],
      useCases: ['Aulas Universitárias e Cursos', 'Anotações de Medicina e Engenharia', 'Atas de Reunião', 'Revisão para Provas e Concursos']
    },
    ko: {
      name: '코넬식 필기 노트 양식 (모눈 그리드)',
      shortName: '코넬 노트',
      tagline: '핵심 키워드 칸, 모눈 필기 영역, 요약 정리 공간이 나뉜 체계적인 학습 노트.',
      description: '전 세계적으로 검증된 코넬 노트 필기법과 5mm 방안지를 결합한 양식입니다. 좌측 핵심어 열, 중앙 5mm 모눈 본문, 하단 3줄 요약란으로 구성되어 시험 복습 및 암기 효율을 극대화합니다.',
      features: ['표준 코넬 3분할 구조와 뚜렷한 구분선', '수식과 도표 작성이 쉬운 5mm 모눈 배경', '과목명, 날짜, 페이지를 기록하는 상단 헤더', '능동적 인출 학습 및 시험 대비 최적화'],
      useCases: ['대학교 강의 및 세미나 필기', '의학 및 이공계 전공 공부', '비즈니스 회의록 및 액션 아이템 정리', '자격증 시험 준비']
    },
    it: {
      name: 'Modello Appunti Cornell Quadrettato',
      shortName: 'Note Cornell',
      tagline: 'Layout strutturato con colonna parole chiave, griglia appunti e area riassunto.',
      description: 'Il celebre metodo Cornell applicato alla carta millimetrata da 5mm. Suddivide il foglio in colonna di richiamo a sinistra, corpo quadrettato per formule e schemi, e riquadro di sintesi in basso.',
      features: ['Layout Cornell standard con separatori netti', 'Griglia interna da 5mm per equazioni e grafici', 'Intestazione superiore per materia e data', 'Massimizza la memorizzazione e il ripasso attivo'],
      useCases: ['Lezioni Universitarie e Corsi', 'Appunti di Medicina e Ingegneria', 'Verbali di Riunione', 'Preparazione agli Esami']
    }
  },
  'polar-coordinate-paper': {
    en: {
      name: 'Polar Coordinate Graph Paper',
      shortName: 'Polar Radar',
      tagline: 'Concentric radial circles and angular ray divisions for trigonometry and navigation.',
      description: 'Circular polar coordinate system paper. Features concentric radial circles measured from a central origin with angular degree ray divisions (15° intervals) for plotting circular functions, polar equations, antenna radiation patterns, and radar coordinates.',
      features: ['Concentric circles with highlighted 5th ring accents', 'Radial angle lines every 15 degrees with 90° major crosshairs', 'Centered layout with high precision origin marker', 'Clean radar blue line tone'],
      useCases: ['Trigonometry & Polar Equations', 'Antenna Radiation Patterns', 'Audio Microphone Polar Plots', 'Navigation & Radar Mapping']
    },
    es: {
      name: 'Papel de Coordenadas Polares',
      shortName: 'Polares Radar',
      tagline: 'Círculos concéntricos y rayos angulares para trigonometría, física y navegación.',
      description: 'Papel de sistema de coordenadas polares circulares. Con círculos concéntricos y divisiones angulares cada 15 grados para graficar ecuaciones polares, diagramas de radiación de antenas y radar.',
      features: ['Círculos concéntricos con resaltado cada 5 anillos', 'Rayos radiales cada 15° con cruz central a 90°', 'Diseño centrado con origen de alta precisión', 'Tono azul radar técnico'],
      useCases: ['Trigonometría y Ecuaciones Polares', 'Diagramas de Radiación de Antenas', 'Patrones Polares de Micrófonos', 'Navegación y Mapeo Radar']
    },
    ja: {
      name: '極座標方眼紙（円形レーダー用紙）',
      shortName: '極座標方眼',
      tagline: '三角関数、アンテナ指向性、音響測定のための同心円＆角度放射線グリッド。',
      description: '中心点からの距離と角度で位置を表す極座標方眼紙です。同心円と15度刻みの放射角度線により、三角関数、極方程式、アンテナの放射パターン、マイクの指向性測定図を正確に描けます。',
      features: ['5周ごとの太線強調が入った同心円', '15度ごとの放射線と90度十字線', '高精度な中心原点マーカー', '見やすいレーダーブルー配色'],
      useCases: ['三角関数・極方程式のグラフ化', 'アンテナ放射パターン測定', 'マイク指向特性プロット', '航法・レーダー座標設計']
    },
    fr: {
      name: 'Papier Coordonnées Polaires',
      shortName: 'Polaires Radar',
      tagline: 'Cercles concentriques et rayons angulaires pour la trigonométrie et la physique.',
      description: 'Papier graphique circulaire en coordonnées polaires. Comprend des cercles concentriques et des divisions de 15° pour tracer des équations polaires, diagrammes d\'antennes et signaux radar.',
      features: ['Cercles concentriques avec accentuation tous les 5 anneaux', 'Rayons tous les 15° avec réticule à 90°', 'Centre d\'origine haute précision', 'Teinte bleue radar haute visibilité'],
      useCases: ['Trigonométrie & Équations Polaires', 'Diagrammes de Rayonnement d\'Antennes', 'Directivité des Microphones', 'Navigation & Systèmes Radar']
    },
    de: {
      name: 'Polarkoordinatenpapier',
      shortName: 'Polar-Radar',
      tagline: 'Konzentrische Kreise und Winkelstrahlen für Trigonometrie und Navigation.',
      description: 'Zirkulares Polarkoordinaten-Papier mit konzentrischen Kreisen und 15°-Winkelstrahlen. Perfekt für trigonometrische Kurven, Antennendiagramme und Radarkoordinaten.',
      features: ['Konzentrische Kreise mit Akzent jedem 5. Ring', 'Winkelstrahlen alle 15° mit 90°-Hauptachsen', 'Präziser Koordinatenursprung im Zentrum', 'Technisches Radar-Blau'],
      useCases: ['Trigonometrie & Polargleichungen', 'Antennen-Richtcharakteristiken', 'Mikrofon-Richtdiagramme', 'Navigation & Funkpeilung']
    },
    pt: {
      name: 'Papel de Coordenadas Polares',
      shortName: 'Polares Radar',
      tagline: 'Círculos concêntricos e raios angulares para trigonometria e navegação.',
      description: 'Papel circular com sistema de coordenadas polares. Possui círculos concêntricos com divisões a cada 15 graus para plotar equações polares, diagramas de radiação e mapas de radar.',
      features: ['Círculos concêntricos com destaque a cada 5 anéis', 'Linhas de ângulo a cada 15° e eixos a 90°', 'Centro de origem de alta precisão', 'Cor azul radar técnico'],
      useCases: ['Trigonometria e Equações Polares', 'Diagramas de Radiação de Antenas', 'Padrões Polares de Microfones', 'Navegação e Radar']
    },
    ko: {
      name: '극좌표 원형 방안지 (레이더 그리드)',
      shortName: '극좌표 방안지',
      tagline: '삼각함수, 전파 지향성, 음향 측정을 위한 동심원 및 15° 각도 방사선 방안지.',
      description: '원점 중심의 동심원과 각도 방사선으로 구성된 극좌표 방안지입니다. 15도 간격의 각도선과 5단계 굵은 원을 통해 극방정식 그래프, 안테나 방사 패턴, 레이더 좌표 작도에 사용됩니다.',
      features: ['5번째 링마다 강조된 동심원', '15도 간격 방사선 및 90도 주축 십자선', '정밀 중심 원점 마커', '시인성 높은 레이더 블루 색상'],
      useCases: ['삼각함수 및 극방정식 그래프 작도', '안테나 전파 방사 패턴', '마이크 음향 지향 특성 곡선', '항해 및 레이더 좌표 도면']
    },
    it: {
      name: 'Carta a Coordinate Polari',
      shortName: 'Coordinate Polari',
      tagline: 'Cerchi concentrici e raggi angolari per trigonometria e navigazione.',
      description: 'Carta millimetrata circolare in coordinate polari. Presenta cerchi concentrici e divisioni a 15 gradi per tracciare equazioni polari, diagrammi d\'antenna e mappe radar.',
      features: ['Cerchi concentrici con evidenziazione ogni 5 anelli', 'Raggi angolari ogni 15° con croce a 90°', 'Origine centrale ad altissima precisione', 'Elegante colore blu radar'],
      useCases: ['Trigonometria ed Equazioni Polari', 'Diagrammi di Radiazione per Antenne', 'Diagrammi Polari per Microfoni', 'Navigazione e Radar']
    }
  },
  'logarithmic-graph-paper': {
    en: {
      name: 'Logarithmic Graph Paper',
      shortName: 'Semi-Log',
      tagline: 'Logarithmic decade scales for exponential data, frequency response, and Bode plots.',
      description: 'Scientific logarithmic graph paper for plotting exponential relationships, frequency response curves, and wide-range experimental data. Supports 1-5 decade cycles in Semi-Log (linear Y, log X) or Log-Log configurations.',
      features: ['Multi-decade logarithmic subdivision scale', 'Semi-Log and Log-Log dual plotting support', 'Major decade separator lines with fine sub-rulers', 'Indispensable for electrical engineering and acoustics'],
      useCases: ['Audio Frequency Response Plots', 'Electrical Circuit Bode Plots', 'Exponential Growth & Decay Curves', 'Acoustic Sound Pressure Analysis']
    },
    es: {
      name: 'Papel Logarítmico y Semilogarítmico',
      shortName: 'Semi-Log',
      tagline: 'Escalas logarítmicas por décadas para datos exponenciales, respuesta en frecuencia y diagramas de Bode.',
      description: 'Papel gráfico científico para representar relaciones exponenciales y respuestas en frecuencia. Admite de 1 a 5 décadas en modo Semilogarítmico o Doble Logarítmico.',
      features: ['Escala logarítmica multidecadal', 'Soporte semilogarítmico y doble logarítmico', 'Líneas principales de cambio de década', 'Indispensable en ingeniería eléctrica y acústica'],
      useCases: ['Respuesta en Frecuencia de Audio', 'Diagramas de Bode en Circuitos', 'Curvas de Crecimiento Exponencial', 'Análisis de Presión Sonora']
    },
    ja: {
      name: '対数方眼紙（片対数・両対数用紙）',
      shortName: '対数方眼',
      tagline: '指数関数、周波数特性、ボード線図のための1〜5デケード対数スケール方眼紙。',
      description: '指数関数的な変化や広範囲のデータを視覚化する対数方眼紙です。片対数（セミログ）および両対数（ログログ）に対応し、電気回路のボード線図や音響周波数測定に不可欠です。',
      features: ['1〜5周期（デケード）のマルチ対数スケール', '片対数（Y軸対数/X軸対数）と両対数の切り替え', 'デケード境界の太線強調', '電子工学・音響工学に最適'],
      useCases: ['音響機器の周波数特性プロット', '電子回路のボード線図（Bode Plot）', '指数関数的増殖・減衰曲線', '音圧レベル・振動測定']
    },
    fr: {
      name: 'Papier Logarithmique & Semi-Log',
      shortName: 'Semi-Log',
      tagline: 'Échelles logarithmiques par décades pour diagrammes de Bode et courbes exponentielles.',
      description: 'Papier millimétré scientifique pour tracer des données exponentielles et des courbes de réponse en fréquence. Supporte 1 à 5 décades en semi-log ou log-log.',
      features: ['Échelle logarithmique multi-décades', 'Configuration semi-log et log-log', 'Séparateurs de décades renforcés', 'Indispensable pour l\'électrotechnique et l\'acoustique'],
      useCases: ['Courbes de Réponse en Fréquence Audio', 'Diagrammes de Bode en Électronique', 'Courbes de Croissance Exponentielle', 'Analyses Acoustiques']
    },
    de: {
      name: 'Logarithmisches Papier (Halb- & Doppellogarithmisch)',
      shortName: 'Halb-Log',
      tagline: 'Logarithmische Dekaden für Exponentialdaten, Frequenzgänge und Bode-Diagramme.',
      description: 'Wissenschaftliches Logarithmenpapier zur Darstellung exponentieller Zusammenhänge. Unterstützt 1-5 Dekaden im Halb- oder Doppellogarithmus.',
      features: ['Multi-Dekaden-Teilung', 'Halblogarithmisch und Doppellogarithmisch wählbar', 'Hervorgehobene Dekadentrennlinien', 'Unverzichtbar in Elektrotechnik und Akustik'],
      useCases: ['Audio-Frequenzgang-Diagramme', 'Bode-Diagramme für Schaltungen', 'Exponentielles Wachstum / Zerfall', 'Schalldruckanalysen']
    },
    pt: {
      name: 'Papel Logarítmico e Semilogarítmico',
      shortName: 'Semi-Log',
      tagline: 'Escalas logarítmicas por décadas para curvas de Bode e dados exponenciais.',
      description: 'Papel científico para plotagem de funções exponenciais e respostas em frequência. Permite de 1 a 5 décadas em configurações Semilog e Log-Log.',
      features: ['Escala logarítmica com múltiplas décadas', 'Modos Semilogarítmico e Log-Log', 'Linhas de década reforçadas', 'Essencial para engenharia elétrica e acústica'],
      useCases: ['Curvas de Resposta em Frequência', 'Diagramas de Bode de Circuitos', 'Crescimento e Decaimento Exponencial', 'Análise de Pressão Sonora']
    },
    ko: {
      name: '로그 방안지 (편대수 / 양대수 용지)',
      shortName: '로그 방안지',
      tagline: '지수 함수, 주파수 응답, 보드선도 작성을 위한 1~5주기 대수 스케일 방안지.',
      description: '지수 함수적 변화나 광범위한 실험 데이터를 선형으로 표현하는 과학용 로그 방안지입니다. 편대수(Semi-Log) 및 양대수(Log-Log) 구성을 완벽 지원합니다.',
      features: ['1~5주기(Decades) 멀티 로그 분할 눈금', '편대수 및 양대수 모드 전환 지원', '주기(Decade) 경계 강조선', '전자공학 및 음향학 필수 템플릿'],
      useCases: ['오디오 주파수 응답 곡선', '전자회로 보드선도 (Bode Plot)', '지수적 성장 및 감쇠 곡선', '음압 레벨 및 진동 분석']
    },
    it: {
      name: 'Carta Logaritmica e Semilogaritmica',
      shortName: 'Semi-Log',
      tagline: 'Scale logaritmiche a decadi per diagrammi di Bode e dati esponenziali.',
      description: 'Carta millimetrata scientifica per rappresentare funzioni esponenziali e risposte in frequenza. Supporta da 1 a 5 decadi in modalità semilogaritmica e doppio-logaritmica.',
      features: ['Suddivisione logaritmica a più decadi', 'Supporto semilogaritmico e doppio-logaritmico', 'Linee di separazione decadi marcate', 'Indispensabile per ingegneria elettronica e acustica'],
      useCases: ['Risposta in Frequenza Audio', 'Diagrammi di Bode per Circuiti', 'Curve Esponenziali', 'Analisi Acustiche']
    }
  },
  'tenth-inch-engineering': {
    en: {
      name: '10 Squares Per Inch Paper',
      shortName: '10 Sq/Inch',
      tagline: 'High-density decimal inch grid with 1-inch major accent lines.',
      description: 'Fine 10-squares-per-inch (0.1 inch / 2.54 mm) engineering grid. Perfect for decimal inch calculations, precision drafting, and electronic circuit board layout planning with 1-inch major grid boundaries.',
      features: ['Exact 0.10 inch (2.54 mm) micro grid spacing', 'Major 1-inch accent lines every 10 boxes', 'Engineering dark green line palette', 'Maximum data density on standard US Letter'],
      useCases: ['Circuit Board Breadboard Layouts', 'Precision Machine Parts Sketching', 'Decimal Inch Graphing', 'Micro Scale Cross-Stitch']
    },
    es: {
      name: 'Papel de 10 Cuadros por Pulgada',
      shortName: '10 Cuadros/Pul',
      tagline: 'Cuadrícula decimal de alta densidad con líneas principales cada pulgada.',
      description: 'Papel de ingeniería de 10 cuadros por pulgada (0,1 pulgada / 2,54 mm). Ideal para cálculos decimales, diseño de placas de circuitos electrónicos y dibujo técnico.',
      features: ['Espaciado exacto de 0,10 pulgadas (2,54 mm)', 'Líneas principales cada 10 casillas (1 pulgada)', 'Paleta verde oscuro de ingeniería', 'Máxima densidad de datos en hoja Carta'],
      useCases: ['Diseño de Circuitos y Breadboards', 'Dibujo de Piezas Mecánicas', 'Gráficos en Pulgadas Decimales', 'Punto de Cruz Fino']
    },
    ja: {
      name: '10マス/インチ エンジニアリング方眼紙',
      shortName: '10マス/インチ',
      tagline: '1インチごとの太線が入った高密度デシマルインチ（0.1インチ）方眼紙。',
      description: '1インチあたり10分割（0.1インチ / 2.54mm）の高密度エンジニアリング方眼紙です。電子回路ブレッドボードの配置、機械部品の設計、精密スケッチに最適です。',
      features: ['正確な0.10インチ（2.54mm）微細グリッド', '10マス（1インチ）ごとの太線アクセント', 'エンジニアリングダークグリーン配色', 'レターサイズで最大の描画密度'],
      useCases: ['ブレッドボード・電子回路基板のレイアウト', '精密機械部品の製図', 'デシマルインチのデータグラフ', '精密クロスステッチ']
    },
    fr: {
      name: 'Papier 10 Carreaux par Pouce',
      shortName: '10 Carr./Pouce',
      tagline: 'Grille décimale haute densité avec lignes majeures tous les 1 pouce.',
      description: 'Papier d\'ingénierie à 10 carreaux par pouce (0,1 pouce / 2,54 mm). Parfait pour l\'électronique, le dessin de précision et les calculs en pouces décimaux.',
      features: ['Espacement précis de 0,10 pouce (2,54 mm)', 'Lignes principales tous les 10 carreaux (1 pouce)', 'Couleur vert foncé d\'ingénierie', 'Densité maximale sur format Lettre'],
      useCases: ['Implantation de Circuits Imprimés', 'Pièces Mécaniques de Précision', 'Graphiques en Pouces Décimaux', 'Broderie Haute Précision']
    },
    de: {
      name: '10-Kästchen-pro-Zoll Papier',
      shortName: '10 Kästchen/Zoll',
      tagline: 'Hochdichtes Dezimalzoll-Raster mit 1-Zoll-Hauptlinien.',
      description: 'Feines Ingenieurpapier mit 10 Kästchen pro Zoll (0,1 Zoll / 2,54 mm). Perfekt für Leiterplatten-Layouts, mechanische Präzisionszeichnungen und Dezimalzoll-Berechnungen.',
      features: ['Exakter 0,10-Zoll-Gitterabstand (2,54 mm)', 'Hauptlinien alle 10 Kästchen (1 Zoll)', 'Dunkelgrüne Ingenieur-Farbe', 'Maximale Datendichte auf Letter-Format'],
      useCases: ['Steckplatinen- & Leiterplatten-Layouts', 'Präzisionsbauteile-Skizzen', 'Dezimalzoll-Diagramme', 'Feiner Kreuzstich']
    },
    pt: {
      name: 'Papel de 10 Quadrados por Polegada',
      shortName: '10 Quad./Pol.',
      tagline: 'Grade decimal de alta densidade com linhas principais a cada 1 polegada.',
      description: 'Papel milimetrado de engenharia de 10 divisões por polegada (0,1 pol / 2,54 mm). Ideal para layout de placas de circuitos, esquemas mecânicos e cálculos decimais.',
      features: ['Espaçamento exato de 0,10 pol (2,54 mm)', 'Linhas principais a cada 10 blocos (1 pol)', 'Tom verde escuro de engenharia', 'Máxima densidade no papel Carta'],
      useCases: ['Layout de Protoboard e Circuitos', 'Desenho de Peças Mecânicas', 'Gráficos em Polegadas Decimais', 'Ponto Cruz Detalhado']
    },
    ko: {
      name: '10칸/인치 엔지니어링 방안지',
      shortName: '10칸/인치',
      tagline: '1인치마다 굵은 선이 들어간 고밀도 소수점 인치(0.1인치) 방안지.',
      description: '1인치당 10개 격자(0.1인치 / 2.54mm)로 구성된 고정밀 엔지니어링 그리드입니다. 전자회로 빵판(브레드보드) 및 PCB 배치, 정밀 기계 부품 스케치에 최적화되어 있습니다.',
      features: ['정확한 0.10인치(2.54mm) 마이크로 그리드', '10칸(1인치)마다 주요 눈금선 강조', '공학용 딥그린 컬러 팔레트', '표준 Letter 규격 최고 밀도'],
      useCases: ['전자회로 브레드보드 및 PCB 배치도', '정밀 기계 부품 스케치', '소수점 인치 단위 그래프 작성', '초정밀 십자수 도안']
    },
    it: {
      name: 'Carta 10 Quadretti per Pollice',
      shortName: '10 Quad./Poll.',
      tagline: 'Griglia decimale ad alta densità con linee principali ogni pollice.',
      description: 'Carta tecnica da 10 quadretti per pollice (0,1 pollici / 2,54 mm). Perfetta per layout di circuiti stampati, disegno meccanico di precisione e calcoli decimali in pollici.',
      features: ['Spaziatura micro da 0,10 pollici (2,54 mm)', 'Linee principali ogni 10 quadretti (1 pollice)', 'Colore verde scuro ingegneristico', 'Massima densità su formato Lettera'],
      useCases: ['Progettazione Circuiti e Breadboard', 'Bozzetti Meccanici di Precisione', 'Grafici in Pollici Decimali', 'Punto Croce di Precisione']
    }
  }
};

export const PRESET_TRANSLATIONS = LOCALIZED_PRESETS;
