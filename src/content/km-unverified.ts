/**
 * Routes whose backend km is NOT shown anywhere on the site (titles, descriptions, the answer
 * line, the "how far" questions, route cards, the home page routes, share images).
 *
 * Why: the backend does not measure roads yet — every km is the straight line × 1.3
 * (hello-my-cab-backend cityRoadKm, booking.controller.ts; its ROAD_KM table is empty). On
 * 25 Dec 2026 each route's km was compared with the OSRM road distance (143 routes:
 * 67 within 8%, 51 off by 8–15%, 25 off by more than 15% — e.g. Jaipur–Ajmer 163 against
 * 131). A route is listed here unless it AND its reverse were within 8%; Jodhpur → Mount Abu
 * is listed too (−9% against web sources), and the ten held routes, which were not compared.
 *
 * Fares are untouched — only the km is hidden; the page keeps its fare wording.
 * A km the backend marks `distanceMeasured: true` is always shown (lib/km-guard.ts), so once
 * the backend measures roads this file can be deleted.
 * Generated from scratchpad kmcheck/compare.tsv (slug, backend_km, osrm_km, pct, verdict).
 */
export const KM_UNVERIFIED: Readonly<Record<string, string>> = {
  'AGRA>AJMER': 'WRONG 448 vs 369 km (+21%)', // agra-to-ajmer
  'AGRA>BHARATPUR': 'not compared (held route)', // agra-to-bharatpur
  'AGRA>CHANDIGARH': 'WRONG 538 vs 462 km (+16%)', // agra-to-chandigarh
  'AGRA>DELHI': 'CHECK 232 vs 203 km (+14%)', // agra-to-delhi
  'AGRA>DELHI_AIRPORT': 'CHECK 231 vs 210 km (+10%)', // agra-to-delhi-airport
  'AGRA>JAIPUR': 'WRONG 289 vs 247 km (+17%)', // agra-to-jaipur
  'AGRA>JAIPUR_AIRPORT': 'WRONG 288 vs 248 km (+16%)', // agra-to-jaipur-airport
  'AGRA>NOIDA': 'CHECK 212 vs 189 km (+12%)', // agra-to-noida
  'AJMER>AGRA': 'WRONG 448 vs 369 km (+21%)', // ajmer-to-agra
  'AJMER>CHANDIGARH': 'CHECK 677 vs 610 km (+11%)', // ajmer-to-chandigarh
  'AJMER>DELHI_AIRPORT': 'CHECK 439 vs 393 km (+12%)', // ajmer-to-delhi-airport
  'AJMER>JAIPUR': 'WRONG 163 vs 131 km (+25%)', // ajmer-to-jaipur
  'AJMER>JAIPUR_AIRPORT': 'WRONG 161 vs 138 km (+17%)', // ajmer-to-jaipur-airport
  'AJMER>KOTA': 'WRONG 240 vs 208 km (+16%)', // ajmer-to-kota
  'AJMER>NOIDA': 'CHECK 465 vs 427 km (+9%)', // ajmer-to-noida
  'AJMER>PUSHKAR': 'not compared (held route)', // ajmer-to-pushkar
  'CHANDIGARH>AGRA': 'WRONG 538 vs 462 km (+16%)', // chandigarh-to-agra
  'CHANDIGARH>AJMER': 'CHECK 677 vs 610 km (+11%)', // chandigarh-to-ajmer
  'CHANDIGARH>DELHI': 'WRONG 312 vs 269 km (+16%)', // chandigarh-to-delhi
  'CHANDIGARH>DELHI_AIRPORT': 'CHECK 318 vs 285 km (+12%)', // chandigarh-to-delhi-airport
  'CHANDIGARH>JAIPUR': 'WRONG 567 vs 482 km (+18%)', // chandigarh-to-jaipur
  'CHANDIGARH>KOTA': 'CHECK 807 vs 727 km (+11%)', // chandigarh-to-kota
  'CHANDIGARH>NOIDA': 'WRONG 327 vs 278 km (+18%)', // chandigarh-to-noida
  'DEHRADUN>DELHI': 'WRONG 268 vs 231 km (+16%)', // dehradun-to-delhi
  'DELHI_AIRPORT>AGRA': 'CHECK 231 vs 210 km (+10%)', // delhi-airport-to-agra
  'DELHI_AIRPORT>AJMER': 'CHECK 439 vs 393 km (+12%)', // delhi-airport-to-ajmer
  'DELHI_AIRPORT>CHANDIGARH': 'CHECK 318 vs 285 km (+12%)', // delhi-airport-to-chandigarh
  'DELHI_AIRPORT>DELHI': 'not compared (held route)', // delhi-airport-to-delhi
  'DELHI_AIRPORT>JAIPUR_AIRPORT': 'CHECK 300 vs 277 km (+8%)', // delhi-airport-to-jaipur-airport
  'DELHI_AIRPORT>KOTA': 'CHECK 509 vs 449 km (+13%)', // delhi-airport-to-kota
  'DELHI_AIRPORT>NOIDA': 'not compared (held route)', // delhi-airport-to-noida
  'DELHI>AGRA': 'CHECK 232 vs 203 km (+14%)', // delhi-to-agra
  'DELHI>ALWAR': 'CHECK 170 vs 157 km (+8%)', // delhi-to-alwar
  'DELHI>CHANDIGARH': 'WRONG 312 vs 269 km (+16%)', // delhi-to-chandigarh
  'DELHI>DEHRADUN': 'WRONG 268 vs 231 km (+16%)', // delhi-to-dehradun
  'DELHI>DELHI_AIRPORT': 'not compared (held route)', // delhi-to-delhi-airport
  'DELHI>JAIPUR_AIRPORT': 'CHECK 315 vs 288 km (+10%)', // delhi-to-jaipur-airport
  'DELHI>KOTA': 'CHECK 522 vs 459 km (+14%)', // delhi-to-kota
  'DELHI>LUDHIANA': 'CHECK 372 vs 332 km (+12%)', // delhi-to-ludhiana
  'DELHI>MOHALI': 'CHECK 309 vs 273 km (+13%)', // delhi-to-mohali
  'DELHI>NOIDA': 'not compared (held route)', // delhi-to-noida
  'HARIDWAR>KOTA': 'CHECK 745 vs 678 km (+10%)', // haridwar-to-kota
  'JAIPUR_AIRPORT>AGRA': 'WRONG 288 vs 248 km (+16%)', // jaipur-airport-to-agra
  'JAIPUR_AIRPORT>AJMER': 'WRONG 161 vs 138 km (+17%)', // jaipur-airport-to-ajmer
  'JAIPUR_AIRPORT>DELHI': 'CHECK 315 vs 288 km (+10%)', // jaipur-airport-to-delhi
  'JAIPUR_AIRPORT>DELHI_AIRPORT': 'CHECK 300 vs 277 km (+8%)', // jaipur-airport-to-delhi-airport
  'JAIPUR_AIRPORT>KOTA': 'CHECK 233 vs 264 km (-12%)', // jaipur-airport-to-kota
  'JAIPUR_AIRPORT>SIKAR': 'CHECK 143 vs 131 km (+9%)', // jaipur-airport-to-sikar
  'JAIPUR>AGRA': 'WRONG 289 vs 247 km (+17%)', // jaipur-to-agra
  'JAIPUR>AJMER': 'WRONG 163 vs 131 km (+25%)', // jaipur-to-ajmer
  'JAIPUR>BHARATPUR': 'WRONG 226 vs 184 km (+23%)', // jaipur-to-bharatpur
  'JAIPUR>CHANDIGARH': 'WRONG 567 vs 482 km (+18%)', // jaipur-to-chandigarh
  'JAIPUR>JODHPUR': 'CHECK 371 vs 330 km (+12%)', // jaipur-to-jodhpur
  'JAIPUR>KOTA': 'CHECK 246 vs 276 km (-11%)', // jaipur-to-kota
  'JAIPUR>MANDAWA': 'CHECK 185 vs 168 km (+10%)', // jaipur-to-mandawa
  'JAIPUR>PUSHKAR': 'WRONG 171 vs 144 km (+19%)', // jaipur-to-pushkar
  'JAIPUR>SAWAI_MADHOPUR': 'CHECK 148 vs 166 km (-11%)', // jaipur-to-ranthambore
  'JAIPUR>SIKAR': 'CHECK 131 vs 117 km (+12%)', // jaipur-to-sikar
  'JAIPUR>UDAIPUR': 'CHECK 432 vs 394 km (+10%)', // jaipur-to-udaipur
  'JODHPUR>BARMER': 'CHECK 224 vs 200 km (+12%)', // jodhpur-to-barmer
  'JODHPUR>BIKANER': 'CHECK 261 vs 239 km (+9%)', // jodhpur-to-bikaner
  'JODHPUR>JAIPUR': 'CHECK 371 vs 330 km (+12%)', // jodhpur-to-jaipur
  'JODHPUR>MOUNT_ABU': '242 km vs 259 by road; web sources 260–270 (−9%)', // jodhpur-to-mount-abu
  'KOTA>AJMER': 'WRONG 240 vs 208 km (+16%)', // kota-to-ajmer
  'KOTA>BUNDI': 'not compared (held route)', // kota-to-bundi
  'KOTA>CHANDIGARH': 'CHECK 807 vs 727 km (+11%)', // kota-to-chandigarh
  'KOTA>DELHI': 'CHECK 522 vs 459 km (+14%)', // kota-to-delhi
  'KOTA>DELHI_AIRPORT': 'CHECK 509 vs 449 km (+13%)', // kota-to-delhi-airport
  'KOTA>HARIDWAR': 'CHECK 745 vs 678 km (+10%)', // kota-to-haridwar
  'KOTA>JAIPUR': 'CHECK 246 vs 276 km (-11%)', // kota-to-jaipur
  'KOTA>JAIPUR_AIRPORT': 'CHECK 233 vs 264 km (-12%)', // kota-to-jaipur-airport
  'KOTA>NOIDA': 'CHECK 519 vs 460 km (+13%)', // kota-to-noida
  'LUDHIANA>DELHI': 'CHECK 372 vs 332 km (+12%)', // ludhiana-to-delhi
  'MOHALI>DELHI': 'CHECK 309 vs 273 km (+13%)', // mohali-to-delhi
  'NOIDA>AGRA': 'CHECK 212 vs 189 km (+12%)', // noida-to-agra
  'NOIDA>AJMER': 'CHECK 465 vs 427 km (+9%)', // noida-to-ajmer
  'NOIDA>CHANDIGARH': 'WRONG 327 vs 278 km (+18%)', // noida-to-chandigarh
  'NOIDA>DELHI': 'not compared (held route)', // noida-to-delhi
  'NOIDA>DELHI_AIRPORT': 'not compared (held route)', // noida-to-delhi-airport
  'NOIDA>KOTA': 'CHECK 519 vs 460 km (+13%)', // noida-to-kota
  'SIKAR>JAIPUR': 'CHECK 131 vs 117 km (+12%)', // sikar-to-jaipur
  'SIKAR>JAIPUR_AIRPORT': 'CHECK 143 vs 131 km (+9%)', // sikar-to-jaipur-airport
  'UDAIPUR>BANSWARA': 'CHECK 180 vs 199 km (-10%)', // udaipur-to-banswara
  'UDAIPUR>CHITTORGARH': 'CHECK 128 vs 112 km (+15%)', // udaipur-to-chittorgarh
  'UDAIPUR>JAIPUR': 'CHECK 432 vs 394 km (+10%)', // udaipur-to-jaipur
  'UDAIPUR>MOUNT_ABU': 'WRONG 132 vs 160 km (-18%)', // udaipur-to-mount-abu
  'UDAIPUR>NATHDWARA': 'not compared (held route)', // udaipur-to-nathdwara
};
