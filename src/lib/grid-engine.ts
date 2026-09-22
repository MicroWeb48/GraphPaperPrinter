// Grid Engine - High-Precision Mathematical & Vector Rendering for Graph Paper Printer

export type PaperSize = 'letter' | 'a4' | 'legal' | 'tabloid' | 'a3' | 'a5';
export type Orientation = 'portrait' | 'landscape';
export type GridType = 'square' | 'dot' | 'isometric' | 'hex' | 'polar' | 'log' | 'cornell';
export type SpacingUnit = 'mm' | 'in';

export interface PaperDimensions {
  widthMm: number;
  heightMm: number;
  name: string;
  inchLabel: string;
}

export const PAPER_SIZES: Record<PaperSize, { widthMm: number; heightMm: number; name: string; inchLabel: string }> = {
  letter: { widthMm: 215.9, heightMm: 279.4, name: 'US Letter', inchLabel: '8.5 × 11 in' },
  a4: { widthMm: 210, heightMm: 297, name: 'A4', inchLabel: '8.27 × 11.69 in' },
  legal: { widthMm: 215.9, heightMm: 355.6, name: 'US Legal', inchLabel: '8.5 × 14 in' },
  tabloid: { widthMm: 279.4, heightMm: 431.8, name: 'Tabloid (11×17)', inchLabel: '11 × 17 in' },
  a3: { widthMm: 297, heightMm: 420, name: 'A3', inchLabel: '11.69 × 16.54 in' },
  a5: { widthMm: 148, heightMm: 210, name: 'A5', inchLabel: '5.83 × 8.27 in' }
};

export interface GridConfig {
  paperSize: PaperSize;
  orientation: Orientation;
  marginMm: number;
  gridType: GridType;
  spacingMm: number;
  unit: SpacingUnit;
  lineColor: string;
  lineThicknessPt: number;        // Inside / Minor Lines Weight
  lineOpacity: number;            // Inside / Minor Lines Opacity
  majorLineThicknessPt: number;   // Main / Major / Block Lines Weight
  majorLineOpacity: number;       // Main / Major / Block Lines Opacity
  majorLineFrequency: number;
  majorLineMultiplier: number;
  dotSizePt: number;
  hexOrientation: 'pointy' | 'flat';
  polarRaysStepDeg: number;
  logMode: 'semi-y' | 'semi-x' | 'log-log';
  isLogLog?: boolean;
  logDecades: number;
  logShowLabels: boolean;
  cornellCueWidthMm: number;
  cornellSummaryHeightMm: number;
  includeHeader: boolean;
  headerTitle: string;
  headerShowNameDate: boolean;
  showWatermark?: boolean;
  snapToWholeCells: boolean;
}

export const DEFAULT_CONFIG: GridConfig = {
  paperSize: 'letter',
  orientation: 'portrait',
  marginMm: 10,
  gridType: 'square',
  spacingMm: 5,
  unit: 'mm',
  lineColor: '#0284c7',
  lineThicknessPt: 0.35,
  lineOpacity: 0.60,
  majorLineThicknessPt: 0.80,
  majorLineOpacity: 0.95,
  majorLineFrequency: 5,
  majorLineMultiplier: 2.2,
  dotSizePt: 1.2,
  hexOrientation: 'pointy',
  polarRaysStepDeg: 15,
  logMode: 'semi-y',
  isLogLog: false,
  logDecades: 1,
  logShowLabels: true,
  cornellCueWidthMm: 50,
  cornellSummaryHeightMm: 45,
  includeHeader: false,
  headerTitle: 'Project / Notes',
  headerShowNameDate: true,
  showWatermark: true,
  snapToWholeCells: true
};

export const MM_PER_INCH = 25.4;
export const MM_TO_PT = 72 / 25.4;
export const PT_TO_MM = 25.4 / 72;

export function mmToInches(mm: number): number {
  return mm / MM_PER_INCH;
}

export function inchesToMm(inches: number): number {
  return inches * MM_PER_INCH;
}

export function ptToMm(pt: number): number {
  return pt * PT_TO_MM;
}

export function getPaperSize(size: PaperSize, orientation: Orientation): { widthMm: number; heightMm: number } {
  const base = PAPER_SIZES[size] || PAPER_SIZES.letter;
  if (orientation === 'landscape') {
    return {
      widthMm: Math.max(base.widthMm, base.heightMm),
      heightMm: Math.min(base.widthMm, base.heightMm)
    };
  }
  return {
    widthMm: Math.min(base.widthMm, base.heightMm),
    heightMm: Math.max(base.widthMm, base.heightMm)
  };
}

export interface GridStats {
  cols: number;
  rows: number;
  totalCells: number;
  actualWidthMm: number;
  actualHeightMm: number;
  offsetX: number;
  offsetY: number;
  majorCols?: number;
  majorRows?: number;
}

/**
 * Calculates symmetrically aligned bounds.
 * If majorLineFrequency > 1, snaps to COMPLETE major square blocks so all sections are 100% symmetrical.
 */
