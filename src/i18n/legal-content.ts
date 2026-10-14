// src/i18n/legal-content.ts - Comprehensive Multi-Language Content for Legal & Info Pages
import type { Lang } from './ui';

export interface TermsContent {
  metaTitle: string;
  metaDesc: string;
  badge: string;
  heroTitle: string;
  heroSubtitle: string;
  lastUpdated: string;
  
  sec1Title: string;
  sec1Text: string;
  
  sec2Title: string;
  sec2Lead: string;
  cardPersonalTitle: string;
  cardPersonalDesc: string;
  cardCommercialTitle: string;
  cardCommercialDesc: string;
  cardGamingTitle: string;
  cardGamingDesc: string;
  cardRestrictedTitle: string;
  cardRestrictedDesc: string;
  
  sec3Title: string;
  sec3Text: string;
  calibAlertTitle: string;
  calibAlertText: string;
  
  sec4Title: string;
  sec4Text: string;
  
  sec5Title: string;
  sec5Text: string;
  
  sec6Title: string;
  sec6Text: string;
  
  sec7Title: string;
  sec7Text: string;
  
  ctaTitle: string;
  ctaSubtitle: string;
  ctaButton: string;
}

export interface PrivacyContent {
  metaTitle: string;
  metaDesc: string;
  badge: string;
  heroTitle: string;
  lastUpdated: string;
  
  summaryTitle: string;
  summaryText: string;
  
  sec1Title: string;
  sec1Lead: string;
  sec1List: string[];
  
  sec2Title: string;
  sec2Lead: string;
  sec2List: string[];
  sec2Foot: string;
  
  sec3Title: string;
  sec3Lead: string;
  sec3List: string[];
  
  sec4Title: string;
  sec4Text: string;
  
  sec5Title: string;
  sec5Text: string;
  
  sec6Title: string;
  sec6Text: string;
  
  sec7Title: string;
  sec7Text: string;
}

export interface AboutContent {
  metaTitle: string;
  metaDesc: string;
  badge: string;
  heroTitle: string;
  heroSubtitle: string;
  
  missionTitle: string;
  missionP1: string;
  missionP2: string;
  
  pillarsTitle: string;
  pillar1Title: string;
  pillar1Desc: string;
  pillar2Title: string;
  pillar2Desc: string;
  pillar3Title: string;
  pillar3Desc: string;
  pillar4Title: string;
  pillar4Desc: string;
  
  whoTitle: string;
  who1Title: string;
  who1Desc: string;
  who2Title: string;
  who2Desc: string;
  who3Title: string;
  who3Desc: string;
  
  ctaTitle: string;
  ctaSubtitle: string;
  ctaButton: string;
}

export interface ContactContent {
  metaTitle: string;
  metaDesc: string;
  badge: string;
  heroTitle: string;
  heroSubtitle: string;
  
  formTitle: string;
  formSubtitle: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  topicLabel: string;
  topicOptions: { value: string; label: string }[];
  messageLabel: string;
  messagePlaceholder: string;
  submitBtn: string;
  successMsg: string;
  
  directTitle: string;
  directDesc: string;
  quickHelpTitle: string;
  quickHelpLinks: { label: string; url: string }[];
  printTipTitle: string;
  printTipDesc: string;
}

