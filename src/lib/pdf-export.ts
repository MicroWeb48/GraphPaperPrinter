// PDF Export Engine - High-Precision 1:1 Scale Vector PDF Generation via jsPDF
import { jsPDF } from 'jspdf';
import {
  type GridConfig,
  getPaperSize,
  ptToMm,
  calculateAlignedBounds,
  getLogDecadeTicks
} from './grid-engine';

function hexToRgb(hex: string): [number, number, number] {
  let clean = (hex || '#4b6cb7').replace('#', '').trim();
  if (clean.length === 3) {
    clean = clean.split('').map(c => c + c).join('');
  }
  const num = parseInt(clean, 16);
  if (isNaN(num)) return [75, 108, 183];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function getBlendedRgb(hex: string, opacity: number): [number, number, number] {
  const [r, g, b] = hexToRgb(hex);
  const op = Math.max(0, Math.min(1, opacity));
  return [
    Math.round(255 - (255 - r) * op),
    Math.round(255 - (255 - g) * op),
    Math.round(255 - (255 - b) * op)
  ];
}

export interface PdfExportOptions {
  noWatermark?: boolean;
}

/**
 * Generate a true 1:1 scale Vector jsPDF document object
 */
export function generatePdfDoc(config: GridConfig, options?: PdfExportOptions): jsPDF {
  const { widthMm, heightMm } = getPaperSize(config.paperSize, config.orientation);

  const doc = new jsPDF({
    orientation: config.orientation === 'landscape' ? 'landscape' : 'portrait',
    unit: 'mm',
    format: [widthMm, heightMm],
    compress: true
  });

  const margin = Math.max(0, config.marginMm);
  let headerHeight = 0;
  if (config.includeHeader) {
    headerHeight = 18;
  }

  const minorStrokeMm = ptToMm(config.lineThicknessPt);
  const majorStrokeMm = ptToMm(config.majorLineThicknessPt || (config.lineThicknessPt * (config.majorLineMultiplier || 2.0)));
  const minorRgb = getBlendedRgb(config.lineColor, config.lineOpacity);
  const majorRgb = getBlendedRgb(config.lineColor, config.majorLineOpacity !== undefined ? config.majorLineOpacity : 0.95);

  doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
  doc.setFillColor(majorRgb[0], majorRgb[1], majorRgb[2]);
  doc.setTextColor(majorRgb[0], majorRgb[1], majorRgb[2]);

  const mode = config.logMode || (config.isLogLog ? 'log-log' : 'semi-y');

  // Aligned whole major block bounds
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

  switch (config.gridType) {
    case 'square': {
      drawSquareGridPdf(
        doc,
        stats.offsetX,
        stats.offsetY,
        stats.cols,
        stats.rows,
        config.spacingMm,
        config.majorLineFrequency,
        minorStrokeMm,
        majorStrokeMm,
        minorRgb,
        majorRgb
      );
      doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
      doc.setLineWidth(majorStrokeMm);
      doc.rect(stats.offsetX, stats.offsetY, stats.actualWidthMm, stats.actualHeightMm);
      break;
    }
    case 'dot': {
      const dotDiameterMm = ptToMm(config.dotSizePt);
      drawDotGridPdf(
        doc,
        stats.offsetX,
        stats.offsetY,
        stats.cols,
        stats.rows,
        config.spacingMm,
        dotDiameterMm,
        minorRgb
      );
      doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
      doc.setLineWidth(majorStrokeMm);
      doc.rect(stats.offsetX, stats.offsetY, stats.actualWidthMm, stats.actualHeightMm);
      break;
    }
    case 'isometric': {
      drawIsometricGridPdf(
        doc,
        margin,
        margin + headerHeight,
        widthMm - 2 * margin,
        heightMm - 2 * margin - headerHeight,
        config.spacingMm,
        minorStrokeMm,
        minorRgb
      );
      doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
      doc.setLineWidth(majorStrokeMm);
      doc.rect(margin, margin + headerHeight, widthMm - 2 * margin, heightMm - 2 * margin - headerHeight);
      break;
    }
    case 'hex': {
      drawHexGridPdf(
        doc,
        margin,
        margin + headerHeight,
        widthMm - 2 * margin,
        heightMm - 2 * margin - headerHeight,
        config.spacingMm,
        config.hexOrientation,
        minorStrokeMm,
        minorRgb
      );
      doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
      doc.setLineWidth(majorStrokeMm);
      doc.rect(margin, margin + headerHeight, widthMm - 2 * margin, heightMm - 2 * margin - headerHeight);
      break;
    }
    case 'polar': {
      drawPolarGridPdf(
        doc,
        margin,
        margin + headerHeight,
        widthMm - 2 * margin,
        heightMm - 2 * margin - headerHeight,
        config.spacingMm,
        config.polarRaysStepDeg,
        minorStrokeMm,
        majorStrokeMm,
        minorRgb,
        majorRgb
      );
      doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
      doc.setLineWidth(majorStrokeMm);
      doc.rect(margin, margin + headerHeight, widthMm - 2 * margin, heightMm - 2 * margin - headerHeight);
      break;
    }
    case 'log': {
      drawLogGridPdf(
        doc,
        stats.offsetX,
        stats.offsetY,
        stats.actualWidthMm,
        stats.actualHeightMm,
        config.logDecades || 1,
        mode,
        config.spacingMm,
        config.logShowLabels !== false,
        minorStrokeMm,
        majorStrokeMm,
        minorRgb,
        majorRgb
      );
      doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
      doc.setLineWidth(majorStrokeMm);
      doc.rect(stats.offsetX, stats.offsetY, stats.actualWidthMm, stats.actualHeightMm);
      break;
    }
    case 'cornell': {
      drawCornellGridPdf(
        doc,
        stats.offsetX,
        stats.offsetY,
        stats.cols,
        stats.rows,
        config.spacingMm,
        config.cornellCueWidthMm,
        config.cornellSummaryHeightMm,
        minorStrokeMm,
        majorStrokeMm,
        minorRgb,
        majorRgb,
        config.majorLineFrequency || 5
      );
      doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
      doc.setLineWidth(majorStrokeMm);
      doc.rect(stats.offsetX, stats.offsetY, stats.actualWidthMm, stats.actualHeightMm);
      break;
    }
  }

  if (config.includeHeader) {
    drawHeaderPdf(
      doc,
      stats.offsetX,
      margin,
      stats.actualWidthMm,
      headerHeight,
      config.headerTitle,
      config.headerShowNameDate,
      majorStrokeMm
    );
  }

  // Subtle Watermark (if not disabled by options or config)
  if (!options?.noWatermark && config.showWatermark !== false) {
    drawWatermarkPdf(
      doc,
      widthMm,
      heightMm,
      margin
    );
  }

  return doc;
}

/**
 * Generate and download a true 1:1 scale Vector PDF document
 */
export function exportGridToPdf(config: GridConfig, filename?: string, options?: PdfExportOptions): void {
  const doc = generatePdfDoc(config, options);
  const defaultName = `graph-paper-${config.gridType}-${config.paperSize}-${config.orientation}.pdf`;
  doc.save(filename || defaultName);
}

// -------------------------------------------------------------
// PDF DRAWING HELPERS
// -------------------------------------------------------------

function drawSquareGridPdf(
  doc: jsPDF,
  startX: number,
  startY: number,
  cols: number,
  rows: number,
  spacing: number,
  majorFreq: number,
  minorWeight: number,
  majorWeight: number,
  minorRgb: [number, number, number],
  majorRgb: [number, number, number]
): void {
  const endX = startX + cols * spacing;
  const endY = startY + rows * spacing;

  // 1. Draw minor lines
  doc.setLineWidth(minorWeight);
  doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
  for (let c = 0; c <= cols; c++) {
    if (majorFreq > 0 && c % majorFreq === 0) continue;
    const curX = startX + c * spacing;
    doc.line(curX, startY, curX, endY);
  }
  for (let r = 0; r <= rows; r++) {
    if (majorFreq > 0 && r % majorFreq === 0) continue;
    const curY = startY + r * spacing;
    doc.line(startX, curY, endX, curY);
  }

  // 2. Draw major lines
  doc.setLineWidth(majorWeight);
  doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
  for (let c = 0; c <= cols; c++) {
    if (majorFreq > 0 && c % majorFreq === 0) {
      const curX = startX + c * spacing;
      doc.line(curX, startY, curX, endY);
    }
  }
  for (let r = 0; r <= rows; r++) {
    if (majorFreq > 0 && r % majorFreq === 0) {
      const curY = startY + r * spacing;
      doc.line(startX, curY, endX, curY);
    }
  }
}

function drawDotGridPdf(
  doc: jsPDF,
  startX: number,
  startY: number,
  cols: number,
  rows: number,
  spacing: number,
  dotDiameter: number,
  colorRgb: [number, number, number]
): void {
  const radius = dotDiameter / 2;
  doc.setFillColor(colorRgb[0], colorRgb[1], colorRgb[2]);
  for (let c = 0; c <= cols; c++) {
    const curX = startX + c * spacing;
    for (let r = 0; r <= rows; r++) {
      const curY = startY + r * spacing;
      doc.circle(curX, curY, radius, 'F');
    }
  }
}

function drawIsometricGridPdf(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number,
  spacing: number,
  weight: number,
  colorRgb: [number, number, number]
): void {
  doc.setLineWidth(weight);
  doc.setDrawColor(colorRgb[0], colorRgb[1], colorRgb[2]);
  const deltaX = spacing;
  const tan30 = Math.tan((30 * Math.PI) / 180);

  for (let curX = x; curX <= x + w + 0.01; curX += deltaX) {
    doc.line(curX, y, curX, y + h);
  }

  for (let offset = -h / tan30; offset <= w + 0.01; offset += deltaX) {
    const startX = Math.max(x, x + offset);
    const startY = y + (startX - (x + offset)) * tan30;
    const endX = Math.min(x + w, x + offset + h / tan30);
    const endY = y + (endX - (x + offset)) * tan30;
    if (startX <= x + w && endX >= x && startY <= y + h && endY >= y) {
      doc.line(startX, startY, endX, endY);
    }
  }

  for (let offset = 0; offset <= w + h / tan30 + 0.01; offset += deltaX) {
    const startX = Math.max(x, x + offset - h / tan30);
    const startY = y + ((x + offset) - startX) * tan30;
    const endX = Math.min(x + w, x + offset);
    const endY = y + ((x + offset) - endX) * tan30;
    if (startX <= x + w && endX >= x && startY <= y + h && endY >= y) {
      doc.line(startX, startY, endX, endY);
    }
  }
}

function drawHexGridPdf(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number,
  sideLength: number,
  orientation: 'pointy' | 'flat',
  weight: number,
  colorRgb: [number, number, number]
): void {
  doc.setLineWidth(weight);
  doc.setDrawColor(colorRgb[0], colorRgb[1], colorRgb[2]);
  const r = sideLength;

  if (orientation === 'pointy') {
    const hexWidth = Math.sqrt(3) * r;
    const horizDist = hexWidth;
    const vertDist = 1.5 * r;

    for (let curY = y - r; curY <= y + h + r; curY += vertDist) {
      const rowIndex = Math.round((curY - (y - r)) / vertDist);
      const rowOffset = rowIndex % 2 === 1 ? hexWidth / 2 : 0;
      for (let curX = x - hexWidth + rowOffset; curX <= x + w + hexWidth; curX += horizDist) {
        const pts: [number, number][] = [];
        for (let i = 0; i < 6; i++) {
          const angleDeg = 60 * i - 30;
          const rad = (Math.PI / 180) * angleDeg;
          pts.push([curX + r * Math.cos(rad), curY + r * Math.sin(rad)]);
        }
        for (let i = 0; i < 6; i++) {
          const next = (i + 1) % 6;
          doc.line(pts[i][0], pts[i][1], pts[next][0], pts[next][1]);
        }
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
        const pts: [number, number][] = [];
        for (let i = 0; i < 6; i++) {
          const angleDeg = 60 * i;
          const rad = (Math.PI / 180) * angleDeg;
          pts.push([curX + r * Math.cos(rad), curY + r * Math.sin(rad)]);
        }
        for (let i = 0; i < 6; i++) {
          const next = (i + 1) % 6;
          doc.line(pts[i][0], pts[i][1], pts[next][0], pts[next][1]);
        }
      }
    }
  }
}

function drawPolarGridPdf(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number,
  spacing: number,
  stepDeg: number,
  minorWeight: number,
  majorWeight: number,
  minorRgb: [number, number, number],
  majorRgb: [number, number, number]
): void {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const maxRadius = Math.min(w, h) / 2;

  let ringIndex = 0;
  for (let r = spacing; r <= maxRadius + 0.01; r += spacing) {
    const isMajor = ringIndex % 5 === 0;
    doc.setLineWidth(isMajor ? majorWeight : minorWeight);
    const rgb = isMajor ? majorRgb : minorRgb;
    doc.setDrawColor(rgb[0], rgb[1], rgb[2]);
    doc.circle(cx, cy, r, 'S');
    ringIndex++;
  }

  const step = Math.max(5, stepDeg);
  for (let angle = 0; angle < 360; angle += step) {
    const isMajor = angle % 90 === 0 || angle % 45 === 0;
    doc.setLineWidth(isMajor ? majorWeight : minorWeight);
    const rgb = isMajor ? majorRgb : minorRgb;
    doc.setDrawColor(rgb[0], rgb[1], rgb[2]);
    const rad = (angle * Math.PI) / 180;
    doc.line(cx, cy, cx + maxRadius * Math.cos(rad), cy + maxRadius * Math.sin(rad));
  }
}

function drawLogGridPdf(
  doc: jsPDF,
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
  minorRgb: [number, number, number],
  majorRgb: [number, number, number]
): void {
  const activeDecades = Math.max(1, decades);

  if (logMode === 'semi-y') {
    // 1. Vertical Linear Columns across w (with 10-div major, 5-div medium, 1-div hairline)
    const cols = Math.max(1, Math.round(w / linearSpacing));
    for (let c = 0; c <= cols; c++) {
      const curX = x + c * linearSpacing;
      const isMajor = (c % 10 === 0);
      const isMedium = (!isMajor && c % 5 === 0);

      if (isMajor) {
        doc.setLineWidth(majorWeight * 0.85);
        doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
        doc.line(curX, y, curX, y + h);
      } else if (isMedium) {
        doc.setLineWidth(minorWeight * 1.25);
        doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
        doc.line(curX, y, curX, y + h);
      } else {
        doc.setLineWidth(minorWeight * 0.65);
        doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
        doc.line(curX, y, curX, y + h);
      }
    }

    // 2. Horizontal Logarithmic Decades (from bottom to top)
    const decadeHeight = h / activeDecades;
    const subTicks = getLogDecadeTicks(decadeHeight);

    for (let d = 0; d < activeDecades; d++) {
      const Y_base = y + h - d * decadeHeight;
      doc.setLineWidth(majorWeight);
      doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
      doc.line(x, Y_base, x + w, Y_base);

      if (showLabels) {
        doc.setFontSize(7.5);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(majorRgb[0], majorRgb[1], majorRgb[2]);
        doc.text('1', x - 2.0, Y_base, { align: 'right', baseline: 'middle' });
      }

      for (const tick of subTicks) {
        if (tick.isMajorDecade) continue;
        const curY = Y_base - tick.logFraction * decadeHeight;

        if (tick.isInteger) {
          doc.setLineWidth(majorWeight * 0.72);
          doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
          doc.line(x, curY, x + w, curY);
          if (showLabels) {
            doc.setFontSize(6.5);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(minorRgb[0], minorRgb[1], minorRgb[2]);
            doc.text(tick.value.toString(), x - 2.0, curY, { align: 'right', baseline: 'middle' });
          }
        } else if (tick.isHalfInteger) {
          doc.setLineWidth(minorWeight * 1.25);
          doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
          doc.line(x, curY, x + w, curY);
        } else if (tick.isTenth) {
          doc.setLineWidth(minorWeight * 0.85);
          doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
          doc.line(x, curY, x + w, curY);
        } else if (tick.isHalfTenth) {
          doc.setLineWidth(minorWeight * 0.65);
          doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
          doc.line(x, curY, x + w, curY);
        } else {
          doc.setLineWidth(minorWeight * 0.45);
          doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
          doc.line(x, curY, x + w, curY);
        }
      }
    }

    // Top boundary
    doc.setLineWidth(majorWeight);
    doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
    doc.line(x, y, x + w, y);
    if (showLabels) {
      doc.setFontSize(7.5);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(majorRgb[0], majorRgb[1], majorRgb[2]);
      doc.text('1', x - 2.0, y, { align: 'right', baseline: 'middle' });
    }

  } else if (logMode === 'semi-x') {
    // 1. Horizontal Linear Rows
    const rows = Math.max(1, Math.round(h / linearSpacing));
    for (let r = 0; r <= rows; r++) {
      const curY = y + r * linearSpacing;
      const isMajor = (r % 10 === 0);
      const isMedium = (!isMajor && r % 5 === 0);

      if (isMajor) {
        doc.setLineWidth(majorWeight * 0.85);
        doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
        doc.line(x, curY, x + w, curY);
      } else if (isMedium) {
        doc.setLineWidth(minorWeight * 1.25);
        doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
        doc.line(x, curY, x + w, curY);
      } else {
        doc.setLineWidth(minorWeight * 0.65);
        doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
        doc.line(x, curY, x + w, curY);
      }
    }

    // 2. Vertical Logarithmic Decades
    const decadeWidth = w / activeDecades;
    const subTicks = getLogDecadeTicks(decadeWidth);

    for (let d = 0; d < activeDecades; d++) {
      const X_base = x + d * decadeWidth;
      doc.setLineWidth(majorWeight);
      doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
      doc.line(X_base, y, X_base, y + h);

      if (showLabels) {
        doc.setFontSize(7.5);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(majorRgb[0], majorRgb[1], majorRgb[2]);
        doc.text('1', X_base, y + h + 2.4, { align: 'center', baseline: 'top' });
      }

      for (const tick of subTicks) {
        if (tick.isMajorDecade) continue;
        const curX = X_base + tick.logFraction * decadeWidth;

        if (tick.isInteger) {
          doc.setLineWidth(majorWeight * 0.72);
          doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
          doc.line(curX, y, curX, y + h);
          if (showLabels) {
            doc.setFontSize(6.5);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(minorRgb[0], minorRgb[1], minorRgb[2]);
            doc.text(tick.value.toString(), curX, y + h + 2.4, { align: 'center', baseline: 'top' });
          }
        } else if (tick.isHalfInteger) {
          doc.setLineWidth(minorWeight * 1.25);
          doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
          doc.line(curX, y, curX, y + h);
        } else if (tick.isTenth) {
          doc.setLineWidth(minorWeight * 0.85);
          doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
          doc.line(curX, y, curX, y + h);
        } else if (tick.isHalfTenth) {
          doc.setLineWidth(minorWeight * 0.65);
          doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
          doc.line(curX, y, curX, y + h);
        } else {
          doc.setLineWidth(minorWeight * 0.45);
          doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
          doc.line(curX, y, curX, y + h);
        }
      }
    }

    doc.setLineWidth(majorWeight);
    doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
    doc.line(x + w, y, x + w, y + h);
    if (showLabels) {
      doc.setFontSize(7.5);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(majorRgb[0], majorRgb[1], majorRgb[2]);
      doc.text('1', x + w, y + h + 2.4, { align: 'center', baseline: 'top' });
    }

  } else {
    // Log-Log
    const xDecades = activeDecades;
    const yDecades = activeDecades;
    const decadeWidth = w / xDecades;
    const decadeHeight = h / yDecades;
    const xSubTicks = getLogDecadeTicks(decadeWidth);
    const ySubTicks = getLogDecadeTicks(decadeHeight);

    for (let d = 0; d < xDecades; d++) {
      const X_base = x + d * decadeWidth;
      doc.setLineWidth(majorWeight);
      doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
      doc.line(X_base, y, X_base, y + h);
      if (showLabels) {
        doc.setFontSize(7.5);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(majorRgb[0], majorRgb[1], majorRgb[2]);
        doc.text('1', X_base, y + h + 2.4, { align: 'center', baseline: 'top' });
      }

      for (const tick of xSubTicks) {
        if (tick.isMajorDecade) continue;
        const curX = X_base + tick.logFraction * decadeWidth;
        if (tick.isInteger) {
          doc.setLineWidth(majorWeight * 0.72);
          doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
          doc.line(curX, y, curX, y + h);
          if (showLabels) {
            doc.setFontSize(6.5);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(minorRgb[0], minorRgb[1], minorRgb[2]);
            doc.text(tick.value.toString(), curX, y + h + 2.4, { align: 'center', baseline: 'top' });
          }
        } else if (tick.isHalfInteger) {
          doc.setLineWidth(minorWeight * 1.25);
          doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
          doc.line(curX, y, curX, y + h);
        } else if (tick.isTenth) {
          doc.setLineWidth(minorWeight * 0.85);
          doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
          doc.line(curX, y, curX, y + h);
        } else {
          doc.setLineWidth(minorWeight * 0.45);
          doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
          doc.line(curX, y, curX, y + h);
        }
      }
    }
    doc.setLineWidth(majorWeight);
    doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
    doc.line(x + w, y, x + w, y + h);
    if (showLabels) {
      doc.setFontSize(7.5);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(majorRgb[0], majorRgb[1], majorRgb[2]);
      doc.text('1', x + w, y + h + 2.4, { align: 'center', baseline: 'top' });
    }

    for (let d = 0; d < yDecades; d++) {
      const Y_base = y + h - d * decadeHeight;
      doc.setLineWidth(majorWeight);
      doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
      doc.line(x, Y_base, x + w, Y_base);
      if (showLabels) {
        doc.setFontSize(7.5);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(majorRgb[0], majorRgb[1], majorRgb[2]);
        doc.text('1', x - 2.0, Y_base, { align: 'right', baseline: 'middle' });
      }

      for (const tick of ySubTicks) {
        if (tick.isMajorDecade) continue;
        const curY = Y_base - tick.logFraction * decadeHeight;
        if (tick.isInteger) {
          doc.setLineWidth(majorWeight * 0.72);
          doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
          doc.line(x, curY, x + w, curY);
          if (showLabels) {
            doc.setFontSize(6.5);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(minorRgb[0], minorRgb[1], minorRgb[2]);
            doc.text(tick.value.toString(), x - 2.0, curY, { align: 'right', baseline: 'middle' });
          }
        } else if (tick.isHalfInteger) {
          doc.setLineWidth(minorWeight * 1.25);
          doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
          doc.line(x, curY, x + w, curY);
        } else if (tick.isTenth) {
          doc.setLineWidth(minorWeight * 0.85);
          doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
          doc.line(x, curY, x + w, curY);
        } else {
          doc.setLineWidth(minorWeight * 0.45);
          doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
          doc.line(x, curY, x + w, curY);
        }
      }
    }
    doc.setLineWidth(majorWeight);
    doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
    doc.line(x, y, x + w, y);
    if (showLabels) {
      doc.setFontSize(7.5);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(majorRgb[0], majorRgb[1], majorRgb[2]);
      doc.text('1', x - 2.0, y, { align: 'right', baseline: 'middle' });
    }
  }
}

function drawCornellGridPdf(
  doc: jsPDF,
  startX: number,
  startY: number,
  cols: number,
  rows: number,
  spacing: number,
  cueWidthMm: number,
  summaryHeightMm: number,
  minorWeight: number,
  majorWeight: number,
  minorRgb: [number, number, number],
  majorRgb: [number, number, number],
  majorFreq: number = 5
): void {
  const freq = majorFreq > 1 ? majorFreq : 5;
  const rawCueCols = Math.max(4, Math.round(cueWidthMm / spacing));
  const notesCols = Math.max(freq, Math.floor((cols - rawCueCols) / freq) * freq);
  const cueCols = Math.max(4, cols - notesCols);

  const rawSummaryRows = Math.max(4, Math.round(summaryHeightMm / spacing));
  const notesRows = Math.max(freq, Math.floor((rows - rawSummaryRows) / freq) * freq);
  const summaryRows = Math.max(4, rows - notesRows);

  const dividerX = startX + cueCols * spacing;
  const dividerY = startY + notesRows * spacing;
  const endX = startX + cols * spacing;

  // Notes area quad grid
  drawSquareGridPdf(doc, dividerX, startY, notesCols, notesRows, spacing, freq, minorWeight, majorWeight, minorRgb, majorRgb);

  // Soft cue lines
  doc.setLineWidth(minorWeight);
  doc.setDrawColor(minorRgb[0], minorRgb[1], minorRgb[2]);
  for (let r = 1; r < notesRows; r++) {
    const curY = startY + r * spacing;
    doc.line(startX, curY, dividerX, curY);
  }

  // Soft summary lines
  for (let r = 1; r < summaryRows; r++) {
    const curY = dividerY + r * spacing;
    doc.line(startX, curY, endX, curY);
  }

  // Heavy dividers
  doc.setLineWidth(majorWeight * 1.5);
  doc.setDrawColor(majorRgb[0], majorRgb[1], majorRgb[2]);
  doc.line(dividerX, startY, dividerX, dividerY);
  doc.line(startX, dividerY, endX, dividerY);
}

function drawHeaderPdf(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number,
  title: string,
  showNameDate: boolean,
  strokeW: number
): void {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(title || 'Graph Paper', x + 2, y + 6.5);

  if (showNameDate) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('NAME: __________________', x + w - 68, y + 5.5);
    doc.text('DATE: _______ PAGE: ____', x + w - 68, y + 11);
  }

  doc.setLineWidth(strokeW);
  doc.line(x, y + h - 2, x + w, y + h - 2);
}

function drawWatermarkPdf(
  doc: jsPDF,
  widthMm: number,
  heightMm: number,
  margin: number
): void {
  const posX = widthMm - Math.max(6, margin);
  const posY = heightMm - Math.max(3.5, margin / 2);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.text('graph-paper-printer.com', posX, posY, { align: 'right', baseline: 'middle' });
}