export function calculateAlignedBounds(
  widthMm: number,
  heightMm: number,
  marginMm: number,
  spacingMm: number,
  headerHeight: number,
  gridType: GridType,
  majorLineFrequency: number = 0,
  logDecades: number = 1,
  logMode: 'semi-y' | 'semi-x' | 'log-log' = 'semi-y'
): GridStats {
  const availableW = Math.max(10, widthMm - 2 * marginMm);
  const availableH = Math.max(10, heightMm - 2 * marginMm - headerHeight);

  if (spacingMm <= 0) {
    return {
      cols: 1,
      rows: 1,
      totalCells: 1,
      actualWidthMm: availableW,
      actualHeightMm: availableH,
      offsetX: marginMm,
      offsetY: marginMm + headerHeight
    };
  }

  let cols: number;
  let rows: number;
  let majorCols = 0;
  let majorRows = 0;

  if (gridType === 'square' && majorLineFrequency > 1) {
    const majorBlockSize = spacingMm * majorLineFrequency;
    majorCols = Math.max(1, Math.floor(availableW / majorBlockSize));
    majorRows = Math.max(1, Math.floor(availableH / majorBlockSize));
    cols = majorCols * majorLineFrequency;
    rows = majorRows * majorLineFrequency;
  } else if (gridType === 'log') {
    if (logMode === 'semi-y') {
      const snapBlock = (majorLineFrequency > 0 ? majorLineFrequency : 10);
      const majorBlocks = Math.max(1, Math.floor(availableW / (spacingMm * snapBlock)));
      cols = majorBlocks * snapBlock;
      rows = Math.max(1, logDecades);
      const actualWidthMm = cols * spacingMm;
      const actualHeightMm = availableH;
      const offsetX = (widthMm - actualWidthMm) / 2;
      const offsetY = marginMm + headerHeight;
      return { cols, rows, totalCells: cols * rows, actualWidthMm, actualHeightMm, offsetX, offsetY, majorCols: majorBlocks, majorRows: rows };
    } else if (logMode === 'semi-x') {
      const snapBlock = (majorLineFrequency > 0 ? majorLineFrequency : 10);
      const majorBlocks = Math.max(1, Math.floor(availableH / (spacingMm * snapBlock)));
      cols = Math.max(1, logDecades);
      rows = majorBlocks * snapBlock;
      const actualWidthMm = availableW;
      const actualHeightMm = rows * spacingMm;
      const offsetX = marginMm;
      const offsetY = marginMm + headerHeight + (availableH - actualHeightMm) / 2;
      return { cols, rows, totalCells: cols * rows, actualWidthMm, actualHeightMm, offsetX, offsetY, majorCols: cols, majorRows: majorBlocks };
    } else {
      cols = Math.max(1, logDecades);
      rows = Math.max(1, Math.round(availableH / (availableW / logDecades)));
      return { cols, rows, totalCells: cols * rows, actualWidthMm: availableW, actualHeightMm: availableH, offsetX: marginMm, offsetY: marginMm + headerHeight };
    }
  } else {
    cols = Math.max(1, Math.floor(availableW / spacingMm));
    rows = Math.max(1, Math.floor(availableH / spacingMm));
  }

  const actualWidthMm = (gridType === 'log') ? availableW : cols * spacingMm;
  const actualHeightMm = (gridType === 'log') ? (rows * spacingMm) : (rows * spacingMm);

  const offsetX = (gridType === 'log') ? marginMm : ((widthMm - actualWidthMm) / 2);
  const offsetY = marginMm + headerHeight + (availableH - actualHeightMm) / 2;

  return {
    cols,
    rows,
    totalCells: cols * rows,
    actualWidthMm,
    actualHeightMm,
    offsetX,
    offsetY,
    majorCols,
    majorRows
  };
}

/**
 * Generate full SVG string from GridConfig with Strict Margin Clip Path
 */
export function generateGridSvg(config: GridConfig): string {
  const { widthMm, heightMm } = getPaperSize(config.paperSize, config.orientation);
  const margin = Math.max(0, config.marginMm);

  let headerHeight = 0;
  if (config.includeHeader) {
    headerHeight = 18;
  }

  const strokeWidthMm = ptToMm(config.lineThicknessPt);
  const majorStrokeWidthMm = ptToMm(config.majorLineThicknessPt || (config.lineThicknessPt * (config.majorLineMultiplier || 2.0)));
  const strokeColor = config.lineColor;
  const strokeOpacity = config.lineOpacity;
  const majorStrokeOpacity = config.majorLineOpacity !== undefined ? config.majorLineOpacity : 0.95;

  const mode = config.logMode || (config.isLogLog ? 'log-log' : 'semi-y');

  const stats = calculateAlignedBounds(
    widthMm,
    heightMm,
    margin,
    config.spacingMm,
    headerHeight,
    config.gridType,
    config.majorLineFrequency,
    config.logDecades || 1,
    mode
  );

  let contentElements = '';
  let overlayElements = '';

  const isAligned = config.gridType === 'square' || config.gridType === 'dot' || config.gridType === 'cornell' || config.gridType === 'log';
  const clipX = isAligned ? stats.offsetX : margin;
  const clipY = isAligned ? stats.offsetY : (margin + headerHeight);
  const clipW = isAligned ? stats.actualWidthMm : (widthMm - 2 * margin);
  const clipH = isAligned ? stats.actualHeightMm : (heightMm - 2 * margin - headerHeight);

  switch (config.gridType) {
    case 'square': {
      contentElements += renderSquareGrid(
        stats.offsetX,
        stats.offsetY,
        stats.cols,
        stats.rows,
        config.spacingMm,
        config.majorLineFrequency,
        strokeWidthMm,
        majorStrokeWidthMm,
        strokeColor,
        strokeOpacity,
        majorStrokeOpacity
      );
      break;
    }
    case 'dot': {
      const dotDiameterMm = ptToMm(config.dotSizePt);
      contentElements += renderDotGrid(
        stats.offsetX,
        stats.offsetY,
        stats.cols,
        stats.rows,
        config.spacingMm,
        dotDiameterMm,
        strokeColor,
        strokeOpacity
      );
      break;
    }
    case 'isometric': {
      contentElements += renderIsometricGrid(
        clipX,
        clipY,
        clipW,
        clipH,
        config.spacingMm,
        strokeWidthMm,
        strokeColor,
        strokeOpacity
      );
      break;
    }
    case 'hex': {
      contentElements += renderHexGrid(
        clipX,
        clipY,
        clipW,
        clipH,
        config.spacingMm,
        config.hexOrientation,
        strokeWidthMm,
        strokeColor,
        strokeOpacity
      );
      break;
    }
    case 'polar': {
      contentElements += renderPolarGrid(
        clipX,
        clipY,
        clipW,
        clipH,
        config.spacingMm,
        config.polarRaysStepDeg,
        strokeWidthMm,
        majorStrokeWidthMm,
        strokeColor,
        strokeOpacity,
        majorStrokeOpacity
      );
      break;
    }
    case 'log': {
      const logRes = renderLogGrid(
        clipX,
        clipY,
        clipW,
        clipH,
        config.logDecades || 1,
        mode,
        config.spacingMm,
        config.logShowLabels !== false,
        strokeWidthMm,
        majorStrokeWidthMm,
        strokeColor,
        strokeOpacity,
        majorStrokeOpacity
      );
      contentElements += logRes.gridHtml;
      overlayElements += logRes.overlayHtml;
      break;
    }
    case 'cornell': {
      contentElements += renderCornellGrid(
        stats.offsetX,
        stats.offsetY,
        stats.cols,
        stats.rows,
        config.spacingMm,
        config.cornellCueWidthMm,
        config.cornellSummaryHeightMm,
        strokeWidthMm,
        majorStrokeWidthMm,
        strokeColor,
        strokeOpacity,
        majorStrokeOpacity,
        config.majorLineFrequency || 5
      );
      break;
    }
  }

  // Header Block
  let headerBlockHtml = '';
  if (config.includeHeader) {
    headerBlockHtml = renderHeaderBlock(
      clipX,
      margin,
      clipW,
      headerHeight,
      config.headerTitle,
      config.headerShowNameDate,
      strokeColor,
      strokeWidthMm
    );
  }

  // Watermark (Subtle branding in margin)
  let watermarkHtml = '';
  if (config.showWatermark !== false) {
    watermarkHtml = renderWatermark(widthMm, heightMm, margin, strokeColor, strokeOpacity);
  }

  // Outer border definition
  const borderBox = `<rect x="${clipX.toFixed(3)}" y="${clipY.toFixed(3)}" width="${clipW.toFixed(3)}" height="${clipH.toFixed(3)}" fill="none" stroke="${strokeColor}" stroke-width="${majorStrokeWidthMm}" stroke-opacity="${majorStrokeOpacity}" />`;

  return `<svg xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 ${widthMm} ${heightMm}" 
    width="${widthMm}mm" 
    height="${heightMm}mm" 
    style="background: #ffffff; width: 100%; height: 100%; display: block;"
    shape-rendering="geometricPrecision"
    text-rendering="geometricPrecision">
    <defs>
      <clipPath id="grid-strict-clip">
        <rect x="${clipX.toFixed(3)}" y="${clipY.toFixed(3)}" width="${clipW.toFixed(3)}" height="${clipH.toFixed(3)}" />
      </clipPath>
    </defs>
    <rect width="${widthMm}" height="${heightMm}" fill="#ffffff" />
    <g clip-path="url(#grid-strict-clip)">
      ${contentElements}
    </g>
    ${borderBox}
    ${overlayElements}
    ${headerBlockHtml}
    ${watermarkHtml}
  </svg>`;
}

