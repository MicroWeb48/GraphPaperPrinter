export interface PresetGuideDetail {
  calibration: string;
  proTip: string;
  faqs: Array<{ q: string; a: string }>;
  related: string[];
}

export const PRESET_GUIDE_DETAILS: Record<string, PresetGuideDetail> = {
  '5mm-graph-paper': {
    calibration: 'After printing at 100% / Actual Size, place a metric ruler over any 10 consecutive squares. They should measure exactly 50.0 mm (5.0 cm), and 2 major 5-square blocks should equal 50.0 mm.',
    proTip: 'Use A4 (210 × 297 mm) with 10 mm margins for standard European/international lab notebooks, or switch to Engineering Green lines at 0.35 pt so pencil markings stand out clearly.',
    faqs: [
      {
        q: 'How many 5mm squares fit on an A4 sheet?',
        a: 'With standard 10 mm margins on A4 (210 × 297 mm), the printable area is 190 × 277 mm, yielding 38 × 55 full 5mm squares.'
      },
      {
        q: 'How do I print 5mm graph paper at exact 1:1 scale?',
        a: 'Download the Clean Vector PDF, open it in Chrome, Preview, or Acrobat, and set Print Scale to 100% (or Actual Size) with Fit to Page turned off.'
      }
    ],
    related: ['tenth-inch-engineering', 'quarter-inch-quad', 'dot-grid-bullet-journal']
  },
  'quarter-inch-quad': {
    calibration: 'Place an imperial ruler across 4 squares after printing at 100% scale: 4 squares (1 major block) must measure exactly 1.00 inch (25.4 mm).',
    proTip: 'Select US Letter (8.5 × 11 in) with 0.5 in (12.7 mm) margins for a clean 7.5 × 10 in grid (30 × 40 squares) that fits standard 3-ring binders.',
    faqs: [
      {
        q: 'What is 4x4 quad ruled graph paper?',
        a: '4x4 quad ruled paper has 4 squares per inch (1/4 inch or 0.25 in per square), with darker 1-inch major grid lines every 4th square.'
      },
      {
        q: 'Is 1/4 inch graph paper better on US Letter or A4?',
        a: 'US Letter (8.5 × 11 in) aligns evenly with 0.25-inch increments and 0.5-inch margins, avoiding partial edge squares.'
      }
    ],
    related: ['tenth-inch-engineering', '5mm-graph-paper', 'cornell-notes-grid']
  },
  'dot-grid-bullet-journal': {
    calibration: 'Measure 10 dot intervals with a metric ruler: the distance from the 1st dot to the 11th dot should measure exactly 50.0 mm.',
    proTip: 'For minimalist bullet journaling, keep dot diameter at 1.0–1.2 pt and opacity around 60–70% in slate gray so ink writing remains the visual focus.',
    faqs: [
      {
        q: 'What dot spacing is standard for bullet journals?',
        a: '5 mm dot spacing is the universal standard used in Leuchtturm1917, Rhodia, and most A5/Letter bullet journals.'
      },
      {
        q: 'Can I print A5 dot grid sheets for discbound or ring planners?',
        a: 'Yes—switch Paper Size to A5 (148 × 210 mm) in the sidebar and export a clean vector PDF with zero watermarks.'
      }
    ],
    related: ['5mm-graph-paper', 'cornell-notes-grid', 'isometric-3d-grid']
  },
  'isometric-3d-grid': {
    calibration: 'Measure along any vertical or 30° diagonal axis across 10 triangle edges; with the default 6 mm spacing, 10 steps should measure 60.0 mm.',
    proTip: 'Switch Orientation to Landscape when drafting wide architectural elevations, piping layouts, or isometric game scenes.',
    faqs: [
      {
        q: 'What angles does isometric graph paper use?',
        a: 'Isometric paper uses 60° equilateral triangles with axes oriented vertically (90°) and at 30° above horizontal to draw 3D objects without perspective distortion.'
      },
      {
        q: 'What is isometric paper best used for?',
        a: 'Mechanical part sketching, 3D architectural mockups, plumbing/piping diagrams, and isometric pixel or game level design.'
      }
    ],
    related: ['hexagonal-gaming-grid', '5mm-graph-paper', 'tenth-inch-engineering']
  },
  'hexagonal-gaming-grid': {
    calibration: 'With the default 0.5-inch side length, the flat-to-flat width of each hexagon measures ~0.866 inches (~22 mm) and point-to-point measures 1.00 inch (25.4 mm).',
    proTip: 'Use 1-inch (12.7 mm side) hexes on Tabloid / A3 paper for tabletop RPG battlemaps, or reduce spacing to 5–6 mm for organic chemistry benzene rings.',
    faqs: [
      {
        q: 'Can I switch between pointy-top and flat-top hexagons?',
        a: 'Yes—use the Hex Orientation control in the sidebar to toggle between Pointy-Top and Flat-Top tessellations.'
      },
      {
        q: 'What hex size is standard for D&D and tabletop wargames?',
        a: '1-inch (25.4 mm) hexes match standard 28mm miniatures, while 5–6 mm hexes are ideal for organic chemistry structures.'
      }
    ],
    related: ['isometric-3d-grid', 'polar-coordinate-paper', 'quarter-inch-quad']
  },
  'cornell-notes-grid': {
    calibration: 'Verify that your printed page preserves the left cue column, right main note grid, and bottom summary box without clipping by keeping at least 10 mm margins.',
    proTip: 'Use light gray or cyan 5mm grid lines inside the main notes section so diagrams, equations, and handwritten bullet points stay aligned.',
    faqs: [
      {
        q: 'How is Cornell note-taking paper structured?',
        a: 'Each sheet is divided into a narrow left Cue/Question column, a wide right Notes area with a 5mm grid, and a bottom Summary section.'
      },
      {
        q: 'Can I print Cornell notes on both US Letter and A4?',
        a: 'Yes—both US Letter and A4 are supported in Portrait orientation with exact vector scaling.'
      }
    ],
    related: ['dot-grid-bullet-journal', '5mm-graph-paper', 'quarter-inch-quad']
  },
  'polar-coordinate-paper': {
    calibration: 'Check that the concentric circles remain perfectly circular (not elliptical) after printing—an elliptical circle indicates printer scaling distortion.',
    proTip: 'Ideal for plotting polar equations r = f(θ), antenna radiation patterns, radar plots, and complex-plane vectors.',
    faqs: [
      {
        q: 'What angular divisions are shown on polar graph paper?',
        a: 'Concentric radial rings are intersected by degree spokes (15° / 30° / 45° / 90° intervals) radiating from the origin.'
      },
      {
        q: 'Why do my polar circles look stretched when printed?',
        a: 'Ensure your PDF viewer is set to 100% / Actual Size and not Fit to Margins with unequal scaling.'
      }
    ],
    related: ['logarithmic-graph-paper', '5mm-graph-paper', 'hexagonal-gaming-grid']
  },
  'logarithmic-graph-paper': {
    calibration: 'Verify that each logarithmic decade spans an identical physical width on the sheet, with sub-lines compressing smoothly from 1 to 9 within each cycle.',
    proTip: 'Use Semi-Log mode for exponential growth/decay and Bode frequency plots, or Log-Log mode for power-law relationships.',
    faqs: [
      {
        q: 'What is the difference between Semi-Log and Log-Log paper?',
        a: 'Semi-Log uses a logarithmic scale on one axis and a linear scale on the other; Log-Log uses logarithmic decades on both X and Y axes.'
      },
      {
        q: 'Who uses logarithmic graph paper?',
        a: 'Electrical engineers (Bode plots), physicists, chemists (pH and reaction rates), and finance/data analysts plotting multi-order-of-magnitude data.'
      }
    ],
    related: ['polar-coordinate-paper', 'tenth-inch-engineering', '5mm-graph-paper']
  },
  'tenth-inch-engineering': {
    calibration: 'Measure across 10 consecutive squares with an imperial ruler: 10 squares (1 major block) must equal exactly 1.00 inch (25.4 mm).',
    proTip: 'Choose classic Engineering Green at 0.30–0.35 pt minor weight and 0.75 pt major weight for clean PCB layouts, circuit schematics, and mechanical tolerances.',
    faqs: [
      {
        q: 'What is 10x10 engineering graph paper?',
        a: '10x10 engineering paper has 10 squares per inch (0.10 inch or 2.54 mm per square) with heavier accent lines every 10th line (1.0 inch).'
      },
      {
        q: 'Is 10 squares per inch compatible with 0.1-inch breadboards and PCB headers?',
        a: 'Yes—0.10 inch (2.54 mm) is the standard DIP/pin-header pitch in electronics, making it ideal for hardware prototyping.'
      }
    ],
    related: ['5mm-graph-paper', 'quarter-inch-quad', 'logarithmic-graph-paper']
  },
  '1cm-graph-paper': {
    calibration: 'Measure across 5 consecutive squares with a metric ruler: 5 squares must equal exactly 50.0 mm (5.0 cm).',
    proTip: 'On A4 (210 × 297 mm) with 10 mm margins, 1cm graph paper produces a clean 19 × 27 grid of exact 1cm × 1cm squares with zero partial cells.',
    faqs: [
      {
        q: 'How big is 1cm graph paper in inches?',
        a: '1 cm (10 mm) equals approximately 0.394 inches, making it noticeably larger than 1/4-inch (6.35 mm) quad paper.'
      },
      {
        q: 'What is 1cm graph paper commonly used for?',
        a: 'Elementary math (area and perimeter), floor plan sketching (1 cm = 1 m scale), quilting blocks, and large pixel art.'
      }
    ],
    related: ['5mm-graph-paper', '1-inch-graph-paper', 'quarter-inch-quad']
  },
  '1-inch-graph-paper': {
    calibration: 'Place an imperial ruler across any single square after printing at 100% scale: each square must measure exactly 1.00 inch (25.4 mm) wide and tall.',
    proTip: 'Switch Paper Size to Tabloid (11 × 17 in) for large D&D battlemap sheets, or use US Letter (8.5 × 11 in) with 0.5-inch margins for an exact 7 × 10 grid.',
    faqs: [
      {
        q: 'Is 1-inch graph paper standard for D&D battlemaps?',
        a: 'Yes—1 inch equals 5 feet in Dungeons & Dragons and Pathfinder, matching standard 28mm miniature bases.'
      },
      {
        q: 'How many 1-inch squares fit on US Letter paper?',
        a: 'With 0.5-inch margins on US Letter (8.5 × 11 in), you get 7 × 10 full 1-inch squares (70 squares total).'
      }
    ],
    related: ['hexagonal-gaming-grid', '1cm-graph-paper', 'quarter-inch-quad']
  },
  '2mm-millimeter-paper': {
    calibration: 'Measure across one 5-square major block (5 × 2 mm): it should measure exactly 10.0 mm (1.0 cm) on a metric ruler.',
    proTip: 'Use a laser printer or high-DPI inkjet setting (600 DPI+) so the fine 0.25 pt minor lines print cleanly without breaking up.',
    faqs: [
      {
        q: 'Why choose 2mm graph paper instead of 1mm?',
        a: '2mm spacing gives 2.5× higher resolution than 5mm paper while remaining much easier on the eyes than dense 1mm grids.'
      },
      {
        q: 'How many 2mm squares fit inside each major block?',
        a: 'Each major 1 cm block contains a 5 × 5 grid of 2mm squares (25 squares per cm²).'
      }
    ],
    related: ['1mm-millimeter-paper', '5mm-graph-paper', 'tenth-inch-engineering']
  },
  '1mm-millimeter-paper': {
    calibration: 'Measure across 10 consecutive 1mm squares (one major block): it must equal exactly 10.0 mm (1.0 cm) on a metric ruler.',
    proTip: 'Keep line color in classic Cyan (#0284c7) or Engineering Green (#15803d) at 40–45% opacity so pencil and ink plots remain clearly visible over the dense 1mm grid.',
    faqs: [
      {
        q: 'What is 1mm millimeter paper used for?',
        a: 'Ultra-precise scientific curve plotting, mechanical and electronics drafting, optics diagrams, and exact 1:10 or 1:100 scale drawings.'
      },
      {
        q: 'Will 1mm grid lines blur when printed?',
        a: 'Because Graph Paper Printer exports pure vector PDFs (not raster PNGs), lines stay razor-sharp at your printer’s native resolution when printed at 100% scale.'
      }
    ],
    related: ['2mm-millimeter-paper', '5mm-graph-paper', 'tenth-inch-engineering']
  }
};

export function getPresetGuideDetail(slug: string): PresetGuideDetail {
  return PRESET_GUIDE_DETAILS[slug] || PRESET_GUIDE_DETAILS['5mm-graph-paper'];
}
