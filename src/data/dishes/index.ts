/**
 * Central export for all regional dishes
 */

import { europeDishes } from './europe';
import { asiaDishes } from './asia';
import { africaDishes } from './africa';
import { americasDishes } from './americas';
import { oceaniaDishes } from './oceania';

export const allRegionalDishes = [
  ...europeDishes,
  ...asiaDishes,
  ...africaDishes,
  ...americasDishes,
  ...oceaniaDishes
] as const;