// -------------------------------------------------------------
// GRID RENDERERS
// -------------------------------------------------------------

function renderSquareGrid(
  startX: number,
  startY: number,
  cols: number,
  rows: number,
  spacing: number,
  majorFreq: number,
  minorWeight: number,
  majorWeight: number,
  color: string,
  opacity: number,
  majorOpacity: number = 0.95
): string {
  let pathsMinor = '';
  let pathsMajor = '';

  const endX = startX + cols * spacing;
  const endY = startY + rows * spacing;

  for (let c = 0; c <= cols; c++) {
    const curX = startX + c * spacing;
    const isMajor = majorFreq > 0 && c % majorFreq === 0;
    const d = `M ${curX.toFixed(3)} ${startY.toFixed(3)} L ${curX.toFixed(3)} ${endY.toFixed(3)} `;
    if (isMajor) pathsMajor += d;
    else pathsMinor += d;
  }

  for (let r = 0; r <= rows; r++) {
    const curY = startY + r * spacing;
    const isMajor = majorFreq > 0 && r % majorFreq === 0;
    const d = `M ${startX.toFixed(3)} ${curY.toFixed(3)} L ${endX.toFixed(3)} ${curY.toFixed(3)} `;
    if (isMajor) pathsMajor += d;
    else pathsMinor += d;
  }

  let out = '';
  if (pathsMinor) {
    out += `<path d="${pathsMinor}" fill="none" stroke="${color}" stroke-width="${minorWeight}" stroke-opacity="${opacity.toFixed(2)}" />`;
  }
  if (pathsMajor) {
    out += `<path d="${pathsMajor}" fill="none" stroke="${color}" stroke-width="${majorWeight}" stroke-opacity="${majorOpacity.toFixed(2)}" />`;
  }
  return out;
}

function renderDotGrid(
  startX: number,
  startY: number,
  cols: number,
  rows: number,
  spacing: number,
  dotDiameter: number,
  color: string,
  opacity: number
): string {
  const radius = dotDiameter / 2;
  let dots = '';

  for (let c = 0; c <= cols; c++) {
    const curX = startX + c * spacing;
    for (let r = 0; r <= rows; r++) {
      const curY = startY + r * spacing;
      dots += `<circle cx="${curX.toFixed(3)}" cy="${curY.toFixed(3)}" r="${radius.toFixed(3)}" fill="${color}" fill-opacity="${opacity}" />`;
    }
  }
  return dots;
}