export const TERMS_CONTENT: Record<Lang, TermsContent> = {
  en: {
    metaTitle: "Terms & Conditions · Graph Paper Printer",
    metaDesc: "Terms and Conditions of use for Graph Paper Printer (graph-paper-printer.com). Free for personal, academic, commercial, and tabletop gaming use.",
    badge: "Legal Documentation",
    heroTitle: "Terms and Conditions",
    heroSubtitle: "Clear, straightforward terms outlining your rights to generate, print, customize, and freely utilize our printable graph paper templates.",
    lastUpdated: "Last Updated: September 2026",
    sec1Title: "1. Agreement to Terms",
    sec1Text: "By accessing and utilizing Graph Paper Printer (graph-paper-printer.com), you agree to be bound by these Terms and Conditions and our Privacy Policy. If you do not agree to these terms, please discontinue using the service.",
    sec2Title: "2. Permitted Use & Free License",
    sec2Lead: "We believe high-precision mathematical grids and graph paper should be universally accessible without paywalls, subscriptions, or watermarks. Under these terms:",
    cardPersonalTitle: "Personal & Educational",
    cardPersonalDesc: "You may print unlimited copies for personal study, homework assignments, classroom handouts, laboratory logs, bullet journaling, and sketchbooks.",
    cardCommercialTitle: "Commercial & Professional",
    cardCommercialDesc: "Engineers, architects, craftspeople, and designers may use printed or exported sheets for client presentations, drafting, woodworking, and commercial manufacturing schematics.",
    cardGamingTitle: "Tabletop Gaming & RPGs",
    cardGamingDesc: "Dungeon Masters and game designers are free to generate hexagonal, square, or isometric maps for D&D, board games, miniature wargames, and published adventures.",
    cardRestrictedTitle: "Restrictions",
    cardRestrictedDesc: "You may not clone, scrape, reverse engineer the website code for malicious purposes, or resell the generator interface as your own proprietary software.",
    sec3Title: "3. Mathematical Accuracy & Printer Calibration",
    sec3Text: "Graph Paper Printer utilizes native PostScript/PDF coordinate systems (72 PostScript points per inch / 2.8346 points per mm) to ensure true 1:1 physical scale outputs.",
    calibAlertTitle: "Important Calibration Notice:",
    calibAlertText: "Physical accuracy on paper depends on your printer dialog settings. You must set \"Scale: 100%\" or \"Actual Size\" (disable \"Fit to Printable Area\" / \"Shrink oversized pages\") in your print dialog. While our vector code is exact, we cannot guarantee physical scale against miscalibrated printer hardware or incorrect user print scaling settings.",
    sec4Title: "4. Intellectual Property",
    sec4Text: "The software interface, interactive visual controls, brand assets, logos, and custom client-side grid algorithms comprising graph-paper-printer.com are the intellectual property of Graph Paper Printer. Standard geometric patterns (Cartesian grids, isometric dots, polar angles, logarithmic coordinates) are public domain mathematical constructs and are freely usable by you.",
    sec5Title: "5. Disclaimer of Warranties",
    sec5Text: "Graph Paper Printer is provided on an \"AS IS\" and \"AS AVAILABLE\" basis without warranties of any kind, whether express or implied. While we strive for absolute accuracy, high reliability, and continuous uptime, we make no guarantees that the service will be error-free, uninterrupted, or free of bugs.",
    sec6Title: "6. Limitation of Liability",
    sec6Text: "In no event shall Graph Paper Printer, its developers, or affiliates be liable for any indirect, incidental, consequential, or punitive damages resulting from the use or inability to use the generated templates or website tools (including but not limited to manufacturing defects, architectural drafting discrepancies, or printing costs).",
    sec7Title: "7. Modifications to Terms",
    sec7Text: "We reserve the right to revise or update these Terms and Conditions at any time. Any changes will be posted on this page with an updated \"Last Updated\" timestamp. Your continued use of the website following any changes signifies your acceptance of the updated terms.",
    ctaTitle: "Questions about our terms?",
    ctaSubtitle: "Ready to create and print your customized graph paper?",
    ctaButton: "Launch Generator"
  },
  es: {
    metaTitle: "Términos y Condiciones · Graph Paper Printer",
    metaDesc: "Términos y condiciones de uso de Graph Paper Printer (graph-paper-printer.com). Gratuito para uso personal, académico y comercial.",
    badge: "Documentación Legal",
    heroTitle: "Términos y Condiciones",
    heroSubtitle: "Términos claros y directos que otorgan plenos derechos para generar, imprimir, personalizar y utilizar libremente nuestras plantillas de papel milimetrado.",
    lastUpdated: "Última Actualización: Septiembre 2026",
    sec1Title: "1. Aceptación de los Términos",
    sec1Text: "Al acceder y utilizar Graph Paper Printer (graph-paper-printer.com), usted acepta quedar sujeto a estos Términos y Condiciones y a nuestra Política de Privacidad. Si no está de acuerdo con estos términos, le rogamos que deje de utilizar el servicio.",
    sec2Title: "2. Uso Permitido y Licencia Gratuita",
    sec2Lead: "Creemos que las cuadrículas matemáticas y el papel milimetrado de alta precisión deben ser universalmente accesibles sin muros de pago, suscripciones ni marcas de agua. Bajo estos términos:",
    cardPersonalTitle: "Personal y Educativo",
    cardPersonalDesc: "Puede imprimir copias ilimitadas para estudio personal, tareas escolares, material didáctico, registros de laboratorio, diarios de viñetas y cuadernos de dibujo.",
    cardCommercialTitle: "Comercial y Profesional",
    cardCommercialDesc: "Ingenieros, arquitectos, artesanos y diseñadores pueden utilizar las hojas impresas o exportadas para presentaciones a clientes, planos, carpintería y esquemas de fabricación.",
    cardGamingTitle: "Juegos de Mesa y Rol (RPG)",
    cardGamingDesc: "Los directores de juego y diseñadores son libres de generar mapas hexagonales, cuadrados o isométricos para D&D, juegos de mesa y campañas publicadas.",
    cardRestrictedTitle: "Restricciones",
    cardRestrictedDesc: "No puede clonar, extraer código mediante scraping, descompilar con fines maliciosos ni revender la interfaz del generador como software propietario propio.",
    sec3Title: "3. Precisión Matemática y Calibración de Impresión",
    sec3Text: "Graph Paper Printer utiliza sistemas de coordenadas PostScript/PDF nativos (72 puntos PostScript por pulgada / 2.8346 puntos por mm) para garantizar salidas a escala física 1:1 exacta.",
    calibAlertTitle: "Aviso Importante de Calibración:",
    calibAlertText: "La precisión física sobre el papel depende de los ajustes del cuadro de diálogo de su impresora. Debe seleccionar \"Escala: 100%\" o \"Tamaño Real\" (desactivando \"Ajustar al área imprimible\"). Aunque nuestro código vectorial es exacto, no podemos garantizar la escala física ante desajustes de hardware o escalas de impresión incorrectas.",
    sec4Title: "4. Propiedad Intelectual",
    sec4Text: "La interfaz de software, los controles visuales interactivos, las marcas y los algoritmos de cuadrícula de graph-paper-printer.com son propiedad intelectual de Graph Paper Printer. Los patrones geométricos estándar (cuadrículas cartesianas, puntos isométricos, coordenadas polares y logarítmicas) son construcciones de dominio público y de libre uso.",
    sec5Title: "5. Exención de Garantías",
    sec5Text: "Graph Paper Printer se proporciona \"TAL CUAL\" y \"SEGÚN DISPONIBILIDAD\", sin garantías de ningún tipo, explícitas o implícitas. Aunque nos esforzamos por lograr una precisión y disponibilidad absolutas, no garantizamos que el servicio esté libre de interrupciones o errores.",
    sec6Title: "6. Limitación de Responsabilidad",
    sec6Text: "En ningún caso Graph Paper Printer ni sus desarrolladores serán responsables de daños indirectos, incidentales o consecuentes derivados del uso o la imposibilidad de uso de las plantillas o herramientas generadas.",
    sec7Title: "7. Modificaciones a los Términos",
    sec7Text: "Nos reservamos el derecho de modificar o actualizar estos Términos y Condiciones en cualquier momento. Los cambios se publicarán en esta página con la fecha actualizada.",
    ctaTitle: "¿Preguntas sobre nuestros términos?",
    ctaSubtitle: "¿Listo para crear e imprimir su papel milimetrado personalizado?",
    ctaButton: "Abrir Generador"
  },
  ja: {
    metaTitle: "利用規約 · Graph Paper Printer",
    metaDesc: "Graph Paper Printer（graph-paper-printer.com）の利用規約。個人、学術、商用、TRPG等で完全無料でご利用いただけます。",
    badge: "利用規約・法的文書",
    heroTitle: "利用規約",
    heroSubtitle: "方眼紙および各種グリッドテンプレートの作成、印刷、カスタマイズ、商用利用に関する権利と規約を分かりやすく定めています。",
    lastUpdated: "最終更新日: 2026年9月",
    sec1Title: "1. 規約への同意",
    sec1Text: "Graph Paper Printer（graph-paper-printer.com）にアクセスおよびご利用いただくことにより、お客様は本利用規約およびプライバシーポリシーに同意したものとみなされます。同意いただけない場合は、本サービスのご利用をお控えください。",
    sec2Title: "2. 利用許諾および無料ライセンス",
    sec2Lead: "高精度な数学的方眼紙やグリッドテンプレートは、会員登録や透かし（ウォーターマーク）、有料サブスクリプションなしで誰でも自由に利用できるべきであると考えています。以下の条件に基づき自由に利用できます：",
    cardPersonalTitle: "個人・教育利用",
    cardPersonalDesc: "学習用ノート、宿題、授業用プリント、実験記録、バレットジャーナル、スケッチ用として無制限に印刷・配布いただけます。",
    cardCommercialTitle: "商用・業務利用",
    cardCommercialDesc: "エンジニア、建築士、デザイナー、職人の方々が、クライアントへのプレゼンテーション、設計製図、木工図面、製品製造用として自由にご利用いただけます。",
    cardGamingTitle: "TRPG・ボードゲーム",
    cardGamingDesc: "ダンジョンマスターやゲームクリエイターは、D&Dやミニチュアゲーム、同人誌、商業出版用のヘックスマップやアイソメマップを自由に作成・印刷できます。",
    cardRestrictedTitle: "禁止事項",
    cardRestrictedDesc: "本サイトのソースコードを不正に複製・スクレイピング・リバースエンジニアリングする行為、または本ジェネレーターを自社製ソフトウェアとして再販する行為を禁じます。",
    sec3Title: "3. 数学的精度と印刷キャリブレーション",
    sec3Text: "Graph Paper Printerは、PostScript/PDF標準座標系（72pt/inch、2.8346pt/mm）を用いて演算を行い、厳密な1:1実寸物理スケール出力を保証しています。",
    calibAlertTitle: "印刷時の重要なお知らせ:",
    calibAlertText: "用紙上の物理的な寸法精度は、お使いのプリンターの印刷ダイアログ設定に依存します。印刷時は必ず倍率を「100%」または「実際のサイズ」に設定し、「用紙に合わせて拡大/縮小」を無効にしてください。",
    sec4Title: "4. 知的財産権",
    sec4Text: "graph-paper-printer.comを構成するUIインターフェース、デザイン、ブランド資産、スクリプトアルゴリズムはGraph Paper Printerに帰属します。一般的な幾何学方眼パターン（方眼、ドット、極座標、対数等）はパブリックドメインの数学的幾何構造であり、制限なく自由にご利用いただけます。",
    sec5Title: "5. 免責事項",
    sec5Text: "本サービスは「現状有姿（AS IS）」かつ「提供可能な範囲」で提供され、明示的または黙示的な保証は一切行いません。正確性と安定性の維持に努めておりますが、エラーや中断が発生しないことを保証するものではありません。",
    sec6Title: "6. 責任の制限",
    sec6Text: "本サービスの利用または利用不能に起因して生じた損害（製造上の不具合、製図の差異、印刷費用等を含む）について、開発者および運営者は一切の責任を負いません。",
    sec7Title: "7. 規約の変更",
    sec7Text: "本利用規約は随時改訂されることがあります。改訂後の規約は本ページに更新日とともに掲載され、掲載後もサービスを継続して利用された場合は同意いただいたものとみなします。",
    ctaTitle: "規約についてご不明な点がありますか？",
    ctaSubtitle: "高精度な方眼紙を今すぐ作成・印刷できます。",
    ctaButton: "ジェネレーターを開く"
  },
  fr: {
    metaTitle: "Conditions d'Utilisation · Graph Paper Printer",
    metaDesc: "Conditions d'utilisation de Graph Paper Printer (graph-paper-printer.com). Gratuit pour usage personnel, éducatif et commercial.",
    badge: "Documentation Légale",
    heroTitle: "Conditions d'Utilisation",
    heroSubtitle: "Des conditions claires et transparentes définissant vos droits pour générer, imprimer, personnaliser et utiliser librement nos modèles de papier millimétré.",
    lastUpdated: "Dernière mise à jour : Septembre 2026",
    sec1Title: "1. Acceptation des Conditions",
    sec1Text: "En accédant et en utilisant Graph Paper Printer (graph-paper-printer.com), vous acceptez d'être lié par ces Conditions d'Utilisation et notre Politique de Confidentialité. Si vous n'acceptez pas ces conditions, veuillez cesser d'utiliser le service.",
    sec2Title: "2. Utilisation Autorisée & Licence Gratuite",
    sec2Lead: "Nous pensons que le papier millimétré et les grilles mathématiques de haute précision doivent être accessibles à tous sans paywall, abonnement ni filigrane. Sous ces conditions :",
    cardPersonalTitle: "Personnel & Éducatif",
    cardPersonalDesc: "Vous pouvez imprimer un nombre illimité de copies pour vos études, devoirs, cours scolaires, carnets de laboratoire, bullet journaling et carnets de croquis.",
    cardCommercialTitle: "Commercial & Professionnel",
    cardCommercialDesc: "Les ingénieurs, architectes, artisans et designers peuvent utiliser les feuilles imprimées ou exportées pour des présentations clients, plans et schémas techniques.",
    cardGamingTitle: "Jeux de Rôle & Jeux de Plateau",
    cardGamingDesc: "Les maîtres du jeu et concepteurs sont libres de générer des cartes hexagonales, carrées ou isométriques pour D&D, wargames et aventures publiées.",
    cardRestrictedTitle: "Restrictions",
    cardRestrictedDesc: "Il est interdit de cloner, aspirer (scraper), rétroconcevoir le code du site à des fins malveillantes ou de revendre l'interface comme votre propre logiciel propriétaire.",
    sec3Title: "3. Précision Mathématique & Calibrage d'Impression",
    sec3Text: "Graph Paper Printer utilise les systèmes de coordonnées PostScript/PDF natifs (72 points PostScript par pouce / 2,8346 points par mm) pour garantir une échelle physique réelle 1:1.",
    calibAlertTitle: "Avis Important sur le Calibrage :",
    calibAlertText: "La précision sur papier dépend des réglages de votre imprimante. Vous devez régler l'échelle sur \"100%\" ou \"Taille Réelle\" (désactiver \"Ajuster à la zone imprimable\").",
    sec4Title: "4. Propriété Intellectuelle",
    sec4Text: "L'interface logicielle, les commandes visuelles et les algorithmes de graph-paper-printer.com sont la propriété de Graph Paper Printer. Les motifs géométriques standards (quadrillages, points, coordonnées polaires/logarithmiques) appartiennent au domaine public.",
    sec5Title: "5. Exclusion de Garanties",
    sec5Text: "Le service est fourni \"EN L'ÉTAT\" et \"SELON DISPONIBILITÉ\", sans aucune garantie expresse ou implicite.",
    sec6Title: "6. Limitation de Responsabilité",
    sec6Text: "En aucun cas Graph Paper Printer ou ses développeurs ne pourront être tenus responsables de dommages indirects ou consécutifs résultant de l'utilisation des modèles.",
    sec7Title: "7. Modifications des Conditions",
    sec7Text: "Nous nous réservons le droit de modifier ces conditions à tout moment. Toute modification sera publiée sur cette page.",
    ctaTitle: "Des questions sur nos conditions ?",
    ctaSubtitle: "Prêt à créer et imprimer votre papier millimétré sur mesure ?",
    ctaButton: "Lancer le Générateur"
  },
  de: {
    metaTitle: "Nutzungsbedingungen (AGB) · Graph Paper Printer",
    metaDesc: "Nutzungsbedingungen für Graph Paper Printer (graph-paper-printer.com). Kostenlos für private, schulische und kommerzielle Zwecke.",
    badge: "Rechtliche Hinweise",
    heroTitle: "Nutzungsbedingungen",
    heroSubtitle: "Klare und transparente Bedingungen, die Ihnen volle Rechte zur Erstellung, Anpassung, zum Druck und zur freien Nutzung unserer Vorlagen gewähren.",
    lastUpdated: "Zuletzt aktualisiert: September 2026",
    sec1Title: "1. Zustimmung zu den Bedingungen",
    sec1Text: "Durch den Zugriff auf und die Nutzung von Graph Paper Printer (graph-paper-printer.com) erklären Sie sich mit diesen Nutzungsbedingungen und unserer Datenschutzerklärung einverstanden. Wenn Sie diesen Bedingungen nicht zustimmen, nutzen Sie den Dienst bitte nicht weiter.",
    sec2Title: "2. Erlaubte Nutzung & Kostenlose Lizenz",
    sec2Lead: "Wir sind überzeugt, dass hochpräzises Millimeterpapier und mathematische Raster ohne Bezahlschranken, Abonnements oder Wasserzeichen frei zugänglich sein sollten:",
    cardPersonalTitle: "Privat & Bildung",
    cardPersonalDesc: "Sie dürfen unbegrenzt viele Exemplare für persönliche Studien, Hausaufgaben, Unterrichtsmaterialien, Laborbücher, Bullet Journals und Skizzen drucken.",
    cardCommercialTitle: "Gewerblich & Beruflich",
    cardCommercialDesc: "Ingenieure, Architekten, Handwerker und Designer dürfen gedruckte oder exportierte Vorlagen für Kundenpräsentationen, Baupläne und technische Zeichnungen verwenden.",
    cardGamingTitle: "Tabletop-Spiele & RPGs",
    cardGamingDesc: "Spielleiter und Spieledesigner können hexagonale, quadratische oder isometrische Karten für D&D, Brettspiele und Publikationen frei erstellen und nutzen.",
    cardRestrictedTitle: "Einschränkungen",
    cardRestrictedDesc: "Es ist untersagt, den Code der Website zu klonen, per Web-Scraping abzugreifen, zurückzuentwickeln oder die Generator-Oberfläche als eigene Software weiterzuverkaufen.",
    sec3Title: "3. Mathematische Genauigkeit & Druckerkalibrierung",
    sec3Text: "Graph Paper Printer nutzt native PostScript/PDF-Koordinatensysteme (72 PostScript-Punkte pro Zoll / 2,8346 Punkte pro mm), um eine exakte physische 1:1-Skalierung zu gewährleisten.",
    calibAlertTitle: "Wichtiger Kalibrierungshinweis:",
    calibAlertText: "Die physische Genauigkeit auf dem Papier hängt von Ihren Druckereinstellungen ab. Stellen Sie im Druckdialog unbedingt die Skalierung auf \"100%\" oder \"Tatsächliche Größe\" ein (deaktivieren Sie \"Auf Seitengröße anpassen\").",
    sec4Title: "4. Geistiges Eigentum",
    sec4Text: "Die Benutzeroberfläche, Steuerelemente, Logos und clientseitigen Raster-Algorithmen von graph-paper-printer.com sind geistiges Eigentum von Graph Paper Printer. Standardmäßige geometrische Muster (kartesische Raster, isometrische Punkte, Polarkoordinaten) sind gemeinfreie mathematische Strukturen.",
    sec5Title: "5. Gewährleistungsausschluss",
    sec5Text: "Graph Paper Printer wird \"WIE BESEHEN\" und \"WIE VERFÜGBAR\" bereitgestellt, ohne ausdrückliche oder stillschweigende Gewährleistungen jeglicher Art.",
    sec6Title: "6. Haftungsbeschränkung",
    sec6Text: "In keinem Fall haften Graph Paper Printer oder seine Entwickler für indirekte oder Folgeschäden, die aus der Nutzung der erstellten Vorlagen entstehen.",
    sec7Title: "7. Änderungen der Bedingungen",
    sec7Text: "Wir behalten uns das Recht vor, diese Nutzungsbedingungen jederzeit zu aktualisieren. Änderungen werden auf dieser Seite veröffentlicht.",
    ctaTitle: "Fragen zu unseren Bedingungen?",
    ctaSubtitle: "Bereit, Ihr individuelles Millimeterpapier zu erstellen und zu drucken?",
    ctaButton: "Generator Öffnen"
  },
  pt: {
    metaTitle: "Termos e Condições · Graph Paper Printer",
    metaDesc: "Termos e Condições de uso do Graph Paper Printer (graph-paper-printer.com). Grátis para uso pessoal, acadêmico e comercial.",
    badge: "Documentação Legal",
    heroTitle: "Termos e Condições",
    heroSubtitle: "Termos claros e diretos que concedem direitos totais para gerar, imprimir, personalizar e utilizar livremente nossos modelos de papel milimetrado.",
    lastUpdated: "Última Atualização: Setembro de 2026",
    sec1Title: "1. Concordância com os Termos",
    sec1Text: "Ao acessar e utilizar o Graph Paper Printer (graph-paper-printer.com), você concorda em cumprir estes Termos e Condições e nossa Política de Privacidade. Caso não concorde, interrompa o uso do serviço.",
    sec2Title: "2. Uso Permitido e Licença Gratuita",
    sec2Lead: "Acreditamos que papéis milimetrados e grades matemáticas de alta precisão devem ser universalmente acessíveis, sem taxas, assinaturas ou marcas d'água. Sob estes termos:",
    cardPersonalTitle: "Pessoal e Educacional",
    cardPersonalDesc: "Você pode imprimir cópias ilimitadas para estudo, lições de casa, apostilas escolares, cadernos de laboratório, bullet journals e cadernos de desenho.",
    cardCommercialTitle: "Comercial e Profissional",
    cardCommercialDesc: "Engenheiros, arquitetos, marceneiros e designers podem usar as folhas impressas ou exportadas para apresentações a clientes, plantas e esquemas industriais.",
    cardGamingTitle: "Jogos de Tabuleiro e RPGs",
    cardGamingDesc: "Mestres de RPG e designers de jogos têm total liberdade para gerar mapas hexagonais, quadriculados ou isométricos para D&D e jogos de estratégia.",
    cardRestrictedTitle: "Restrições",
    cardRestrictedDesc: "É proibido clonar, fazer scraping, realizar engenharia reversa do código ou revender a interface do gerador como seu próprio software proprietário.",
    sec3Title: "3. Precisão Matemática e Calibração de Impressão",
    sec3Text: "O Graph Paper Printer utiliza o sistema nativo de coordenadas PostScript/PDF (72 pontos PostScript por polegada / 2,8346 pontos por mm) para garantir escala física 1:1 exata.",
    calibAlertTitle: "Aviso Importante de Calibração:",
    calibAlertText: "A precisão física na folha depende das configurações da sua impressora. Você deve definir a escala para \"100%\" ou \"Tamanho Real\" (desative \"Ajustar à página\").",
    sec4Title: "4. Propriedade Intelectual",
    sec4Text: "A interface, controles interativos e algoritmos do graph-paper-printer.com são propriedade intelectual do Graph Paper Printer. Padrões geométricos padrão são de domínio público.",
    sec5Title: "5. Isenção de Garantias",
    sec5Text: "O serviço é fornecido \"COMO ESTÁ\" e \"CONFORME DISPONÍVEL\", sem garantias de qualquer tipo, expressas ou implícitas.",
    sec6Title: "6. Limitação de Responsabilidade",
    sec6Text: "Em nenhum caso o Graph Paper Printer ou seus desenvolvedores serão responsáveis por quaisquer danos indiretos resultantes do uso das folhas geradas.",
    sec7Title: "7. Alterações nos Termos",
    sec7Text: "Reservamo-nos o direito de atualizar estes termos a qualquer momento. Alterações serão publicadas nesta página.",
    ctaTitle: "Dúvidas sobre nossos termos?",
    ctaSubtitle: "Pronto para criar e imprimir seu papel milimetrado personalizado?",
    ctaButton: "Abrir Gerador"
  },
  ko: {
    metaTitle: "이용약관 · Graph Paper Printer",
    metaDesc: "Graph Paper Printer(graph-paper-printer.com) 서비스 이용약관. 개인, 교육, 상업적 인쇄 모두 무료로 이용 가능합니다.",
    badge: "법적 고지 및 약관",
    heroTitle: "이용약관",
    heroSubtitle: "고정밀 모눈종이 템플릿의 생성, 인쇄, 맞춤 설정 및 자유로운 사용 권리를 명확하고 투명하게 규정합니다.",
    lastUpdated: "최종 수정일: 2026년 9월",
    sec1Title: "1. 약관의 동의",
    sec1Text: "Graph Paper Printer(graph-paper-printer.com)에 접속하여 서비스를 이용함으로써 귀하는 본 이용약관 및 개인정보처리방침에 동의하게 됩니다. 본 약관에 동의하지 않으시는 경우 서비스 이용을 중단해 주시기 바랍니다.",
    sec2Title: "2. 허용된 사용 및 무료 라이선스",
    sec2Lead: "우리는 고정밀 수학 방안지와 모눈종이가 결제 장벽, 유료 구독, 워터마크 없이 누구에게나 자유롭게 제공되어야 한다고 믿습니다. 다음 조건에 따라 무료로 이용하실 수 있습니다:",
    cardPersonalTitle: "개인 및 교육 목적",
    cardPersonalDesc: "개인 학습, 과제, 학교 수업용 유인물, 연구실 실험 노트, 불릿 저널, 스케치북 용도로 무제한 인쇄하여 사용할 수 있습니다.",
    cardCommercialTitle: "상업 및 전문 업무",
    cardCommercialDesc: "엔지니어, 건축가, 디자이너, 제작자가 고객 프레젠테이션, 도면 제도, 목공 설계, 상업용 제조 도면으로 인쇄물을 자유롭게 사용할 수 있습니다.",
    cardGamingTitle: "TRPG 및 보드게임",
    cardGamingDesc: "던전 마스터와 게임 제작자는 D&D, 보드게임, 미니어처 워게임용 육각형(헥스) 및 아이소메트릭 맵을 자유롭게 제작하고 출판물에 활용할 수 있습니다.",
    cardRestrictedTitle: "금지 사항",
    cardRestrictedDesc: "본 웹사이트의 코드를 무단 스크래핑하거나 역공학하는 행위, 또는 생성기 인터페이스를 자체 독점 소프트웨어로 재판매하는 행위는 엄격히 금지됩니다.",
    sec3Title: "3. 수학적 정밀도 및 인쇄 보정",
    sec3Text: "Graph Paper Printer는 네이티브 PostScript/PDF 좌표계(인치당 72포인트 / mm당 2.8346포인트)를 사용하여 수학적으로 정확한 1:1 실측 축척 출력을 보장합니다.",
    calibAlertTitle: "인쇄 시 중요 보정 안내:",
    calibAlertText: "종이 위의 물리적 크기 정확도는 프린터 인쇄 대화상자 설정에 영향을 받습니다. 반드시 배율을 \"100%\" 또는 \"실제 크기\"로 설정하고 \"용지에 맞춤\" 옵션을 해제해 주세요.",
    sec4Title: "4. 지식재산권",
    sec4Text: "graph-paper-printer.com의 소프트웨어 인터페이스와 브랜드 자산은 Graph Paper Printer의 지식재산입니다. 표준 기하학 모눈 패턴은 퍼블릭 도메인의 수학적 구성물로서 자유롭게 사용 가능합니다.",
    sec5Title: "5. 보증의 부인",
    sec5Text: "본 서비스는 어떠한 명시적 또는 묵시적 보증 없이 \"있는 그대로(AS IS)\" 제공됩니다.",
    sec6Title: "6. 책임의 제한",
    sec6Text: "Graph Paper Printer와 개발자는 생성된 템플릿 사용으로 인해 발생하는 간접적 손해에 대해 책임을 지지 않습니다.",
    sec7Title: "7. 약관의 변경",
    sec7Text: "본 약관은 수시로 변경될 수 있으며, 변경 사항은 본 페이지에 게시됩니다.",
    ctaTitle: "약관에 대해 궁금한 점이 있으신가요?",
    ctaSubtitle: "지금 바로 맞춤형 모눈종이를 제작하고 인쇄해 보세요.",
    ctaButton: "생성기 열기"
  },
  it: {
    metaTitle: "Termini e Condizioni · Graph Paper Printer",
    metaDesc: "Termini e condizioni d'uso di Graph Paper Printer (graph-paper-printer.com). Gratuito per uso personale, accademico e commerciale.",
    badge: "Documentazione Legale",
    heroTitle: "Termini e Condizioni",
    heroSubtitle: "Termini chiari e trasparenti che concedono pieni diritti per generare, stampare, personalizzare e utilizzare liberamente i nostri modelli di carta millimetrata.",
    lastUpdated: "Ultimo aggiornamento: Settembre 2026",
    sec1Title: "1. Accettazione dei Termini",
    sec1Text: "Accedendo e utilizzando Graph Paper Printer (graph-paper-printer.com), accetti di essere vincolato dai presenti Termini e Condizioni e dalla nostra Informativa sulla Privacy. Se non accetti questi termini, ti preghiamo di interrompere l'uso del servizio.",
    sec2Title: "2. Uso Consentito e Licenza Gratuita",
    sec2Lead: "Riteniamo che la carta millimetrata e le griglie di precisione debbano essere accessibili a tutti senza paywall, abbonamenti o filigrane. In base a questi termini:",
    cardPersonalTitle: "Personale ed Educativo",
    cardPersonalDesc: "Puoi stampare copie illimitate per studio personale, compiti a casa, dispense scolastiche, registri di laboratorio e bullet journal.",
    cardCommercialTitle: "Commerciale e Professionale",
    cardCommercialDesc: "Ingegneri, architetti, artigiani e designer possono utilizzare i fogli stampati per presentazioni a clienti, progetti e schemi tecnici di produzione.",
    cardGamingTitle: "Giochi da Tavolo e RPG",
    cardGamingDesc: "I Game Master e i progettisti di giochi sono liberi di creare mappe esagonali, quadrettate o isometriche per D&D e giochi di strategia.",
    cardRestrictedTitle: "Restrizioni",
    cardRestrictedDesc: "È vietato clonare, eseguire scraping o decodificare il codice del sito per scopi malevoli o rivendere l'interfaccia come software proprietario.",
    sec3Title: "3. Precisione Matematica e Calibrazione di Stampa",
    sec3Text: "Graph Paper Printer utilizza coordinate native PostScript/PDF (72 punti PostScript per pollice / 2,8346 punti per mm) per garantire una scala fisica reale 1:1.",
    calibAlertTitle: "Avviso Importante di Calibrazione:",
    calibAlertText: "La precisione sul foglio dipende dalle impostazioni della stampante. È necessario impostare la scala su \"100%\" o \"Dimensioni effettive\" (disabilitando \"Adatta alla pagina\").",
    sec4Title: "4. Proprietà Intellettuale",
    sec4Text: "L'interfaccia software e gli algoritmi di graph-paper-printer.com sono proprietà intellettuale di Graph Paper Printer. I modelli geometrici standard appartengono al pubblico dominio.",
    sec5Title: "5. Esclusione di Garanzia",
    sec5Text: "Il servizio viene fornito \"COSÌ COM'È\" e \"COME DISPONIBILE\", senza garanzie di alcun tipo, esplicite o implicite.",
    sec6Title: "6. Limitazione di Responsabilità",
    sec6Text: "In nessun caso Graph Paper Printer o i suoi sviluppatori saranno responsabili per danni indiretti o consequenziali derivanti dall'uso dei modelli.",
    sec7Title: "7. Modifiche ai Termini",
    sec7Text: "Ci riserviamo il diritto di aggiornare questi termini in qualsiasi momento. Le modifiche saranno pubblicate su questa pagina.",
    ctaTitle: "Hai domande sui nostri termini?",
    ctaSubtitle: "Pronto a creare e stampare la tua carta millimetrata personalizzata?",
    ctaButton: "Apri Generatore"
  }
};

