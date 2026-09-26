import type { Lang } from './ui';

export interface SpecTableRow {
  style: string;
  spacing: string;
  majorFreq: string;
  useCases: string;
  colorName: string;
  colorHex: string;
}

export interface SeoArticleContent {
  guideBadge: string;
  heroH2: string;
  heroLead: string;
  whyTitle: string;
  whyP1: string;
  whyP2: string;
  popularTitle: string;
  card1Title: string;
  card1Desc: string;
  card1Link: string;
  card2Title: string;
  card2Desc: string;
  card2Link: string;
  card3Title: string;
  card3Desc: string;
  card3Link: string;
  card4Title: string;
  card4Desc: string;
  card4Link: string;
  hierarchyTitle: string;
  hierarchyDesc: string;
  minorLinesTitle: string;
  minorLinesDesc: string;
  majorLinesTitle: string;
  majorLinesDesc: string;
  table1Title: string;
  table1Subtitle: string;
  colGridStyle: string;
  colSpacing: string;
  colMajorFreq: string;
  colUseCases: string;
  colColor: string;
  specsRows: SpecTableRow[];
  table2Title: string;
  table2Subtitle: string;
  colFormat: string;
  colDimsMm: string;
  colDimsIn: string;
  colAspect: string;
  colRegion: string;
  calibTitle: string;
  calibSubtitle: string;
  calibStep1Title: string;
  calibStep1Desc: string;
  calibStep2Title: string;
  calibStep2Desc: string;
  calibStep3Title: string;
  calibStep3Desc: string;
  calibStep4Title: string;
  calibStep4Desc: string;
  faqTitle: string;
  faqSubtitle: string;
  faqs: Array<{ q: string; a: string }>;
}