function renderIsometricGrid(
  x: number,
  y: number,
  w: number,
  h: number,
  spacing: number,
  weight: number,
  color: string,
  opacity: number
): string {
  let verticalLines = '';
  let diagLines1 = '';
  let diagLines2 = '';

  const tan30 = Math.tan((30 * Math.PI) / 180);
  const deltaX = spacing;

  for (let curX = x; curX <= x + w + 0.01; curX += deltaX) {
    verticalLines += `M ${curX.toFixed(3)} ${y.toFixed(3)} L ${curX.toFixed(3)} ${(y + h).toFixed(3)} `;
  }

  for (let offset = -h / tan30; offset <= w + 0.01; offset += deltaX) {
    const startX = Math.max(x, x + offset);
    const startY = y + (startX - (x + offset)) * tan30;
    const endX = Math.min(x + w, x + offset + h / tan30);
    const endY = y + (endX - (x + offset)) * tan30;
    if (startX <= x + w && endX >= x && startY <= y + h && endY >= y) {
      diagLines1 += `M ${startX.toFixed(3)} ${startY.toFixed(3)} L ${endX.toFixed(3)} ${endY.toFixed(3)} `;
    }
  }

  for (let offset = 0; offset <= w + h / tan30 + 0.01; offset += deltaX) {
    const startX = Math.max(x, x + offset - h / tan30);
    const startY = y + ((x + offset) - startX) * tan30;
    const endX = Math.min(x + w, x + offset);
    const endY = y + ((x + offset) - endX) * tan30;
    if (startX <= x + w && endX >= x && startY <= y + h && endY >= y) {
      diagLines2 += `M ${startX.toFixed(3)} ${startY.toFixed(3)} L ${endX.toFixed(3)} ${endY.toFixed(3)} `;
    }
  }

  return `<path d="${verticalLines} ${diagLines1} ${diagLines2}" fill="none" stroke="${color}" stroke-width="${weight}" stroke-opacity="${opacity}" />`;
}

function renderHexGrid(
  x: number,
  y: number,
  w: number,
  h: number,
  sideLength: number,
  orientation: 'pointy' | 'flat',
  weight: number,
  color: string,
  opacity: number
): string {
  const r = sideLength;
  let paths = '';

  if (orientation === 'pointy') {
    const hexWidth = Math.sqrt(3) * r;
    const horizDist = hexWidth;
    const vertDist = 1.5 * r;

    for (let curY = y - r; curY <= y + h + r; curY += vertDist) {
      const rowIndex = Math.round((curY - (y - r)) / vertDist);
      const rowOffset = rowIndex % 2 === 1 ? hexWidth / 2 : 0;
      for (let curX = x - hexWidth + rowOffset; curX <= x + w + hexWidth; curX += horizDist) {
        let hexPoints = '';
        for (let i = 0; i < 6; i++) {
          const angleDeg = 60 * i - 30;
          const rad = (Math.PI / 180) * angleDeg;
          const px = curX + r * Math.cos(rad);
          const py = curY + r * Math.sin(rad);
          hexPoints += `${i === 0 ? 'M' : 'L'} ${px.toFixed(3)} ${py.toFixed(3)} `;
        }
        paths += hexPoints + 'Z ';
      }
    }
  } else {
    const hexHeight = Math.sqrt(3) * r;
    const horizDist = 1.5 * r;
    const vertDist = hexHeight;

    for (let curX = x - r; curX <= x + w + r; curX += horizDist) {
      const colIndex = Math.round((curX - (x - r)) / horizDist);
      const colOffset = colIndex % 2 === 1 ? hexHeight / 2 : 0;
      for (let curY = y - hexHeight + colOffset; curY <= y + h + hexHeight; curY += vertDist) {
        let hexPoints = '';
        for (let i = 0; i < 6; i++) {
          const angleDeg = 60 * i;
          const rad = (Math.PI / 180) * angleDeg;
          const px = curX + r * Math.cos(rad);
          const py = curY + r * Math.sin(rad);
          hexPoints += `${i === 0 ? 'M' : 'L'} ${px.toFixed(3)} ${py.toFixed(3)} `;
        }
        paths += hexPoints + 'Z ';
      }
    }
  }

  return `<path d="${paths}" fill="none" stroke="${color}" stroke-width="${weight}" stroke-opacity="${opacity}" />`;
}

function renderPolarGrid(
  x: number,
  y: number,
  w: number,
  h: number,
  spacing: number,
  stepDeg: number,
  minorWeight: number,
  majorWeight: number,
  color: string,
  opacity: number,
  majorOpacity: number = 0.95
): string {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const maxRadius = Math.min(w, h) / 2;

  let circles = '';
  let rays = '';

  let ringIndex = 0;
  for (let r = spacing; r <= maxRadius + 0.01; r += spacing) {
    const isMajor = ringIndex % 5 === 0;
    const strokeW = isMajor ? majorWeight : minorWeight;
    const op = isMajor ? majorOpacity : opacity;
    circles += `<circle cx="${cx.toFixed(3)}" cy="${cy.toFixed(3)}" r="${r.toFixed(3)}" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-opacity="${op.toFixed(2)}" />`;
    ringIndex++;
  }

  const step = Math.max(5, stepDeg);
  for (let angle = 0; angle < 360; angle += step) {
    const rad = (angle * Math.PI) / 180;
    const isMajor = angle % 90 === 0 || angle % 45 === 0;
    const strokeW = isMajor ? majorWeight : minorWeight;
    const op = isMajor ? majorOpacity : opacity;
    const endX = cx + maxRadius * Math.cos(rad);
    const endY = cy + maxRadius * Math.sin(rad);
    rays += `<line x1="${cx.toFixed(3)}" y1="${cy.toFixed(3)}" x2="${endX.toFixed(3)}" y2="${endY.toFixed(3)}" stroke="${color}" stroke-width="${strokeW}" stroke-opacity="${op.toFixed(2)}" />`;
  }

  const crosshair = `
    <line x1="${(cx - 4).toFixed(3)}" y1="${cy.toFixed(3)}" x2="${(cx + 4).toFixed(3)}" y2="${cy.toFixed(3)}" stroke="${color}" stroke-width="${majorWeight}" stroke-opacity="${majorOpacity.toFixed(2)}" />
    <line x1="${cx.toFixed(3)}" y1="${(cy - 4).toFixed(3)}" x2="${cx.toFixed(3)}" y2="${(cy + 4).toFixed(3)}" stroke="${color}" stroke-width="${majorWeight}" stroke-opacity="${majorOpacity.toFixed(2)}" />
  `;

  return circles + rays + crosshair;
}