export const PRIVACY_CONTENT: Record<Lang, PrivacyContent> = {
  en: {
    metaTitle: "Privacy Policy · Graph Paper Printer",
    metaDesc: "Privacy Policy for graph-paper-printer.com. Learn how we protect your privacy with 100% client-side rendering and zero personal data collection.",
    badge: "Privacy & Data Protection",
    heroTitle: "Privacy Policy",
    lastUpdated: "Last Updated: September 2026 · Effective Immediately",
    summaryTitle: "Privacy Summary: Zero Tracking, 100% Client-Side Processing",
    summaryText: "Graph Paper Printer is designed with a strict privacy-first architecture. All graph paper rendering, SVG generation, and vector PDF exports happen entirely within your local web browser. We do not require accounts, we do not store your files on any server, and we do not collect personal identification information.",
    sec1Title: "1. Information We Do Not Collect",
    sec1Lead: "Because our generator operates 100% on the client side:",
    sec1List: [
      "We do not collect names, email addresses, phone numbers, or physical addresses.",
      "We do not require user registration, passwords, or login accounts.",
      "We do not collect payment card information (our service is 100% free).",
      "We do not upload, store, or view the graph designs or title headers you create in the generator."
    ],
    sec2Title: "2. Local Browser Storage",
    sec2Lead: "We use your browser's local storage (localStorage) exclusively for saving non-identifiable user interface preferences:",
    sec2List: [
      "theme: Stores your preference for Light Mode or Dark Mode."
    ],
    sec2Foot: "This data remains exclusively on your device and is never transmitted to our servers. You can clear this at any time by clearing your browser cache.",
    sec3Title: "3. Third-Party Services & Content Delivery",
    sec3Lead: "To deliver fast and reliable performance globally, our static assets utilize standard, privacy-compliant Content Delivery Networks (CDNs):",
    sec3List: [
      "Google Fonts: We load the Geist font family for typography without cookies.",
      "Web Server Access Logs: Standard anonymous request headers (IP address, browser type) recorded for diagnostic and DDoS security purposes."
    ],
    sec4Title: "4. Cookies and Web Beacons",
    sec4Text: "graph-paper-printer.com does not use advertising cookies, marketing pixels, or tracking beacons. We do not partner with third-party behavioral advertising networks.",
    sec5Title: "5. Children's Privacy (COPPA & GDPR Compliance)",
    sec5Text: "Our website provides educational and utility tools suitable for students, educators, and children of all ages. We do not knowingly solicit, collect, or process any personal data from children under the age of 13 (or under 16 in the European Economic Area).",
    sec6Title: "6. Changes to This Privacy Policy",
    sec6Text: "We may update this Privacy Policy from time to time to reflect improvements to our tool or legal compliance requirements. Any revisions will be posted on this page with an updated \"Last Updated\" date.",
    sec7Title: "7. Contact Information",
    sec7Text: "If you have any questions, feedback, or privacy inquiries regarding graph-paper-printer.com, you can contact us via our contact page or by emailing support@graph-paper-printer.com."
  },
  es: {
    metaTitle: "Política de Privacidad · Graph Paper Printer",
    metaDesc: "Política de Privacidad de graph-paper-printer.com. Procesamiento 100% en el navegador y cero recopilación de datos personales.",
    badge: "Privacidad y Protección de Datos",
    heroTitle: "Política de Privacidad",
    lastUpdated: "Última Actualización: Septiembre 2026 · Entrada en vigor inmediata",
    summaryTitle: "Resumen de Privacidad: Cero Rastreo, Procesamiento 100% en el Cliente",
    summaryText: "Graph Paper Printer está diseñado bajo una estricta arquitectura de privacidad. Toda la generación de cuadrículas, renderizado SVG y exportación a PDF vectorial ocurre completamente dentro de su navegador web. No requerimos cuentas, no almacenamos sus archivos en ningún servidor y no recopilamos información de identificación personal.",
    sec1Title: "1. Información que No Recopilamos",
    sec1Lead: "Debido a que nuestro generador opera 100% en el lado del cliente:",
    sec1List: [
      "No recopilamos nombres, correos electrónicos, números de teléfono ni direcciones físicas.",
      "No requerimos registro de usuarios, contraseñas ni cuentas de acceso.",
      "No recopilamos información de tarjetas de pago (nuestro servicio es 100% gratuito).",
      "No subimos, almacenamos ni visualizamos los diseños ni títulos que usted crea en el generador."
    ],
    sec2Title: "2. Uso del Almacenamiento Local (LocalStorage)",
    sec2Lead: "Utilizamos el almacenamiento local del navegador (localStorage) exclusivamente para guardar preferencias de interfaz no identificables:",
    sec2List: [
      "theme: Almacena su preferencia de Modo Claro o Modo Oscuro."
    ],
    sec2Foot: "Estos datos permanecen exclusivamente en su dispositivo y nunca se envían a nuestros servidores. Puede eliminarlos en cualquier momento borrando la caché de su navegador.",
    sec3Title: "3. Servicios de Terceros y Entrega de Contenidos",
    sec3Lead: "Para ofrecer un rendimiento rápido y fiable en todo el mundo, utilizamos redes de distribución estándar:",
    sec3List: [
      "Google Fonts: Cargamos la tipografía Geist sin utilizar cookies.",
      "Registros de Acceso al Servidor: Encabezados de solicitud anónimos estándar registrados exclusivamente por motivos de diagnóstico y seguridad anti-DDoS."
    ],
    sec4Title: "4. Cookies y Balizas Web",
    sec4Text: "graph-paper-printer.com no utiliza cookies de publicidad, píxeles de marketing ni balizas de seguimiento. No nos asociamos con redes publicitarias de terceros.",
    sec5Title: "5. Privacidad de Menores (Cumplimiento COPPA y RGPD)",
    sec5Text: "Nuestras herramientas son aptas para estudiantes, educadores y niños de todas las edades. No solicitamos ni recopilamos deliberadamente datos personales de menores de 13 años (o menores de 16 en el EEE).",
    sec6Title: "6. Cambios en esta Política de Privacidad",
    sec6Text: "Podemos actualizar esta Política de Privacidad para reflejar mejoras técnicas o requisitos normativos. Las revisiones se publicarán en esta página.",
    sec7Title: "7. Información de Contacto",
    sec7Text: "Si tiene alguna pregunta sobre la privacidad en graph-paper-printer.com, puede escribirnos a support@graph-paper-printer.com."
  },
  ja: {
    metaTitle: "プライバシーポリシー · Graph Paper Printer",
    metaDesc: "Graph Paper Printer（graph-paper-printer.com）のプライバシーポリシー。ブラウザ内100%クライアントサイド処理で個人情報を収集しません。",
    badge: "プライバシー・データ保護",
    heroTitle: "プライバシーポリシー",
    lastUpdated: "最終更新日: 2026年9月 · 即日適用",
    summaryTitle: "プライバシー要約: トラッキングなし、100%クライアント側完結処理",
    summaryText: "Graph Paper Printerは、プライバシー最優先の設計思想で作られています。方眼紙の計算、SVGレンダリング、ベクターPDFの出力はすべてお客様のブラウザ内部で完結します。アカウント作成は不要で、作成されたファイルや個人情報がサーバーに送信・保存されることは一切ありません。",
    sec1Title: "1. 当サイトが収集しない情報",
    sec1Lead: "本ジェネレーターは100%ブラウザ内部で動作するため：",
    sec1List: [
      "氏名、メールアドレス、電話番号、住所などの個人情報は収集しません。",
      "ユーザー登録、パスワード設定、ログインアカウントは一切不要です。",
      "クレジットカード等の決済情報は収集しません（完全無料サービスです）。",
      "作成された方眼紙のデザインやタイトルがサーバーにアップロードされることはありません。"
    ],
    sec2Title: "2. ブラウザのローカルストレージ（localStorage）の利用",
    sec2Lead: "UI設定を記憶するために、ブラウザのlocalStorageのみを使用します：",
    sec2List: [
      "theme: ライトモード／ダークモードの表示設定を保存します。"
    ],
    sec2Foot: "このデータはお客様の端末内にのみ保持され、サーバーへ送信されることはありません。ブラウザのキャッシュ消去によりいつでも削除可能です。",
    sec3Title: "3. サードパーティサービスおよびCDN",
    sec3Lead: "高速で安定したページ読み込みを実現するため、標準的なCDNを利用しています：",
    sec3List: [
      "Google Fonts: クッキーを使用せずにGeistフォントを配信します。",
      "アクセスログ: 診断およびDDoS対策等のセキュリティ目的で、標準的な匿名アクセスログのみを記録します。"
    ],
    sec4Title: "4. クッキーおよびトラッキングについて",
    sec4Text: "graph-paper-printer.comは、広告用クッキーやマーケティングピクセル、行動追跡ビーコンを一切使用していません。",
    sec5Title: "5. お子様のプライバシー保護（COPPA・GDPR準拠）",
    sec5Text: "当サイトはあらゆる年齢の学生や教育者に向けて安全な学習ツールを提供しており、13歳未満（EEA圏内では16歳未満）の児童から個人情報を収集することはありません。",
    sec6Title: "6. プライバシーポリシーの改訂",
    sec6Text: "ツールの機能向上や法令遵守のため、本ポリシーを随時改訂することがあります。改訂内容は本ページに掲載されます。",
    sec7Title: "7. お問い合わせ",
    sec7Text: "プライバシーポリシーに関するご質問は、support@graph-paper-printer.com までご連絡ください。"
  },
  fr: {
    metaTitle: "Politique de Confidentialité · Graph Paper Printer",
    metaDesc: "Politique de confidentialité de graph-paper-printer.com. Rendu 100% côté client sans collecte de données personnelles.",
    badge: "Protection des Données",
    heroTitle: "Politique de Confidentialité",
    lastUpdated: "Dernière mise à jour : Septembre 2026",
    summaryTitle: "Résumé : Zéro Traçage, Traitement 100% Côté Client",
    summaryText: "Graph Paper Printer est conçu avec une architecture respectant strictement votre vie privée. Toute la génération vectorielle et l'export PDF s'exécutent directement dans votre navigateur.",
    sec1Title: "1. Données Non Collectées",
    sec1Lead: "Notre générateur fonctionnant entièrement côté client :",
    sec1List: [
      "Aucune collecte de nom, e-mail ou données personnelles.",
      "Aucune création de compte requise.",
      "Aucune information bancaire (service 100% gratuit).",
      "Aucun enregistrement de vos modèles créés sur nos serveurs."
    ],
    sec2Title: "2. Stockage Local (localStorage)",
    sec2Lead: "Nous utilisons le localStorage de votre navigateur uniquement pour :",
    sec2List: [
      "theme : Mémoriser votre préférence de Mode Clair / Sombre."
    ],
    sec2Foot: "Ces données restent sur votre appareil et ne sont jamais transmises à des tiers.",
    sec3Title: "3. Services Tiers & Polices",
    sec3Lead: "Pour garantir une excellente vitesse d'affichage :",
    sec3List: [
      "Google Fonts : Chargement de la police Geist sans cookies publicitaires.",
      "Journaux serveurs anonymes : Utilisés uniquement pour la sécurité et la prévention des attaques DDoS."
    ],
    sec4Title: "4. Cookies & Traceurs",
    sec4Text: "graph-paper-printer.com n'utilise aucun cookie publicitaire ni traceur commercial.",
    sec5Title: "5. Protection des Mineurs",
    sec5Text: "Nos outils éducatifs sont sûrs et conformes aux réglementations RGPD et COPPA.",
    sec6Title: "6. Modifications",
    sec6Text: "Toute mise à jour de cette politique sera publiée sur cette page.",
    sec7Title: "7. Contact",
    sec7Text: "Pour toute question, écrivez-nous à support@graph-paper-printer.com."
  },
  de: {
    metaTitle: "Datenschutzerklärung · Graph Paper Printer",
    metaDesc: "Datenschutzerklärung für graph-paper-printer.com. 100% clientseitige Verarbeitung und keine Erfassung personenbezogener Daten.",
    badge: "Datenschutz & Sicherheit",
    heroTitle: "Datenschutzerklärung",
    lastUpdated: "Zuletzt aktualisiert: September 2026 · Sofort gültig",
    summaryTitle: "Datenschutz-Überblick: Kein Tracking, 100% clientseitige Verarbeitung",
    summaryText: "Graph Paper Printer basiert auf einer strikten Privacy-First-Architektur. Sämtliche Berechnungen, SVG-Renders und Vektor-PDF-Exporte erfolgen vollständig in Ihrem Browser. Wir erfordern keine Benutzerkonten, speichern keine Dateien auf Servern und erfassen keine personenbezogenen Daten.",
    sec1Title: "1. Daten, die wir nicht erfassen",
    sec1Lead: "Da unser Generator zu 100% clientseitig läuft:",
    sec1List: [
      "Wir erfassen keine Namen, E-Mail-Adressen, Telefonnummern oder Anschriften.",
      "Wir verlangen keine Registrierungen, Passwörter oder Benutzerkonten.",
      "Wir erfassen keine Zahlungsdaten (unser Dienst ist 100% kostenlos).",
      "Wir laden keine von Ihnen erstellten Raster, Entwürfe oder Titel auf Server hoch."
    ],
    sec2Title: "2. Lokale Speicherung im Browser (localStorage)",
    sec2Lead: "Wir nutzen den lokalen Speicher Ihres Browsers ausschließlich für:",
    sec2List: [
      "theme: Speichert Ihre Einstellung für den Hell- oder Dunkelmodus."
    ],
    sec2Foot: "Diese Daten verbleiben auf Ihrem Gerät und werden niemals übertragen.",
    sec3Title: "3. Drittanbieter-Dienste & CDN",
    sec3Lead: "Für schnelle Ladezeiten weltweit nutzen wir:",
    sec3List: [
      "Google Fonts: Bereitstellung der Geist-Schriftart ohne Tracking-Cookies.",
      "Server-Logs: Standardmäßige anonyme Anforderungsdaten zu Diagnose- und DDoS-Schutzzwecken."
    ],
    sec4Title: "4. Cookies & Web-Beacons",
    sec4Text: "graph-paper-printer.com verwendet keine Werbe-Cookies oder Marketing-Tracker.",
    sec5Title: "5. Schutz von Minderjährigen (DSGVO-Konformität)",
    sec5Text: "Unsere Website richtet sich an Schüler, Studenten und Lehrkräfte aller Altersgruppen und sammelt wissentlich keine Daten von Minderjährigen.",
    sec6Title: "6. Änderungen dieser Datenschutzerklärung",
    sec6Text: "Aktualisierungen dieser Datenschutzerklärung werden auf dieser Seite veröffentlicht.",
    sec7Title: "7. Kontakt",
    sec7Text: "Bei Fragen zum Datenschutz erreichen Sie uns unter support@graph-paper-printer.com."
  },
  pt: {
    metaTitle: "Política de Privacidade · Graph Paper Printer",
    metaDesc: "Política de Privacidade do graph-paper-printer.com. Processamento 100% no navegador sem coleta de dados pessoais.",
    badge: "Privacidade e Proteção de Dados",
    heroTitle: "Política de Privacidade",
    lastUpdated: "Última Atualização: Setembro de 2026",
    summaryTitle: "Resumo de Privacidade: Sem Rastreamento, 100% no Navegador",
    summaryText: "O Graph Paper Printer foi desenvolvido com foco total em privacidade. Toda a geração de papel milimetrado e exportação de PDF ocorre no seu navegador.",
    sec1Title: "1. Informações que Não Coletamos",
    sec1Lead: "Como o gerador opera 100% no lado do cliente:",
    sec1List: [
      "Não coletamos nomes, e-mails, telefones ou endereços.",
      "Não exigimos cadastros, senhas ou contas de usuário.",
      "Não coletamos dados de pagamento (serviço 100% gratuito).",
      "Não enviamos nem armazenamos os seus projetos em servidores."
    ],
    sec2Title: "2. Uso de Armazenamento Local (localStorage)",
    sec2Lead: "Utilizamos o localStorage apenas para salvar:",
    sec2List: [
      "theme: Armazena a preferência de Modo Claro ou Escuro."
    ],
    sec2Foot: "Esses dados ficam somente no seu dispositivo.",
    sec3Title: "3. Serviços de Terceiros e Fontes",
    sec3Lead: "Para desempenho rápido globalmente:",
    sec3List: [
      "Google Fonts: Tipografia Geist sem cookies de rastreamento.",
      "Logs de Acesso ao Servidor: Registros anônimos padrão para segurança e prevenção DDoS."
    ],
    sec4Title: "4. Cookies e Rastreadores",
    sec4Text: "O graph-paper-printer.com não utiliza cookies publicitários nem rastreadores comerciais.",
    sec5Title: "5. Privacidade Infantil (LGPD / COPPA)",
    sec5Text: "Nosso site é seguro para estudantes e crianças de todas as idades.",
    sec6Title: "6. Alterações na Política",
    sec6Text: "Quaisquer revisões serão publicadas nesta página.",
    sec7Title: "7. Contato",
    sec7Text: "Em caso de dúvidas, envie um e-mail para support@graph-paper-printer.com."
  },
  ko: {
    metaTitle: "개인정보처리방침 · Graph Paper Printer",
    metaDesc: "graph-paper-printer.com 개인정보처리방침. 100% 브라우저 클라이언트 처리로 개인정보를 수집하지 않습니다.",
    badge: "개인정보 보호",
    heroTitle: "개인정보처리방침",
    lastUpdated: "최종 수정일: 2026년 9월 · 즉시 시행",
    summaryTitle: "개인정보 처리 요약: 추적 없음, 100% 브라우저 클라이언트 연산",
    summaryText: "Graph Paper Printer는 철저한 프라이버시 우선 아키텍처로 설계되었습니다. 모든 모눈종이 렌더링, SVG 연산, 벡터 PDF 내보내기는 전적으로 사용자의 웹 브라우저 내부에서 실행됩니다.",
    sec1Title: "1. 수집하지 않는 개인정보",
    sec1Lead: "본 생성기는 100% 클라이언트 측에서 작동하므로:",
    sec1List: [
      "이름, 이메일 주소, 전화번호, 주소 등 일체의 개인정보를 수집하지 않습니다.",
      "회원가입, 비밀번호, 로그인 계정을 요구하지 않습니다.",
      "결제 카드 정보를 수집하지 않습니다(100% 완전 무료 서비스).",
      "사용자가 생성한 디자인이나 문서를 서버에 저장하거나 열람하지 않습니다."
    ],
    sec2Title: "2. 로컬 스토리지(localStorage) 사용",
    sec2Lead: "브라우저 로컬 스토리지를 오직 다음 목적으로만 사용합니다:",
    sec2List: [
      "theme: 라이트 모드 또는 다크 모드 표시 설정 저장."
    ],
    sec2Foot: "이 데이터는 사용자의 기기에만 보관되며 서버로 전송되지 않습니다.",
    sec3Title: "3. 외부 서비스 및 CDN",
    sec3Lead: "안정적인 전 세계 서비스 제공을 위해:",
    sec3List: [
      "Google Fonts: 쿠키 없이 Geist 서체를 제공합니다.",
      "서버 접속 로그: 보안 및 DDoS 방어를 위한 표준 익명 로그만 기록됩니다."
    ],
    sec4Title: "4. 쿠키 및 광고 추적기",
    sec4Text: "graph-paper-printer.com은 광고성 쿠키나 마케팅 추적기를 사용하지 않습니다.",
    sec5Title: "5. 아동의 개인정보 보호",
    sec5Text: "본 서비스는 모든 연령의 학생과 교사를 위한 교육용 도구이며 만 14세 미만 아동의 개인정보를 수집하지 않습니다.",
    sec6Title: "6. 방침의 변경",
    sec6Text: "개인정보처리방침이 수정될 경우 본 페이지를 통해 공지합니다.",
    sec7Title: "7. 문의처",
    sec7Text: "개인정보 관련 문의는 support@graph-paper-printer.com으로 문의해 주세요."
  },
  it: {
    metaTitle: "Informativa sulla Privacy · Graph Paper Printer",
    metaDesc: "Informativa sulla privacy di graph-paper-printer.com. Elaborazione 100% client-side senza raccolta dati personali.",
    badge: "Privacy e Protezione Dati",
    heroTitle: "Informativa sulla Privacy",
    lastUpdated: "Ultimo aggiornamento: Settembre 2026",
    summaryTitle: "Sintesi: Zero Tracciamento, Elaborazione 100% Lato Client",
    summaryText: "Graph Paper Printer è progettato con un'architettura incentrata sulla privacy. Tutta la generazione vettoriale ed esportazione PDF avviene interamente nel tuo browser.",
    sec1Title: "1. Dati che Non Raccogliamo",
    sec1Lead: "Poiché il nostro generatore opera al 100% lato client:",
    sec1List: [
      "Non raccogliamo nomi, indirizzi e-mail o numeri di telefono.",
      "Non richiediamo registrazioni o account utente.",
      "Non raccogliamo dati di pagamento (servizio 100% gratuito).",
      "Non salviamo né visualizziamo i progetti creati sul generatore."
    ],
    sec2Title: "2. Utilizzo del LocalStorage",
    sec2Lead: "Utilizziamo il localStorage esclusivamente per:",
    sec2List: [
      "theme: Memorizzare la preferenza tra Tema Chiaro e Scuro."
    ],
    sec2Foot: "Questi dati rimangono esclusivamente sul tuo dispositivo.",
    sec3Title: "3. Servizi di Terze Parti",
    sec3Lead: "Per garantire velocità e affidabilità:",
    sec3List: [
      "Google Fonts: Caricamento dei caratteri Geist senza cookie pubblicitari.",
      "Log di sicurezza anonimi per la prevenzione di attacchi DDoS."
    ],
    sec4Title: "4. Cookie e Tracciamento",
    sec4Text: "graph-paper-printer.com non utilizza cookie pubblicitari né pixel di tracciamento commerciale.",
    sec5Title: "5. Privacy dei Minori (GDPR)",
    sec5Text: "Il nostro sito è sicuro per studenti ed educatori di ogni età.",
    sec6Title: "6. Modifiche all'Informativa",
    sec6Text: "Eventuali modifiche saranno pubblicate su questa pagina.",
    sec7Title: "7. Contatti",
    sec7Text: "Per domande sulla privacy, contattaci a support@graph-paper-printer.com."
  }
};

