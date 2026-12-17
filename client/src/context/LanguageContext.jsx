import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { DATASET_TRANSLATIONS } from '../data/datasetTranslations'

const STORAGE_KEY = 'agrilens-lang'

export const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'hi', label: 'हिन्दी', name: 'हिन्दी' },
  { code: 'mr', label: 'मराठी', name: 'मराठी' }
]

const translations = {
  en: {
    nav: {
      crops: 'Crops',
      check: 'Symptom check',
      library: 'Library',
      assistant: 'Assistant',
      about: 'About',
      offline: 'Offline dataset',
      database: 'Database',
      demo: 'Demo mode',
      language: 'Language'
    },
    disclaimer: {
      title: 'Educational information, not a diagnosis',
      body: 'AgriLens provides educational agricultural information based on selected crop symptoms. Its results are not a definitive diagnosis. Crop symptoms may have multiple causes. Consult a qualified agricultural expert or local agricultural extension service before taking significant crop-management decisions.'
    },
    tts: {
      listen: 'Listen to guide',
      stop: 'Stop reading',
      unsupported: 'Audio reading unavailable in this browser'
    },
    saved: {
      eyebrow: 'Your activity',
      heading: 'Saved guides & recently viewed',
      savedTitle: 'Saved disease guides',
      recentCropsTitle: 'Recently viewed crops',
      recentDiseasesTitle: 'Recently viewed diseases',
      saveGuide: 'Save guide',
      savedGuide: 'Saved',
      emptySaved: 'No saved guides yet. Open any disease page and click Save guide.',
      clearRecent: 'Clear history',
      openGuide: 'Open guide'
    },
    home: {
      heroTitle: 'Understand Your Crops. Make Informed Decisions.',
      heroBody: 'Explore crop symptoms, learn about possible plant diseases, and discover practical prevention guidance with AgriLens.',
      exploreCrops: 'Explore Crops',
      checkSymptoms: 'Check Symptoms',
      exampleEyebrow: 'Example from the dataset',
      exampleTitle: 'Rice · brown spots and wilting',
      exampleNote: 'This preview uses the same matcher as the symptom checker. It is an overlap with documented symptoms, not a field diagnosis.',
      openComparison: 'Open this comparison',
      cropsEyebrow: 'Crops',
      cropsHeading: 'Start with a crop you grow',
      viewAll: 'View all',
      howEyebrow: 'How AgriLens works',
      howHeading: 'Three steps, no black box',
      step1Title: 'Choose a crop',
      step1Copy: 'Start with rice, wheat, tomato, cotton, or chilli.',
      step2Title: 'Select symptoms',
      step2Copy: 'Pick one or more signs you can actually see.',
      step3Title: 'Read sourced notes',
      step3Copy: 'AgriLens shows documented overlaps, other symptoms, and references.',
      whyEyebrow: 'Why use it',
      whyHeading: 'A clearer way to read symptoms',
      benefit1Title: 'Transparent matching',
      benefit1Copy: 'Records are ordered by how many of your selected symptoms appear in the dataset. The fraction is not a probability.',
      benefit2Title: 'Sources stay visible',
      benefit2Copy: 'Every disease page links to the institutional page used for that record.',
      benefit3Title: 'Gaps stay gaps',
      benefit3Copy: 'If nothing in the library documents your symptoms, AgriLens says so instead of guessing.',
      benefit4Title: 'Built for learning',
      benefit4Copy: 'The same flow helps farmers compare signs and helps students see why one symptom is not a diagnosis.'
    },
    crops: {
      eyebrow: 'Crop explorer',
      heading: 'Choose a crop',
      subtitle: 'Each crop opens an overview, the symptoms covered in the dataset, and the diseases those records describe.',
      searchPlaceholder: 'Search rice, wheat, tomato...',
      allSymptoms: 'All symptoms',
      filterBySymptom: 'Filter by documented symptom',
      emptyTitle: 'No crops match that search',
      emptyBody: 'Try a crop name such as rice, wheat, tomato, cotton, or chilli.',
      openCrop: 'Explore crop',
      explore: 'Explore',
      checkBtn: 'Check symptoms',
      commonSymptoms: 'Common symptoms in this dataset',
      diseasesHeading: 'Diseases with records',
      notFound: 'Crop not found',
      backToCrops: 'Back to crops'
    },
    checker: {
      eyebrow: 'Symptom checker',
      heading: 'What do you see?',
      subtitle: 'Select a crop and one or more symptoms. AgriLens will compare that selection with documented disease records. You can change the selection at any time.',
      step1: '1. Crop',
      step2: '2. Symptoms',
      reviewHeading: '3. Review selected symptoms',
      reviewEmpty: 'Pick one or more symptoms above to review your selection before comparing.',
      findBtn: 'Find Relevant Information',
      submitting: 'Comparing...',
      selectAtLeastOne: 'Select at least one symptom',
      selectedCount: 'selected',
      clearSelection: 'Clear symptoms',
      resetAll: 'Reset all',
      cropOverview: 'Read the crop overview'
    },
    results: {
      resultsEyebrow: 'results',
      heading: 'Possible disease information',
      changeSelection: 'Change selection',
      unmatchedTitle: 'Not documented in the matches below',
      unmatchedBody: 'did not appear on the disease records returned for this crop.',
      holesNote: 'Holes in leaves are often insect feeding. This library does not currently document a disease identified by holes.',
      noMatchTitle: 'No sufficiently relevant match',
      noMatchBody: 'The available information for this crop does not document the symptoms you selected. That is not an all-clear. Nutrients, water, insects, and diseases outside this library can cause similar signs.',
      affectedCrop: 'Affected crop',
      documentedOverlap: 'selected symptoms are documented for this record.',
      matchingSymptoms: 'Matching symptoms',
      otherSymptoms: 'Other documented symptoms',
      noneBeyond: 'None beyond your selection.',
      viewDetails: 'View Details',
      loading: 'Comparing symptoms with the dataset...',
      errorTitle: 'Check could not run',
      errorFallback: 'Choose a crop and at least one symptom.',
      backToChecker: 'Back to symptom checker'
    },
    diseases: {
      eyebrow: 'Disease library',
      heading: 'Browse documented diseases',
      subtitle: 'Search by name or filter by crop. Each card opens the sourced overview, symptoms, prevention notes, and references.',
      searchPlaceholder: 'Search blast, wilt, rust...',
      allCrops: 'All crops',
      emptyTitle: 'No diseases match',
      emptyBody: 'Clear the search or choose another crop.',
      viewDetails: 'View Details',
      organismLabel: 'Organism named in the sources',
      reviewedLabel: 'Record reviewed against the cited sources on',
      checkForCrop: 'Check symptoms for',
      cropOverview: 'Crop overview',
      overview: 'Overview',
      commonSymptoms: 'Common symptoms',
      causes: 'Causes or contributing factors',
      prevention: 'General prevention guidance',
      management: 'General management information',
      sources: 'Source references',
      notFound: 'Disease record not found',
      backToLibrary: 'Back to library'
    },
    assistant: {
      eyebrow: 'AI crop assistant',
      heading: 'Ask about the records',
      subtitle: 'The assistant explains terms, documented diseases, and general prevention. It will not give a diagnosis or a pesticide dosage.',
      fallbackNote: 'Gemini is not configured, so answers stay inside the local dataset.',
      cropFocus: 'Optional crop focus',
      anyCrop: 'Any crop in the library',
      emptyPrompt: 'Ask a question about a documented crop or disease.',
      placeholder: 'Ask about a documented disease or symptom',
      send: 'Send',
      searching: 'Looking through the dataset...',
      errorCheck: 'Please check your question and try again.'
    },
    about: {
      eyebrow: 'About AgriLens',
      heading: 'Educational information for crop symptoms',
      whatTitle: 'What AgriLens does',
      whatBody: 'AgriLens helps farmers and agricultural learners explore common symptoms on rice, wheat, tomato, cotton, and chilli. It shows disease records that document those symptoms, plus prevention notes and the sources behind them.',
      whoTitle: 'Who it is for',
      whoBody: 'It is for growers who want a clearer starting point, and for students learning why field signs overlap. It is not a laboratory, a certified clinic, or a replacement for a local agricultural extension visit.',
      howTitle: 'How symptom matching works',
      howBody: 'The checker keeps only diseases of the crop you chose. It counts how many of your selected symptoms are listed on each disease. That count is divided by the number of symptoms you selected, and the list is ordered with that fraction. Labels such as Relevant Symptom Match, Partial Symptom Match, and More Information Needed describe the overlap. They are not the chance that a disease is present.',
      whyTitle: 'Why the information is educational',
      whyBody: 'The same yellow leaf can come from a virus, a fungus, a bacterium, nutrition, or water stress. A photograph and a checklist cannot see the field, the variety, or the weather. AgriLens therefore refuses to call a result a diagnosis, and it leaves pesticide rates on the original institutional pages.',
      sourcesTitle: 'Credible agricultural references',
      sourcesBody: 'AgriLens cross-checks its educational records and guides against recognised public agricultural knowledge portals:'
    },
    notFound: {
      heading: 'That page is not in AgriLens',
      cta: 'Go to the landing page'
    },
    footer: {
      tagline: 'Educational crop-symptom information for farmers and learners. AgriLens compares your selection with a sourced dataset. It does not diagnose a disease.',
      explore: 'Explore',
      references: 'References used in the dataset',
      copyright: 'AgriLens · Educational use · Not a substitute for field diagnosis'
    }
  },
  hi: {
    nav: {
      crops: 'फसलें',
      check: 'लक्षण जांच',
      library: 'रोग पुस्तकालय',
      assistant: 'सहायक',
      about: 'परिचय',
      offline: 'ऑफ़लाइन डेटासेट',
      database: 'डेटाबेस',
      demo: 'डेमो मोड',
      language: 'भाषा'
    },
    disclaimer: {
      title: 'शैक्षिक जानकारी, रोग निदान नहीं',
      body: 'AgriLens चयनित फसल लक्षणों के आधार पर शैक्षिक कृषि जानकारी प्रदान करता है। इसके परिणाम अंतिम रोग निदान नहीं हैं। फसल के लक्षणों के कई कारण हो सकते हैं। कोई भी बड़ा फसल-प्रबंधन निर्णय लेने से पहले योग्य कृषि विशेषज्ञ या स्थानीय कृषि विस्तार सेवा से सलाह लें।'
    },
    tts: {
      listen: 'गाइड सुनें',
      stop: 'पढ़ना रोकें',
      unsupported: 'इस ब्राउज़र में ऑडियो पठन उपलब्ध नहीं है'
    },
    saved: {
      eyebrow: 'आपकी गतिविधि',
      heading: 'सहेजी गई गाइड और हाल ही में देखा गया',
      savedTitle: 'सहेजी गई रोग गाइड',
      recentCropsTitle: 'हाल ही में देखी गई फसलें',
      recentDiseasesTitle: 'हाल ही में देखे गए रोग',
      saveGuide: 'गाइड सहेजें',
      savedGuide: 'सहेजा गया',
      emptySaved: 'अभी तक कोई गाइड सहेजी नहीं गई है। किसी भी रोग पृष्ठ पर जाकर "गाइड सहेजें" चुनें।',
      clearRecent: 'इतिहास साफ़ करें',
      openGuide: 'गाइड खोलें'
    },
    home: {
      heroTitle: 'अपनी फसलों को समझें। सही निर्णय लें।',
      heroBody: 'AgriLens के साथ फसल के लक्षण देखें, संभावित पौधों के रोगों के बारे में जानें और व्यावहारिक रोकथाम मार्गदर्शन प्राप्त करें।',
      exploreCrops: 'फसलें देखें',
      checkSymptoms: 'लक्षण जांचें',
      exampleEyebrow: 'डेटासेट से उदाहरण',
      exampleTitle: 'धान · भूरे धब्बे और मुरझाना',
      exampleNote: 'यह पूर्वावलोकन लक्षण जांचकर्ता के समान मिलान का उपयोग करता है। यह प्रलेखित लक्षणों के साथ ओवरलैप है, खेत का निदान नहीं।',
      openComparison: 'यह तुलना खोलें',
      cropsEyebrow: 'फसलें',
      cropsHeading: 'अपनी फसल से शुरुआत करें',
      viewAll: 'सभी देखें',
      howEyebrow: 'AgriLens कैसे काम करता है',
      howHeading: 'तीन सरल चरण, पूरी पारदर्शिता',
      step1Title: 'फसल चुनें',
      step1Copy: 'धान, गेहूं, टमाटर, कपास या मिर्च से शुरुआत करें।',
      step2Title: 'लक्षण चुनें',
      step2Copy: 'वे एक या अधिक संकेत चुनें जो आपको स्पष्ट दिखाई दे रहे हैं।',
      step3Title: 'स्रोत-आधारित नोट्स पढ़ें',
      step3Copy: 'AgriLens प्रलेखित मिलान, अन्य लक्षण और संदर्भ दिखाता है।',
      whyEyebrow: 'उपयोग क्यों करें',
      whyHeading: 'लक्षणों को समझने का स्पष्ट तरीका',
      benefit1Title: 'पारदर्शी मिलान',
      benefit1Copy: 'रिकॉर्ड इस आधार पर क्रमबद्ध होते हैं कि आपके चयनित लक्षणों में से कितने डेटासेट में दर्ज हैं। यह अनुपात कोई संभावना (probability) नहीं है।',
      benefit2Title: 'स्रोत हमेशा स्पष्ट',
      benefit2Copy: 'हर रोग पृष्ठ उस संस्थागत पृष्ठ से जुड़ता है जिससे जानकारी ली गई है।',
      benefit3Title: 'अधूरी जानकारी स्पष्ट',
      benefit3Copy: 'यदि पुस्तकालय में आपके लक्षण दर्ज नहीं हैं, तो AgriLens अनुमान लगाने के बजाय स्पष्ट बताता है।',
      benefit4Title: 'सीखने के लिए निर्मित',
      benefit4Copy: 'यह प्रक्रिया किसानों को लक्षणों की तुलना करने और छात्रों को यह समझने में मदद करती है कि एक लक्षण निदान क्यों नहीं है।'
    },
    crops: {
      eyebrow: 'फसल एक्सप्लोरर',
      heading: 'एक फसल चुनें',
      subtitle: 'प्रत्येक फसल का विवरण, डेटासेट में शामिल लक्षण और उनसे जुड़े प्रलेखित रोग देखें।',
      searchPlaceholder: 'धान, गेहूं, टमाटर खोजें...',
      allSymptoms: 'सभी लक्षण',
      filterBySymptom: 'प्रलेखित लक्षण के अनुसार फ़िल्टर करें',
      emptyTitle: 'इस खोज से कोई फसल नहीं मिली',
      emptyBody: 'धान, गेहूं, टमाटर, कपास या मिर्च जैसे फसल नाम खोजें।',
      openCrop: 'फसल देखें',
      explore: 'देखें',
      checkBtn: 'लक्षण जांचें',
      commonSymptoms: 'इस डेटासेट में सामान्य लक्षण',
      diseasesHeading: 'प्रलेखित रोग रिकॉर्ड',
      notFound: 'फसल नहीं मिली',
      backToCrops: 'फसलों पर वापस जाएं'
    },
    checker: {
      eyebrow: 'लक्षण जांचकर्ता',
      heading: 'आप क्या देख रहे हैं?',
      subtitle: 'एक फसल और एक या अधिक लक्षण चुनें। AgriLens आपके चयन की तुलना प्रलेखित रोग रिकॉर्ड से करेगा।',
      step1: '1. फसल',
      step2: '2. लक्षण',
      reviewHeading: '3. चयनित लक्षणों की समीक्षा करें',
      reviewEmpty: 'तुलना करने से पहले ऊपर से एक या अधिक लक्षण चुनें।',
      findBtn: 'संबंधित जानकारी खोजें',
      submitting: 'तुलना हो रही है...',
      selectAtLeastOne: 'कम से कम एक लक्षण चुनें',
      selectedCount: 'चयनित',
      clearSelection: 'लक्षण साफ़ करें',
      resetAll: 'सभी रीसेट करें',
      cropOverview: 'फसल विवरण पढ़ें'
    },
    results: {
      resultsEyebrow: 'परिणाम',
      heading: 'संभावित रोग जानकारी',
      changeSelection: 'चयन बदलें',
      unmatchedTitle: 'नीचे दिए गए मिलानों में प्रलेखित नहीं',
      unmatchedBody: 'इस फसल के लिए लौटाए गए रोग रिकॉर्ड में नहीं मिला।',
      holesNote: 'पत्तियों में छेद अक्सर कीटों के खाने से होते हैं। यह पुस्तकालय वर्तमान में छेद से पहचाने जाने वाले किसी रोग को दर्ज नहीं करता है।',
      noMatchTitle: 'पर्याप्त प्रासंगिक मिलान नहीं मिला',
      noMatchBody: 'इस फसल के लिए उपलब्ध जानकारी में आपके चयनित लक्षण दर्ज नहीं हैं। इसका मतलब यह नहीं कि फसल पूरी तरह स्वस्थ है। पोषक तत्व, पानी, कीट और अन्य रोग समान संकेत दे सकते हैं।',
      affectedCrop: 'प्रभावित फसल',
      documentedOverlap: 'चयनित लक्षण इस रिकॉर्ड में प्रलेखित हैं।',
      matchingSymptoms: 'मिलते लक्षण',
      otherSymptoms: 'अन्य प्रलेखित लक्षण',
      noneBeyond: 'आपके चयन के अलावा कोई नहीं।',
      viewDetails: 'विवरण देखें',
      loading: 'डेटासेट से लक्षणों की तुलना हो रही है...',
      errorTitle: 'जांच नहीं चल सकी',
      errorFallback: 'एक फसल और कम से कम एक लक्षण चुनें।',
      backToChecker: 'लक्षण जांचकर्ता पर वापस जाएं'
    },
    diseases: {
      eyebrow: 'रोग पुस्तकालय',
      heading: 'प्रलेखित रोग देखें',
      subtitle: 'नाम से खोजें या फसल के अनुसार फ़िल्टर करें। प्रत्येक कार्ड में स्रोत-आधारित विवरण, रोकथाम और संदर्भ हैं।',
      searchPlaceholder: 'ब्लास्ट, विल्ट, रस्ट खोजें...',
      allCrops: 'सभी फसलें',
      emptyTitle: 'कोई रोग नहीं मिला',
      emptyBody: 'खोज साफ़ करें या दूसरी फसल चुनें।',
      viewDetails: 'विवरण देखें',
      organismLabel: 'स्रोतों में उल्लिखित कारक जीव',
      reviewedLabel: 'उद्धृत स्रोतों के आधार पर समीक्षा तिथि',
      checkForCrop: 'इसके लिए लक्षण जांचें:',
      cropOverview: 'फसल विवरण',
      overview: 'विवरण',
      commonSymptoms: 'सामान्य लक्षण',
      causes: 'कारण या सहायक परिस्थितियाँ',
      prevention: 'सामान्य रोकथाम मार्गदर्शन',
      management: 'सामान्य प्रबंधन जानकारी',
      sources: 'स्रोत संदर्भ',
      notFound: 'रोग रिकॉर्ड नहीं मिला',
      backToLibrary: 'पुस्तकालय पर वापस जाएं'
    },
    assistant: {
      eyebrow: 'AI फसल सहायक',
      heading: 'रिकॉर्ड के बारे में पूछें',
      subtitle: 'सहायक शब्दों, प्रलेखित रोगों और सामान्य रोकथाम की व्याख्या करता है। यह निदान या कीटनाशक की मात्रा नहीं बताता।',
      fallbackNote: 'Gemini कॉन्फ़िगर नहीं है, इसलिए उत्तर स्थानीय डेटासेट तक सीमित हैं।',
      cropFocus: 'वैकल्पिक फसल चयन',
      anyCrop: 'पुस्तकालय की कोई भी फसल',
      emptyPrompt: 'किसी प्रलेखित फसल या रोग के बारे में प्रश्न पूछें।',
      placeholder: 'किसी प्रलेखित रोग या लक्षण के बारे में पूछें',
      send: 'भेजें',
      searching: 'डेटासेट में खोजा जा रहा है...',
      errorCheck: 'कृपया अपना प्रश्न जांचें और पुनः प्रयास करें।'
    },
    about: {
      eyebrow: 'AgriLens के बारे में',
      heading: 'फसल लक्षणों के लिए शैक्षिक जानकारी',
      whatTitle: 'AgriLens क्या करता है',
      whatBody: 'AgriLens किसानों और कृषि विद्यार्थियों को धान, गेहूं, टमाटर, कपास और मिर्च के सामान्य लक्षणों को समझने में मदद करता है। यह उन रोग रिकॉर्ड्स को दिखाता है जिनमें वे लक्षण दर्ज हैं, साथ ही रोकथाम नोट्स और स्रोत भी देता है।',
      whoTitle: 'यह किसके लिए है',
      whoBody: 'यह उन उत्पादकों के लिए है जो स्पष्ट शुरुआती जानकारी चाहते हैं, और उन छात्रों के लिए जो सीखना चाहते हैं कि खेत के लक्षण आपस में क्यों मिलते हैं। यह प्रयोगशाला या स्थानीय कृषि विस्तार अधिकारी का विकल्प नहीं है।',
      howTitle: 'लक्षण मिलान कैसे काम करता है',
      howBody: 'जांचकर्ता केवल आपकी चुनी हुई फसल के रोग रखता है। यह गिनता है कि आपके चयनित लक्षणों में से कितने प्रत्येक रोग में दर्ज हैं। उस संख्या को चयनित लक्षणों की कुल संख्या से विभाजित किया जाता है। "Relevant Symptom Match", "Partial Symptom Match" और "More Information Needed" जैसे लेबल केवल ओवरलैप बताते हैं, रोग होने की संभावना नहीं।',
      whyTitle: 'यह जानकारी शैक्षिक क्यों है',
      whyBody: 'एक ही पीली पत्ती वायरस, फफूंद, बैक्टीरिया, पोषण की कमी या पानी के तनाव से हो सकती है। एक चेकलिस्ट खेत, किस्म या मौसम को नहीं देख सकती। इसलिए AgriLens परिणाम को निदान नहीं कहता और कीटनाशक मात्रा मूल संस्थागत पृष्ठों पर छोड़ देता है।',
      sourcesTitle: 'विश्वसनीय कृषि संदर्भ',
      sourcesBody: 'AgriLens अपने शैक्षिक रिकॉर्ड और गाइड को मान्यता प्राप्त सार्वजनिक कृषि ज्ञान पोर्टल्स से सत्यापित करता है:'
    },
    notFound: {
      heading: 'यह पृष्ठ AgriLens में उपलब्ध नहीं है',
      cta: 'मुख्य पृष्ठ पर जाएं'
    },
    footer: {
      tagline: 'किसानों और शिक्षार्थियों के लिए शैक्षिक फसल-लक्षण जानकारी। AgriLens आपके चयन की तुलना स्रोत-आधारित डेटासेट से करता है। यह रोग का निदान नहीं करता।',
      explore: 'देखें',
      references: 'डेटासेट में उपयोग किए गए संदर्भ',
      copyright: 'AgriLens · शैक्षिक उपयोग · क्षेत्रीय निदान का विकल्प नहीं'
    }
  },
  mr: {
    nav: {
      crops: 'पिके',
      check: 'लक्षण तपासणी',
      library: 'रोग संग्रह',
      assistant: 'सहायक',
      about: 'माहिती',
      offline: 'ऑफलाइन डेटासेट',
      database: 'डेटाबेस',
      demo: 'डेमो मोड',
      language: 'भाषा'
    },
    disclaimer: {
      title: 'शैक्षणिक माहिती, रोग निदान नाही',
      body: 'AgriLens निवडलेल्या पिकाच्या लक्षणांवर आधारित शैक्षणिक कृषी माहिती देते. हे निकाल अंतिम रोग निदान नाहीत. पिकाच्या लक्षणांना अनेक कारणे असू शकतात. कोणताही मोठा पीक-व्यवस्थापन निर्णय घेण्यापूर्वी पात्र कृषी तज्ज्ञ किंवा स्थानिक कृषी विस्तार सेवेचा सल्ला घ्या.'
    },
    tts: {
      listen: 'मार्गदर्शिका ऐका',
      stop: 'वाचणे थांबवा',
      unsupported: 'या ब्राउझरमध्ये ऑडिओ वाचन उपलब्ध नाही'
    },
    saved: {
      eyebrow: 'तुमची कृती',
      heading: 'जतन केलेली मार्गदर्शक आणि अलीकडे पाहिलेले',
      savedTitle: 'जतन केलेल्या रोग मार्गदर्शिका',
      recentCropsTitle: 'अलीकडे पाहिलेली पिके',
      recentDiseasesTitle: 'अलीकडे पाहिलेले रोग',
      saveGuide: 'मार्गदर्शिका जतन करा',
      savedGuide: 'जतन केले',
      emptySaved: 'अद्याप कोणतीही मार्गदर्शिका जतन केलेली नाही. कोणत्याही रोगाच्या पानावर जाऊन "मार्गदर्शिका जतन करा" निवडा.',
      clearRecent: 'इतिहास साफ करा',
      openGuide: 'मार्गदर्शिका उघडा'
    },
    home: {
      heroTitle: 'तुमची पिके समजून घ्या. योग्य निर्णय घ्या.',
      heroBody: 'AgriLens सह पिकांची लक्षणे तपासा, संभाव्य वनस्पती रोगांबद्दल जाणून घ्या आणि व्यावहारिक प्रतिबंधात्मक मार्गदर्शन मिळवा.',
      exploreCrops: 'पिके पहा',
      checkSymptoms: 'लक्षणे तपासा',
      exampleEyebrow: 'डेटासेटमधील उदाहरण',
      exampleTitle: 'भात · तपकिरी ठिपके आणि कोमेजणे',
      exampleNote: 'हे पूर्वावलोकन लक्षण तपासणीसारखीच जुळवणी वापरते. हा नोंदवलेल्या लक्षणांशी असलेला सहसंबंध आहे, शेतातील निदान नाही.',
      openComparison: 'ही तुलना उघडा',
      cropsEyebrow: 'पिके',
      cropsHeading: 'तुमच्या पिकापासून सुरुवात करा',
      viewAll: 'सर्व पहा',
      howEyebrow: 'AgriLens कसे काम करते',
      howHeading: 'तीन सोप्या पायऱ्या, पूर्ण पारदर्शकता',
      step1Title: 'पीक निवडा',
      step1Copy: 'भात, गहू, टोमॅटो, कापूस किंवा मिरचीपासून सुरुवात करा.',
      step2Title: 'लक्षणे निवडा',
      step2Copy: 'तुम्हाला प्रत्यक्षात दिसणारी एक किंवा अधिक लक्षणे निवडा.',
      step3Title: 'स्रोत-आधारित नोंदी वाचा',
      step3Copy: 'AgriLens नोंदवलेली जुळवणी, इतर लक्षणे आणि संदर्भ दाखवते.',
      whyEyebrow: 'का वापरावे',
      whyHeading: 'लक्षणे समजून घेण्याची स्पष्ट पद्धत',
      benefit1Title: 'पारदर्शक जुळवणी',
      benefit1Copy: 'तुम्ही निवडलेल्या लक्षणांपैकी किती लक्षणे डेटासेटमध्ये आहेत त्यानुसार नोंदी क्रमवारीने लावल्या जातात. हा अपूर्णांक संभाव्यता (probability) नाही.',
      benefit2Title: 'स्रोत स्पष्ट राहतात',
      benefit2Copy: 'प्रत्येक रोगाचे पान त्या माहितीसाठी वापरलेल्या संस्थात्मक पानाशी जोडलेले असते.',
      benefit3Title: 'मर्यादा स्पष्ट राहतात',
      benefit3Copy: 'जर तुमच्या लक्षणांची नोंद संग्रहात नसेल, तर अंदाज लावण्याऐवजी AgriLens तसे स्पष्ट सांगते.',
      benefit4Title: 'शिकण्यासाठी उपयुक्त',
      benefit4Copy: 'ही प्रक्रिया शेतकऱ्यांना लक्षणांची तुलना करण्यास आणि विद्यार्थ्यांना एकच लक्षण निदान का नाही हे समजण्यास मदत करते.'
    },
    crops: {
      eyebrow: 'पीक एक्सप्लोरर',
      heading: 'एक पीक निवडा',
      subtitle: 'प्रत्येक पिकाची माहिती, डेटासेटमधील लक्षणे आणि नोंदवलेले रोग पहा.',
      searchPlaceholder: 'भात, गहू, टोमॅटो शोधा...',
      allSymptoms: 'सर्व लक्षणे',
      filterBySymptom: 'नोंदवलेल्या लक्षणानुसार फिल्टर करा',
      emptyTitle: 'या शोधाशी जुळणारे पीक नाही',
      emptyBody: 'भात, गहू, टोमॅटो, कापूस किंवा मिरची असे पीक नाव शोधा.',
      openCrop: 'पीक पहा',
      explore: 'पहा',
      checkBtn: 'लक्षणे तपासा',
      commonSymptoms: 'या डेटासेटमधील सामान्य लक्षणे',
      diseasesHeading: 'नोंदवलेले रोग',
      notFound: 'पीक सापडले नाही',
      backToCrops: 'पिकांकडे परत जा'
    },
    checker: {
      eyebrow: 'लक्षण तपासणी',
      heading: 'तुम्हाला काय दिसत आहे?',
      subtitle: 'एक पीक आणि एक किंवा अधिक लक्षणे निवडा. AgriLens तुमच्या निवडीची तुलना नोंदवलेल्या रोग नोंदींशी करेल.',
      step1: '१. पीक',
      step2: '२. लक्षणे',
      reviewHeading: '३. निवडलेल्या लक्षणांचा आढावा घ्या',
      reviewEmpty: 'तुलना करण्यापूर्वी वरून एक किंवा अधिक लक्षणे निवडा.',
      findBtn: 'संबंधित माहिती शोधा',
      submitting: 'तुलना होत आहे...',
      selectAtLeastOne: 'किमान एक लक्षण निवडा',
      selectedCount: 'निवडलेले',
      clearSelection: 'लक्षणे साफ करा',
      resetAll: 'सर्व रीसेट करा',
      cropOverview: 'पिकाचा आढावा वाचा'
    },
    results: {
      resultsEyebrow: 'निकाल',
      heading: 'संभाव्य रोग माहिती',
      changeSelection: 'निवड बदला',
      unmatchedTitle: 'खालील जुळवणीमध्ये नोंदलेले नाही',
      unmatchedBody: 'या पिकासाठी परत केलेल्या रोग नोंदींमध्ये आढळले नाही.',
      holesNote: 'पानांवरील छिद्रे बहुधा कीटकांच्या खाण्यामुळे होतात. या संग्रहात सध्या छिद्रांवरून ओळखला जाणारा कोणताही रोग नोंदवलेला नाही.',
      noMatchTitle: 'पुरेशी संबंधित जुळवणी आढळली नाही',
      noMatchBody: 'या पिकासाठी उपलब्ध माहितीत तुम्ही निवडलेली लक्षणे नोंदवलेली नाहीत. याचा अर्थ पीक पूर्णपणे निरोगी आहे असा नाही. अन्नद्रव्ये, पाणी, कीटक आणि इतर रोग समान लक्षणे दाखवू शकतात.',
      affectedCrop: 'प्रभावित पीक',
      documentedOverlap: 'निवडलेली लक्षणे या नोंदीमध्ये नोंदलेली आहेत.',
      matchingSymptoms: 'जुळणारी लक्षणे',
      otherSymptoms: 'इतर नोंदलेली लक्षणे',
      noneBeyond: 'तुमच्या निवडीपलीकडे काहीही नाही.',
      viewDetails: 'तपशील पहा',
      loading: 'डेटासेटशी लक्षणांची तुलना होत आहे...',
      errorTitle: 'तपासणी होऊ शकली नाही',
      errorFallback: 'एक पीक आणि किमान एक लक्षण निवडा.',
      backToChecker: 'लक्षण तपासणीकडे परत जा'
    },
    diseases: {
      eyebrow: 'रोग संग्रह',
      heading: 'नोंदवलेले रोग पहा',
      subtitle: 'नावाने शोधा किंवा पिकानुसार फिल्टर करा. प्रत्येक कार्डमध्ये स्रोतांवर आधारित माहिती, प्रतिबंध आणि संदर्भ आहेत.',
      searchPlaceholder: 'ब्लास्ट, विल्ट, रस्ट शोधा...',
      allCrops: 'सर्व पिके',
      emptyTitle: 'कोणताही रोग जुळला नाही',
      emptyBody: 'शोध साफ करा किंवा दुसरे पीक निवडा.',
      viewDetails: 'तपशील पहा',
      organismLabel: 'स्रोतांमध्ये नमूद केलेला कारक जीव',
      reviewedLabel: 'उद्धृत स्रोतांच्या आधारे तपासणी दिनांक',
      checkForCrop: 'यासाठी लक्षणे तपासा:',
      cropOverview: 'पिकाचा आढावा',
      overview: 'आढावा',
      commonSymptoms: 'सामान्य लक्षणे',
      causes: 'कारणे किंवा पूरक घटक',
      prevention: 'सामान्य प्रतिबंध मार्गदर्शन',
      management: 'सामान्य व्यवस्थापन माहिती',
      sources: 'स्रोत संदर्भ',
      notFound: 'रोगाची नोंद सापडली नाही',
      backToLibrary: 'संग्रहाकडे परत जा'
    },
    assistant: {
      eyebrow: 'AI पीक सहायक',
      heading: 'नोंदींबद्दल विचारा',
      subtitle: 'सहायक संज्ञा, नोंदवलेले रोग आणि सामान्य प्रतिबंध स्पष्ट करतो. तो निदान किंवा कीटकनाशकांचे प्रमाण देत नाही.',
      fallbackNote: 'Gemini कॉन्फिगर केलेले नाही, त्यामुळे उत्तरे स्थानिक डेटासेटपुरती मर्यादित आहेत.',
      cropFocus: 'पर्यायी पीक निवड',
      anyCrop: 'संग्रहातील कोणतेही पीक',
      emptyPrompt: 'नोंदवलेल्या पिकाबद्दल किंवा रोगाबद्दल प्रश्न विचारा.',
      placeholder: 'नोंदवलेल्या रोगाबद्दल किंवा लक्षणाबद्दल विचारा',
      send: 'पाठवा',
      searching: 'डेटासेट तपासत आहे...',
      errorCheck: 'कृपया तुमचा प्रश्न तपासा आणि पुन्हा प्रयत्न करा.'
    },
    about: {
      eyebrow: 'AgriLens बद्दल',
      heading: 'पिकांच्या लक्षणांसाठी शैक्षणिक माहिती',
      whatTitle: 'AgriLens काय करते',
      whatBody: 'AgriLens शेतकरी आणि कृषी विद्यार्थ्यांना भात, गहू, टोमॅटो, कापूस आणि मिरचीवरील सामान्य लक्षणे समजून घेण्यास मदत करते. ते ती लक्षणे नोंदवलेल्या रोगांची माहिती, प्रतिबंधात्मक नोंदी आणि स्रोत दाखवते.',
      whoTitle: 'हे कोणासाठी आहे',
      whoBody: 'हे अशा उत्पादकांसाठी आहे ज्यांना स्पष्ट सुरुवातीची माहिती हवी आहे, आणि अशा विद्यार्थ्यांसाठी आहे जे शेतातील लक्षणे एकसारखी का दिसतात हे शिकत आहेत. ही प्रयोगशाळा किंवा स्थानिक कृषी विस्तार अधिकाऱ्याला पर्याय नाही.',
      howTitle: 'लक्षण जुळवणी कशी काम करते',
      howBody: 'तपासणी यंत्रणा फक्त तुम्ही निवडलेल्या पिकाचे रोग ठेवते. प्रत्येक रोगामध्ये तुमच्या निवडलेल्या लक्षणांपैकी किती लक्षणे नोंदलेली आहेत हे मोजले जाते. ती संख्या निवडलेल्या लक्षणांच्या संख्येने भागली जाते. "Relevant Symptom Match", "Partial Symptom Match" आणि "More Information Needed" ही लेबले केवळ सहसंबंध दर्शवतात, रोग असण्याची शक्यता नाही.',
      whyTitle: 'ही माहिती शैक्षणिक का आहे',
      whyBody: 'एकच पिवळे पान विषाणू, बुरशी, जिवाणू, अन्नद्रव्यांची कमतरता किंवा पाण्याच्या ताणामुळे येऊ शकते. तपासणी यादी शेत, वाण किंवा हवामान पाहू शकत नाही. म्हणूनच AgriLens निकालाला निदान म्हणत नाही आणि कीटकनाशकांचे प्रमाण मूळ संस्थात्मक पानांवरच ठेवते.',
      sourcesTitle: 'विश्वसनीय कृषी संदर्भ',
      sourcesBody: 'AgriLens आपल्या शैक्षणिक नोंदी आणि मार्गदर्शिका मान्यताप्राप्त सार्वजनिक कृषी ज्ञान पोर्टल्सशी पडताळून पाहते:'
    },
    notFound: {
      heading: 'हे पान AgriLens मध्ये नाही',
      cta: 'मुख्य पानावर जा'
    },
    footer: {
      tagline: 'शेतकरी आणि विद्यार्थ्यांसाठी शैक्षणिक पीक-लक्षण माहिती. AgriLens तुमच्या निवडीची तुलना स्रोत-आधारित डेटासेटशी करते. हे रोग निदान करत नाही.',
      explore: 'पहा',
      references: 'डेटासेटमध्ये वापरलेले संदर्भ',
      copyright: 'AgriLens · शैक्षणिक वापर · शेतातील निदानाला पर्याय नाही'
    }
  }
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved && translations[saved] ? saved : 'en'
    } catch {
      return 'en'
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo(() => {
    const dict = translations[lang] || translations.en
    const ds = DATASET_TRANSLATIONS[lang]
    const t = (path) => {
      const parts = path.split('.')
      let cur = dict
      for (const part of parts) cur = cur?.[part]
      if (typeof cur === 'string') return cur
      let fallback = translations.en
      for (const part of parts) fallback = fallback?.[part]
      return typeof fallback === 'string' ? fallback : path
    }
    const localizeCrop = (crop) => {
      if (!crop || !ds?.crops?.[crop.id]) return crop
      return { ...crop, ...ds.crops[crop.id] }
    }
    const localizeSymptom = (symptom) => {
      if (!symptom || !ds?.symptoms?.[symptom.id]) return symptom
      return { ...symptom, ...ds.symptoms[symptom.id] }
    }
    const localizeDisease = (disease) => {
      if (!disease || !ds?.diseases?.[disease.id]) return disease
      const tr = ds.diseases[disease.id]
      return {
        ...disease,
        name: tr.name || disease.name,
        description: tr.description || disease.description,
        prevention: tr.prevention || disease.prevention
      }
    }
    const localizeRelevance = (relevance) => {
      if (!relevance || !ds?.relevance?.[relevance.key]) return relevance
      return { ...relevance, ...ds.relevance[relevance.key] }
    }
    const localizeFormula = (formula) => ds?.formula || formula
    const tagline = ds?.tagline || 'See the Signs. Understand Your Crops.'
    const assistantPrompts = ds?.assistantPrompts || [
      'What does rice blast look like?',
      'Why can yellow leaves on tomato have more than one cause?',
      'What is the difference between a partial symptom match and a diagnosis?'
    ]
    return {
      lang,
      setLang,
      t,
      localizeCrop,
      localizeSymptom,
      localizeDisease,
      localizeRelevance,
      localizeFormula,
      tagline,
      assistantPrompts
    }
  }, [lang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider')
  return context
}