export interface LogSubdivision {
  value: number;
  logFraction: number;
  isMajorDecade: boolean;
  isInteger: boolean;
  isHalfInteger: boolean;
  isTenth: boolean;
  isHalfTenth: boolean;
  isMinor: boolean;
}

export function getLogDecadeTicks(decadeSpanMm: number): LogSubdivision[] {
  const ticks: LogSubdivision[] = [];
  
  let step1to2 = 0.05;
  let step2to5 = 0.1;
  let step5to10 = 0.2;

  if (decadeSpanMm >= 35) {
    // 5-Cycle or fewer on standard sheet (~35mm to 250mm)
    // High-density professional engineering standard matching K&E / Dietzgen 5-cycle paper
    step1to2 = 0.02;
    step2to5 = 0.05;
    step5to10 = 0.1;
  } else if (decadeSpanMm >= 18) {
    step1to2 = 0.05;
    step2to5 = 0.1;
    step5to10 = 0.2;
  } else if (decadeSpanMm >= 8) {
    step1to2 = 0.1;
    step2to5 = 0.2;
    step5to10 = 0.5;
  } else {
    step1to2 = 1.0;
    step2to5 = 1.0;
    step5to10 = 1.0;
  }

  const addRange = (start: number, end: number, step: number) => {
    const count = Math.round((end - start) / step);
    for (let i = 0; i < count; i++) {
      const v = Math.round((start + i * step) * 1000) / 1000;
      const isMajor = Math.abs(v - 1.0) < 0.001;
      const isInt = Math.abs(v - Math.round(v)) < 0.001 && !isMajor;
      const isHalfInt = Math.abs((v * 10) % 10 - 5) < 0.001 && !isInt && !isMajor;
      const isTenth = Math.abs((v * 10) - Math.round(v * 10)) < 0.001 && !isInt && !isMajor && !isHalfInt;
      const isHalfTenth = Math.abs((v * 100) % 10 - 5) < 0.001 && !isInt && !isMajor && !isHalfInt && !isTenth;
      const isMinor = !isMajor && !isInt && !isHalfInt && !isTenth && !isHalfTenth;

      ticks.push({
        value: v,
        logFraction: Math.log10(v),
        isMajorDecade: isMajor,
        isInteger: isInt,
        isHalfInteger: isHalfInt,
        isTenth: isTenth,
        isHalfTenth: isHalfTenth,
        isMinor: isMinor
      });
    }
  };

  addRange(1.0, 2.0, step1to2);
  addRange(2.0, 5.0, step2to5);
  addRange(5.0, 10.0, step5to10);

  return ticks;
}