export const ABOUT_CONTENT: Record<Lang, AboutContent> = {
  en: {
    metaTitle: "About Us · Graph Paper Printer | Free 1:1 Vector PDF Engine",
    metaDesc: "Learn about Graph Paper Printer (graph-paper-printer.com), our mission to provide mathematically accurate 1:1 scale printable graph paper, and our client-side vector engine.",
    badge: "About Graph Paper Printer",
    heroTitle: "High-Precision Paper, Zero Compromises.",
    heroSubtitle: "We built graph-paper-printer.com to replace outdated, ad-heavy graph paper websites with a fast, modern, mathematically accurate vector generation engine.",
    missionTitle: "Our Mission",
    missionP1: "For years, searching online for \"print graph paper free\" meant landing on clunky websites built in the early 2000s, overloaded with distracting advertisements, slow load times, and low-resolution raster images that printed with blurry lines and distorted dimensions.",
    missionP2: "Graph Paper Printer was created with a clear engineering goal: provide a modern, lightning-fast web tool that generates exact 1:1 physical scale vector PDFs directly in your browser. Every line, dot, and accent border is calculated dynamically to ensure that when you specify a 5.00 mm square or 1/4\" box, it prints out with absolute mathematical precision.",
    pillarsTitle: "What Makes Our Platform Different",
    pillar1Title: "100% Client-Side Vector Engine",
    pillar1Desc: "Zero backend rendering delays. All vector calculations and PDF generations run instantaneously on your device using Web Standards (SVG and jsPDF), guaranteeing private, zero-lag generation.",
    pillar2Title: "True 1:1 Physical Scale Calibration",
    pillar2Desc: "Standard graph paper files often suffer from print driver distortion. Our engine formats documents with exact millimeter coordinate matrices, preventing partial boxes and edge cutoff.",
    pillar3Title: "Dual Line Hierarchy & Opacity",
    pillar3Desc: "Independently adjust the weight and opacity of inside minor lines vs. main accent block lines, allowing your handwriting, sketches, and pencil work to stand out crisply.",
    pillar4Title: "100% Free & Clean Downloads",
    pillar4Desc: "No paywalls, no forced account signups, and no required watermarks. Choose our Clean Vector PDF option to export clean, watermark-free sheets suitable for professional submission.",
    whoTitle: "Who Uses Graph Paper Printer?",
    who1Title: "🎓 Students & Teachers",
    who1Desc: "Print exact quadrille, engineering 5mm, and Cornell notes for classroom homework, physics labs, and exams.",
    who2Title: "📐 Engineers & Architects",
    who2Desc: "Draft schematics, floor plans, 3D isometric piping diagrams, and multi-decade logarithmic plots.",
    who3Title: "🎲 Gamers & Creatives",
    who3Desc: "Generate custom hexagonal battlemaps for D&D RPG campaigns, bullet journal dot matrices, and pixel art grids.",
    ctaTitle: "Ready to generate your custom graph paper?",
    ctaSubtitle: "Choose from 7 grid formats, customize line thickness and paper size in real-time, and download your 100% vector PDF in seconds.",
    ctaButton: "Open Graph Paper Generator →"
  },
  es: {
    metaTitle: "Sobre Nosotros · Graph Paper Printer | Motor Vectorial 1:1",
    metaDesc: "Conoce más sobre Graph Paper Printer (graph-paper-printer.com), nuestra misión de ofrecer papel milimetrado imprimible a escala física 1:1 exacta y nuestro motor vectorial.",
    badge: "Acerca de Graph Paper Printer",
    heroTitle: "Papel de Alta Precisión, Sin Concesiones.",
    heroSubtitle: "Creamos graph-paper-printer.com para sustituir los sitios web obsoletos y repletos de anuncios por un motor de generación vectorial rápido, moderno y matemáticamente exacto.",
    missionTitle: "Nuestra Misión",
    missionP1: "Durante años, buscar en internet \"imprimir papel milimetrado gratis\" significaba toparse con páginas lentas creadas en los años 2000, llenas de publicidad molesta e imágenes pixeladas que salían borrosas al imprimirse.",
    missionP2: "Graph Paper Printer nació con un objetivo técnico claro: ofrecer una herramienta web moderna y ultrarrápida que genera PDFs vectoriales a escala física 1:1 exacta directamente en su navegador. Cada línea, punto y resalte se calcula con precisión matemática milimétrica.",
    pillarsTitle: "Lo que Hace Única a Nuestra Plataforma",
    pillar1Title: "Motor Vectorial 100% en el Navegador",
    pillar1Desc: "Sin esperas ni demoras de servidor. Todo el procesamiento y la exportación de PDF se ejecutan instantáneamente en su dispositivo con privacidad absoluta.",
    pillar2Title: "Calibración Real a Escala 1:1",
    pillar2Desc: "Los archivos convencionales sufren distorsión de impresión. Nuestro motor genera matrices con coordenadas exactas en milímetros y pulgadas para evitar cortes.",
    pillar3Title: "Jerarquía de Líneas y Opacidad Dual",
    pillar3Desc: "Ajuste independientemente el grosor y la opacidad de las líneas secundarias y los bloques principales para que sus notas a lápiz o tinta destaquen con nitidez.",
    pillar4Title: "Descargas 100% Gratuitas y Limpias",
    pillar4Desc: "Sin muros de pago, sin registro obligatorio y sin marcas de agua forzadas. Guarde hojas limpias listas para entrega profesional.",
    whoTitle: "¿Quién Utiliza Graph Paper Printer?",
    who1Title: "🎓 Estudiantes y Docentes",
    who1Desc: "Imprima cuadrículas milimetradas, 5mm y notas Cornell para tareas escolares, laboratorios de física y exámenes.",
    who2Title: "📐 Ingenieros y Arquitectos",
    who2Desc: "Elabore esquemas técnicos, planos de planta, diagramas isométricos 3D y gráficas logarítmicas de múltiples décadas.",
    who3Title: "🎲 Jugadores y Creativos",
    who3Desc: "Genere mapas hexagonales de batalla para D&D, tramas de puntos para bullet journal y cuadrículas de pixel art.",
    ctaTitle: "¿Listo para generar su papel milimetrado personalizado?",
    ctaSubtitle: "Elija entre 7 tipos de cuadrícula, ajuste grosores y colores en tiempo real y descargue su PDF vectorial en segundos.",
    ctaButton: "Abrir Generador de Papel →"
  },
  ja: {
    metaTitle: "サイトについて · Graph Paper Printer | 無料1:1ベクター方眼紙エンジン",
    metaDesc: "Graph Paper Printer（graph-paper-printer.com）のミッション、1:1実寸物理印刷を実現する高精度ベクター生成エンジンについてご紹介します。",
    badge: "Graph Paper Printer について",
    heroTitle: "最高精度の用紙を、妥協のない品質で。",
    heroSubtitle: "graph-paper-printer.comは、広告だらけの古い方眼紙サイトを一新し、高速・高精度で数学的に正確な1:1実寸ベクター方眼紙を生成するために誕生しました。",
    missionTitle: "私たちのミッション",
    missionP1: "これまでネット上で「方眼紙 印刷 無料」と検索すると、2000年代初頭に作られた広告だらけの重いサイトや、印刷すると線がぼやけて寸法が狂ってしまう低解像度の画像ファイルばかりでした。",
    missionP2: "Graph Paper Printerは明確な技術的目標のもとに開発されました。ブラウザ上で完全に動作し、1:1実寸スケールの高精度ベクターPDFを瞬時に作成するモダンなツールを提供することです。5.0mm方眼や1/4インチマスなど、指定した通りの寸法で寸分の狂いもなく印刷できます。",
    pillarsTitle: "当プラットフォームの特徴",
    pillar1Title: "100% クライアントサイド・ベクターエンジン",
    pillar1Desc: "サーバー側のレンダリング待ち時間はゼロ。SVGとjsPDFを活用し、すべての計算とPDF生成をお使いの端末内でプライベートに瞬時に処理します。",
    pillar2Title: "厳密な 1:1 実寸物理スケール印刷",
    pillar2Desc: "一般的な方眼紙PDFで発生しやすいプリンターの縮小歪みを防止。正確なミリメートル座標マトリックスにより、端の切れやマスの欠けを防ぎます。",
    pillar3Title: "主線・副線の階層設定と透明度調整",
    pillar3Desc: "大ブロックの強調線と細線の太さ・透明度を個別に微調整可能。手書きの文字やシャープペンの線が見やすく際立ちます。",
    pillar4Title: "完全無料＆透かしなしクリーン出力",
    pillar4Desc: "課金や会員登録、強制的なウォーターマークは一切不要。提出用やビジネス図面にも最適な完全無地のクリーンPDFを保存できます。",
    whoTitle: "どのような方に利用されていますか？",
    who1Title: "🎓 学生・教員・教育関係者",
    who1Desc: "数学の宿題、物理実験のグラフ作成、コーネル式ノート指導用プリントとして。",
    who2Title: "📐 エンジニア・建築士・設計者",
    who2Desc: "配管図、回路図、アイソメトリック3D製図、対数方眼紙による実験データのプロットに。",
    who3Title: "🎲 TRPGゲーマー・クリエイター",
    who3Desc: "D&Dのヘックス戦術マップ作成、バレットジャーナルのドット方眼、ドット絵作成に。",
    ctaTitle: "今すぐオリジナルの高精度方眼紙を作成しませんか？",
    ctaSubtitle: "7種類以上のグリッドから選び、線の太さや用紙サイズをリアルタイムに調整して数秒でPDFを出力できます。",
    ctaButton: "方眼紙ジェネレーターを開く →"
  },
  fr: {
    metaTitle: "À Propos · Graph Paper Printer | Moteur Vectoriel 1:1 Gratuit",
    metaDesc: "Découvrez Graph Paper Printer (graph-paper-printer.com), notre mission de fournir du papier millimétré à échelle 1:1 physique exacte.",
    badge: "À Propos de Graph Paper Printer",
    heroTitle: "Papier Haute Précision, Sans Compromis.",
    heroSubtitle: "Nous avons conçu graph-paper-printer.com pour remplacer les sites obsolètes par un moteur vectoriel moderne, rapide et rigoureusement exact.",
    missionTitle: "Notre Mission",
    missionP1: "Pendant longtemps, chercher du papier millimétré gratuit en ligne signifiait atterrir sur des sites vieillissants, saturés de publicités et d'images floues aux dimensions imprécises.",
    missionP2: "Graph Paper Printer a été créé pour fournir un outil web moderne et ultra-rapide générant des fichiers PDF vectoriels à échelle physique 1:1 exacte directement dans votre navigateur.",
    pillarsTitle: "Nos Piliers Fondamentaux",
    pillar1Title: "Moteur Vectoriel 100% Côté Client",
    pillar1Desc: "Génération instantanée dans votre navigateur avec respect absolu de la vie privée.",
    pillar2Title: "Calibrage 1:1 Précis",
    pillar2Desc: "Calcul mathématique en millimètres réels évitant les déformations d'impression.",
    pillar3Title: "Hiérarchie des Lignes & Opacité",
    pillar3Desc: "Réglez séparément l'épaisseur des lignes majeures et mineures.",
    pillar4Title: "100% Gratuit & Sans Filigrane",
    pillar4Desc: "Téléchargez des feuilles PDF vierges prêtes pour vos rendus professionnels.",
    whoTitle: "Pour Qui est Conçu cet Outil ?",
    who1Title: "🎓 Étudiants & Enseignants",
    who1Desc: "Feuilles millimétrées 5mm et fiches de notes Cornell pour les cours et TP de sciences.",
    who2Title: "📐 Ingénieurs & Architectes",
    who2Desc: "Schémas techniques, dessins isométriques 3D et tracés semi-logarithmiques.",
    who3Title: "🎲 Rôlistes & Créatifs",
    who3Desc: "Plans de bataille hexagonaux pour JdR (D&D), trames de points pour bullet journal.",
    ctaTitle: "Prêt à créer votre papier millimétré ?",
    ctaSubtitle: "Personnalisez votre grille en direct et téléchargez votre PDF vectoriel en quelques clics.",
    ctaButton: "Ouvrir le Générateur →"
  },
  de: {
    metaTitle: "Über Uns · Graph Paper Printer | Kostenlose 1:1 Vektor-Engine",
    metaDesc: "Erfahren Sie mehr über Graph Paper Printer (graph-paper-printer.com) und unsere Mission für mathematisch präzises 1:1 Millimeterpapier.",
    badge: "Über Graph Paper Printer",
    heroTitle: "Hochpräzises Papier, Keine Kompromisse.",
    heroSubtitle: "Wir haben graph-paper-printer.com entwickelt, um einen schnellen, modernen und mathematisch exakten Vektor-Generator für Millimeterpapier bereitzustellen.",
    missionTitle: "Unsere Mission",
    missionP1: "Jahrelang bedeutete die Suche nach kostenlosem Millimeterpapier, auf veralteten Websites mit störender Werbung und niedrig aufgelösten, verzerrten Vorlagen zu landen.",
    missionP2: "Graph Paper Printer wurde mit einem klaren Anspruch geschaffen: Ein modernes Werkzeug, das echte Vektor-PDFs im exakten 1:1 Maßstab direkt in Ihrem Browser generiert.",
    pillarsTitle: "Was unsere Plattform auszeichnet",
    pillar1Title: "100% Clientseitige Vektor-Engine",
    pillar1Desc: "Blitzschnelle PDF-Erstellung direkt auf Ihrem Gerät ohne Datenübertragung an Server.",
    pillar2Title: "Echte 1:1 Physische Skalierung",
    pillar2Desc: "Präzise Millimeter- und Zoll-Koordinaten verhindern unvollständige Kästchen am Papierrand.",
    pillar3Title: "Duale Linienhierarchie & Deckkraft",
    pillar3Desc: "Stellen Sie Haupt- und Nebenlinien unabhängig ein für optimalen Kontrast zu Ihren Zeichnungen.",
    pillar4Title: "100% Kostenlos & Wasserzeichenfrei",
    pillar4Desc: "Laden Sie saubere, unbeschriftete Vorlagen für Schule, Studium und Beruf herunter.",
    whoTitle: "Wer nutzt Graph Paper Printer?",
    who1Title: "🎓 Schüler & Dozenten",
    who1Desc: "Millimeterpapier, 5mm-Kariert und Cornell-Notizen für Hausaufgaben und Laborübungen.",
    who2Title: "📐 Ingenieure & Architekten",
    who2Desc: "Technische Skizzen, 3D-Isometrien und mehrdekadisches Logarithmenpapier.",
    who3Title: "🎲 Gamer & Kreative",
    who3Desc: "Hexagonale Battlemaps für D&D und Pen&Paper sowie Punktraster für Bullet Journals.",
    ctaTitle: "Bereit für Ihr individuelles Rasterpapier?",
    ctaSubtitle: "Wählen Sie aus über 7 Rastertypen und laden Sie Ihr Vektor-PDF sekundenschnell herunter.",
    ctaButton: "Raster-Generator Öffnen →"
  },
  pt: {
    metaTitle: "Sobre Nós · Graph Paper Printer | Motor Vetorial 1:1 Grátis",
    metaDesc: "Conheça o Graph Paper Printer (graph-paper-printer.com) e nossa missão de fornecer papel milimetrado com precisão física 1:1 exata.",
    badge: "Sobre o Graph Paper Printer",
    heroTitle: "Papel de Alta Precisão, Sem Concessões.",
    heroSubtitle: "Criamos o graph-paper-printer.com para substituir sites obsoletos por um gerador vetorial moderno, rápido e matematicamente exato.",
    missionTitle: "Nossa Missão",
    missionP1: "Por anos, procurar papel milimetrado para imprimir significava encontrar páginas lentas cheias de anúncios e imagens borradas que saíam fora de escala.",
    missionP2: "O Graph Paper Printer foi criado para gerar PDFs vetoriais com escala física 1:1 exata diretamente no seu navegador, com máxima nitidez e sem distorções.",
    pillarsTitle: "Diferenciais da Nossa Plataforma",
    pillar1Title: "Motor Vetorial 100% no Navegador",
    pillar1Desc: "Geração instantânea no seu dispositivo com total privacidade e velocidade.",
    pillar2Title: "Calibração Real em Escala 1:1",
    pillar2Desc: "Matrizes coordenadas em milímetros e polegadas que garantem precisão física na régua.",
    pillar3Title: "Hierarquia Dupla de Linhas e Opacidade",
    pillar3Desc: "Controle independente de espessura e transparência para linhas principais e secundárias.",
    pillar4Title: "Downloads 100% Gratuitos e Limpos",
    pillar4Desc: "Exporte folhas limpas sem marcas d'água prontas para entregas acadêmicas e profissionais.",
    whoTitle: "Quem Usa o Graph Paper Printer?",
    who1Title: "🎓 Estudantes e Professores",
    who1Desc: "Papel milimetrado 5mm, quadriculado e folhas Cornell para tarefas e aulas de física.",
    who2Title: "📐 Engenheiros e Arquitetos",
    who2Desc: "Projetos técnicos, desenhos isométricos 3D e gráficos logarítmicos.",
    who3Title: "🎲 Jogadores de RPG e Criativos",
    who3Desc: "Grades hexagonais para mapas de D&D e matrizes de pontos para bullet journal.",
    ctaTitle: "Pronto para criar seu papel milimetrado sob medida?",
    ctaSubtitle: "Escolha entre mais de 7 estilos de grade e baixe seu PDF vetorial em segundos.",
    ctaButton: "Abrir Gerador de Papel →"
  },
  ko: {
    metaTitle: "소개 · Graph Paper Printer | 무료 1:1 벡터 모눈종이 엔진",
    metaDesc: "Graph Paper Printer(graph-paper-printer.com)의 개발 목표와 수학적으로 정확한 1:1 실측 축척 벡터 모눈종이 엔진을 소개합니다.",
    badge: "Graph Paper Printer 소개",
    heroTitle: "타협 없는 최고 정밀도의 모눈종이.",
    heroSubtitle: "graph-paper-printer.com은 광고로 가득 찬 구형 사이트를 대체하여 빠르고 현대적이며 수학적으로 정밀한 1:1 실측 벡터 모눈종이를 생성합니다.",
    missionTitle: "우리의 미션",
    missionP1: "인터넷에서 무료 모눈종이를 인쇄하려고 하면 수많은 광고와 흐릿하게 출력되는 저해상도 이미지 파일로 인해 정확한 크기를 얻기 어려웠습니다.",
    missionP2: "Graph Paper Printer는 명확한 엔지니어링 목표 아래 제작되었습니다. 브라우저에서 직접 1:1 실측 크기의 정밀 벡터 PDF를 즉시 생성하여 자로 재었을 때 완벽하게 일치하도록 합니다.",
    pillarsTitle: "플랫폼의 주요 강점",
    pillar1Title: "100% 클라이언트 브라우저 벡터 엔진",
    pillar1Desc: "서버 지연 없는 즉각적인 생성과 철저한 개인정보 보호.",
    pillar2Title: "정확한 1:1 실측 크기 보정",
    pillar2Desc: "인쇄 왜곡을 방지하는 정밀 밀리미터/인치 좌표 설계.",
    pillar3Title: "주요선/보조선 계층 및 투명도 설정",
    pillar3Desc: "대블록 강조선과 격자선의 굵기 및 투명도를 독립적으로 조절.",
    pillar4Title: "워터마크 없는 100% 무료 출력",
    pillar4Desc: "과제 제출이나 업무용으로 적합한 깨끗한 클린 PDF 저장 지원.",
    whoTitle: "주요 활용 분야",
    who1Title: "🎓 학생 및 교육자",
    who1Desc: "수학 숙제, 물리 실험 그래프, 코넬 노트 필기용 템플릿.",
    who2Title: "📐 엔지니어 및 설계자",
    who2Desc: "3D 등각 투영 도면, 배관 설계도, 다중 디케이드 로그 방안지.",
    who3Title: "🎲 TRPG 게이머 및 창작자",
    who3Desc: "D&D 육각 배틀맵, 불릿 저널용 도트 매트릭스, 도트 그래픽 제작.",
    ctaTitle: "지금 바로 나만의 맞춤형 모눈종이를 만들어보세요",
    ctaSubtitle: "7가지 이상의 그리드 스타일을 선택하고 즉시 벡터 PDF로 다운로드하세요.",
    ctaButton: "모눈종이 생성기 열기 →"
  },
  it: {
    metaTitle: "Chi Siamo · Graph Paper Printer | Motore Vettoriale 1:1 Gratuito",
    metaDesc: "Scopri Graph Paper Printer (graph-paper-printer.com), la nostra missione per offrire carta millimetrata stampabile in scala fisica 1:1 esatta.",
    badge: "Informazioni su Graph Paper Printer",
    heroTitle: "Carta ad Alta Precisione, Senza Compromessi.",
    heroSubtitle: "Abbiamo creato graph-paper-printer.com per sostituire siti obsoleti con un motore vettoriale moderno, rapido e matematicamente esatto.",
    missionTitle: "La Nostra Missione",
    missionP1: "Per anni, cercare carta millimetrata gratuita online significava trovare siti lenti e pieni di pubblicità con immagini a bassa risoluzione che stampavano linee sgranate e fuori scala.",
    missionP2: "Graph Paper Printer è stato sviluppato per generare PDF vettoriali in scala fisica 1:1 esatta direttamente nel tuo browser con la massima precisione millimetrica.",
    pillarsTitle: "I Nostri Punti di Forza",
    pillar1Title: "Motore Vettoriale 100% Lato Client",
    pillar1Desc: "Generazione istantanea nel browser nel pieno rispetto della privacy.",
    pillar2Title: "Calibrazione Reale in Scala 1:1",
    pillar2Desc: "Coordinate esatte in millimetri e pollici per evitare tagli e distorsioni.",
    pillar3Title: "Gerarchia Linee & Trasparenza",
    pillar3Desc: "Regola separatamente lo spessore e l'opacità delle linee primarie e secondarie.",
    pillar4Title: "100% Gratuito & Senza Filigrane",
    pillar4Desc: "Esporta fogli puliti pronti per la presentazione accademica e professionale.",
    whoTitle: "A Chi è Rivolto?",
    who1Title: "🎓 Studenti e Docenti",
    who1Desc: "Carta a quadretti 5mm, fogli millimetrati e note Cornell per compiti ed esami.",
    who2Title: "📐 Ingegneri e Architetti",
    who2Desc: "Schemi tecnici, viste assonometriche 3D e grafici logaritmici.",
    who3Title: "🎲 Giocatori di Ruolo e Creativi",
    who3Desc: "Mappe esagonali per D&D e matrici a puntini per bullet journaling.",
    ctaTitle: "Pronto a creare la tua carta millimetrata?",
    ctaSubtitle: "Personalizza la tua griglia e scarica il PDF vettoriale in pochi secondi.",
    ctaButton: "Apri Generatore di Griglie →"
  }
};

