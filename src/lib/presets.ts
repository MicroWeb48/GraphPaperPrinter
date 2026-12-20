import type { GridConfig } from './grid-engine';

export interface PresetItem {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  icon: string;
  category: 'engineering' | 'note-taking' | 'gaming' | 'math';
  description: string;
  features: string[];
  useCases: string[];
  config: Partial<GridConfig>;
}

export const PRESETS: PresetItem[] = [
  {
    slug: '5mm-graph-paper',
    name: '5mm Metric Graph Paper',
    shortName: '5mm Metric',
    tagline: 'Standard 5mm engineering quadrille grid with 25mm major subdivision accents.',
    icon: '📏',
    category: 'engineering',
    description: 'The global standard 5mm metric graph paper. Features fine 5mm square boxes with accentuated major grid lines every 5 squares (25mm / 2.5cm) for rapid mathematical calculations, scientific lab notes, and architectural drafting.',
    features: [
      'Exact 5.0 mm square box dimensions',
      'Major subdivision accents every 5th line (2.5 cm)',
      'Engineering green or classic blueprint line options',
      'Standard 10mm print-safe margin'
    ],
    useCases: ['High School & College Math', 'Engineering Lab Notebooks', 'Physics Data Plots', 'Technical Diagrams'],
    config: {
      gridType: 'square',
      spacingMm: 5,
      unit: 'mm',
      lineColor: '#15803d', // Engineering Green
      lineThicknessPt: 0.35,
      lineOpacity: 0.60,
      majorLineThicknessPt: 0.80,
      majorLineOpacity: 0.95,
      majorLineFrequency: 5,
      majorLineMultiplier: 2.2,
      marginMm: 10
    }
  },
  {
    slug: 'quarter-inch-quad',
    name: '1/4" Inch Quad Paper',
    shortName: '1/4" Quad',
    tagline: 'Standard 4 squares per inch quadrille paper with 1-inch major accents.',
    icon: '📐',
    category: 'math',
    description: 'Classic American 1/4 inch quad rule paper (4 squares per inch). Ideal for geometry, standard algebra plotting, floor plan sketches, and general note-taking with major line highlights every 4 squares (1 full inch).',
    features: [
      'Exact 0.25 inch (6.35 mm) square grid',
      'Major 1-inch accent lines every 4th box',
      'Classic drafting cyan line color',
      'Optimized for US Letter and Legal formats'
    ],
    useCases: ['Algebra & Geometry Class', 'Woodworking & DIY Plans', 'Home Floor Plans', 'Cross-Stitch Patterns'],
    config: {
      gridType: 'square',
      spacingMm: 6.35, // 0.25 in
      unit: 'in',
      lineColor: '#0284c7', // Blueprint Cyan
      lineThicknessPt: 0.35,
      lineOpacity: 0.60,
      majorLineThicknessPt: 0.80,
      majorLineOpacity: 0.95,
      majorLineFrequency: 4,
      majorLineMultiplier: 2.2,
      marginMm: 12.7 // 0.5 in
    }
  },
  {
    slug: 'dot-grid-bullet-journal',
    name: '5mm Dot Grid Journal Paper',
    shortName: 'Dot Grid',
    tagline: 'Subtle 5mm dot matrix for bullet journaling, UI sketching, and calligraphy.',
    icon: '✦',
    category: 'note-taking',
    description: 'Clean, distraction-free 5mm dot grid paper. Offers structure without the visual noise of solid lines, making it the top choice for bullet journalers, hand lettering artists, UX/UI designers, and wireframe sketching.',
    features: [
      '5.0 mm dot pitch in horizontal and vertical directions',
      'Precision 1.2pt dot diameter for minimal ink distraction',
      'Soft slate gray color palette',
      'Border-free or print-safe margin options'
    ],
    useCases: ['Bullet Journaling (BuJo)', 'Wireframing & Web UI Design', 'Calligraphy & Hand Lettering', 'Creative Doodling'],
    config: {
      gridType: 'dot',
      spacingMm: 5,
      unit: 'mm',
      lineColor: '#64748b', // Slate
      dotSizePt: 1.2,
      lineThicknessPt: 0.35,
      lineOpacity: 0.70,
      majorLineThicknessPt: 0.75,
      majorLineOpacity: 0.95,
      marginMm: 10
    }
  },
  {
    slug: 'isometric-3d-grid',
    name: 'Isometric 3D Drafting Paper',
    shortName: 'Isometric 3D',
    tagline: '30° / 60° equilateral triangular grid for 3D projections and architectural sketching.',
    icon: '🧊',
    category: 'engineering',
    description: 'Specialized 3D drafting graph paper featuring a 60-degree triangular grid. Perfect for creating 3D isometric projections, piping/mechanical schematics, architectural mockups, and voxel art.',
    features: [
      'True 30° / 60° / 90° equilateral isometric triangles',
      'Adjustable 5mm or fractional inch spacing',
      'Balanced line weight for effortless 3D rendering',
      'Printable in both Portrait and Landscape'
    ],
    useCases: ['Isometric Architectural Drawings', 'Mechanical & Piping Drafting', '3D Game Level Design', 'Voxel & Geometric Art'],
    config: {
      gridType: 'isometric',
      spacingMm: 6,
      unit: 'mm',
      lineColor: '#475569',
      lineThicknessPt: 0.40,
      lineOpacity: 0.70,
      majorLineThicknessPt: 0.80,
      majorLineOpacity: 0.95,
      marginMm: 10
    }
  },
  {
    slug: 'hexagonal-gaming-grid',
    name: 'Hexagonal Grid Paper',
    shortName: 'Hex Grid',
    tagline: 'Regular hexagon tessellation for tabletop RPGs, D&D battlemaps, and organic chemistry.',
    icon: '⬡',
    category: 'gaming',
    description: 'Multi-purpose regular hexagonal graph paper. Highly sought after by tabletop RPG game masters (Dungeons & Dragons, Warhammer, BattleTech) for terrain maps, as well as organic chemistry students drawing benzene rings and carbon chains.',
    features: [
      'Uniform regular hexagon tessellation',
      'Pointy-top and flat-top orientation support',
      'Scalable from fine 6mm chemistry hexes to 1-inch battlemap hexes',
      'Crisp high-contrast vector lines'
    ],
    useCases: ['D&D & Tabletop RPG Battlemaps', 'Worldbuilding & Hex Crawls', 'Organic Chemistry Benzene Rings', 'Quilting & Mosaic Design'],
    config: {
      gridType: 'hex',
      spacingMm: 12.7, // 0.5 in side = ~1 in hex
      unit: 'in',
      hexOrientation: 'pointy',
      lineColor: '#334155',
      lineThicknessPt: 0.45,
      lineOpacity: 0.70,
      majorLineThicknessPt: 0.85,
      majorLineOpacity: 0.95,
      marginMm: 10
    }
  },
  {
    slug: 'cornell-notes-grid',
    name: 'Cornell Note-Taking Grid Paper',
    shortName: 'Cornell Notes',
    tagline: 'Systematic note-taking layout with Cue column, Notes grid, and Summary zone.',
    icon: '📝',
    category: 'note-taking',
    description: 'The proven Cornell Note-Taking method printed onto custom graph paper. Divides the page into a 2.5-inch left recall/cue column, a wide grid notes body, and a dedicated 2-inch bottom summary box for active study and retention.',
    features: [
      'Standardized Cornell layout with bold section dividers',
      'Inner 5mm quad grid for equations, diagrams, and bullet notes',
      'Top metadata header for course name, date, and page number',
      'Maximizes study efficiency and active recall'
    ],
    useCases: ['University Lectures & Seminars', 'Medical & STEM Study Notes', 'Meeting Minutes & Action Items', 'Exam Preparation'],
    config: {
      gridType: 'cornell',
      spacingMm: 5,
      unit: 'mm',
      cornellCueWidthMm: 55,
      cornellSummaryHeightMm: 45,
      lineColor: '#334155',
      lineThicknessPt: 0.35,
      lineOpacity: 0.60,
      majorLineThicknessPt: 0.90,
      majorLineOpacity: 0.95,
      includeHeader: true,
      headerTitle: 'Course / Subject Notes',
      headerShowNameDate: true,
      marginMm: 10
    }
  },
  {
    slug: 'polar-coordinate-paper',
    name: 'Polar Coordinate Graph Paper',
    shortName: 'Polar Radar',
    tagline: 'Concentric radial circles and angular ray divisions for trigonometry and navigation.',
    icon: '🎯',
    category: 'math',
    description: 'Circular polar coordinate system paper. Features concentric radial circles measured from a central origin with angular degree ray divisions (15° intervals) for plotting circular functions, polar equations, antenna radiation patterns, and radar coordinates.',
    features: [
      'Concentric circles with highlighted 5th ring accents',
      'Radial angle lines every 15 degrees with 90° major crosshairs',
      'Centered layout with high precision origin marker',
      'Clean radar blue line tone'
    ],
    useCases: ['Trigonometry & Polar Equations', 'Antenna Radiation Patterns', 'Audio Microphone Polar Plots', 'Navigation & Radar Mapping'],
    config: {
      gridType: 'polar',
      spacingMm: 5,
      unit: 'mm',
      polarRaysStepDeg: 15,
      lineColor: '#0284c7',
      lineThicknessPt: 0.35,
      lineOpacity: 0.60,
      majorLineThicknessPt: 0.80,
      majorLineOpacity: 0.95,
      majorLineMultiplier: 2.2,
      marginMm: 10
    }
  },
  {
    slug: 'logarithmic-graph-paper',
    name: 'Logarithmic Graph Paper',
    shortName: 'Semi-Log',
    tagline: 'Logarithmic decade scales for exponential data, frequency response, and Bode plots.',
    icon: '📈',
    category: 'math',
    description: 'Scientific logarithmic graph paper for plotting exponential relationships, frequency response curves, and wide-range experimental data. Supports 1-5 decade cycles in Semi-Log (linear Y, log X) or Log-Log configurations.',
    features: [
      'Multi-decade logarithmic subdivision scale',
      'Semi-Log and Log-Log dual plotting support',
      'Major decade separator lines with fine sub-rulers',
      'Indispensable for electrical engineering and acoustics'
    ],
    useCases: ['Audio Frequency Response Plots', 'Electrical Circuit Bode Plots', 'Exponential Growth & Decay Curves', 'Acoustic Sound Pressure Analysis'],
    config: {
      gridType: 'log',
      spacingMm: 2.5,
      logMode: 'semi-y',
      logDecades: 5,
      logShowLabels: true,
      isLogLog: false,
      lineColor: '#c0392b',
      lineThicknessPt: 0.35,
      lineOpacity: 0.65,
      majorLineThicknessPt: 0.85,
      majorLineOpacity: 0.95,
      majorLineMultiplier: 2.4,
      marginMm: 12
    }
  },
  {
    slug: 'tenth-inch-engineering',
    name: '10 Squares Per Inch Paper',
    shortName: '10 Sq/Inch',
    tagline: 'High-density decimal inch grid with 1-inch major accent lines.',
    icon: '📐',
    category: 'engineering',
    description: 'Fine 10-squares-per-inch (0.1 inch / 2.54 mm) engineering grid. Perfect for decimal inch calculations, precision drafting, and electronic circuit board layout planning with 1-inch major grid boundaries.',
    features: [
      'Exact 0.10 inch (2.54 mm) micro grid spacing',
      'Major 1-inch accent lines every 10 boxes',
      'Engineering dark green line palette',
      'Maximum data density on standard US Letter'
    ],
    useCases: ['Circuit Board Breadboard Layouts', 'Precision Machine Parts Sketching', 'Decimal Inch Graphing', 'Micro Scale Cross-Stitch'],
    config: {
      gridType: 'square',
      spacingMm: 2.54, // 0.1 in
      unit: 'in',
      majorLineFrequency: 10,
      majorLineMultiplier: 2.2,
      lineColor: '#166534',
      lineThicknessPt: 0.30,
      lineOpacity: 0.55,
      majorLineThicknessPt: 0.80,
      majorLineOpacity: 0.95,
      marginMm: 10
    }
  },
  {
    slug: '1cm-graph-paper',
    name: '1cm Graph Paper (10mm Grid)',
    shortName: '1cm Grid',
    tagline: 'Large 1cm (10mm) square grid with 5cm major accents for math, crafts, and floor plans.',
    icon: '📏',
    category: 'math',
    description: 'Clean 1cm (10mm) metric graph paper—also known as 10mm grid paper. Ideal for elementary and middle school math, area/perimeter exercises, quilting patterns, pixel art, and quick architectural room sketches.',
    features: [
      'Exact 10.0 mm (1.0 cm) square grid cells',
      'Major 5cm (50mm) accent lines every 5th square',
      'High-legibility slate or blueprint line styling',
      'Fits A4, US Letter, and A3 sheets cleanly'
    ],
    useCases: ['Elementary & Middle School Math', 'Area & Perimeter Worksheets', 'Room & Furniture Floor Plans', 'Quilting & Pixel Art Patterns'],
    config: {
      gridType: 'square',
      spacingMm: 10,
      unit: 'mm',
      lineColor: '#334155',
      lineThicknessPt: 0.45,
      lineOpacity: 0.65,
      majorLineThicknessPt: 0.90,
      majorLineOpacity: 0.95,
      majorLineFrequency: 5,
      majorLineMultiplier: 2.0,
      marginMm: 10
    }
  },
  {
    slug: '1-inch-graph-paper',
    name: '1 Inch Graph Paper (1x1 Grid)',
    shortName: '1" Grid',
    tagline: 'Full 1-inch (25.4mm) square grid for D&D battlemaps, classroom math, and templates.',
    icon: '🗺️',
    category: 'gaming',
    description: 'Large-format 1-inch square graph paper (1 square per inch / 25.4mm). The standard scale for 28mm Dungeons & Dragons and Pathfinder tabletop battlemaps, as well as early-grade math, woodworking templates, and craft patterns.',
    features: [
      'Exact 1.00 inch (25.4 mm) square grid boxes',
      'Matches standard 28mm RPG miniature bases',
      'Clean 0.5-inch (12.7mm) print-safe margins',
      'Works on US Letter, Legal, and Tabloid 11x17'
    ],
    useCases: ['D&D & Pathfinder 1" Battlemaps', 'Kindergarten & Grade School Math', 'Woodworking & Sewing Templates', 'Board Game Prototyping'],
    config: {
      gridType: 'square',
      spacingMm: 25.4,
      unit: 'in',
      lineColor: '#475569',
      lineThicknessPt: 0.50,
      lineOpacity: 0.65,
      majorLineThicknessPt: 0.90,
      majorLineOpacity: 0.95,
      majorLineFrequency: 4,
      majorLineMultiplier: 1.8,
      marginMm: 12.7
    }
  },
  {
    slug: '2mm-millimeter-paper',
    name: '2mm Millimeter Graph Paper',
    shortName: '2mm Grid',
    tagline: 'Fine 2mm metric grid with 1cm (10mm) major lines for detailed scientific plotting.',
    icon: '🔬',
    category: 'engineering',
    description: 'Precision 2mm metric graph paper with bold 10mm (1cm) major grid lines every 5 squares. Balances high plotting resolution with visual clarity for physics lab curves, chemistry titration graphs, and fine mechanical sketches.',
    features: [
      'Exact 2.0 mm minor square divisions',
      'Major 1.0 cm (10 mm) accent lines every 5 squares',
      'Subtle minor line weight (0.25 pt) prevents visual clutter',
      '100% vector PDF for crisp fine-line printing'
    ],
    useCases: ['Physics & Chemistry Lab Graphs', 'Fine Mechanical Drafting', 'Beadwork & Cross-Stitch Charts', 'High-Resolution Data Plotting'],
    config: {
      gridType: 'square',
      spacingMm: 2,
      unit: 'mm',
      lineColor: '#15803d',
      lineThicknessPt: 0.25,
      lineOpacity: 0.50,
      majorLineThicknessPt: 0.70,
      majorLineOpacity: 0.90,
      majorLineFrequency: 5,
      majorLineMultiplier: 2.5,
      marginMm: 10
    }
  },
  {
    slug: '1mm-millimeter-paper',
    name: '1mm Millimeter Graph Paper',
    shortName: '1mm Paper',
    tagline: 'Ultra-fine 1mm millimeter paper with 10mm major lines for precision engineering.',
    icon: '📐',
    category: 'engineering',
    description: 'Classic 1mm millimeter paper (papier millimétré / Millimeterpapier) with accentuated 10mm (1cm) major lines every 10 squares. Built for ultra-precise curve plotting, technical drafting, and scientific measurement.',
    features: [
      'True 1.0 mm micro grid resolution',
      'Major 1.0 cm (10 mm) accent lines every 10 squares',
      'Featherlight 0.20 pt minor lines for clean readability',
      'Calibrated 1:1 vector PDF export'
    ],
    useCases: ['Precision Engineering & Drafting', 'Scientific Curve Plotting', 'Optics & Electronics Diagrams', 'Scale Model Blueprints'],
    config: {
      gridType: 'square',
      spacingMm: 1,
      unit: 'mm',
      lineColor: '#0284c7',
      lineThicknessPt: 0.20,
      lineOpacity: 0.45,
      majorLineThicknessPt: 0.70,
      majorLineOpacity: 0.90,
      majorLineFrequency: 10,
      majorLineMultiplier: 3.0,
      marginMm: 10
    }
  }
];

export function getPresetBySlug(slug: string): PresetItem | undefined {
  return PRESETS.find(p => p.slug === slug);
}
