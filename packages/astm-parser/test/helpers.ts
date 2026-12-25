import * as fs from 'fs';
import * as path from 'path';
import type { IContour } from '../src/index.js';

/** Number of on-curve points of a contour (start + segment endpoints). */
export function contourPointCount(contour: IContour): number {
  return (
    1 +
    contour.segments.reduce(
      (acc, segment) => acc + (segment.type === 'lines' ? segment.to.length : 1),
      0
    )
  );
}

/** Real patterns are not in the repository; tests that need them are skipped without them. */
export function hasPatterns(...files: string[]): boolean {
  return files.every(file => fs.existsSync(path.join(__dirname, 'data', 'dxf', file)));
}