export const CONTACT_CONTENT: Record<Lang, ContactContent> = {
  en: {
    metaTitle: "Contact Us · Graph Paper Printer | Feedback & Support",
    metaDesc: "Get in touch with the Graph Paper Printer team. Suggest new grid types, report rendering issues, ask print calibration questions, or share feedback.",
    badge: "Support & Feedback",
    heroTitle: "Get in Touch",
    heroSubtitle: "Have a feature suggestion, need a custom grid template, or have questions about printer calibration? We'd love to hear from you.",
    formTitle: "Send us a Message",
    formSubtitle: "Fill out the form below and we will respond as soon as possible.",
    nameLabel: "Your Name",
    namePlaceholder: "Jane Doe",
    emailLabel: "Email Address",
    emailPlaceholder: "jane@example.com",
    topicLabel: "Topic / Inquiry Type",
    topicOptions: [
      { value: "feature-request", label: "✨ Request a New Grid Type or Preset" },
      { value: "bug-report", label: "🐛 Bug Report (Rendering or PDF Export)" },
      { value: "print-help", label: "🖨️ Printer Calibration / 100% Scale Question" },
      { value: "academic", label: "🎓 Classroom, Academic, or Institutional Use" },
      { value: "general", label: "💬 General Feedback or Question" }
    ],
    messageLabel: "Your Message",
    messagePlaceholder: "Describe your request, issue, or feedback in detail...",
    submitBtn: "Send Message",
    successMsg: "✓ Thank you! Your message has been prepared. If your email client did not automatically open, feel free to reach out directly at support@graph-paper-printer.com.",
    directTitle: "Direct Support",
    directDesc: "You can also email our engineering and support inbox directly:",
    quickHelpTitle: "💡 Quick Help Links",
    quickHelpLinks: [
      { label: "Frequently Asked Questions (FAQ)", url: "/#faq-section" },
      { label: "About Our 1:1 Vector Engine", url: "/about-us/" },
      { label: "Free Licensing & Permitted Use", url: "/terms-and-conditions/" },
      { label: "Privacy & Client-Side Execution", url: "/privacy-policy/" }
    ],
    printTipTitle: "Quick Print Tip",
    printTipDesc: "If your printed grid squares measure smaller than specified, always ensure \"Scale: 100%\" or \"Actual Size\" is selected in your browser or PDF viewer printing window."
  },
  es: {
    metaTitle: "Contacto · Graph Paper Printer | Soporte y Sugerencias",
    metaDesc: "Ponte en contacto con el equipo de Graph Paper Printer. Sugiere nuevos tipos de cuadrícula, reporta incidencias o comparte tus comentarios.",
    badge: "Soporte y Sugerencias",
    heroTitle: "Ponte en Contacto",
    heroSubtitle: "¿Tienes alguna sugerencia de función, necesitas una plantilla especial o tienes dudas sobre la calibración de tu impresora? Escríbenos.",
    formTitle: "Envíanos un Mensaje",
    formSubtitle: "Completa el formulario a continuación y te responderemos lo antes posible.",
    nameLabel: "Tu Nombre",
    namePlaceholder: "María García",
    emailLabel: "Correo Electrónico",
    emailPlaceholder: "maria@ejemplo.com",
    topicLabel: "Tema / Tipo de Consulta",
    topicOptions: [
      { value: "feature-request", label: "✨ Solicitar Nuevo Tipo de Cuadrícula" },
      { value: "bug-report", label: "🐛 Reportar un Error (Renderizado o PDF)" },
      { value: "print-help", label: "🖨️ Dudas sobre Calibración y Escala 100%" },
      { value: "academic", label: "🎓 Uso Académico, Escolar o Institucional" },
      { value: "general", label: "💬 Comentarios Generales o Preguntas" }
    ],
    messageLabel: "Tu Mensaje",
    messagePlaceholder: "Describe tu solicitud, incidencia o comentario con detalle...",
    submitBtn: "Enviar Mensaje",
    successMsg: "✓ ¡Gracias! Tu mensaje ha sido preparado. Si tu cliente de correo no se abrió automáticamente, escríbenos directamente a support@graph-paper-printer.com.",
    directTitle: "Soporte Directo",
    directDesc: "También puedes escribir directamente a nuestro correo de ingeniería:",
    quickHelpTitle: "💡 Enlaces de Ayuda Rápida",
    quickHelpLinks: [
      { label: "Preguntas Frecuentes (FAQ)", url: "/#faq-section" },
      { label: "Sobre Nuestro Motor Vectorial 1:1", url: "/about-us/" },
      { label: "Licencia Gratuita y Uso Permitido", url: "/terms-and-conditions/" },
      { label: "Privacidad y Procesamiento Local", url: "/privacy-policy/" }
    ],
    printTipTitle: "Consejo Rápido de Impresión",
    printTipDesc: "Si los cuadros impresos miden menos de lo esperado, asegúrate de seleccionar \"Escala: 100%\" o \"Tamaño Real\" en la ventana de impresión de tu navegador o lector PDF."
  },
  ja: {
    metaTitle: "お問い合わせ · Graph Paper Printer | サポート＆フィードバック",
    metaDesc: "Graph Paper Printerチームへのお問い合わせ。新しい方眼パターンのリクエスト、不具合報告、印刷設定のご質問などをお寄せください。",
    badge: "サポート＆フィードバック",
    heroTitle: "お問い合わせ",
    heroSubtitle: "新機能のご要望、特殊な方眼テンプレートのリクエスト、印刷設定に関するご質問など、お気軽にご連絡ください。",
    formTitle: "メッセージを送信する",
    formSubtitle: "以下のフォームにご入力の上、送信してください。",
    nameLabel: "お名前",
    namePlaceholder: "山田 太郎",
    emailLabel: "メールアドレス",
    emailPlaceholder: "yamada@example.com",
    topicLabel: "お問い合わせ項目",
    topicOptions: [
      { value: "feature-request", label: "✨ 新しい方眼パターン・プリセットのご要望" },
      { value: "bug-report", label: "🐛 不具合・エラー報告（描画・PDF出力）" },
      { value: "print-help", label: "🖨️ 100%実寸印刷・キャリブレーションに関するご質問" },
      { value: "academic", label: "🎓 学校・研究機関・教育現場での利用について" },
      { value: "general", label: "💬 その他ご意見・ご質問" }
    ],
    messageLabel: "お問い合わせ内容",
    messagePlaceholder: "ご要望、不具合の詳細、ご質問内容をご記入ください...",
    submitBtn: "メッセージを送信",
    successMsg: "✓ ありがとうございます。メールクライアントが起動しない場合は、直接 support@graph-paper-printer.com までご連絡ください。",
    directTitle: "メールでの直接お問い合わせ",
    directDesc: "サポート窓口へ直接メールをお送りいただくことも可能です：",
    quickHelpTitle: "💡 クイックヘルプリンク",
    quickHelpLinks: [
      { label: "よくあるご質問（FAQ）", url: "/#faq-section" },
      { label: "1:1ベクター生成エンジンについて", url: "/about-us/" },
      { label: "無料ライセンスと利用規約", url: "/terms-and-conditions/" },
      { label: "プライバシーポリシー", url: "/privacy-policy/" }
    ],
    printTipTitle: "印刷のワンポイントアドバイス",
    printTipDesc: "印刷したマス目の寸法が合わない場合は、印刷設定で必ず「拡大/縮小: 100%」または「実際のサイズ」を選択してください。"
  },
  fr: {
    metaTitle: "Contact · Graph Paper Printer | Support et Retours",
    metaDesc: "Contactez l'équipe de Graph Paper Printer. Proposez de nouveaux modèles de grilles ou posez vos questions sur le calibrage d'impression.",
    badge: "Support & Retours",
    heroTitle: "Contactez-Nous",
    heroSubtitle: "Une suggestion de fonctionnalité, un besoin spécifique de quadrillage ou une question de calibrage ? Écrivez-nous.",
    formTitle: "Envoyer un Message",
    formSubtitle: "Remplissez le formulaire ci-dessous et nous vous répondrons rapidement.",
    nameLabel: "Votre Nom",
    namePlaceholder: "Jean Dupont",
    emailLabel: "Adresse E-mail",
    emailPlaceholder: "jean@exemple.fr",
    topicLabel: "Sujet de votre demande",
    topicOptions: [
      { value: "feature-request", label: "✨ Demande de Nouveau Quadrillage" },
      { value: "bug-report", label: "🐛 Signalement de Bug (Rendu ou PDF)" },
      { value: "print-help", label: "🖨️ Question de Calibrage / Échelle 100%" },
      { value: "academic", label: "🎓 Utilisation Scolaire ou Universitaire" },
      { value: "general", label: "💬 Question Générale ou Retours" }
    ],
    messageLabel: "Votre Message",
    messagePlaceholder: "Décrivez votre demande en détail...",
    submitBtn: "Envoyer le Message",
    successMsg: "✓ Merci ! Votre message a été préparé. Vous pouvez aussi nous écrire directement à support@graph-paper-printer.com.",
    directTitle: "Support Direct",
    directDesc: "Vous pouvez également envoyer un courriel à :",
    quickHelpTitle: "💡 Liens Utiles",
    quickHelpLinks: [
      { label: "Foire Aux Questions (FAQ)", url: "/#faq-section" },
      { label: "À Propos de Notre Moteur 1:1", url: "/about-us/" },
      { label: "Licence Gratuite & Conditions", url: "/terms-and-conditions/" },
      { label: "Confidentialité & Données", url: "/privacy-policy/" }
    ],
    printTipTitle: "Astuce d'Impression",
    printTipDesc: "Si les carreaux imprimés sont trop petits, vérifiez que l'option \"Échelle 100%\" est bien sélectionnée."
  },
  de: {
    metaTitle: "Kontakt · Graph Paper Printer | Feedback & Support",
    metaDesc: "Kontaktieren Sie das Team von Graph Paper Printer für Feedback, Anregungen zu neuen Rastern oder Fragen zur Druckerkalibrierung.",
    badge: "Support & Feedback",
    heroTitle: "Kontaktieren Sie uns",
    heroSubtitle: "Haben Sie Vorschläge für neue Funktionen, spezielle Rasteranforderungen oder Fragen zum maßstabsgetreuen Drucken? Wir freuen uns auf Ihre Nachricht.",
    formTitle: "Nachricht Senden",
    formSubtitle: "Füllen Sie das untenstehende Formular aus und wir melden uns schnellstmöglich bei Ihnen.",
    nameLabel: "Ihr Name",
    namePlaceholder: "Max Mustermann",
    emailLabel: "E-Mail-Adresse",
    emailPlaceholder: "max@beispiel.de",
    topicLabel: "Thema / Anfrageart",
    topicOptions: [
      { value: "feature-request", label: "✨ Neues Raster oder Vorlage vorschlagen" },
      { value: "bug-report", label: "🐛 Fehler melden (Darstellung oder PDF-Export)" },
      { value: "print-help", label: "🖨️ Frage zur Druckerkalibrierung / 100%-Skalierung" },
      { value: "academic", label: "🎓 Nutzung in Schule, Hochschule oder Lehre" },
      { value: "general", label: "💬 Allgemeines Feedback oder Frage" }
    ],
    messageLabel: "Ihre Nachricht",
    messagePlaceholder: "Beschreiben Sie Ihr Anliegen im Detail...",
    submitBtn: "Nachricht Absenden",
    successMsg: "✓ Vielen Dank! Sie können uns auch direkt eine E-Mail an support@graph-paper-printer.com senden.",
    directTitle: "Direkter Support",
    directDesc: "Sie können unser Team auch direkt per E-Mail erreichen:",
    quickHelpTitle: "💡 Schnelle Hilfe",
    quickHelpLinks: [
      { label: "Häufig gestellte Fragen (FAQ)", url: "/#faq-section" },
      { label: "Über unsere 1:1 Vektor-Engine", url: "/about-us/" },
      { label: "Kostenlose Lizenz & Nutzungsrechte", url: "/terms-and-conditions/" },
      { label: "Datenschutz & Lokale Verarbeitung", url: "/privacy-policy/" }
    ],
    printTipTitle: "Drucktipp",
    printTipDesc: "Aktivieren Sie im Druckdialog immer \"Skalierung 100%\" bzw. \"Tatsächliche Größe\", damit die Kästchen maße exakt stimmen."
  },
  pt: {
    metaTitle: "Contato · Graph Paper Printer | Suporte e Feedback",
    metaDesc: "Entre em contato com a equipe do Graph Paper Printer. Sugira novos tipos de grade ou tire dúvidas sobre calibração de impressão.",
    badge: "Suporte e Feedback",
    heroTitle: "Fale Conosco",
    heroSubtitle: "Tem sugestões de novos recursos, precisa de uma grade personalizada ou tem dúvidas sobre a escala de impressão? Escreva para nós.",
    formTitle: "Envie uma Mensagem",
    formSubtitle: "Preencha o formulário abaixo e responderemos o mais breve possível.",
    nameLabel: "Seu Nome",
    namePlaceholder: "Ana Silva",
    emailLabel: "Endereço de E-mail",
    emailPlaceholder: "ana@exemplo.com",
    topicLabel: "Assunto / Tipo de Dúvida",
    topicOptions: [
      { value: "feature-request", label: "✨ Sugerir Novo Tipo de Grade ou Modelo" },
      { value: "bug-report", label: "🐛 Relatar Problema (Renderização ou PDF)" },
      { value: "print-help", label: "🖨️ Dúvidas de Calibração e Escala 100%" },
      { value: "academic", label: "🎓 Uso Escolar, Universitário ou Acadêmico" },
      { value: "general", label: "💬 Dúvidas ou Comentários Gerais" }
    ],
    messageLabel: "Sua Mensagem",
    messagePlaceholder: "Descreva sua dúvida, sugestão ou relato em detalhes...",
    submitBtn: "Enviar Mensagem",
    successMsg: "✓ Obrigado! Se o seu cliente de e-mail não abriu, você pode nos escrever diretamente em support@graph-paper-printer.com.",
    directTitle: "Suporte Direto",
    directDesc: "Você também pode nos enviar um e-mail diretamente:",
    quickHelpTitle: "💡 Links Úteis",
    quickHelpLinks: [
      { label: "Perguntas Frequentes (FAQ)", url: "/#faq-section" },
      { label: "Sobre o Nosso Motor Vetorial 1:1", url: "/about-us/" },
      { label: "Licença Grátis e Termos de Uso", url: "/terms-and-conditions/" },
      { label: "Privacidade e Segurança", url: "/privacy-policy/" }
    ],
    printTipTitle: "Dica de Impressão",
    printTipDesc: "Para precisão milimétrica exata, marque \"Escala: 100%\" ou \"Tamanho Real\" no seu navegador."
  },
  ko: {
    metaTitle: "문의하기 · Graph Paper Printer | 피드백 및 고객지원",
    metaDesc: "Graph Paper Printer 팀에 문의하세요. 새로운 모눈종이 패턴 제안, 렌더링 오류 제보, 프린터 보정 관련 질문을 보내실 수 있습니다.",
    badge: "고객지원 및 피드백",
    heroTitle: "문의 및 피드백",
    heroSubtitle: "새로운 그리드 기능 제안, 맞춤형 템플릿 요청, 1:1 실측 인쇄 보정 관련 문의가 있으시면 언제든지 연락해 주세요.",
    formTitle: "메시지 보내기",
    formSubtitle: "아래 양식을 작성해 주시면 신속하게 답변해 드리겠습니다.",
    nameLabel: "성함",
    namePlaceholder: "홍길동",
    emailLabel: "이메일 주소",
    emailPlaceholder: "hong@example.com",
    topicLabel: "문의 유형",
    topicOptions: [
      { value: "feature-request", label: "✨ 새로운 모눈종이 패턴/프리셋 요청" },
      { value: "bug-report", label: "🐛 오류/버그 제보 (렌더링 또는 PDF 내보내기)" },
      { value: "print-help", label: "🖨️ 프린터 100% 실측 축척 보정 관련 질문" },
      { value: "academic", label: "🎓 학교 수업, 학술 및 기관 이용 문의" },
      { value: "general", label: "💬 일반 문의 및 피드백" }
    ],
    messageLabel: "메시지 내용",
    messagePlaceholder: "문의 내용을 자세히 작성해 주세요...",
    submitBtn: "메시지 전송",
    successMsg: "✓ 감사합니다! 메일 프로그램이 자동으로 열리지 않는 경우 support@graph-paper-printer.com으로 직접 메일을 보내주시기 바랍니다.",
    directTitle: "직접 이메일 문의",
    directDesc: "지원 담당자에게 직접 이메일을 보내실 수도 있습니다:",
    quickHelpTitle: "💡 빠른 도움말 링크",
    quickHelpLinks: [
      { label: "자주 묻는 질문 (FAQ)", url: "/#faq-section" },
      { label: "1:1 벡터 엔진 소개", url: "/about-us/" },
      { label: "무료 라이선스 및 이용약관", url: "/terms-and-conditions/" },
      { label: "개인정보처리방침", url: "/privacy-policy/" }
    ],
    printTipTitle: "인쇄 팁",
    printTipDesc: "인쇄 시 배율을 반드시 \"100%\" 또는 \"실제 크기\"로 설정해야 자로 잰 것과 정확히 일치합니다."
  },
  it: {
    metaTitle: "Contattaci · Graph Paper Printer | Supporto e Feedback",
    metaDesc: "Contatta il team di Graph Paper Printer. Suggerisci nuovi tipi di griglia o fai domande sulla calibrazione di stampa.",
    badge: "Supporto e Feedback",
    heroTitle: "Mettiti in Contatto",
    heroSubtitle: "Hai suggerimenti su nuove funzioni, necessiti di un modello specifico o hai dubbi sulla calibrazione della stampante? Scrivici.",
    formTitle: "Inviaci un Messaggio",
    formSubtitle: "Compila il modulo sottostante e ti risponderemo il prima possibile.",
    nameLabel: "Il tuo Nome",
    namePlaceholder: "Mario Rossi",
    emailLabel: "Indirizzo Email",
    emailPlaceholder: "mario@esempio.it",
    topicLabel: "Oggetto / Tipo di Richiesta",
    topicOptions: [
      { value: "feature-request", label: "✨ Suggerisci un Nuovo Tipo di Griglia" },
      { value: "bug-report", label: "🐛 Segnala un Errore (Rendering o PDF)" },
      { value: "print-help", label: "🖨️ Domande sulla Calibrazione e Scala 100%" },
      { value: "academic", label: "🎓 Uso Scolastico, Accademico o Didattico" },
      { value: "general", label: "💬 Domande Generali o Feedback" }
    ],
    messageLabel: "Il tuo Messaggio",
    messagePlaceholder: "Descrivi la tua richiesta in dettaglio...",
    submitBtn: "Invia Messaggio",
    successMsg: "✓ Grazie! Se il tuo client email non si è aperto, scrivici direttamente a support@graph-paper-printer.com.",
    directTitle: "Supporto Diretto",
    directDesc: "Puoi anche inviarci un'e-mail diretta:",
    quickHelpTitle: "💡 Link Utili",
    quickHelpLinks: [
      { label: "Domande Frequenti (FAQ)", url: "/#faq-section" },
      { label: "Informazioni sul Motore 1:1", url: "/about-us/" },
      { label: "Licenza Gratuita & Termini", url: "/terms-and-conditions/" },
      { label: "Informativa sulla Privacy", url: "/privacy-policy/" }
    ],
    printTipTitle: "Consiglio di Stampa",
    printTipDesc: "Verifica sempre che la scala di stampa sia impostata su \"100%\" o \"Dimensioni effettive\"."
  }
};