function renderLogGrid(
  x: number,
  y: number,
  w: number,
  h: number,
  decades: number,
  logMode: 'semi-y' | 'semi-x' | 'log-log',
  linearSpacing: number,
  showLabels: boolean,
  minorWeight: number,
  majorWeight: number,
  color: string,
  opacity: number,
  majorOpacity: number = 0.95
): { gridHtml: string; overlayHtml: string } {
  let pathsMinorY = '';
  let pathsHalfTenthY = '';
  let pathsTenthY = '';
  let pathsHalfIntY = '';
  let pathsIntegerY = '';
  let pathsMajorY = '';

  let pathsMinorX = '';
  let pathsMediumX = '';
  let pathsMajorX = '';
  let pathsHalfTenthX = '';
  let pathsTenthX = '';
  let pathsHalfIntX = '';
  let pathsIntegerX = '';

  let labelsHtml = '';

  const activeDecades = Math.max(1, decades);

  if (logMode === 'semi-y') {
    // 1. Vertical Linear Columns across w (with 10-div major, 5-div medium, 1-div hairline)
    const cols = Math.max(1, Math.round(w / linearSpacing));
    for (let c = 0; c <= cols; c++) {
      const curX = x + c * linearSpacing;
      const isMajor = (c % 10 === 0);
      const isMedium = (!isMajor && c % 5 === 0);
      const lineD = `M ${curX.toFixed(3)} ${y.toFixed(3)} L ${curX.toFixed(3)} ${(y + h).toFixed(3)} `;
      
      if (isMajor) {
        pathsMajorX += lineD;
      } else if (isMedium) {
        pathsMediumX += lineD;
      } else {
        pathsMinorX += lineD;
      }
    }

    // 2. Horizontal Logarithmic Decades (from bottom to top)
    const decadeHeight = h / activeDecades;
    const subTicks = getLogDecadeTicks(decadeHeight);

    for (let d = 0; d < activeDecades; d++) {
      const Y_base = y + h - d * decadeHeight;
      pathsMajorY += `M ${x.toFixed(3)} ${Y_base.toFixed(3)} L ${(x + w).toFixed(3)} ${Y_base.toFixed(3)} `;

      if (showLabels) {
        labelsHtml += `<text x="${(x - 2.0).toFixed(3)}" y="${Y_base.toFixed(3)}" font-size="2.6" font-family="system-ui, -apple-system, sans-serif" font-weight="700" fill="${color}" fill-opacity="${majorOpacity.toFixed(2)}" text-anchor="end" dominant-baseline="central">1</text>`;
      }

      for (const tick of subTicks) {
        if (tick.isMajorDecade) continue;
        const curY = Y_base - tick.logFraction * decadeHeight;
        const lineD = `M ${x.toFixed(3)} ${curY.toFixed(3)} L ${(x + w).toFixed(3)} ${curY.toFixed(3)} `;

        if (tick.isInteger) {
          pathsIntegerY += lineD;
          if (showLabels) {
            labelsHtml += `<text x="${(x - 2.0).toFixed(3)}" y="${curY.toFixed(3)}" font-size="2.2" font-family="system-ui, -apple-system, sans-serif" font-weight="500" fill="${color}" fill-opacity="${(opacity * 0.95).toFixed(2)}" text-anchor="end" dominant-baseline="central">${tick.value}</text>`;
          }
        } else if (tick.isHalfInteger) {
          pathsHalfIntY += lineD;
        } else if (tick.isTenth) {
          pathsTenthY += lineD;
        } else if (tick.isHalfTenth) {
          pathsHalfTenthY += lineD;
        } else {
          pathsMinorY += lineD;
        }
      }
    }

    pathsMajorY += `M ${x.toFixed(3)} ${y.toFixed(3)} L ${(x + w).toFixed(3)} ${y.toFixed(3)} `;
    if (showLabels) {
      labelsHtml += `<text x="${(x - 2.0).toFixed(3)}" y="${y.toFixed(3)}" font-size="2.6" font-family="system-ui, -apple-system, sans-serif" font-weight="700" fill="${color}" fill-opacity="${majorOpacity.toFixed(2)}" text-anchor="end" dominant-baseline="central">1</text>`;
    }

  } else if (logMode === 'semi-x') {
    // 1. Horizontal Linear Rows across h
    const rows = Math.max(1, Math.round(h / linearSpacing));
    for (let r = 0; r <= rows; r++) {
      const curY = y + r * linearSpacing;
      const isMajor = (r % 10 === 0);
      const isMedium = (!isMajor && r % 5 === 0);
      const lineD = `M ${x.toFixed(3)} ${curY.toFixed(3)} L ${(x + w).toFixed(3)} ${curY.toFixed(3)} `;
      
      if (isMajor) {
        pathsMajorY += lineD;
      } else if (isMedium) {
        pathsMediumX += lineD;
      } else {
        pathsMinorX += lineD;
      }
    }

    // 2. Vertical Logarithmic Decades (from left to right)
    const decadeWidth = w / activeDecades;
    const subTicks = getLogDecadeTicks(decadeWidth);

    for (let d = 0; d < activeDecades; d++) {
      const X_base = x + d * decadeWidth;
      pathsMajorX += `M ${X_base.toFixed(3)} ${y.toFixed(3)} L ${X_base.toFixed(3)} ${(y + h).toFixed(3)} `;

      if (showLabels) {
        labelsHtml += `<text x="${X_base.toFixed(3)}" y="${(y + h + 2.4).toFixed(3)}" font-size="2.6" font-family="system-ui, -apple-system, sans-serif" font-weight="700" fill="${color}" fill-opacity="${majorOpacity.toFixed(2)}" text-anchor="middle" dominant-baseline="hanging">1</text>`;
      }

      for (const tick of subTicks) {
        if (tick.isMajorDecade) continue;
        const curX = X_base + tick.logFraction * decadeWidth;
        const lineD = `M ${curX.toFixed(3)} ${y.toFixed(3)} L ${curX.toFixed(3)} ${(y + h).toFixed(3)} `;

        if (tick.isInteger) {
          pathsIntegerX += lineD;
          if (showLabels) {
            labelsHtml += `<text x="${curX.toFixed(3)}" y="${(y + h + 2.4).toFixed(3)}" font-size="2.2" font-family="system-ui, -apple-system, sans-serif" font-weight="500" fill="${color}" fill-opacity="${(opacity * 0.95).toFixed(2)}" text-anchor="middle" dominant-baseline="hanging">${tick.value}</text>`;
          }
        } else if (tick.isHalfInteger) {
          pathsHalfIntX += lineD;
        } else if (tick.isTenth) {
          pathsTenthX += lineD;
        } else if (tick.isHalfTenth) {
          pathsHalfTenthX += lineD;
        } else {
          pathsMinorX += lineD;
        }
      }
    }

    pathsMajorX += `M ${(x + w).toFixed(3)} ${y.toFixed(3)} L ${(x + w).toFixed(3)} ${(y + h).toFixed(3)} `;
    if (showLabels) {
      labelsHtml += `<text x="${(x + w).toFixed(3)}" y="${(y + h + 2.4).toFixed(3)}" font-size="2.6" font-family="system-ui, -apple-system, sans-serif" font-weight="700" fill="${color}" fill-opacity="${majorOpacity.toFixed(2)}" text-anchor="middle" dominant-baseline="hanging">1</text>`;
    }

  } else {
    // Log-Log
    const xDecades = activeDecades;
    const yDecades = activeDecades;
    const decadeWidth = w / xDecades;
    const decadeHeight = h / yDecades;
    const xSubTicks = getLogDecadeTicks(decadeWidth);
    const ySubTicks = getLogDecadeTicks(decadeHeight);

    // Vertical Log Lines (X-axis)
    for (let d = 0; d < xDecades; d++) {
      const X_base = x + d * decadeWidth;
      pathsMajorX += `M ${X_base.toFixed(3)} ${y.toFixed(3)} L ${X_base.toFixed(3)} ${(y + h).toFixed(3)} `;

      if (showLabels) {
        labelsHtml += `<text x="${X_base.toFixed(3)}" y="${(y + h + 2.4).toFixed(3)}" font-size="2.6" font-family="system-ui, -apple-system, sans-serif" font-weight="700" fill="${color}" fill-opacity="${majorOpacity.toFixed(2)}" text-anchor="middle" dominant-baseline="hanging">1</text>`;
      }

      for (const tick of xSubTicks) {
        if (tick.isMajorDecade) continue;
        const curX = X_base + tick.logFraction * decadeWidth;
        const lineD = `M ${curX.toFixed(3)} ${y.toFixed(3)} L ${curX.toFixed(3)} ${(y + h).toFixed(3)} `;

        if (tick.isInteger) {
          pathsIntegerX += lineD;
          if (showLabels) {
            labelsHtml += `<text x="${curX.toFixed(3)}" y="${(y + h + 2.4).toFixed(3)}" font-size="2.2" font-family="system-ui, -apple-system, sans-serif" font-weight="500" fill="${color}" fill-opacity="${(opacity * 0.95).toFixed(2)}" text-anchor="middle" dominant-baseline="hanging">${tick.value}</text>`;
          }
        } else if (tick.isHalfInteger) {
          pathsHalfIntX += lineD;
        } else if (tick.isTenth) {
          pathsTenthX += lineD;
        } else if (tick.isHalfTenth) {
          pathsHalfTenthX += lineD;
        } else {
          pathsMinorX += lineD;
        }
      }
    }

    pathsMajorX += `M ${(x + w).toFixed(3)} ${y.toFixed(3)} L ${(x + w).toFixed(3)} ${(y + h).toFixed(3)} `;
    if (showLabels) {
      labelsHtml += `<text x="${(x + w).toFixed(3)}" y="${(y + h + 2.4).toFixed(3)}" font-size="2.6" font-family="system-ui, -apple-system, sans-serif" font-weight="700" fill="${color}" fill-opacity="${majorOpacity.toFixed(2)}" text-anchor="middle" dominant-baseline="hanging">1</text>`;
    }

    // Horizontal Log Lines (Y-axis)
    for (let d = 0; d < yDecades; d++) {
      const Y_base = y + h - d * decadeHeight;
      pathsMajorY += `M ${x.toFixed(3)} ${Y_base.toFixed(3)} L ${(x + w).toFixed(3)} ${Y_base.toFixed(3)} `;

      if (showLabels) {
        labelsHtml += `<text x="${(x - 2.0).toFixed(3)}" y="${Y_base.toFixed(3)}" font-size="2.6" font-family="system-ui, -apple-system, sans-serif" font-weight="700" fill="${color}" fill-opacity="${majorOpacity.toFixed(2)}" text-anchor="end" dominant-baseline="central">1</text>`;
      }

      for (const tick of ySubTicks) {
        if (tick.isMajorDecade) continue;
        const curY = Y_base - tick.logFraction * decadeHeight;
        const lineD = `M ${x.toFixed(3)} ${curY.toFixed(3)} L ${(x + w).toFixed(3)} ${curY.toFixed(3)} `;

        if (tick.isInteger) {
          pathsIntegerY += lineD;
          if (showLabels) {
            labelsHtml += `<text x="${(x - 2.0).toFixed(3)}" y="${curY.toFixed(3)}" font-size="2.2" font-family="system-ui, -apple-system, sans-serif" font-weight="500" fill="${color}" fill-opacity="${(opacity * 0.95).toFixed(2)}" text-anchor="end" dominant-baseline="central">${tick.value}</text>`;
          }
        } else if (tick.isHalfInteger) {
          pathsHalfIntY += lineD;
        } else if (tick.isTenth) {
          pathsTenthY += lineD;
        } else if (tick.isHalfTenth) {
          pathsHalfTenthY += lineD;
        } else {
          pathsMinorY += lineD;
        }
      }
    }

    pathsMajorY += `M ${x.toFixed(3)} ${y.toFixed(3)} L ${(x + w).toFixed(3)} ${y.toFixed(3)} `;
    if (showLabels) {
      labelsHtml += `<text x="${(x - 2.0).toFixed(3)}" y="${y.toFixed(3)}" font-size="2.6" font-family="system-ui, -apple-system, sans-serif" font-weight="700" fill="${color}" fill-opacity="${majorOpacity.toFixed(2)}" text-anchor="end" dominant-baseline="central">1</text>`;
    }
  }

  // Combine layers by line hierarchy
  let gridHtml = '';
  if (pathsMinorX) gridHtml += `<path d="${pathsMinorX}" fill="none" stroke="${color}" stroke-width="${(minorWeight * 0.7).toFixed(3)}" stroke-opacity="${(opacity * 0.7).toFixed(2)}" />`;
  if (pathsMinorY) gridHtml += `<path d="${pathsMinorY}" fill="none" stroke="${color}" stroke-width="${(minorWeight * 0.7).toFixed(3)}" stroke-opacity="${(opacity * 0.7).toFixed(2)}" />`;
  if (pathsHalfTenthX) gridHtml += `<path d="${pathsHalfTenthX}" fill="none" stroke="${color}" stroke-width="${(minorWeight * 0.85).toFixed(3)}" stroke-opacity="${(opacity * 0.8).toFixed(2)}" />`;
  if (pathsHalfTenthY) gridHtml += `<path d="${pathsHalfTenthY}" fill="none" stroke="${color}" stroke-width="${(minorWeight * 0.85).toFixed(3)}" stroke-opacity="${(opacity * 0.8).toFixed(2)}" />`;
  if (pathsTenthX) gridHtml += `<path d="${pathsTenthX}" fill="none" stroke="${color}" stroke-width="${(minorWeight).toFixed(3)}" stroke-opacity="${(opacity * 0.9).toFixed(2)}" />`;
  if (pathsTenthY) gridHtml += `<path d="${pathsTenthY}" fill="none" stroke="${color}" stroke-width="${(minorWeight).toFixed(3)}" stroke-opacity="${(opacity * 0.9).toFixed(2)}" />`;
  if (pathsHalfIntX) gridHtml += `<path d="${pathsHalfIntX}" fill="none" stroke="${color}" stroke-width="${(minorWeight * 1.3).toFixed(3)}" stroke-opacity="${opacity.toFixed(2)}" />`;
  if (pathsHalfIntY) gridHtml += `<path d="${pathsHalfIntY}" fill="none" stroke="${color}" stroke-width="${(minorWeight * 1.3).toFixed(3)}" stroke-opacity="${opacity.toFixed(2)}" />`;
  if (pathsMediumX) gridHtml += `<path d="${pathsMediumX}" fill="none" stroke="${color}" stroke-width="${(minorWeight * 1.3).toFixed(3)}" stroke-opacity="${opacity.toFixed(2)}" />`;
  if (pathsIntegerX) gridHtml += `<path d="${pathsIntegerX}" fill="none" stroke="${color}" stroke-width="${(majorWeight * 0.75).toFixed(3)}" stroke-opacity="${(majorOpacity * 0.9).toFixed(2)}" />`;
  if (pathsIntegerY) gridHtml += `<path d="${pathsIntegerY}" fill="none" stroke="${color}" stroke-width="${(majorWeight * 0.75).toFixed(3)}" stroke-opacity="${(majorOpacity * 0.9).toFixed(2)}" />`;
  if (pathsMajorX) gridHtml += `<path d="${pathsMajorX}" fill="none" stroke="${color}" stroke-width="${majorWeight.toFixed(3)}" stroke-opacity="${majorOpacity.toFixed(2)}" />`;
  if (pathsMajorY) gridHtml += `<path d="${pathsMajorY}" fill="none" stroke="${color}" stroke-width="${majorWeight.toFixed(3)}" stroke-opacity="${majorOpacity.toFixed(2)}" />`;

  let overlayHtml = '';
  if (labelsHtml) {
    overlayHtml += `<g class="log-labels">${labelsHtml}</g>`;
  }

  return { gridHtml, overlayHtml };
}

