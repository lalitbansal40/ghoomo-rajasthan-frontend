import { KM_UNVERIFIED } from '../content/km-unverified.ts';

/**
 * Whether a road's km may be shown: always when the backend measured it, else only when the
 * pair is not in content/km-unverified.ts (the backend's estimate checked against the road
 * distance, 25 Dec 2026). Hiding it is the caller's job — set km to null and every km line,
 * title and question falls back to its no-km wording; fares are never touched.
 */
export function kmShown(pickup: string, drop: string, measured?: boolean): boolean {
  return measured === true || !Object.prototype.hasOwnProperty.call(KM_UNVERIFIED, `${pickup}>${drop}`);
}

/** The same view with its km taken out when it may not be shown. */
export function guardKm<T extends { km: number | null; distanceMeasured?: boolean }>(pickup: string, drop: string, view: T | null): T | null {
  if (!view || view.km == null || kmShown(pickup, drop, view.distanceMeasured)) return view;
  return { ...view, km: null };
}
