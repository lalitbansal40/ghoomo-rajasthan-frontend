/**
 * Display qualification only; never changes fare/billed kilometres. `midSentence` lower-cases
 * the English "About" for a phrase that follows other words ("Jaipur to Delhi cab, about 306 km").
 */
export function distanceCopy(km: number, locale: 'en' | 'hi', measured = false, midSentence = false): string {
  if (locale === 'hi') return `${measured ? '' : 'लगभग '}${km} किमी`;
  return `${measured ? '' : midSentence ? 'about ' : 'About '}${km} km by road`;
}