function renderCornellGrid(
  startX: number,
  startY: number,
  cols: number,
  rows: number,
  spacing: number,
  cueWidthMm: number,
  summaryHeightMm: number,
  minorWeight: number,
  majorWeight: number,
  color: string,
  opacity: number,
  majorOpacity: number = 0.95,
  majorFreq: number = 5
): string {
  const freq = majorFreq > 1 ? majorFreq : 5;
  const rawCueCols = Math.max(4, Math.round(cueWidthMm / spacing));
  
  // Snap notesCols to exact multiple of freq (e.g. 5) so all squares inside Notes area are 100% complete and symmetric
  const notesCols = Math.max(freq, Math.floor((cols - rawCueCols) / freq) * freq);
  const cueCols = Math.max(4, cols - notesCols);

  const rawSummaryRows = Math.max(4, Math.round(summaryHeightMm / spacing));
  const notesRows = Math.max(freq, Math.floor((rows - rawSummaryRows) / freq) * freq);
  const summaryRows = Math.max(4, rows - notesRows);

  const dividerX = startX + cueCols * spacing;
  const dividerY = startY + notesRows * spacing;
  const endX = startX + cols * spacing;

  let notesGrid = renderSquareGrid(
    dividerX,
    startY,
    notesCols,
    notesRows,
    spacing,
    freq,
    minorWeight,
    majorWeight,
    color,
    opacity,
    majorOpacity
  );

  let cueLines = '';
  for (let r = 1; r < notesRows; r++) {
    const curY = startY + r * spacing;
    cueLines += `M ${startX.toFixed(3)} ${curY.toFixed(3)} L ${dividerX.toFixed(3)} ${curY.toFixed(3)} `;
  }

  let summaryLines = '';
  for (let r = 1; r < summaryRows; r++) {
    const curY = dividerY + r * spacing;
    summaryLines += `M ${startX.toFixed(3)} ${curY.toFixed(3)} L ${endX.toFixed(3)} ${curY.toFixed(3)} `;
  }

  const dividerStroke = majorWeight * 1.5;

  const labelsAndDividers = `
    <path d="${cueLines}" fill="none" stroke="${color}" stroke-width="${minorWeight}" stroke-opacity="${(opacity * 0.5).toFixed(2)}" stroke-dasharray="0.8, 1.2" />
    <path d="${summaryLines}" fill="none" stroke="${color}" stroke-width="${minorWeight}" stroke-opacity="${(opacity * 0.5).toFixed(2)}" stroke-dasharray="0.8, 1.2" />

    <line x1="${dividerX.toFixed(3)}" y1="${startY.toFixed(3)}" x2="${dividerX.toFixed(3)}" y2="${dividerY.toFixed(3)}" 
      stroke="${color}" stroke-width="${dividerStroke}" stroke-opacity="${majorOpacity.toFixed(2)}" />

    <line x1="${startX.toFixed(3)}" y1="${dividerY.toFixed(3)}" x2="${endX.toFixed(3)}" y2="${dividerY.toFixed(3)}" 
      stroke="${color}" stroke-width="${dividerStroke}" stroke-opacity="${majorOpacity.toFixed(2)}" />
  `;

  return notesGrid + labelsAndDividers;
}