export const SEO_ARTICLES: Record<Lang, SeoArticleContent> = {
  en: {
    guideBadge: "Ultimate Guide & Technical Reference",
    heroH2: "Print Graph Paper Free: The High-Precision Online Graph Paper Printer",
    heroLead: "Welcome to Graph Paper Printer (graph-paper-printer.com), the dedicated platform to print graph paper online. Whether you need a standard graph paper template for algebra, a 5mm metric sheet for engineering lab notes, an isometric 3D grid for drafting, or a hexagonal battlemap for tabletop games, our tool lets you design, customize, and print graph paper free in seconds.",
    whyTitle: "Why Print Graph Paper Online with Our Vector Engine?",
    whyP1: "Traditional websites offering printable graph paper force users to download static, pre-rendered raster images or low-resolution PDFs created decades ago. When printed, these outdated files suffer from blurry lines, distorted grid cells, clipped margins, and inaccurate scale. If you are looking to free print graph paper with exact millimeter accuracy, our browser suite provides instant 1:1 precision.",
    whyP2: "Our Graph Paper Printer computes grid geometry dynamically via client-side SVG and jsPDF engines. When you export a printable graph paper pdf or choose to print graph paper pdf directly, it delivers pure vector coordinates that render with 1:1 physical scale precision at 1200+ DPI on any home or office printer.",
    popularTitle: "Popular Printable Graph Paper PDF Templates",
    card1Title: "Engineering & Quad Grid",
    card1Desc: "Standard 5mm metric, 1/4\" Quad (4 squares per inch), and 10-squares-per-inch decimal grids with customizable major block lines. Ideal for STEM students.",
    card1Link: "Print 5mm Metric PDF →",
    card2Title: "Isometric 3D Drafting",
    card2Desc: "Equilateral 30°/60°/90° triangular projection grids crafted for CAD sketching, 3D architectural drawings, piping schematics, and game mapping.",
    card2Link: "Print Isometric 3D PDF →",
    card3Title: "Hexagonal Battlemaps",
    card3Desc: "Precision regular hexagon grids tailored for D&D RPG campaigns, wargaming terrain tiles, hex crawls, and organic chemistry benzene rings.",
    card3Link: "Print Hex Grid PDF →",
    card4Title: "Cornell Notes & Dot Grid",
    card4Desc: "Structured Cornell note-taking layouts with dedicated recall cues and summary panels, alongside minimalist 5mm dot grid matrices for bullet journaling.",
    card4Link: "Print Cornell Notes PDF →",
    hierarchyTitle: "Dual-Line Hierarchy: Minor vs. Major Grid Lines",
    hierarchyDesc: "Professional coordinate paper requires clear visual hierarchy so you can count grid blocks effortlessly without straining your eyes.",
    minorLinesTitle: "Inside Lines (Minor Grid Cells)",
    minorLinesDesc: "Adjust line thickness (0.15 pt hairline to 2.00 pt) and opacity (15% subtle tint to 100% solid stroke). Light inside lines ensure pencil drawings and notes remain crisp and readable.",
    majorLinesTitle: "Main Lines (Major Accent Blocks & Borders)",
    majorLinesDesc: "Highlight every 5th or 10th division with a heavier stroke weight (0.50 pt to 3.50 pt) and bold opacity, establishing structured visual blocks for fast counting and plotting.",
    table1Title: "Standard Graph Paper Formats & Specifications Comparison",
    table1Subtitle: "Choose the optimal graph paper template for your classroom, engineering project, or creative craft:",
    colGridStyle: "Grid Style",
    colSpacing: "Standard Spacing",
    colMajorFreq: "Major Line Frequency",
    colUseCases: "Primary Use Cases",
    colColor: "Recommended Line Color",
    specsRows: [
      { style: "5mm Metric Quad", spacing: "5.0 mm", majorFreq: "Every 5th line (25 mm)", useCases: "STEM education, physics diagrams, lab journals", colorName: "Engineering Green", colorHex: "#15803d" },
      { style: "1/4\" Imperial Quad", spacing: "0.25 in (6.35 mm)", majorFreq: "Every 4th line (1.0 in)", useCases: "US algebra, geometry, carpentry floor plans", colorName: "Blueprint Blue", colorHex: "#0284c7" },
      { style: "10 Squares / Inch", spacing: "0.10 in (2.54 mm)", majorFreq: "Every 10th line (1.0 in)", useCases: "Decimal engineering plotting, PCB circuits, precision drafts", colorName: "Dark Emerald", colorHex: "#166534" },
      { style: "5mm Dot Grid", spacing: "5.0 mm pitch", majorFreq: "Minimalist 1.2 pt dot", useCases: "Bullet journaling (BuJo), UI wireframing, hand lettering", colorName: "Slate Gray", colorHex: "#64748b" },
      { style: "Isometric 3D Grid", spacing: "6.0 mm (30°/60°)", majorFreq: "Equilateral triangles", useCases: "3D piping schematics, axonometric views, perspective art", colorName: "Graphite Charcoal", colorHex: "#475569" },
      { style: "Hexagonal Battlemap", spacing: "12.7 mm (0.5 in)", majorFreq: "Pointy / Flat top", useCases: "D&D RPG encounters, wargaming overland maps, chemistry", colorName: "Deep Slate", colorHex: "#334155" },
      { style: "Semi-Log & Log-Log", spacing: "1 to 5 Decades", majorFreq: "Decade boundaries", useCases: "Frequency responses, audio acoustics, exponential plots", colorName: "Engineering Purple", colorHex: "#7c3aed" }
    ],
    table2Title: "Supported Paper Sizes & Print Dimensions",
    table2Subtitle: "Engineered with exact physical millimeter and fractional inch boundaries:",
    colFormat: "Format",
    colDimsMm: "Dimensions (mm)",
    colDimsIn: "Dimensions (in)",
    colAspect: "Aspect Ratio",
    colRegion: "Standard Region",
    calibTitle: "How to Print Graph Paper with Exact 100% 1:1 Physical Scale",
    calibSubtitle: "Follow these critical printer configuration steps to guarantee mathematical scale accuracy:",
    calibStep1Title: "Select Target Paper Size in Generator",
    calibStep1Desc: "Ensure the paper format selected in the left sidebar matches the physical paper loaded in your printer tray (e.g. US Letter in North America, A4 internationally).",
    calibStep2Title: "Export Clean Vector PDF or Click Print",
    calibStep2Desc: "Click 'Download PDF' for a pristine 1200+ DPI vector file or 'Print' to open the browser print dialog immediately.",
    calibStep3Title: "Set Scale to '100%' / 'Actual Size'",
    calibStep3Desc: "In your print dialog (Chrome, Acrobat, macOS Preview), verify that Scaling is set to '100%' or 'Actual Size'. Never select 'Fit to Printable Area' or 'Shrink Oversized Pages'.",
    calibStep4Title: "Verify with the 50mm Calibration Bar",
    calibStep4Desc: "Place a physical ruler against the printed 50mm calibration check bar at the bottom. 50mm on the page must align perfectly with 50mm on your ruler.",
    faqTitle: "Frequently Asked Questions About Graph Paper Printing",
    faqSubtitle: "Everything you need to know about grid templates, scale accuracy, and file formats.",
    faqs: [
      {
        q: "What is graph paper and what is it used for?",
        a: "Graph paper (also called grid paper, coordinate paper, or squared paper) is printed with fine lines or dots forming regular squares, isometric triangles, or hexagons. It is used for mathematics coordinate plotting, engineering schematics, architectural drawings, bullet journaling, and tabletop RPG mapping."
      },
      {
        q: "How do I print graph paper so the dimensions are 100% accurate?",
        a: "In your browser or PDF reader print dialog, always set Page Scaling to '100%' or 'Actual Size' and disable 'Fit to Page'. Use our built-in 50mm calibration check bar to verify that 10 grid cells equal exactly 50mm with a physical ruler."
      },
      {
        q: "Is Graph Paper Printer completely free to use?",
        a: "Yes! Graph Paper Printer is 100% free with no registration, no account required, no subscription, and no watermarks. You can download clean vector PDFs instantly for academic, personal, and commercial use."
      },
      {
        q: "What is the difference between standard graph paper and isometric paper?",
        a: "Standard Cartesian graph paper uses orthogonal 90-degree square boxes. Isometric paper uses a grid of 60-degree equilateral triangles (30 degrees from horizontal) designed specifically for 3D projections and axonometric drafting without perspective distortion."
      }
    ]
  },
  es: {
    guideBadge: "Guía Definitiva y Referencia Técnica",
    heroH2: "Imprimir Papel Milimetrado Gratis: Generador de Papel Cuadriculado Online",
    heroLead: "Bienvenido a Graph Paper Printer (graph-paper-printer.com), la plataforma online líder para imprimir papel milimetrado y cuadriculado gratis. Ya sea que necesites una plantilla de papel cuadriculado para álgebra, una hoja milimetrada de 5mm para laboratorio, una cuadrícula isométrica 3D para dibujo técnico o un mapa hexagonal para juegos de rol, nuestra herramienta te permite diseñar, personalizar y descargar en segundos.",
    whyTitle: "¿Por qué Imprimir Papel Milimetrado Online con Nuestro Motor Vectorial?",
    whyP1: "Los sitios web tradicionales obligan a descargar imágenes estáticas o PDFs de baja resolución creados hace décadas. Al imprimirlos, las líneas salen borrosas, las cuadrículas quedan distorsionadas y las medidas no coinciden con la realidad. Si buscas imprimir papel milimetrado gratis con exactitud milimétrica, nuestro generador en el navegador te garantiza una escala física 1:1 real.",
    whyP2: "Graph Paper Printer calcula la geometría de la cuadrícula de forma dinámica en tu navegador mediante tecnología vectorial SVG y jsPDF. Al exportar tu plantilla en PDF, obtienes un archivo vectorial nítido a más de 1200 DPI apto para cualquier impresora doméstica o profesional.",
    popularTitle: "Plantillas Populares de Papel Milimetrado en PDF",
    card1Title: "Ingeniería y Cuadrícula Estándar",
    card1Desc: "Papel milimetrado de 5mm, cuadrícula de 1/4 de pulgada y 10 cuadros por pulgada con líneas guía resaltadas. Ideal para estudiantes y cálculo técnico.",
    card1Link: "Imprimir PDF 5mm Métrico →",
    card2Title: "Dibujo Isométrico 3D",
    card2Desc: "Cuadrícula triangular equilátera de 30°/60° creada para bocetos CAD, arquitectura, planos de tuberías y diseño de videojuegos 3D.",
    card2Link: "Imprimir PDF Isométrico 3D →",
    card3Title: "Mapas Hexagonales",
    card3Desc: "Hexágonos regulares de precisión diseñados para mapas de combate D&D, rol de mesa, hex crawls y estructuras de química orgánica.",
    card3Link: "Imprimir PDF Hexagonal →",
    card4Title: "Notas Cornell y Papel de Puntos",
    card4Desc: "Plantillas de estudio Cornell con columna de claves y resumen inferior, junto a hojas punteadas de 5mm para agendas bullet journal.",
    card4Link: "Imprimir PDF Notas Cornell →",
    hierarchyTitle: "Jerarquía de Líneas: Secundarias vs. Principales",
    hierarchyDesc: "Un buen papel milimetrado técnico necesita una jerarquía visual clara para contar casillas rápidamente sin fatiga ocular.",
    minorLinesTitle: "Líneas Interiores (Cuadrícula Fina)",
    minorLinesDesc: "Ajusta el grosor (de 0.15 pt a 2.00 pt) y la opacidad. Las líneas suaves garantizan que tus anotaciones a lápiz o bolígrafo se lean con total claridad.",
    majorLinesTitle: "Líneas Principales (Bloques de Acento)",
    majorLinesDesc: "Resalta cada 5 o 10 divisiones con un trazo más grueso (de 0.50 pt a 3.50 pt) y mayor opacidad para crear bloques de referencia rápida.",
    table1Title: "Comparativa de Formatos y Especificaciones de Cuadrícula",
    table1Subtitle: "Elige la plantilla de papel milimetrado óptima para tus clases, proyectos de ingeniería o manualidades:",
    colGridStyle: "Tipo de Cuadrícula",
    colSpacing: "Espaciado Estándar",
    colMajorFreq: "Frecuencia de Línea Principal",
    colUseCases: "Usos Principales",
    colColor: "Color Recomendado",
    specsRows: [
      { style: "Cuadrícula Métrica 5mm", spacing: "5.0 mm", majorFreq: "Cada 5 líneas (25 mm)", useCases: "Educación STEM, física, informes de laboratorio", colorName: "Verde Ingeniería", colorHex: "#15803d" },
      { style: "Cuadriculado Imperial 1/4\"", spacing: "0.25 pul (6.35 mm)", majorFreq: "Cada 4 líneas (1.0 pul)", useCases: "Álgebra escolar, geometría, planos de carpintería", colorName: "Azul Cian Técnico", colorHex: "#0284c7" },
      { style: "10 Cuadros por Pulgada", spacing: "0.10 pul (2.54 mm)", majorFreq: "Cada 10 líneas (1.0 pul)", useCases: "Gráficos decimales, circuitos PCB, planos de precisión", colorName: "Esmeralda Oscuro", colorHex: "#166534" },
      { style: "Papel de Puntos 5mm", spacing: "Paso de 5.0 mm", majorFreq: "Puntos discretos de 1.2 pt", useCases: "Bullet journaling (BuJo), diseño UI, caligrafía", colorName: "Gris Pizarra", colorHex: "#64748b" },
      { style: "Cuadrícula Isométrica 3D", spacing: "6.0 mm (30°/60°)", majorFreq: "Triángulos equiláteros", useCases: "Esquemas de tuberías 3D, vistas axonométricas, dibujo 3D", colorName: "Grafito Carbón", colorHex: "#475569" },
      { style: "Mapa Hexagonal", spacing: "12.7 mm (0.5 pul)", majorFreq: "Vértice / Lado superior", useCases: "Encuentros D&D y rol, mapas tácticos, química orgánica", colorName: "Pizarra Oscura", colorHex: "#334155" },
      { style: "Semi-Log y Doble Log", spacing: "1 a 5 Décadas", majorFreq: "Líneas límite de década", useCases: "Respuesta en frecuencia, acústica, curvas exponenciales", colorName: "Púrpura Técnico", colorHex: "#7c3aed" }
    ],
    table2Title: "Tamaños de Papel y Dimensiones Compatibles",
    table2Subtitle: "Diseñado con límites físicos exactos en milímetros y pulgadas:",
    colFormat: "Formato",
    colDimsMm: "Dimensiones (mm)",
    colDimsIn: "Dimensiones (pulgadas)",
    colAspect: "Proporción",
    colRegion: "Región Estándar",
    calibTitle: "Cómo Imprimir Papel Milimetrado a Escala 100% 1:1 Exacta",
    calibSubtitle: "Sigue estos pasos clave en la configuración de tu impresora para garantizar la precisión milimétrica:",
    calibStep1Title: "Selecciona el Tamaño de Papel Correcto",
    calibStep1Desc: "Comprueba que el formato elegido en la barra lateral coincida con el papel cargado en tu impresora (Carta en América, A4 en Europa e internacional).",
    calibStep2Title: "Descarga el PDF o Haz Clic en Imprimir",
    calibStep2Desc: "Haz clic en 'Descargar PDF' para obtener un archivo vectorial nítido o en 'Imprimir' para abrir el cuadro de diálogo del navegador.",
    calibStep3Title: "Ajusta la Escala al '100%' o 'Tamaño Real'",
    calibStep3Desc: "En las opciones de impresión de tu navegador o lector PDF, desactiva 'Ajustar a la página' y selecciona siempre escala '100%'.",
    calibStep4Title: "Verifica con la Regla de Calibración de 50mm",
    calibStep4Desc: "Coloca una regla física sobre la barra de calibración de 50mm incluida al pie de la hoja. 50mm impresos deben coincidir exactamente con 5,0 cm de tu regla.",
    faqTitle: "Preguntas Frecuentes sobre Imprimir Papel Milimetrado",
    faqSubtitle: "Todo lo que necesitas saber sobre plantillas, escalas y formatos de impresión.",
    faqs: [
      {
        q: "¿Qué es el papel milimetrado y para qué se utiliza?",
        a: "El papel milimetrado (o papel cuadriculado) es un papel impreso con líneas finas formando una cuadrícula regular de cuadrados, triángulos o hexágonos. Se utiliza para representar funciones matemáticas, dibujar planos técnicos, tomar apuntes estructurados y crear mapas de juegos de rol."
      },
      {
        q: "¿Cómo imprimir papel milimetrado para que la escala sea 100% exacta?",
        a: "En el cuadro de diálogo de impresión, asegúrate de configurar la escala en '100%' o 'Tamaño real' y desactiva 'Ajustar al área imprimible'. Comprueba la precisión con la regla de 50mm incorporada."
      },
      {
        q: "¿Graph Paper Printer es completamente gratuito?",
        a: "¡Sí! Graph Paper Printer es 100% gratuito, sin necesidad de registrarse, sin cuentas ni suscripciones y sin marcas de agua obligatorias. Puedes descargar archivos PDF vectoriales limpios al instante."
      },
      {
        q: "¿Cuál es la diferencia entre papel milimetrado e isométrico?",
        a: "El papel milimetrado estándar utiliza cuadrículas cuadradas ortogonales a 90 grados. El papel isométrico utiliza triángulos equiláteros a 60 grados (a 30° de la horizontal) para dibujar objetos tridimensionales sin distorsión de perspectiva."
      }
    ]
  },
  ja: {
    guideBadge: "方眼紙印刷 総合ガイド＆技術仕様",
    heroH2: "方眼紙 印刷 無料: 高精度オンライン方眼紙ジェネレーター",
    heroLead: "Graph Paper Printer（graph-paper-printer.com）へようこそ。正確な1:1実寸スケールで方眼紙を自由に作成・無料印刷できるWebツールです。5mm方眼、インチ方眼、ドット方眼、等角投影（アイソメトリック）、六角形（ヘックス）、コーネル式ノートなど、多彩な高精度PDFを瞬時に作成・ダウンロードできます。",
    whyTitle: "ベクターエンジンで方眼紙をオンライン印刷する理由",
    whyP1: "昔ながらの方眼紙配布サイトでは、粗い画像や低解像度の古いPDFしか手に入りませんでした。印刷すると線が太くなったり、マス目の寸法が狂ってしまう問題がありました。当サイトは正確なミリメートル単位の寸法精度をブラウザ上で計算し、1:1の実寸印刷を実現します。",
    whyP2: "SVGとjsPDFを組み合わせたクライアント側ベクターエンジンにより、1200+ DPI以上の圧倒的な鮮明度でPDFを出力。家庭用・業務用のあらゆるプリンターで寸法の狂いなく出力できます。",
    popularTitle: "人気の印刷用方眼紙PDFテンプレート",
    card1Title: "ミリ方眼＆直交グリッド",
    card1Desc: "標準的な5mm方眼、1/4インチ方眼、10マス/インチの方眼紙。太線アクセントの間隔も自由に指定可能。",
    card1Link: "5mm方眼 PDFを印刷 →",
    card2Title: "等角投影 3Dグリッド",
    card2Desc: "30°/60°/90°の正三角形グリッド。立体スケッチ、配管図、立体パズルやゲームマップの作図に最適。",
    card2Link: "アイソメトリック PDFを印刷 →",
    card3Title: "六角形ヘックスグリッド",
    card3Desc: "TRPGのバトルマップ、ボードゲームのヘックスタイル、有機化学のベンゼン環作図に使える正六角形方眼。",
    card3Link: "ヘックス方眼 PDFを印刷 →",
    card4Title: "コーネル式ノート＆ドット方眼",
    card4Desc: "講義や読書メモ用のコーネル式フォーマットと、手帳やバレットジャーナルに最適な5mmドット方眼。",
    card4Link: "コーネルノート PDFを印刷 →",
    hierarchyTitle: "線の階層構造: 細線（マス目）と太線（アクセント）",
    hierarchyDesc: "プロ仕様のグラフ用紙には、視認性を高めて数えやすくするための線の階層（コントラスト）が不可欠です。",
    minorLinesTitle: "細線（マス目の基本線）",
    minorLinesDesc: "線の太さ（0.15 pt〜2.00 pt）と透明度を微調整。鉛筆の書き込みを邪魔しない薄い色合いに設定できます。",
    majorLinesTitle: "太線（ブロック区切り線）",
    majorLinesDesc: "5マスごとや10マスごとに太線と濃い色を設定し、大きなブロック単位での直感的な測定・作図を可能にします。",
    table1Title: "方眼紙の主要フォーマット＆仕様比較",
    table1Subtitle: "用途や学年、製図・デザイン目的に応じて最適なグリッドパターンを選択してください:",
    colGridStyle: "グリッド様式",
    colSpacing: "標準マス目間隔",
    colMajorFreq: "太線の間隔",
    colUseCases: "主な用途",
    colColor: "推奨カラー",
    specsRows: [
      { style: "5mm メートル方眼", spacing: "5.0 mm", majorFreq: "5本ごと (25 mm)", useCases: "理数教育、物理実験ノート、数学グラフ", colorName: "エンジニアリンググリーン", colorHex: "#15803d" },
      { style: "1/4インチ インチ方眼", spacing: "0.25インチ (6.35 mm)", majorFreq: "4本ごと (1.0インチ)", useCases: "代数、幾何学、DIY木工図面", colorName: "ブループリントブルー", colorHex: "#0284c7" },
      { style: "10マス/インチ 精密方眼", spacing: "0.10インチ (2.54 mm)", majorFreq: "10本ごと (1.0インチ)", useCases: "精密工学プロット、基板回路設計、詳細図面", colorName: "ダークエメラルド", colorHex: "#166534" },
      { style: "5mm ドット方眼", spacing: "5.0 mm ピッチ", majorFreq: "極小 1.2 pt ドット", useCases: "バレットジャーナル (BuJo)、UIワイヤーフレーム、レタリング", colorName: "スレートグレー", colorHex: "#64748b" },
      { style: "等角投影 3Dグリッド（アイソメ）", spacing: "6.0 mm (30°/60°)", majorFreq: "正三角形格子", useCases: "3D配管図、軸測投影図、立体スケッチ、ゲームマップ", colorName: "グラファイトチャコール", colorHex: "#475569" },
      { style: "六角形グリッド（ヘックス）", spacing: "12.7 mm (0.5インチ)", majorFreq: "頂点上 / 辺上", useCases: "TRPG戦闘マップ、ウォーゲーム地形、有機化学構造式", colorName: "ディープスレート", colorHex: "#334155" },
      { style: "片対数・両対数方眼", spacing: "1〜5 デケード", majorFreq: "デケード境界線", useCases: "周波数特性グラフ、音響測定、指数関数プロット", colorName: "エンジニアリングパープル", colorHex: "#7c3aed" }
    ],
    table2Title: "対応用紙サイズと物理寸法",
    table2Subtitle: "JIS・ISO規格および北米サイズに完全準拠したミリ・インチ寸法:",
    colFormat: "用紙規格",
    colDimsMm: "寸法 (mm)",
    colDimsIn: "寸法 (インチ)",
    colAspect: "縦横比",
    colRegion: "主な使用地域",
    calibTitle: "方眼紙を100%実寸スケール（1:1）で正確に印刷する方法",
    calibSubtitle: "プリンターの縮小・拡大による狂いを防ぐための必須設定:",
    calibStep1Title: "用紙サイズを正しく選択",
    calibStep1Desc: "プリンターにセットした用紙（A4、A3等）とサイドバーの用紙設定が合っているか確認します。",
    calibStep2Title: "PDFダウンロードまたは印刷をクリック",
    calibStep2Desc: "「PDFダウンロード」で高解像度ベクターファイルを保存するか、「印刷」でブラウザ印刷を開きます。",
    calibStep3Title: "印刷倍率を必ず「100%」または「実際のサイズ」に設定",
    calibStep3Desc: "印刷ダイアログで「用紙に合わせる」を外し、必ず倍率を「100%」に固定してください。",
    calibStep4Title: "50mm測定スケールで定規確認",
    calibStep4Desc: "印刷された用紙下部にある50mmゲージに定規を当てて、正確に5.0cmになっていることを確認します。",
    faqTitle: "方眼紙の印刷に関するよくある質問（FAQ）",
    faqSubtitle: "マス目の精度、用紙サイズ、無料利用に関する疑問にお答えします。",
    faqs: [
      {
        q: "方眼紙とは何ですか？どのような用途に使われますか？",
        a: "方眼紙（グラフ用紙）とは、等間隔の格子線やドットが印刷された用紙です。数学のグラフ作成、物理実験のデータ記録、製図、スケッチ、バレットジャーナル、TRPGのマップ作成などに広く活用されます。"
      },
      {
        q: "マス目の寸法を狂わせずに100%実寸で印刷するには？",
        a: "印刷時の倍率設定を「100%」または「実際のサイズ」に設定し、「用紙に合わせる」をオフにしてください。印刷後、下部の50mm確認ゲージに定規を当てて実寸を確認できます。"
      },
      {
        q: "商用利用や学校の授業での配布は無料ですか？",
        a: "はい、完全無料です。アカウント登録や課金は一切不要で、学校教育、個人利用、ビジネス、商用利用を問わず何枚でも印刷・PDF保存が可能です。"
      },
      {
        q: "普通の方眼紙とアイソメトリック方眼紙の違いは何ですか？",
        a: "通常の方眼紙は90度の正方形格子ですが、アイソメトリック方眼紙は60度の正三角形で構成されており、遠近感による歪みのない3次元立体図や軸測投影図を描くのに適しています。"
      }
    ]
  },
  fr: {
    guideBadge: "Guide Ultime et Référence Technique",
    heroH2: "Imprimer Papier Millimétré Gratuit : Générateur de Papier Quadrillé en Ligne",
    heroLead: "Bienvenue sur Graph Paper Printer (graph-paper-printer.com), la plateforme dédiée à l'impression de papier millimétré et quadrillé gratuit. Créez des feuilles d'algèbre, des grilles métriques 5mm, du papier isométrique 3D pour le dessin technique ou des cartes hexagonales pour le jeu de rôle à l'échelle physique 1:1 exacte.",
    whyTitle: "Pourquoi Imprimer du Papier Millimétré en Ligne avec Notre Moteur Vectoriel ?",
    whyP1: "Les sites classiques proposent des images matricielles ou des PDF anciens qui s'impriment flous et déformés. Notre générateur calcule la géométrie directement dans votre navigateur pour une précision millimétrique 1:1 garantie sans pixellisation.",
    whyP2: "Grâce à notre moteur vectoriel SVG et jsPDF, chaque fichier PDF exporté est restitué à plus de 1200 DPI réels, garantissant une netteté absolue sur toutes les imprimantes.",
    popularTitle: "Modèles Populaires de Papier Quadrillé PDF",
    card1Title: "Ingénierie & Quadrillage Métrique",
    card1Desc: "Papier millimétré 5mm, quadrillage 1/4\" et grilles décimales 10 carreaux/pouce avec lignes majeures d'accentuation.",
    card1Link: "Imprimer PDF Métrique 5mm →",
    card2Title: "Dessin Isométrique 3D",
    card2Desc: "Grilles triangulaires équilatérales 30°/60° conçues pour les croquis CAD, l'architecture 3D et le dessin technique.",
    card2Link: "Imprimer PDF Isométrique 3D →",
    card3Title: "Cartes Hexagonales",
    card3Desc: "Hexagones réguliers de précision pour les campagnes de JdR (D&D), wargames et schémas de chimie organique.",
    card3Link: "Imprimer PDF Hexagonal →",
    card4Title: "Prise de Notes Cornell & Points",
    card4Desc: "Mises en page Cornell pour étudiants et matrices de points 5mm pour bullet journaling.",
    card4Link: "Imprimer PDF Notes Cornell →",
    hierarchyTitle: "Hiérarchie des Lignes : Lignes Fines vs. Lignes Majeures",
    hierarchyDesc: "Un papier quadrillé professionnel requiert une hiérarchie visuelle nette pour faciliter le comptage sans fatigue visuelle.",
    minorLinesTitle: "Lignes Secondaires (Carreaux Fins)",
    minorLinesDesc: "Réglez l'épaisseur (0.15 pt à 2.00 pt) et l'opacité pour que vos traits de crayon ou d'encre restent parfaitement lisibles.",
    majorLinesTitle: "Lignes Majeures (Accents de Blocs)",
    majorLinesDesc: "Accentuez toutes les 5 ou 10 divisions avec un trait plus épais (0.50 pt à 3.50 pt) pour repérer immédiatement les blocs de mesures.",
    table1Title: "Comparatif des Formats et Spécifications de Grilles",
    table1Subtitle: "Choisissez le modèle de papier quadrillé idéal pour vos cours, projets d'ingénierie ou créations artistiques :",
    colGridStyle: "Style de Grille",
    colSpacing: "Espacement Standard",
    colMajorFreq: "Fréquence des Traits Majeurs",
    colUseCases: "Usages Principaux",
    colColor: "Couleur Recommandée",
    specsRows: [
      { style: "Quadrillage Métrique 5mm", spacing: "5.0 mm", majorFreq: "Tous les 5 traits (25 mm)", useCases: "Enseignement STEM, physique, comptes rendus de labo", colorName: "Vert Ingénierie", colorHex: "#15803d" },
      { style: "Quadrillage Impérial 1/4\"", spacing: "0.25 po (6.35 mm)", majorFreq: "Tous les 4 traits (1.0 po)", useCases: "Algèbre, géométrie, plans de menuiserie", colorName: "Bleu Cyan Technique", colorHex: "#0284c7" },
      { style: "10 Carreaux par Pouce", spacing: "0.10 po (2.54 mm)", majorFreq: "Tous les 10 traits (1.0 po)", useCases: "Tracés décimaux, circuits imprimés, dessin de précision", colorName: "Émeraude Foncé", colorHex: "#166534" },
      { style: "Grille de Points 5mm", spacing: "Pas de 5.0 mm", majorFreq: "Points discrets 1.2 pt", useCases: "Bullet journaling (BuJo), wireframes UI, lettrage", colorName: "Gris Ardoise", colorHex: "#64748b" },
      { style: "Grille Isométrique 3D", spacing: "6.0 mm (30°/60°)", majorFreq: "Triangles équilatéraux", useCases: "Schémas tuyauterie 3D, vues axonométriques, dessin 3D", colorName: "Anthracite Graphite", colorHex: "#475569" },
      { style: "Grille Hexagonale", spacing: "12.7 mm (0.5 po)", majorFreq: "Sommet / Bord en haut", useCases: "Combats JdR (D&D), wargames, chimie organique", colorName: "Ardoise Sombre", colorHex: "#334155" },
      { style: "Semi-Log & Log-Log", spacing: "1 à 5 Décades", majorFreq: "Limites de décades", useCases: "Réponses en fréquence, acoustique, courbes exponentielles", colorName: "Pourpre Ingénierie", colorHex: "#7c3aed" }
    ],
    table2Title: "Formats de Papier et Dimensions Réelles",
    table2Subtitle: "Conforme aux normes internationales ISO et nord-américaines :",
    colFormat: "Format",
    colDimsMm: "Dimensions (mm)",
    colDimsIn: "Dimensions (pouces)",
    colAspect: "Proportion",
    colRegion: "Région Principale",
    calibTitle: "Comment Imprimer du Papier Millimétré à l'Échelle Réelle 1:1 (100%)",
    calibSubtitle: "Instructions essentielles pour garantir la conformité physique exacte des mesures :",
    calibStep1Title: "Sélectionnez le Bon Format de Papier",
    calibStep1Desc: "Vérifiez que le format sélectionné (A4, A3 ou Lettre) correspond exactement au papier présent dans le bac de votre imprimante.",
    calibStep2Title: "Téléchargez le PDF Vectoriel ou Imprimez",
    calibStep2Desc: "Cliquez sur 'Télécharger PDF' pour générer un fichier vectoriel ultra-net ou 'Imprimer' pour lancer l'impression directe.",
    calibStep3Title: "Réglez l'Échelle sur '100%' ou 'Taille Réelle'",
    calibStep3Desc: "Dans la fenêtre d'impression, désactivez 'Ajuster à la page' et choisissez impérativement une mise à l'échelle de 100%.",
    calibStep4Title: "Vérifiez avec la Règle d'Étalonnage de 50mm",
    calibStep4Desc: "Mesurez la barre d'étalonnage de 50mm imprimée en bas de page avec une règle physique pour valider l'exactitude de l'échelle.",
    faqTitle: "Foire Aux Questions sur l'Impression de Papier Quadrillé",
    faqSubtitle: "Tout savoir sur les échelles, les formats et l'utilisation gratuite.",
    faqs: [
      {
        q: "Qu'est-ce que le papier millimétré et à quoi sert-il ?",
        a: "Le papier millimétré est un support quadrillé régulier servant de guide de dessin de précision pour les graphiques mathématiques, les schémas techniques, l'architecture et les cartes de jeux de rôle."
      },
      {
        q: "Comment imprimer à l'échelle 1:1 exacte sans distorsion ?",
        a: "Fixez l'échelle d'impression à 100% dans votre lecteur PDF ou navigateur et décochez 'Ajuster à la page'. Vérifiez ensuite la barre de 50mm avec une règle."
      },
      {
        q: "L'outil est-il totalement gratuit pour les cours et les entreprises ?",
        a: "Oui, Graph Paper Printer est 100% gratuit, sans inscription, sans abonnement et sans filigrane obligatoire. Vous pouvez imprimer autant de feuilles que nécessaire."
      },
      {
        q: "Quelle est la différence entre papier quadrillé standard et isométrique ?",
        a: "Le papier standard utilise des carreaux à 90°, tandis que le papier isométrique utilise des triangles équilatéraux à 60° conçus pour représenter des objets 3D sans déformation de perspective."
      }
    ]
  },
  de: {
    guideBadge: "Kompletter Leitfaden & Technische Referenz",
    heroH2: "Millimeterpapier Drucken Kostenlos: Der Präzisions-Online-Generator",
    heroLead: "Willkommen bei Graph Paper Printer (graph-paper-printer.com), der modernen Online-Plattform für kostenloses Millimeterpapier und kariertes Papier im exakten 1:1 Maßstab. Ob für Algebra, Physiklabore, 3D-Isometrie oder Rollenspielkarten – erstellen und drucken Sie maßhaltige Vorlagen in Sekundenschnelle.",
    whyTitle: "Warum Millimeterpapier online mit unserer Vektor-Engine drucken?",
    whyP1: "Veraltete Webseiten bieten nur pixelige Scans oder veraltete PDFs an, die beim Drucken unscharf werden und falsche Maße aufweisen. Unsere browserbasierte Vektor-Engine berechnet jedes Raster mathematisch exakt auf den Millimeter genau.",
    whyP2: "Dank nativer SVG- und jsPDF-Technologie erhalten Sie gestochen scharfe Vektordateien mit über 1200 DPI, die auf jedem Drucker ohne Skalierungsfehler gedruckt werden können.",
    popularTitle: "Beliebte Druckvorlagen für Millimeterpapier als PDF",
    card1Title: "Kariertes Papier & Metrisches Raster",
    card1Desc: "5mm Metrisches Millimeterpapier, 1/4\" Quad und 10 Kästchen pro Zoll mit anpassbaren Hauptlinien für MINT-Fächer.",
    card1Link: "5mm Millimeterpapier PDF Drucken →",
    card2Title: "Isometrisches 3D-Raster",
    card2Desc: "30°/60° gleichseitiges Dreiecksraster für 3D-Skizzen, CAD-Entwürfe, Architektur und räumliche Zeichnungen.",
    card2Link: "Isometrie 3D PDF Drucken →",
    card3Title: "Hexagonale Schlachtfeldkarten",
    card3Desc: "Präzise Sechseckraster für D&D-Rollenspiele, Wargaming-Tabletop-Karten und Strukturformeln der organischen Chemie.",
    card3Link: "Hexagon-Raster PDF Drucken →",
    card4Title: "Cornell-Notizen & Punktraster",
    card4Desc: "Strukturierte Cornell-Lernvorlagen und minimalistische 5mm Punktraster (Dot Grid) für Bullet Journals.",
    card4Link: "Cornell-Notizen PDF Drucken →",
    hierarchyTitle: "Linienhierarchie: Feinlinien vs. Hauptakzentlinien",
    hierarchyDesc: "Professionelles Millimeterpapier benötigt klare Kontraste, damit Kästchenblöcke ohne Anstrengung gezählt werden können.",
    minorLinesTitle: "Feinlinien (Kästchengitter)",
    minorLinesDesc: "Passen Sie Stärke (0.15 pt bis 2.00 pt) und Deckkraft an, damit Bleistift- und Stiftnotizen optimal lesbar bleiben.",
    majorLinesTitle: "Hauptlinien (Blockgrenzen)",
    majorLinesDesc: "Heben Sie jede 5. oder 10. Unterteilung durch dickere Linien (0.50 pt bis 3.50 pt) hervor, um klare Messblöcke zu schaffen.",
    table1Title: "Vergleich gängiger Rasterformate und Spezifikationen",
    table1Subtitle: "Wählen Sie das optimale Raster für Schule, Studium, Ingenieurwesen oder Handwerk:",
    colGridStyle: "Rastertyp",
    colSpacing: "Standard-Abstand",
    colMajorFreq: "Hauptlinien-Frequenz",
    colUseCases: "Haupteinsatzbereiche",
    colColor: "Empfohlene Linienfarbe",
    specsRows: [
      { style: "5mm Metrisches Millimeterpapier", spacing: "5.0 mm", majorFreq: "Jede 5. Linie (25 mm)", useCases: "MINT-Bildung, Physik-Diagramme, Laborprotokolle", colorName: "Ingenieurgrün", colorHex: "#15803d" },
      { style: "1/4\" Zoll-Kariertes Papier", spacing: "0.25 Zoll (6,35 mm)", majorFreq: "Jede 4. Linie (1.0 Zoll)", useCases: "Schulmathematik, Geometrie, Schreinerpläne", colorName: "Blaupausen-Blau", colorHex: "#0284c7" },
      { style: "10 Kästchen pro Zoll", spacing: "0.10 Zoll (2,54 mm)", majorFreq: "Jede 10. Linie (1.0 Zoll)", useCases: "Dezimale Ingenieur-Plots, Leiterplatten, Präzisionszeichnung", colorName: "Dunkel-Smaragd", colorHex: "#166534" },
      { style: "5mm Punktraster (Dot Grid)", spacing: "5.0 mm Teilung", majorFreq: "Diskrete 1.2 pt Punkte", useCases: "Bullet Journaling (BuJo), UI-Wireframes, Handlettering", colorName: "Schiefergrau", colorHex: "#64748b" },
      { style: "Isometrisches 3D-Raster", spacing: "6.0 mm (30°/60°)", majorFreq: "Gleichseitige Dreiecke", useCases: "3D-Rohrleitungspläne, Axonometrie, räumliches Zeichnen", colorName: "Graphit-Anthrazit", colorHex: "#475569" },
      { style: "Hexagon-Schlachtfeldkarte", spacing: "12,7 mm (0,5 Zoll)", majorFreq: "Spitze / Kante oben", useCases: "D&D-Rollenspiele, Wargaming-Gelände, organische Chemie", colorName: "Tiefschiefer", colorHex: "#334155" },
      { style: "Halb- & Doppellogarithmisch", spacing: "1 bis 5 Dekaden", majorFreq: "Dekaden-Grenzen", useCases: "Frequenzgänge, Akustik, exponentielle Wachstumsplots", colorName: "Ingenieur-Violett", colorHex: "#7c3aed" }
    ],
    table2Title: "Unterstützte Papierformate und Druckabmessungen",
    table2Subtitle: "Exakte Millimeter- und Zollmaße nach internationalen Standards:",
    colFormat: "Format",
    colDimsMm: "Maße (mm)",
    colDimsIn: "Maße (Zoll)",
    colAspect: "Seitenverhältnis",
    colRegion: "Standardregion",
    calibTitle: "So drucken Sie Millimeterpapier im exakten 1:1 Maßstab (100%)",
    calibSubtitle: "Wichtige Druckereinstellungen zur Gewährleistung absoluter Maßhaltigkeit:",
    calibStep1Title: "Papierformat im Generator abstimmen",
    calibStep1Desc: "Stellen Sie sicher, dass das im Generator gewählte Format (z. B. A4) mit dem Papier in Ihrem Druckerfach übereinstimmt.",
    calibStep2Title: "Vektor-PDF herunterladen oder direkt drucken",
    calibStep2Desc: "Klicken Sie auf 'PDF Herunterladen' für eine gestochen scharfe Vektordatei oder direkt auf 'Drucken'.",
    calibStep3Title: "Druckskalierung auf '100%' oder 'Tatsächliche Größe' setzen",
    calibStep3Desc: "Deaktivieren Sie im Druckdialog 'Auf Seite anpassen' und wählen Sie zwingend 100% Skalierung.",
    calibStep4Title: "Mit dem 50mm Kontrollbalken nachmessen",
    calibStep4Desc: "Legen Sie ein Lineal an den 50mm Prüfbalken am Seitenende an. 50mm müssen genau 5,0 cm entsprechen.",
    faqTitle: "Häufig gestellte Fragen (FAQ) zum Drucken von Millimeterpapier",
    faqSubtitle: "Alles Wissenswerte zu Skalierung, Rasterarten und kostenloser Nutzung.",
    faqs: [
      {
        q: "Was ist Millimeterpapier und wofür wird es verwendet?",
        a: "Millimeterpapier ist ein mit feinen Linien oder Punkten bedrucktes Papier mit exakten Abständen. Es dient für mathematische Funktionsgraphen, technische Skizzen, Baupläne und Rollenspiel-Karten."
      },
      {
        q: "Wie stelle ich sicher, dass der Druck 100% maßstabsgetreu ist?",
        a: "Wählen Sie im Druckdialog immer '100%' oder 'Tatsächliche Größe' und schalten Sie 'An Seite anpassen' aus. Prüfen Sie das Ergebnis mit dem 50mm Kontrollbalken."
      },
      {
        q: "Ist die Nutzung von Graph Paper Printer wirklich komplett kostenlos?",
        a: "Ja, zu 100% kostenlos ohne Registrierung, ohne versteckte Abos und ohne Wasserzeichen. Sie können beliebig viele PDF-Vorlagen für Schule, Beruf oder Privatgebrauch erstellen."
      },
      {
        q: "Was unterscheidet normales Millimeterpapier von isometrischem Papier?",
        a: "Normales Papier hat 90°-Rechtecke, während isometrisches Papier aus 60°-Dreiecken besteht, um dreidimensionale Körper ohne perspektivische Verzerrung maßhaltig darzustellen."
      }
    ]
  },
  pt: {
    guideBadge: "Guia Definitivo e Referência Técnica",
    heroH2: "Imprimir Papel Milimetrado Grátis: Gerador de Papel Quadriculado Online",
    heroLead: "Bem-vindo ao Graph Paper Printer (graph-paper-printer.com), a plataforma online líder para imprimir papel milimetrado e quadriculado grátis na escala física 1:1 exata. Seja para matemática, relatórios de laboratório, desenho isométrico 3D ou mapas de RPG, personalize e imprima em segundos.",
    whyTitle: "Por que Imprimir Papel Milimetrado Online com Nosso Motor Vetorial?",
    whyP1: "Sites antigos forçam downloads de imagens rasterizadas que saem borradas e fora de escala na impressora. Nosso gerador calcula as coordenadas vetoriais com precisão milimétrica 1:1 diretamente no navegador.",
    whyP2: "Com nossa engine SVG e jsPDF, seus arquivos PDF são exportados a mais de 1200 DPI reais, mantendo linhas nítidas em qualquer impressora doméstica ou profissional.",
    popularTitle: "Modelos Populares de Papel Quadriculado em PDF",
    card1Title: "Engenharia & Quadriculado Padrão",
    card1Desc: "Papel milimetrado de 5mm, quadriculado 1/4\" e 10 blocos por polegada com linhas principais ajustáveis para ciências e exatas.",
    card1Link: "Imprimir PDF Métrico 5mm →",
    card2Title: "Desenho Isométrico 3D",
    card2Desc: "Grade triangular equilátera de 30°/60° projetada para esboços CAD, projetos arquitetônicos e modelagem 3D.",
    card2Link: "Imprimir PDF Isométrico 3D →",
    card3Title: "Mapas Hexagonais de RPG",
    card3Desc: "Hexágonos regulares de precisão para mapas táticos de D&D, jogos de tabuleiro e diagramas de química orgânica.",
    card3Link: "Imprimir PDF Hexagonal →",
    card4Title: "Notas Cornell & Papel Pontilhado",
    card4Desc: "Layouts estruturados Cornell para estudos e matrizes pontilhadas de 5mm para bullet journaling.",
    card4Link: "Imprimir PDF Notas Cornell →",
    hierarchyTitle: "Hierarquia de Linhas: Linhas Finas vs. Linhas Principais",
    hierarchyDesc: "Papéis milimetrados técnicos profissionais exigem contraste visual nítido para contagem rápida de blocos sem cansar a vista.",
    minorLinesTitle: "Linhas Internas (Células Básicas)",
    minorLinesDesc: "Ajuste a espessura (0.15 pt a 2.00 pt) e opacidade para que suas anotações a lápis ou caneta fiquem 100% legíveis.",
    majorLinesTitle: "Linhas Principais (Blocos de Destaque)",
    majorLinesDesc: "Destaque a cada 5 ou 10 divisões com traço reforçado (0.50 pt a 3.50 pt) para formar blocos estruturados de medição.",
    table1Title: "Comparativo de Formatos e Especificações de Grade",
    table1Subtitle: "Escolha o modelo de grade ideal para suas aulas, projetos de engenharia ou trabalhos manuais:",
    colGridStyle: "Estilo de Grade",
    colSpacing: "Espaçamento Padrão",
    colMajorFreq: "Frequência de Linha Principal",
    colUseCases: "Usos Principais",
    colColor: "Cor Recomendada",
    specsRows: [
      { style: "Quadriculado Métrico 5mm", spacing: "5.0 mm", majorFreq: "A cada 5 linhas (25 mm)", useCases: "Educação STEM, relatórios de física, cadernos de laboratório", colorName: "Verde Engenharia", colorHex: "#15803d" },
      { style: "Quadriculado Imperial 1/4\"", spacing: "0.25 pol (6.35 mm)", majorFreq: "A cada 4 linhas (1.0 pol)", useCases: "Álgebra, geometria escolar, plantas de marcenaria", colorName: "Azul Ciano Técnico", colorHex: "#0284c7" },
      { style: "10 Quadros por Polegada", spacing: "0.10 pol (2.54 mm)", majorFreq: "A cada 10 linhas (1.0 pol)", useCases: "Gráficos decimais, circuitos PCB, desenho técnico", colorName: "Esmeralda Escuro", colorHex: "#166534" },
      { style: "Grade de Pontos 5mm", spacing: "Passo de 5.0 mm", majorFreq: "Pontos sutis de 1.2 pt", useCases: "Bullet journaling (BuJo), wireframes de UI, caligrafia", colorName: "Cinza Ardósia", colorHex: "#64748b" },
      { style: "Grade Isométrica 3D", spacing: "6.0 mm (30°/60°)", majorFreq: "Triângulos equiláteros", useCases: "Esquemas de tubulação 3D, vistas axonométricas, desenho 3D", colorName: "Grafite Carvão", colorHex: "#475569" },
      { style: "Mapa Hexagonal de RPG", spacing: "12.7 mm (0.5 pol)", majorFreq: "Vértice / Lado no topo", useCases: "Encontros de D&D e RPG, mapas táticos, química orgânica", colorName: "Ardósia Escura", colorHex: "#334155" },
      { style: "Semi-Log e Log-Log", spacing: "1 a 5 Décadas", majorFreq: "Limites de década", useCases: "Resposta em frequência, acústica, curvas exponenciais", colorName: "Púrpura Técnico", colorHex: "#7c3aed" }
    ],
    table2Title: "Formatos de Papel e Dimensões Físicas",
    table2Subtitle: "Projetado com limites físicos exatos em milímetros e polegadas:",
    colFormat: "Formato",
    colDimsMm: "Dimensões (mm)",
    colDimsIn: "Dimensões (pol)",
    colAspect: "Proporção",
    colRegion: "Região Padrão",
    calibTitle: "Como Imprimir Papel Milimetrado na Escala 100% 1:1 Exata",
    calibSubtitle: "Instruções fundamentais de configuração para manter o rigor milimétrico:",
    calibStep1Title: "Verifique o Formato do Papel",
    calibStep1Desc: "Assegure-se de que o papel selecionado no gerador (A4 ou Carta) corresponda ao papel físico na bandeja da impressora.",
    calibStep2Title: "Baixe o PDF Vetorial ou Imprima",
    calibStep2Desc: "Clique em 'Baixar PDF' para obter um arquivo nítido a 1200+ DPI ou em 'Imprimir' para abrir o diálogo de impressão.",
    calibStep3Title: "Defina a Escala em '100%' ou 'Tamanho Real'",
    calibStep3Desc: "No diálogo de impressão do navegador ou leitor de PDF, desative 'Ajustar à página' e marque sempre 100%.",
    calibStep4Title: "Meça com a Régua de Calibração de 50mm",
    calibStep4Desc: "Coloque uma régua física sobre a barra de 50mm impressa no rodapé para validar a precisão 1:1.",
    faqTitle: "Perguntas Frequentes sobre Papel Milimetrado",
    faqSubtitle: "Tire todas as suas dúvidas sobre escalas, formatos e impressão gratuita.",
    faqs: [
      {
        q: "O que é papel milimetrado e para que serve?",
        a: "É um papel com linhas finas ou pontos em intervalos regulares para suporte a cálculos matemáticos, gráficos físicos, desenho técnico e mapas de RPG."
      },
      {
        q: "Como garantir que a impressão saia no tamanho exato 1:1?",
        a: "Configure a escala em 100% ou 'Tamanho Real' e desative 'Ajustar à página'. Meça a barra de 50mm no rodapé com uma régua."
      },
      {
        q: "O uso é gratuito para escolas e empresas?",
        a: "Sim, 100% gratuito sem contas, cadastros ou assinaturas. Você pode baixar e imprimir quantos PDFs desejar."
      },
      {
        q: "Qual a diferença entre papel milimetrado e isométrico?",
        a: "O papel comum tem quadrados ortogonais de 90°, enquanto o isométrico usa triângulos a 60° para desenho tridimensional sem distorção de perspectiva."
      }
    ]
  },
  ko: {
    guideBadge: "모눈종이 인쇄 종합 가이드 & 기술 사양",
    heroH2: "모눈종이 인쇄 무료: 정밀 온라인 방안지 생성기",
    heroLead: "Graph Paper Printer(graph-paper-printer.com)에 오신 것을 환영합니다. 1:1 실측 축척으로 모눈종이와 방안지를 자유롭게 디자인하고 무료로 인쇄할 수 있는 전문 도구입니다. 5mm 모눈, 도트 방안지, 등각 투영(아이소메트릭), 육각형(헥스), 코넬 노트 등 다양한 PDF를 즉시 생성하세요.",
    whyTitle: "벡터 엔진으로 온라인에서 모눈종이를 인쇄해야 하는 이유",
    whyP1: "기존 웹사이트의 저화질 스캔 이미지나 오래된 PDF는 인쇄 시 선이 번지고 눈금 크기가 왜곡됩니다. 본 서비스는 브라우저 내부 벡터 엔진을 통해 정확한 1:1 실측 밀리미터 치수로 렌더링합니다.",
    whyP2: "SVG 및 jsPDF 기술로 생성되는 1200+ DPI급 초고해상도 벡터 PDF는 어떤 프린터에서도 선명하고 오차 없는 출력을 보장합니다.",
    popularTitle: "인기 인쇄용 모눈종이 PDF 양식",
    card1Title: "공학용 모눈 & 직교 격자",
    card1Desc: "표준 5mm 메트릭 모눈, 1/4인치 방안지 및 10칸/인치 정밀 격자. 주요 굵은 선 간격을 자유롭게 지정 가능.",
    card1Link: "5mm 모눈종이 PDF 인쇄 →",
    card2Title: "등각 투영 3D 제도 격자",
    card2Desc: "30°/60°/90° 정삼각형 그리드로 3D 스케치, 배관 도면, 건축 투시도 및 입체 게임 맵 제작에 최적화.",
    card2Link: "아이소메트릭 PDF 인쇄 →",
    card3Title: "육각형 헥스 맵",
    card3Desc: "TRPG 전투 지도, 보드게임 타일, 유기화학 벤젠고리 구조식 작도에 사용되는 정육각형 방안지.",
    card3Link: "헥스 방안지 PDF 인쇄 →",
    card4Title: "코넬 노트 & 도트 방안지",
    card4Desc: "강의 필기 및 요약용 코넬식 양식과 다이어리, 불렛저널 작성에 최적화된 5mm 도트 매트릭스.",
    card4Link: "코넬 노트 PDF 인쇄 →",
    hierarchyTitle: "선의 계층 구조: 기본 모눈선 vs. 주요 강조선",
    hierarchyDesc: "전문 제도용 방안지는 눈의 피로 없이 빠르게 칸 수를 셀 수 있도록 선 굵기의 명확한 계층이 필요합니다.",
    minorLinesTitle: "기본 눈금선 (모눈 세부선)",
    minorLinesDesc: "선 두께(0.15 pt ~ 2.00 pt)와 투명도를 조절하여 연필이나 볼펜 필기가 선명하게 보이도록 설정합니다.",
    majorLinesTitle: "주요 강조선 (블록 경계선)",
    majorLinesDesc: "5칸 또는 10칸마다 굵은 선(0.50 pt ~ 3.50 pt)을 배치하여 큰 블록 단위로 쉽게 치수를 파악할 수 있습니다.",
    table1Title: "표준 모눈종이 규격 및 사양 비교",
    table1Subtitle: "학습, 엔지니어링, 제도 또는 디자인 목적에 맞는 최적의 그리드를 선택하세요:",
    colGridStyle: "그리드 종류",
    colSpacing: "표준 눈금 간격",
    colMajorFreq: "주요 강조선 주기",
    colUseCases: "주요 용도",
    colColor: "권장 선 색상",
    specsRows: [
      { style: "5mm 메트릭 방안지", spacing: "5.0 mm", majorFreq: "5줄마다 (25 mm)", useCases: "STEM 교육, 물리 실험 보고서, 수학 그래프", colorName: "엔지니어링 그린", colorHex: "#15803d" },
      { style: "1/4인치 인치 모눈종이", spacing: "0.25인치 (6.35 mm)", majorFreq: "4줄마다 (1.0인치)", useCases: "대수학, 기하학, 목공 설계 도면", colorName: "청사진 블루", colorHex: "#0284c7" },
      { style: "10칸/인치 정밀 모눈", spacing: "0.10인치 (2.54 mm)", majorFreq: "10줄마다 (1.0인치)", useCases: "정밀 공학 도표, PCB 회로 설계, 세밀한 도면", colorName: "다크 에메랄드", colorHex: "#166534" },
      { style: "5mm 도트 방안지", spacing: "5.0 mm 간격", majorFreq: "1.2 pt 미세 도트", useCases: "불렛 저널 (BuJo), UI 와이어프레임, 캘리그라피", colorName: "슬레이트 그레이", colorHex: "#64748b" },
      { style: "등각 투영 3D 그리드 (아이소)", spacing: "6.0 mm (30°/60°)", majorFreq: "정삼각형 격자", useCases: "3D 배관도, 축측 투영도, 입체 스케치, 게임 맵", colorName: "흑연 차콜", colorHex: "#475569" },
      { style: "육각형 전투 맵 (헥스)", spacing: "12.7 mm (0.5인치)", majorFreq: "뾰족한 / 평평한 위쪽", useCases: "TRPG 전투 지도, 워게임 지형도, 유기화학 구조식", colorName: "딥 슬레이트", colorHex: "#334155" },
      { style: "편대수 & 양대수 방안지", spacing: "1~5 디케이드", majorFreq: "디케이드 경계선", useCases: "주파수 응답 곡선, 음향 측정, 지수함수 그래프", colorName: "엔지니어링 퍼플", colorHex: "#7c3aed" }
    ],
    table2Title: "지원 용지 규격 및 출력 치수",
    table2Subtitle: "국제 ISO 표준 및 북미 규격에 맞춘 정확한 물리 치수:",
    colFormat: "용지 규격",
    colDimsMm: "치수 (mm)",
    colDimsIn: "치수 (인치)",
    colAspect: "종횡비",
    colRegion: "주요 사용 지역",
    calibTitle: "모눈종이를 정확한 1:1 실측 축척(100%)으로 인쇄하는 방법",
    calibSubtitle: "프린터 자동 축소로 인한 오차를 방지하기 위한 핵심 설정:",
    calibStep1Title: "용지 규격 일치 확인",
    calibStep1Desc: "프린터 트레이의 실제 용지(A4 등)와 화면 설정이 일치하는지 확인합니다.",
    calibStep2Title: "PDF 다운로드 또는 인쇄 클릭",
    calibStep2Desc: "'PDF 다운로드'로 벡터 파일을 저장하거나 '인쇄'를 눌러 브라우저 인쇄를 실행합니다.",
    calibStep3Title: "인쇄 비율을 반드시 '100%' 또는 '실제 크기'로 설정",
    calibStep3Desc: "인쇄 설정에서 '용지에 맞춤'을 해제하고 배율을 반드시 100%로 고정하세요.",
    calibStep4Title: "50mm 보정자로 실측 검증",
    calibStep4Desc: "출력물 하단의 50mm 눈금자에 실제 자를 대어 정확히 5.0cm가 맞는지 확인합니다.",
    faqTitle: "모눈종이 인쇄 관련 자주 묻는 질문 (FAQ)",
    faqSubtitle: "눈금 정밀도, 용지 규격, 무료 사용에 관한 안내입니다.",
    faqs: [
      {
        q: "모눈종이란 무엇이며 어떤 용도로 사용되나요?",
        a: "모눈종이는 일정한 간격의 격자선이나 점이 인쇄된 용지로 수학 함수 그래프, 물리 실험 도표, 건축 제도, 불렛 저널, TRPG 맵 제작 등에 널리 쓰입니다."
      },
      {
        q: "인쇄할 때 1:1 실측 치수를 정확하게 맞추는 방법은?",
        a: "인쇄 설정에서 배율을 '100%' 또는 '실제 크기'로 지정하고 '용지에 맞춤'을 끄세요. 출력 후 하단의 50mm 보정자로 검증할 수 있습니다."
      },
      {
        q: "수업용이나 상업적 용도로 무료 인쇄가 가능한가요?",
        a: "네, 회원가입이나 결제 없이 100% 무료이며, 학교 수업, 개인 학습, 비즈니스 및 상업적 목적으로 제한 없이 사용하실 수 있습니다."
      },
      {
        q: "일반 모눈종이와 아이소메트릭 방안지의 차이는?",
        a: "일반 모눈종이는 90도 직교 사각형이지만, 아이소메트릭은 60도 정삼각형 격자로 구성되어 3차원 입체물을 왜곡 없이 그리는 데 적합합니다."
      }
    ]
  },
  it: {
    guideBadge: "Guida Definitiva e Riferimento Tecnico",
    heroH2: "Stampa Carta Millimetrata Gratis: Generatore Online ad Alta Precisione",
    heroLead: "Benvenuti su Graph Paper Printer (graph-paper-printer.com), la piattaforma online dedicata alla stampa gratuita di carta millimetrata e a quadretti in scala fisica 1:1 esatta. Crea fogli per matematica, relazioni di laboratorio, griglie isometriche 3D o mappe esagonali per giochi di ruolo in pochi istanti.",
    whyTitle: "Perché Stampare Carta Millimetrata Online con il Nostro Motore Vettoriale?",
    whyP1: "I vecchi siti offrono solo immagini raster o PDF a bassa risoluzione che risultano sgranati e con misure errate. Il nostro generatore calcola la geometria in coordinate vettoriali con precisione millimetrica 1:1 reale direttamente nel browser.",
    whyP2: "Grazie alla tecnologia SVG e jsPDF, i file PDF esportati raggiungono oltre 1200 DPI nativi, garantendo linee nitidissime su qualsiasi stampante domestica o da ufficio.",
    popularTitle: "Modelli Popolari di Carta a Quadretti in PDF",
    card1Title: "Ingegneria & Quadretti Standard",
    card1Desc: "Carta millimetrata da 5mm, quadretti da 1/4\" e 10 quadretti per pollice con linee di riferimento marcate per materie STEM.",
    card1Link: "Stampa PDF Metrico 5mm →",
    card2Title: "Disegno Isometrico 3D",
    card2Desc: "Griglia a triangoli equilateri 30°/60° progettata per schizzi CAD, architettura e grafica 3D senza distorsione prospettica.",
    card2Link: "Stampa PDF Isometrico 3D →",
    card3Title: "Mappe Esagonali GdR",
    card3Desc: "Esagoni regolari di precisione per mappe tattiche di D&D, wargame e formule di chimica organica.",
    card3Link: "Stampa PDF Esagonale →",
    card4Title: "Appunti Cornell & Carta a Puntini",
    card4Desc: "Layout Cornell per studenti e matrici a puntini da 5mm ideali per bullet journaling.",
    card4Link: "Stampa PDF Appunti Cornell →",
    hierarchyTitle: "Gerarchia delle Linee: Linee Fini vs. Linee Principali",
    hierarchyDesc: "La carta tecnica professionale richiede un netto contrasto visivo per contare i blocchi senza affaticare la vista.",
    minorLinesTitle: "Linee Interne (Quadretti Base)",
    minorLinesDesc: "Regola lo spessore (da 0.15 pt a 2.00 pt) e l'opacità in modo che gli appunti a matita e penna restino perfettamente leggibili.",
    majorLinesTitle: "Linee Principali (Blocchi di Riferimento)",
    majorLinesDesc: "Evidenzia ogni 5 o 10 divisioni con un tratto più spesso (da 0.50 pt a 3.50 pt) per creare blocchi strutturati.",
    table1Title: "Confronto dei Formati e delle Specifiche di Griglia",
    table1Subtitle: "Scegli il modello ottimale per le tue lezioni, progetti di ingegneria o creazioni artistiche:",
    colGridStyle: "Stile di Griglia",
    colSpacing: "Spaziatura Standard",
    colMajorFreq: "Frequenza Linee Principali",
    colUseCases: "Usi Principali",
    colColor: "Colore Consigliato",
    specsRows: [
      { style: "Carta Millimetrata 5mm", spacing: "5.0 mm", majorFreq: "Ogni 5 righe (25 mm)", useCases: "Educazione STEM, fisica, relazioni di laboratorio", colorName: "Verde Ingegneria", colorHex: "#15803d" },
      { style: "Quadretti Imperiali 1/4\"", spacing: "0.25 pol (6.35 mm)", majorFreq: "Ogni 4 righe (1.0 pol)", useCases: "Algebra scolastica, geometria, progetti falegnameria", colorName: "Blu Ciano Tecnico", colorHex: "#0284c7" },
      { style: "10 Quadretti per Pollice", spacing: "0.10 pol (2.54 mm)", majorFreq: "Ogni 10 righe (1.0 pol)", useCases: "Grafici decimali, circuiti PCB, disegni di precisione", colorName: "Smeraldo Scuro", colorHex: "#166534" },
      { style: "Griglia a Puntini 5mm", spacing: "Passo di 5.0 mm", majorFreq: "Puntini discreti da 1.2 pt", useCases: "Bullet journaling (BuJo), wireframe UI, lettering", colorName: "Grigio Ardesia", colorHex: "#64748b" },
      { style: "Griglia Isometrica 3D", spacing: "6.0 mm (30°/60°)", majorFreq: "Triangoli equilateri", useCases: "Schemi tubazioni 3D, viste assonometriche, disegno 3D", colorName: "Grafite Carbone", colorHex: "#475569" },
      { style: "Mappa Esagonale GdR", spacing: "12.7 mm (0.5 pol)", majorFreq: "Vertice / Lato in alto", useCases: "Mappe tattiche D&D e GdR, wargame, chimica organica", colorName: "Ardesia Profonda", colorHex: "#334155" },
      { style: "Semi-Log e Doppio-Log", spacing: "Da 1 a 5 Decadi", majorFreq: "Linee limite di decade", useCases: "Risposta in frequenza, acustica, curve esponenziali", colorName: "Viola Tecnico", colorHex: "#7c3aed" }
    ],
    table2Title: "Formati Carta e Dimensioni di Stampa",
    table2Subtitle: "Conformità rigorosa con gli standard ISO internazionali e nordamericani:",
    colFormat: "Formato",
    colDimsMm: "Dimensioni (mm)",
    colDimsIn: "Dimensioni (pollici)",
    colAspect: "Proporzioni",
    colRegion: "Regione di Riferimento",
    calibTitle: "Come Stampare Carta Millimetrata in Scala Reale 1:1 Esatta (100%)",
    calibSubtitle: "Impostazioni fondamentali per evitare riduzioni accidentali della stampante:",
    calibStep1Title: "Verifica il Formato Carta",
    calibStep1Desc: "Controlla che il formato selezionato nel generatore (es. A4) coincida con la carta caricata nella stampante.",
    calibStep2Title: "Scarica il PDF o Clicca su Stampa",
    calibStep2Desc: "Clicca su 'Scarica PDF' per un file vettoriale a 1200+ DPI o su 'Stampa' per aprire la finestra di stampa del browser.",
    calibStep3Title: "Imposta la Scala su '100%' o 'Dimensioni Effettive'",
    calibStep3Desc: "Nel dialogo di stampa, disattiva 'Adatta alla pagina' e fissa sempre la percentuale di scala al 100%.",
    calibStep4Title: "Verifica con il Righello di Calibrazione da 50mm",
    calibStep4Desc: "Appoggia un righello fisico sulla barra di calibrazione di 50mm in fondo al foglio per validare la scala 1:1.",
    faqTitle: "Domande Frequenti sulla Carta Millimetrata",
    faqSubtitle: "Tutto quello che c'è da sapere su scale, precisione e utilizzo gratuito.",
    faqs: [
      {
        q: "Cos'è la carta millimetrata e a cosa serve?",
        a: "È un foglio stampato con linee ortogonali o punti a intervalli regolari, impiegato per grafici matematici, calcoli scientifici, disegno tecnico e mappe di gioco."
      },
      {
        q: "Come stampare mantenendo le dimensioni fisiche 1:1 esatte?",
        a: "Imposta sempre la scala di stampa su 100% o 'Dimensioni effettive' e disattiva 'Adatta all'area stampabile'. Misura la barra da 50mm con un righello."
      },
      {
        q: "Il servizio è gratuito per studenti, docenti e professionisti?",
        a: "Sì, è 100% gratuito senza registrazione, senza pubblicità invasive e senza filigrane obbligatorie. Puoi scaricare e stampare liberamente."
      },
      {
        q: "Qual è la differenza tra carta a quadretti normale e isometrica?",
        a: "La carta normale ha maglie quadrate a 90°, mentre quella isometrica è composta da triangoli equilateri a 60° per disegnare oggetti tridimensionali senza scorcio prospettico."
      }
    ]
  }
};
