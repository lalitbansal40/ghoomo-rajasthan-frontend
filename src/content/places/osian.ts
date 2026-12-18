import type { Place } from './types.ts';

// Hindi of the English below (hi:) — owner to read; keep in step with the English.
export const osian: Place = {
  slug: 'osian',
  key: 'OSIAN',
  region: 'marwar',
  tags: ['temple', 'desert', 'heritage'],
  lat: 26.7247,
  lng: 72.9117,
  nearest: { cityKey: 'JODHPUR', how: 'roundTrip' },
  photo: 'osian-sachiya-mata',
  en: {
    name: 'Osian',
    line: 'Old temples and the first dunes north of Jodhpur',
    where: 'Osian is an old temple town north of Jodhpur, at the edge of the Thar desert.',
    intro: [
      'Osian was a great trading town on the desert caravan routes, and its merchants left behind one of the finest groups of early temples in Rajasthan — Hindu and Jain, carved more than a thousand years ago.',
      'Today it is also the nearest place to Jodhpur for the dunes: camel rides and desert camps begin at the edge of the village.',
    ],
    see: [
      { name: 'Sachiya Mata temple', line: 'The goddess’s temple on the hill, reached up a flight of steps.' },
      { name: 'Mahavira Jain temple', line: 'An early Jain temple with fine carving.' },
      { name: 'The early temples', line: 'Harihara and Surya temples among the old group at the village edge.' },
      { name: 'The dunes', line: 'Camel rides and camps at sunset — on our desert safari page.' },
    ],
    when: 'October to March. Summers are extreme.',
    days: 'Half a day from Jodhpur, or a night in a desert camp.',
    reach: 'Osian has a station on the Jodhpur–Jaisalmer line. The nearest airport is Jodhpur.',
    faq: [
      { q: 'Is Osian a day trip from Jodhpur?', a: 'Yes — half a day, or an afternoon with sunset in the dunes.' },
      { q: 'Can we do a desert safari at Osian?', a: 'Yes, camel rides and camps — see our desert safari page.' },
      { q: 'Is Osian on the way to Jaisalmer?', a: 'It is off the main road but can be fitted in with a little extra time.' },
      { q: 'How is the car charged?', a: 'As a round trip from Jodhpur, by the km.' },
      { q: 'What should we know at the temples?', a: 'Shoes come off, and leather is not taken into the Jain temple.' },
    ],
  },
  hi: {
    name: 'ओसियां',
    line: 'जोधपुर के उत्तर में पुराने मंदिर और पहले टीले',
    where: 'ओसियां जोधपुर शहर के उत्तर में, थार रेगिस्तान के किनारे बसा पुराना मंदिरों वाला क़स्बा है।',
    intro: [
      'ओसियां रेगिस्तान के कारवाँ रास्तों पर बड़ा व्यापारिक शहर था, और इसके व्यापारी राजस्थान के सबसे सुंदर प्राचीन मंदिरों का एक समूह छोड़ गए — हिंदू और जैन, हज़ार साल से ज़्यादा पुरानी नक्काशी के साथ।',
      'आज ये जोधपुर से टीलों के लिए सबसे पास की जगह भी है: गाँव के किनारे से ऊँट की सवारी और रेगिस्तानी कैंप शुरू होते हैं।',
    ],
    see: [
      { name: 'सच्चियाय माता मंदिर', line: 'पहाड़ी पर देवी का मंदिर, सीढ़ियाँ चढ़कर।' },
      { name: 'महावीर जैन मंदिर', line: 'बारीक नक्काशी वाला प्राचीन जैन मंदिर।' },
      { name: 'प्राचीन मंदिर', line: 'गाँव के किनारे पुराने समूह में हरिहर और सूर्य मंदिर।' },
      { name: 'टीले', line: 'सूर्यास्त पर ऊँट की सवारी और कैंप — हमारे डेज़र्ट सफ़ारी पेज पर।' },
    ],
    when: 'अक्टूबर से मार्च। गर्मी बहुत तेज़ होती है।',
    days: 'जोधपुर से आधा दिन, या रेगिस्तानी कैंप में एक रात।',
    reach: 'ओसियां का स्टेशन जोधपुर–जैसलमेर लाइन पर है। पास का हवाई अड्डा जोधपुर है।',
    faq: [
      { q: 'क्या जोधपुर से एक दिन में ओसियां हो सकता है?', a: 'हाँ — आधा दिन, या टीलों में सूर्यास्त के साथ एक दोपहर।' },
      { q: 'क्या ओसियां में डेज़र्ट सफ़ारी हो सकती है?', a: 'हाँ, ऊँट की सवारी और कैंप — हमारा डेज़र्ट सफ़ारी पेज देखें।' },
      { q: 'क्या ओसियां जैसलमेर के रास्ते में है?', a: 'मुख्य सड़क से थोड़ा हटकर है, पर थोड़ा ज़्यादा समय लेकर जुड़ सकता है।' },
      { q: 'गाड़ी का किराया कैसे लगता है?', a: 'जोधपुर से आना-जाना, किलोमीटर के हिसाब से।' },
      { q: 'मंदिरों में क्या ध्यान रखें?', a: 'जूते उतारें, और जैन मंदिर में चमड़ा न ले जाएँ।' },
    ],
  },
};