function renderHeaderBlock(
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  showNameDate: boolean,
  color: string,
  strokeW: number
): string {
  const dividerY = y + h - 2;
  let headerHtml = `
    <g font-family="sans-serif" fill="${color}">
      <text x="${(x + 2).toFixed(3)}" y="${(y + 6.5).toFixed(3)}" font-size="3.2" font-weight="600" letter-spacing="0.2">${escapeXml(title || 'Graph Paper')}</text>
  `;

  if (showNameDate) {
    headerHtml += `
      <text x="${(x + w - 70).toFixed(3)}" y="${(y + 5.5).toFixed(3)}" font-size="2.2" fill-opacity="0.75" letter-spacing="0.2">NAME: __________________</text>
      <text x="${(x + w - 70).toFixed(3)}" y="${(y + 11).toFixed(3)}" font-size="2.2" fill-opacity="0.75" letter-spacing="0.2">DATE: _______ PAGE: ____</text>
    `;
  }

  headerHtml += `
      <line x1="${x.toFixed(3)}" y1="${dividerY.toFixed(3)}" x2="${(x + w).toFixed(3)}" y2="${dividerY.toFixed(3)}" stroke="${color}" stroke-width="${strokeW * 1.5}" stroke-opacity="0.9" />
    </g>
  `;
  return headerHtml;
}

function renderWatermark(widthMm: number, heightMm: number, margin: number, color: string, opacity: number): string {
  const posX = widthMm - Math.max(6, margin);
  const posY = heightMm - Math.max(3.5, margin / 2);
  return `
    <g font-family="system-ui, -apple-system, sans-serif" font-size="2.2" font-weight="500" fill="${color}" fill-opacity="${(opacity * 0.45).toFixed(2)}" text-anchor="end">
      <text x="${posX.toFixed(3)}" y="${posY.toFixed(3)}">graph-paper-printer.com</text>
    </g>
  `;
}

function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}
