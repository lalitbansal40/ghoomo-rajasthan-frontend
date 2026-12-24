import type { RouteText } from './types.ts';

// Hindi of the English below (hi:) — owner to read; keep in step with the English.
// The four Khatu Shyam ji roads the backend prices as fixed one-way fares (routes:sync, 25 Dec
// 2026): Jaipur and Delhi, both ways. Searches for "jaipur to khatu shyam ji taxi" and "delhi
// to khatu shyam taxi" had no page of ours to land on. What is said here is what the Khatu Shyam
// ji place page and the Jaipur–Sikar road already say; a stop is named only where the road
// really passes it (Chomu and Reengus on the Jaipur road), none on the Delhi road.
export const KHATU: Record<string, RouteText> = {
  'JAIPUR-KHATU_SHYAM_JI': {
    en: {
      intro: [
        'Jaipur to Khatu Shyam ji is the most travelled darshan road out of Jaipur: north on the Sikar highway past Chomu, then off it at Reengus for the last short stretch to Khatu.',
        'It is an easy half-day each way, so most families go and come back the same day — or go on to Salasar Balaji and make one long day of both temples.',
      ],
      onTheWay: [
        { name: 'Chomu', line: 'An old fort town on the highway, soon after Jaipur.' },
        { name: 'Reengus', line: 'Where the road to Khatu turns off the highway; Reengus Junction is the nearest station.' },
      ],
      tip: 'Going on an Ekadashi or during the Phalgun fair? Leave early: the roads near the temple close sooner on those days and the last part is on foot.',
    },
    hi: {
      intro: [
        'जयपुर से खाटू श्याम जी जयपुर से निकलने वाला सबसे ज़्यादा चलने वाला दर्शन का रास्ता है: सीकर हाईवे पर उत्तर में चौमूं होकर, फिर रींगस से हाईवे छोड़कर खाटू तक थोड़ा-सा रास्ता।',
        'आने-जाने में आराम से हो जाता है, इसलिए ज़्यादातर परिवार उसी दिन जाकर लौट आते हैं — या आगे सालासर बालाजी जाकर दोनों मंदिर एक लंबे दिन में कर लेते हैं।',
      ],
      onTheWay: [
        { name: 'चौमूं', line: 'हाईवे पर पुराना क़िले वाला शहर, जयपुर के थोड़ा बाद।' },
        { name: 'रींगस', line: 'जहाँ से खाटू की सड़क हाईवे से मुड़ती है; पास का स्टेशन रींगस जंक्शन है।' },
      ],
      tip: 'एकादशी या फाल्गुन मेले में जा रहे हैं? जल्दी निकलें: उन दिनों मंदिर के पास की सड़कें पहले बंद हो जाती हैं और आख़िरी हिस्सा पैदल होता है।',
    },
  },
  'KHATU_SHYAM_JI-JAIPUR': {
    en: {
      intro: [
        'After darshan at Khatu Shyam ji, the road back to Jaipur joins the Sikar highway at Reengus and runs south past Chomu into the city.',
        'It suits a one-way drop — to Jaipur Junction, the airport or your hotel — when you came to Khatu another way, on foot with a yatra, or by train to Reengus.',
      ],
      onTheWay: [
        { name: 'Reengus', line: 'Where the Khatu road meets the highway.' },
        { name: 'Chomu', line: 'The last town on the highway before Jaipur.' },
      ],
      tip: 'Catching a train or a flight in Jaipur? Allow for the crowds leaving Khatu on Ekadashi and fair days, and for city traffic at peak hours.',
    },
    hi: {
      intro: [
        'खाटू श्याम जी के दर्शन के बाद जयपुर का रास्ता रींगस पर सीकर हाईवे से मिलता है और दक्षिण में चौमूं होकर शहर में आता है।',
        'ये एक तरफ़ की छोड़ने वाली कैब के लिए ठीक है — जयपुर जंक्शन, हवाई अड्डे या होटल तक — जब आप खाटू किसी और तरह आए हों, पदयात्रा में पैदल, या ट्रेन से रींगस तक।',
      ],
      onTheWay: [
        { name: 'रींगस', line: 'जहाँ खाटू की सड़क हाईवे से मिलती है।' },
        { name: 'चौमूं', line: 'जयपुर से पहले हाईवे का आख़िरी शहर।' },
      ],
      tip: 'जयपुर में ट्रेन या फ़्लाइट पकड़नी है? एकादशी और मेले के दिनों में खाटू से निकलती भीड़ और शहर के ट्रैफ़िक का समय जोड़ लें।',
    },
  },
  'DELHI-KHATU_SHYAM_JI': {
    en: {
      intro: [
        'Delhi to Khatu Shyam ji is the road many Shyam Baba devotees from Delhi and the NCR take: south-west out of the city, across Haryana and into Shekhawati, door to door with the same driver.',
        'It is a long day each way, so many families stay a night near the temple and come back the next day — say so when you book.',
      ],
      tip: 'Going for an Ekadashi or the Phalgun fair? Leave Delhi before dawn: the roads near the temple close early on those days and the last stretch is on foot.',
    },
    hi: {
      intro: [
        'दिल्ली से खाटू श्याम जी वो रास्ता है जिस पर दिल्ली और एनसीआर के बहुत-से श्याम बाबा के भक्त जाते हैं: शहर से दक्षिण-पश्चिम में, हरियाणा पार करके शेखावाटी तक, एक ही ड्राइवर के साथ दरवाज़े से दरवाज़े तक।',
        'एक तरफ़ का ही लंबा दिन है, इसलिए बहुत-से परिवार मंदिर के पास एक रात रुककर अगले दिन लौटते हैं — बुकिंग के समय बता दें।',
      ],
      tip: 'एकादशी या फाल्गुन मेले के लिए जा रहे हैं? दिल्ली से सुबह होने से पहले निकलें: उन दिनों मंदिर के पास की सड़कें जल्दी बंद हो जाती हैं और आख़िरी हिस्सा पैदल होता है।',
    },
  },
  'KHATU_SHYAM_JI-DELHI': {
    en: {
      intro: [
        'Khatu Shyam ji to Delhi takes you home after darshan — north-east out of Shekhawati and across Haryana to your door in Delhi.',
        'It is the one-way drop for devotees who walked to Khatu with a yatra or came by train, and for families who want a car only for the way back.',
      ],
      tip: 'Need the airport rather than the city? Say so when you book and the driver will drop you at your terminal.',
    },
    hi: {
      intro: [
        'खाटू श्याम जी से दिल्ली दर्शन के बाद घर का रास्ता है — शेखावाटी से उत्तर-पूर्व में, हरियाणा पार करके दिल्ली में आपके दरवाज़े तक।',
        'ये उन भक्तों के लिए एक तरफ़ की कैब है जो पदयात्रा में पैदल या ट्रेन से खाटू आए, और उन परिवारों के लिए जिन्हें सिर्फ़ लौटने के लिए गाड़ी चाहिए।',
      ],
      tip: 'शहर नहीं, हवाई अड्डा जाना है? बुकिंग के समय बताइए, ड्राइवर आपको टर्मिनल पर छोड़ेगा।',
    },
  },
};
