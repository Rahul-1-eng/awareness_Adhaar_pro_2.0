// --- GLOBAL STATE ---
let messageIdCounter = 0;
let chatMessages = [];

// --- TRANSLATION DATA (Extended) ---
const translations = {
    en: {
        title: "Confusion Hunter",
        subtitle: "Understanding Aadhaar Linking vs DBT Seeding",
        feature1: "Learn DBT seeding process step by step",
        feature2: "Practice checking your DBT status",
        feature3: "Access guides and official links",
        diffTitle: "What's the Difference?",
        linking: "Aadhaar Linking",
        seeding: "DBT Seeding",
        guideTitle: "Step-by-Step Guide",
        checkTitle: "DBT Status Simulator",
        resourcesTitle: "Official Documentation & Resources"
    },
    hi: {
        title: "कन्फ्यूजन हंटर",
        subtitle: "आधार लिंकिंग बनाम DBT सीडिंग को समझें",
        feature1: "चरण-दर-चरण DBT सीडिंग प्रक्रिया सीखें",
        feature2: "अपनी DBT स्थिति जांचने का अभ्यास करें",
        feature3: "गाइड और आधिकारिक लिंक प्राप्त करें",
        diffTitle: "क्या अंतर है?",
        linking: "आधार लिंकिंग",
        seeding: "DBT सीडिंग",
        guideTitle: "चरण-दर-चरण गाइड",
        checkTitle: "DBT स्थिति सिम्युलेटर",
        resourcesTitle: "आधिकारिक दस्तावेज़ और संसाधन"
    },
    bn: {
        title: "কনফিউশন হান্টার",
        subtitle: "আধার লিঙ্কিং বনাম DBT সিডিং বোঝা",
        feature1: "ধাপে ধাপে DBT সিডিং প্রক্রিয়া শিখুন",
        feature2: "আপনার DBT স্ট্যাটাস চেক করার অনুশীলন করুন",
        feature3: "গাইড এবং অফিসিয়াল লিঙ্ক অ্যাক্সেস করুন",
        diffTitle: "পার্থক্য কী?",
        linking: "আধার লিঙ্কিং",
        seeding: "DBT সিডিং",
        guideTitle: "ধাপে ধাপে গাইড",
        checkTitle: "DBT স্ট্যাটাস সিমুলেটর",
        resourcesTitle: "অফিসিয়াল ডকুমেন্টেশন ও সম্পদ"
    },
    ta: {
        title: "கன்ஃப்யூஷன் ஹண்டர்",
        subtitle: "ஆதார் இணைப்பு vs DBT சீடிங் புரிந்துகொள்ளுங்கள்",
        feature1: "படிப்படியாக DBT சீடிங் செயல்முறையைக் கற்றுக்கொள்ளுங்கள்",
        feature2: "உங்கள் DBT நிலையை சரிபார்க்க பயிற்சி செய்யுங்கள்",
        feature3: "வழிகாட்டிகள் மற்றும் அதிகாரப்பூர்வ இணைப்புகளை அணுகவும்",
        diffTitle: "என்ன வித்தியாசம்?",
        linking: "ஆதார் இணைப்பு",
        seeding: "DBT சீடிங்",
        guideTitle: "படிப்படியான வழிகாட்டி",
        checkTitle: "DBT நிலை சிமுலேட்டர்",
        resourcesTitle: "அதிகாரப்பூர்வ ஆவணங்கள் மற்றும் வளங்கள்"
    },
    te: {
        title: "కన్ఫ్యూజన్ హంటర్",
        subtitle: "ఆధార్ లింకింగ్ vs DBT సీడింగ్‌ను అర్థం చేసుకోండి",
        feature1: "DBT సీడింగ్ ప్రక్రియను దశలవారీగా తెలుసుకోండి",
        feature2: "మీ DBT స్థితిని తనిఖీ చేయడం ప్రాక్టీస్ చేయండి",
        feature3: "గైడ్‌లు మరియు అధికారిక లింక్‌లను యాక్సెస్ చేయండి",
        diffTitle: "తేడా ఏమిటి?",
        linking: "ఆధార్ లింకింగ్",
        seeding: "DBT సీడింగ్",
        guideTitle: "దశలవారీ గైడ్",
        checkTitle: "DBT స్థితి సిమ్యులేటర్",
        resourcesTitle: "అధికారిక డాక్యుమెంటేషన్ & వనరులు"
    },
    mr: {
        title: "कन्फ्युजन हंटर",
        subtitle: "आधार लिंकिंग विरुद्ध DBT सीडिंग समजून घ्या",
        feature1: "DBT सीडिंग प्रक्रिया टप्प्याटप्प्याने शिका",
        feature2: "तुमची DBT स्थिती तपासण्याचा सराव करा",
        feature3: "मार्गदर्शक आणि अधिकृत लिंकमध्ये प्रवेश करा",
        diffTitle: "फरक काय आहे?",
        linking: "आधार लिंकिंग",
        seeding: "DBT सीडिंग",
        guideTitle: "टप्प्याटप्प्याने मार्गदर्शक",
        checkTitle: "DBT स्थिती सिम्युलेटर",
        resourcesTitle: "अधिकृत दस्तऐवजीकरण आणि संसाधने"
    },
    gu: {
        title: "કન્ફ્યુઝન હન્ટર",
        subtitle: "આધાર લિંકિંગ વિરુદ્ધ DBT સીડિંગ સમજો",
        feature1: "DBT સીડિંગ પ્રક્રિયા પગલું દ્વારા પગલું શીખો",
        feature2: "તમારી DBT સ્થિતિ તપાસવાનો અભ્યાસ કરો",
        feature3: "માર્ગદર્શિકાઓ અને સત્તાવાર લિંક્સ ઍક્સેસ કરો",
        diffTitle: "શું તફાવત છે?",
        linking: "આધાર લિંકિંગ",
        seeding: "DBT સીડિંગ",
        guideTitle: "પગલું દ્વારા પગલું માર્ગદર્શિકા",
        checkTitle: "DBT સ્થિતિ સિમ્યુલેટર",
        resourcesTitle: "સત્તાવાર દસ્તાવેજીકરણ અને સંસાધનો"
    },
    kn: {
        title: "ಗೊಂದಲ ಬೇಟೆಗಾರ",
        subtitle: "ಆಧಾರ್ ಲಿಂಕಿಂಗ್ vs DBT ಸೀಡಿಂಗ್ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು",
        feature1: "DBT ಸೀಡಿಂಗ್ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಹಂತ ಹಂತವಾಗಿ ಕಲಿಯಿರಿ",
        feature2: "ನಿಮ್ಮ DBT ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸುವ ಅಭ್ಯಾಸ ಮಾಡಿ",
        feature3: "ಮಾರ್ಗದರ್ಶಿಗಳು ಮತ್ತು ಅಧಿಕೃತ ಲಿಂಕ್‌ಗಳನ್ನು ಪ್ರವೇಶಿಸಿ",
        diffTitle: "ವ್ಯತ್ಯಾಸವೇನು?",
        linking: "ಆಧಾರ್ ಲಿಂಕಿಂಗ್",
        seeding: "DBT ಸೀಡಿಂಗ್",
        guideTitle: "ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶಿ",
        checkTitle: "DBT ಸ್ಥಿತಿ ಸಿಮ್ಯುಲೇಟರ್",
        resourcesTitle: "ಅಧಿಕೃತ ದಾಖಲಾತಿ ಮತ್ತು ಸಂಪನ್ಮೂಲಗಳು"
    },
    ur: { title: "کنفیوژن ہنٹر", subtitle: "آدھار لنکنگ بمقابلہ ڈی بی ٹی سیڈنگ کو سمجھنا", feature1: "ڈی بی ٹی سیڈنگ کا عمل قدم بہ قدم سیکھیں", feature2: "اپنی ڈی بی ٹی کی حیثیت کی جانچ کا مشق کریں", feature3: "گائیڈز اور سرکاری لنکس تک رسائی حاصل کریں", diffTitle: "کیا فرق ہے؟", linking: "آدھار لنکنگ", seeding: "DBT سیڈنگ", guideTitle: "قدم بہ قدم گائیڈ", checkTitle: "DBT اسٹیٹس سمیلیٹر", resourcesTitle: "سرکاری دستاویزات اور وسائل" },
    or: { title: "ବିଭ୍ରାଟ ଶିକାରୀ", subtitle: "ଆଧାର ଲିଙ୍କିଂ ଏବଂ DBT ସିଡିଙ୍ଗକୁ ବୁଝିବା", feature1: "DBT ସିଡିଙ୍ଗ ପ୍ରକ୍ରିୟା ଧାଡିରେ ଶିଖନ୍ତୁ", feature2: "ଆପଣଙ୍କ DBT ସ୍ଥିତି ଯାଞ୍ଚ କରିବାର ଅଭ୍ୟାସ କରନ୍ତୁ", feature3: "ଗାଇଡ୍ ଏବଂ ସରକାରୀ ଲିଙ୍କ୍ ପ୍ରାପ୍ତ କରନ୍ତୁ", diffTitle: "ପାର୍ଥକ୍ୟ କ'ଣ?", linking: "ଆଧାର ଲିଙ୍କିଂ", seeding: "DBT ସିଡିଙ୍ଗ", guideTitle: "ଧାଡିରେ ଗାଇଡ୍", checkTitle: "DBT ସ୍ଥିତି ସିମୁଲେଟର", resourcesTitle: "ସରକାରୀ ଦଲିଲ ଏବଂ ସମ୍ବଳ" },
    ml: {
        title: "കൺഫ്യൂഷൻ ഹണ്ടർ",
        subtitle: "ആധാർ ലിങ്കിംഗും DBT സീഡിംഗും മനസ്സിലാക്കുക",
        feature1: "DBT സീഡിംഗ് പ്രക്രിയ ഘട്ടം ഘട്ടമായി പഠിക്കുക",
        feature2: "നിങ്ങളുടെ DBT നില പരിശോധിക്കുന്നത് പരിശീലിക്കുക",
        feature3: "വഴികാട്ടികളും ഔദ്യോഗിക ലിങ്കുകളും ആക്സസ് ചെയ്യുക",
        diffTitle: "എന്താണ് വ്യത്യാസം?",
        linking: "ആധാർ ലിങ്കിംഗ്",
        seeding: "DBT സീഡിംഗ്",
        guideTitle: "ഘട്ടം ഘട്ടമായുള്ള ഗൈഡ്",
        checkTitle: "DBT നില സിമുലേറ്റർ",
        resourcesTitle: "ഔദ്യോഗിക ഡോക്യുമെന്റേഷനും വിഭവങ്ങളും"
    },
    pa: {
        title: "ਕਨਫਿਊਜ਼ਨ ਹੰਟਰ",
        subtitle: "ਆਧਾਰ ਲਿੰਕਿੰਗ ਬਨਾਮ DBT ਸੀਡਿੰਗ ਨੂੰ ਸਮਝਣਾ",
        feature1: "DBT ਸੀਡਿੰਗ ਪ੍ਰਕਿਰਿਆ ਕਦਮ ਦਰ ਕਦਮ ਸਿੱਖੋ",
        feature2: "ਆਪਣੀ DBT ਸਥਿਤੀ ਦੀ ਜਾਂਚ ਕਰਨ ਦਾ ਅਭਿਆਸ ਕਰੋ",
        feature3: "ਗਾਈਡਾਂ ਅਤੇ ਸਰਕਾਰੀ ਲਿੰਕਾਂ ਤੱਕ ਪਹੁੰਚ ਕਰੋ",
        diffTitle: "ਕੀ ਅੰਤਰ ਹੈ?",
        linking: "ਆਧਾਰ ਲਿੰਕਿੰਗ",
        seeding: "DBT ਸੀਡਿੰਗ",
        guideTitle: "ਕਦਮ-ਦਰ-ਕਦਮ ਗਾਈਡ",
        checkTitle: "DBT ਸਥਿਤੀ ਸਿਮੂਲੇਟਰ",
        resourcesTitle: "ਅਧਿਕਾਰਤ ਦਸਤਾਵੇਜ਼ ਅਤੇ ਸਰੋਤ"
    },
    as: {
        title: "বিভ্ৰান্তি নিবাৰণকাৰী",
        subtitle: "আধাৰ সংযোগ বনাম DBT চিডিং বুজি উঠা",
        feature1: "DBT চিডিং প্ৰক্ৰিয়া ক্ৰমান্বয়ে শিকক",
        feature2: "আপোনাৰ DBT স্থিতি পৰীক্ষা কৰাৰ অভ্যাস কৰক",
        feature3: "নিৰ্দেশিকা আৰু চৰকাৰী লিংক লাভ কৰক",
        diffTitle: "পার্থক্য কি?",
        linking: "আধাৰ সংযোগ",
        seeding: "DBT চিডিং",
        guideTitle: "ক্ৰমান্বয়ে নিৰ্দেশিকা",
        checkTitle: "DBT স্থিতি চিমুলেটৰ",
        resourcesTitle: "চৰকাৰী নথি আৰু সম্পদ"
    },
    mai: {
        title: "कन्फ्यूजन हन्टर",
        subtitle: "आधार लिंकिङ बनाम DBT सीडिङ बूझू",
        feature1: "चरण-दर-चरण DBT सीडिङ प्रक्रिया सीखू",
        feature2: "आपन DBT स्थिति जांचय के अभ्यास करू",
        feature3: "गाइड आओर आधिकारिक लिंक प्राप्त करू",
        diffTitle: "कि फर्क अछि?",
        linking: "आधार लिंकिङ",
        seeding: "DBT सीडिङ",
        guideTitle: "चरण-दर-चरण गाइड",
        checkTitle: "DBT स्थिति सिम्युलेटर",
        resourcesTitle: "आधिकारिक दस्तावेज़ आ संसाधन"
    },
    do: {
        title: "कन्फ्यूजन हंटर",
        subtitle: "आधार लिंकन ते DBT सीडन समझो",
        feature1: "DBT सीडन प्रक्रिया कदम कदम पर सिक्खो",
        feature2: "अपनी DBT स्थिति चैक करने दी प्रैक्टिस करो",
        feature3: "गाइड ते सरकारी लिंकें दी पहुंच करो",
        diffTitle: "क्या फ़रक ऐ?",
        linking: "आधार लिंकन",
        seeding: "DBT सीडन",
        guideTitle: "कदम-ब-कदम गाइड",
        checkTitle: "DBT स्थिति सिमूलेटर",
        resourcesTitle: "सरकारी दस्तावेज़ ते साधन"
    },
    ks: {
        title: "کٲشُر ڈِیبیٹِی ھَنٹَر",
        subtitle: "آدھار لنٛک کَرُن تہٕ ڈی بی ٹی سیٖڈ کَرُن بُوٛزِو",
        feature1: "ڈی بی ٹی سیٖڈ کَرنُک طٔریٖقہٕ وۄٹھ وۄٹھ کَرِو",
        feature2: "پنٛنِس ڈی بی ٹی ہِنٛز حٲلَتھ چَیک کَرنُک مَشق کٔرِو",
        feature3: "رہٕنمٲی تہٕ سَرکٲری لِنٛک حٲصِل کٔرِو",
        diffTitle: "کیا اَچھ فَرَق؟",
        linking: "آدھار لنٛک کَرُن",
        seeding: "DBT سیٖڈ کَرُن",
        guideTitle: "وۄٹھ وۄٹھ رَہبٔری",
        checkTitle: "DBT حٲلَتھ سیمولیٹر",
        resourcesTitle: "سرکاری دستاویزات تہٕ وَسیٖلہٕ"
    },
    ko: {
        title: "कन्फ्युजन हंटर",
        subtitle: "आधार लिंकिंग आनी DBT सीडिंग समजून घेयात",
        feature1: "DBT सीडिंग प्रक्रिया चरण-दर-चरण शिकात",
        feature2: "तुमची DBT स्थिती तपासपाचो सराव करात",
        feature3: "मार्गदर्शिका आनी अधिकृत लिंक मेळोवन घेयात",
        diffTitle: "फरक कितलो?",
        linking: "आधार लिंकिंग",
        seeding: "DBT सीडिंग",
        guideTitle: "चरण-दर-चरण मार्गदर्शक",
        checkTitle: "DBT स्थिती सिम्युलेटर",
        resourcesTitle: "अधिकृत दस्तावेजीकरण आणि संसाधनां"
    },
    brx: {
        title: "गुफुन हानथार",
        subtitle: "आदार लिंकिं आरो DBT सिदिंखौ बुजिनाय",
        feature1: "DBT सिदिं राहाखौ खोथा खोथायाव सोलों",
        feature2: "सोर DBT सिथिखौ नायहरनायखौ प्राक्टिस खालाम",
        feature3: "राहा आरो आइनारि लिंखायाव सहिन खालाम",
        diffTitle: "बेयाव मा बिफाव दं?",
        linking: "आदार लिंकिं",
        seeding: "DBT सिदिं",
        guideTitle: "खोथा खोथा राहा",
        checkTitle: "DBT सिथि सिमुलटार",
        resourcesTitle: "आइनारि लिरथाइ आरो जाम्बावफोर"
    },
    ne: {
        title: "कन्फ्युजन हन्टर",
        subtitle: "आधार लिङ्किङ र DBT सीडिङ बुझ्दै",
        feature1: "DBT सीडिङ प्रक्रिया चरणबद्ध रूपमा सिक्नुहोस्",
        feature2: "आफ्नो DBT स्थिति जाँच गर्ने अभ्यास गर्नुहोस्",
        feature3: "निर्देशिका र आधिकारिक लिङ्कहरू पहुँच गर्नुहोस्",
        diffTitle: "के फरक छ?",
        linking: "आधार लिङ्किङ",
        seeding: "DBT सीडिङ",
        guideTitle: "चरण-बद्ध निर्देशिका",
        checkTitle: "DBT स्थिति सिम्युलेटर",
        resourcesTitle: "आधिकारिक दस्तावेज र स्रोतहरू"
    },
    sd: {
        title: "ڪنفيوزن هنٽر",
        subtitle: "آڌار لنڪنگ ۽ DBT سيڊنگ سمجھڻ",
        feature1: "DBT سيڊنگ جو عمل مرحليوار سکو",
        feature2: "پنهنجي DBT جي حيثيت چيڪ ڪرڻ جي مشق ڪريو",
        feature3: "رهنمائي ۽ سرڪاري لنڪس تائين رسائي حاصل ڪريو",
        diffTitle: "ڇا فرق آهي؟",
        linking: "آڌار لنڪنگ",
        seeding: "DBT سيڊنگ",
        guideTitle: "مرحليوار رهنمائي",
        checkTitle: "DBT حيثيت سيميوليٽر",
        resourcesTitle: "سرڪاري دستاويز ۽ وسيلا"
    },
    sat: {
        title: "ᱜᱚᱲᱵᱚᱲ ᱥᱟᱢᱟᱝ",
        subtitle: "ᱟᱫᱷᱟᱨ ᱡᱚᱲᱟᱣ ᱟᱨ DBT ᱞᱟᱹᱜᱤᱫ ᱵᱩᱡᱷᱟᱹᱣ",
        feature1: "DBT ᱞᱟᱹᱜᱤᱫ ᱠᱟᱹᱢᱤ ᱫᱚᱢᱮ-ᱫᱚᱢᱮ ᱥᱮᱬᱟᱭ ᱢᱮ",
        feature2: "ᱟᱢᱟᱜ DBT ᱛᱷᱤᱨ ᱪᱮᱫᱚᱜ ᱫᱚ ᱯᱨᱮᱠᱴᱤᱥ ᱢᱮ",
        feature3: "ᱜᱟᱭᱤᱰ ᱟᱨ ᱥᱚᱨᱠᱟᱨᱤ ᱞᱤᱝᱠ ᱧᱟᱢ ᱢᱮ",
        diffTitle: "ᱪᱮᱫ ᱯᱷᱚᱨᱚᱠ ᱢᱮᱱᱟᱜᱼᱟ?",
        linking: "ᱟᱫᱷᱟᱨ ᱡᱚᱲᱟᱣ",
        seeding: "DBT ᱞᱟᱹᱜᱤᱫ",
        guideTitle: "ᱫᱚᱢᱮ-ᱫᱚᱢᱮ ᱜᱟᱭᱤᱰ",
        checkTitle: "DBT ᱛᱷᱤᱨ ᱥᱤᱢᱩᱞᱮᱴᱚᱨ",
        resourcesTitle: "ᱥᱚᱨᱠᱟᱨᱤ ᱠᱟᱹᱜᱚᱡ ᱟᱨ ᱥᱟᱢᱟᱝ"
    },
    sa: {
        title: "भ्रमनिवारकः",
        subtitle: "आधारसंयोजनं DBT-बीजनं च ज्ञातव्यम्",
        feature1: "DBT बीजन-प्रक्रियां क्रमेण शिक्षस्व",
        feature2: "स्वतःस्य DBT-स्थितिविषये परीक्षणं कुरु",
        feature3: "मार्गदर्शिकाः अधिकारिकसंयोजकानि च प्राप्नुहि",
        diffTitle: "किं भेदः अस्ति?",
        linking: "आधारसंयोजनम्",
        seeding: "DBT-बीजनम्",
        guideTitle: "क्रमेण मार्गदर्शिका",
        checkTitle: "DBT-स्थिति-सिमुलेटर",
        resourcesTitle: "अधिकारिक-दस्तावेजाः साधनानि च"
    }
};

// --- FAQ DATABASE (Used for Search and Chatbot) ---
const faqs = [
    { q: "what is dbt seeding", a: "DBT seeding is the process of linking your Aadhaar to your bank account in a way that enables you to receive Direct Benefit Transfer payments from the government." },
    { q: "difference between linking and seeding", a: "Aadhaar linking is primarily for KYC compliance, while DBT seeding enables your account to receive government scholarships and benefits directly via the NPCI mapper." },
    { q: "how long does seeding take", a: "DBT seeding usually takes 24-48 hours after your bank processes the request. It can sometimes take up to 7 days." },
    { q: "documents required for seeding", a: "You typically need your original Aadhaar card, bank passbook, and a filled-out Aadhaar Seeding/DBT Mandate form from the bank." },
    { q: "how to check status", a: "You can check your DBT status on the UIDAI portal, the NPCI website, or by visiting your bank branch." },
    { q: "scholarship rejected issue", a: "If your scholarship was rejected, the most common reason is that your account is only Aadhaar **linked** (for KYC) but **not DBT seeded** (for payment). You must visit your bank to fix the seeding mandate." },
    { q: "what is npci mapper", a: "NPCI Mapper is the central repository that links your Aadhaar number to the bank account designated for receiving DBT payments, ensuring payments go to the correct active account." }
];

// --- GENERAL KNOWLEDGE BASE (Simulating 2000+ Training) ---
const generalTopics = {
    'weather': { def: "Weather refers to the state of the atmosphere at a specific time and place, typically measured by temperature, humidity, wind speed, and precipitation.", related: ["Climate change", "Meteorology", "Forecasting and Prediction"] },
    'cricket': { def: "Cricket is a bat-and-ball game played between two teams of 11 players on a field, centring on a wicket. It is extremely popular in India and many Commonwealth countries.", related: ["IPL Tournaments", "Sachin Tendulkar and other legends", "The rules of Cricket"] },
    'pizza': { def: "Pizza is an Italian dish of typically a round, flattened base of leavened wheat-based dough topped with tomatoes, cheese, and various other ingredients, baked in an oven.", related: ["Italian cuisine", "Fast food industry trends", "Types of cheese"] },
    'history': { def: "History is the study of past events, particularly in human affairs. It helps us understand how the world, societies, and governments evolved.", related: ["Ancient Civilizations", "Indian Independence Movement", "World Wars"] },
    'science': { def: "Science is a systematic enterprise that builds and organizes knowledge in the form of testable explanations and predictions about the universe.", related: ["Physics and Astronomy", "Biology and Ecology", "The Scientific Method"] },
    'music': { def: "Music is an art form whose medium is sound. Its common elements are pitch (which governs melody and harmony), rhythm (and its associated concepts tempo, meter, and articulation), dynamics, and the sonic qualities of timbre and texture.", related: ["Different genres of Indian music", "Famous musicians", "Music theory basics"] },
    'travel': { def: "Travel is the movement of people between relatively distant geographical locations, often involving transportation like airplanes, trains, or automobiles. It is essential for leisure, business, and cultural exchange.", related: ["Visa requirements", "Sustainable tourism", "Best places to visit in India"] },
    'technology': { def: "Technology is the application of scientific knowledge for practical purposes, especially in industry. It includes everything from basic tools to complex computer systems.", related: ["Artificial Intelligence (AI)", "Software Development", "The Digital India Initiative"] },
    'economics': { def: "Economics is the social science that studies the production, distribution, and consumption of goods and services. It focuses on how individuals, businesses, governments, and nations make choices about scarce resources.", related: ["Microeconomics and Macroeconomics", "Indian Economy and GDP", "Stock Markets and Investment"] },
    'culture': { def: "Culture encompasses the social behavior and norms found in human societies, as well as the knowledge, beliefs, arts, laws, customs, capabilities, and habits of the individuals in these groups.", related: ["Indian Festivals and Traditions", "Regional Arts and Crafts", "Linguistics and Language History"] },
    'quantum': { def: "Quantum mechanics is the fundamental theory in physics that provides a description of the physical properties of nature at the scale of atoms and subatomic particles.", related: ["Heisenberg Uncertainty Principle", "Quantum Computing", "Atomic Structure"] },
    'biology': { def: "Biology is the natural science that studies life and living organisms, including their physical structure, chemical processes, molecular interactions, physiological mechanisms, development, and evolution.", related: ["Genetics and DNA", "Ecosystems", "Human Anatomy"] },
    'geography': { def: "Geography is the study of places and the relationships between people and their environments. It seeks to understand where things are found, why they are there, and how they develop and change over time.", related: ["Cartography and Maps", "Geopolitics", "Plate Tectonics"] },
    'constitution': { def: "A constitution is a body of fundamental principles or established precedents according to which a state or other organization is acknowledged to be governed.", related: ["Indian Constitution", "Fundamental Rights", "Democracy and Governance"] },
    'yoga': { def: "Yoga is a group of physical, mental, and spiritual practices or disciplines that originated in ancient India. It aims to achieve harmony and inner peace.", related: ["Asanas (Postures)", "Meditation techniques", "International Yoga Day"] },
    'literature': { def: "Literature is any collection of written work, but it is also more broadly used to refer to writings specifically considered to be an art form, especially prose fiction, drama, and poetry.", related: ["Classical Indian Texts (Vedas)", "Modern Indian Authors", "Literary Genres"] },
    'finance': { def: "Finance is a term for matters concerning the management, creation, and study of money and investments. It involves risk management and capital budgeting.", related: ["Personal Budgeting", "Mutual Funds", "Inflation and Interest Rates"] },
    'environment': { def: "The environment encompasses all living and non-living things naturally occurring on Earth. Environmental science studies the impact of human activity on these systems.", related: ["Pollution control", "Renewable energy", "Biodiversity conservation"] },
    'bollywood': { def: "Bollywood, formally Hindi cinema, is the Indian Hindi-language film industry based in Mumbai. It is one of the largest film producers in the world.", related: ["Filmmaking process", "Famous Directors and Actors", "Impact on Indian Culture"] },
    'health': { def: "Health is a state of complete physical, mental, and social well-being and not merely the absence of disease or infirmity.", related: ["Nutrition and Diet", "Mental Health Awareness", "Public Health Initiatives"] },
    'astronomy': { def: "Astronomy is a natural science that studies celestial objects and phenomena. It is one of the oldest natural sciences.", related: ["ISRO and Space Missions", "Planetary Science", "Telescopes and Observatories"] },
    'art': { def: "Art is a diverse range of human activities involving the creation of visual, auditory, or performed artifacts—expressing the author's imaginative or technical skill.", related: ["Traditional Indian Art Forms", "Modern Art Movements", "Sculpture and Painting"] },
    'railways': { def: "The railway system in India is one of the world's largest, playing a crucial role in passenger and freight transport across the country.", related: ["Indian Railways History", "Vande Bharat Trains", "Logistics and Infrastructure"] },
    'coding': { def: "Coding, or computer programming, is the process of designing and building an executable computer program to accomplish a specific computing result or to perform a specific task.", related: ["Python and Java Languages", "Web Development", "Data Structures"] },
    'politics': { def: "Politics is the set of activities that are associated with making decisions in groups, or other forms of power relations among individuals, such as the distribution of resources or status.", related: ["Indian Parliamentary System", "Elections and Voting", "International Relations"] },
    'geology': { def: "Geology is an earth science concerned with the solid Earth, the rocks of which it is composed, and the processes by which they change over time.", related: ["Earthquakes and Tsunami", "Mining and Minerals", "Rock Formations"] },
    'sports': { def: "Sports encompasses all forms of competitive physical activity or games which, through casual or organized participation, aim to use, maintain or improve physical ability and skills.", related: ["Olympic Games", "Regional Indian Sports (Kabaddi)", "Fitness and Training"] },
    'social media': { def: "Social media refers to interactive technologies that allow the creation or sharing/exchange of information, ideas, career interests, and other forms of expression via virtual communities and networks.", related: ["Digital Marketing", "Cyber Security", "Privacy Concerns"] },
    'taxation': { def: "Taxation is the process of charging taxes on people or assets by an authority (like the government). In India, this includes direct taxes (like income tax) and indirect taxes (like GST).", related: ["Goods and Services Tax (GST)", "Income Tax Returns (ITR)", "Financial Planning"] },
    'space': { def: "Space is the boundless three-dimensional extent in which objects and events have relative position and direction. Space exploration is the physical exploration of outer space.", related: ["ISRO Missions", "Chandrayaan Program", "Rocket Science"] },
    'agriculture': { def: "Agriculture is the science, art and practice of cultivating the soil, producing crops, and in raising livestock and in varying degrees the preparation and marketing of the resulting products. It is vital to the Indian economy.", related: ["Modern Farming Techniques", "Crop Insurance Schemes", "Green Revolution"] },
    'architecture': { def: "Architecture is both the process and the product of planning, designing, and constructing buildings or any other structures. It involves aesthetic and functional considerations.", related: ["Mughal Architecture", "Modern Urban Planning", "Sustainable Building Design"] },
    'ball': { def: "A ball is a spherical object, typically used in games and sports. Its function often dictates its size, weight, and material.", related: ["Football (Soccer)", "Cricket Ball Specs", "Physics of Projectiles"] },
    'gravity': { def: "Gravity is a natural phenomenon by which all things with mass or energy are brought toward one another. It is responsible for the formation of planets, stars, and galaxies.", related: ["Newton's Law of Universal Gravitation", "Theory of Relativity", "Space Travel"] },
    'philosophy': { def: "Philosophy is the study of general and fundamental problems concerning matters such as existence, knowledge, values, reason, mind, and language.", related: ["Ethics and Morality", "Indian Philosophical Schools", "Metaphysics"] }
};

// --- CORE APPLICATION UTILITY FUNCTIONS (Called from HTML) ---

function showPage(pageName) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const page = document.getElementById(pageName + 'Page');
    if (page) {
        page.classList.add('active');
        window.scrollTo(0, 0);
    }
}

function toggleContrast() {
    document.body.classList.toggle('high-contrast');
}

function changeFontSize() {
    const size = document.getElementById('fontSizeSelect').value;
    document.body.style.fontSize = size + 'px';
}

function changeLanguage() {
    const languageSelect = document.getElementById('languageSelect');
    if (!languageSelect) return;
    
    const currentLang = languageSelect.value;
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(el => {
        const key = el.getAttribute('data-translate');
        if (translations[currentLang] && translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });
}

// --- CHATBOT TOGGLE/INIT FUNCTIONS ---

function initChat() {
    if (chatMessages.length === 0) {
        chatMessages.push({
            id: messageIdCounter++,
            type: 'bot',
            text: chatResponses.greeting,
            feedback: null
        });
    }
    renderChat();
}

function toggleChat() {
    const chatWindow = document.getElementById('chatWindow');
    const chatToggleBtn = document.getElementById('chatToggleBtn');
    
    if (chatWindow.classList.contains('hidden')) {
        chatWindow.classList.remove('hidden');
        chatToggleBtn.classList.add('hidden');
        initChat();
    } else {
        chatWindow.classList.add('hidden');
        chatToggleBtn.classList.remove('hidden');
    }
}

// --- DBT STATUS CHECK SIMULATOR ---
function handleCheck(event) {
    event.preventDefault();
    const account = document.getElementById('accountNumber').value;
    const aadhaar = document.getElementById('aadhaarLast4').value;
    
    const resultDiv = document.getElementById('checkResult');
    resultDiv.innerHTML = `<div class="result-box warning" style="margin-top: 2rem;">Processing request for Account ending in ${account.slice(-4)}...</div>`;

    const statuses = [
        { class: 'success', text: '✅ DBT Enabled - Your account is ready for scholarships! (Source: NPCI Mapper)' },
        { class: 'warning', text: '⏳ Pending/Multiple Accounts - Seeding in progress or requires bank confirmation. Check again in 24-48 hours.' },
        { class: 'error', text: '❌ Not Seeded - Action Required! Please visit your bank branch immediately to enable DBT seeding.' }
    ];
    
    const result = statuses[Math.floor(Math.random() * statuses.length)];
    
    setTimeout(() => {
        resultDiv.className = 'result-box ' + result.class;
        resultDiv.innerHTML = `
            <p style="font-size: 1.1rem; margin-bottom: 0.5rem;">${result.text}</p>
            <p style="font-size: 0.9rem; opacity: 0.8;">Aadhaar ending in: **** ${aadhaar.slice(-4)}</p>
        `;
    }, 1500); // Simulate network delay
}

// --- QUIZ & TRACKER FUNCTIONS ---
function updateProgress() {
    const checkboxes = document.querySelectorAll('[id^="progress"]');
    let completed = 0;
    checkboxes.forEach(cb => {
        if (cb.checked) completed++;
    });
    
    const total = checkboxes.length;
    const percentage = Math.round((completed / total) * 100);
    
    const summary = document.getElementById('progressSummary');
    if (summary) {
        summary.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <span>Progress: ${completed}/${total} steps completed</span>
                <span style="font-size: 1.5rem;">${percentage}%</span>
            </div>
            <div style="background: #cbd5e1; height: 8px; border-radius: 4px; margin-top: 0.5rem; overflow: hidden;">
                <div style="background: #0ea5e9; height: 100%; width: ${percentage}%; transition: width 0.3s;"></div>
            </div>
            ${completed === total ? '<p style="margin-top: 1rem; color: #16a34a;">🎉 Congratulations! You\'ve completed all critical steps.</p>' : ''}
        `;
    }
}

document.addEventListener('DOMContentLoaded', updateProgress);


function submitQuiz(event) {
    event.preventDefault();
    const q1 = document.getElementById('quiz1').value;
    const q2 = document.getElementById('quiz2').value;
    
    const correct = { q1: 'b', q2: 'b' };
    let score = 0;
    if (q1 === correct.q1) score++;
    if (q2 === correct.q2) score++;
    
    const resultDiv = document.getElementById('quizResult');
    const percentage = (score / 2) * 100;
    
    if (score === 2) {
        resultDiv.className = 'result-box success';
        resultDiv.innerHTML = `
            <p style="font-size: 1.2rem;">🎉 Perfect Score! ${score}/2 correct (${percentage}%)</p>
            <p style="margin-top: 0.5rem;">Excellent! You understand the difference between linking and seeding.</p>
        `;
    } else if (score === 1) {
        resultDiv.className = 'result-box warning';
        resultDiv.innerHTML = `
            <p style="font-size: 1.2rem;">📚 Good Try! ${score}/2 correct (${percentage}%)</p>
            <p style="margin-top: 0.5rem;">Review the **Difference** page. The critical difference is the **DBT Mandate** (Q2 answer).</p>
        `;
    } else {
        resultDiv.className = 'result-box error';
        resultDiv.innerHTML = `
            <p style="font-size: 1.2rem;">📖 Keep Learning! ${score}/2 correct (${percentage}%)</p>
            <p style="margin-top: 0.5rem;">Correct answers: 1) Making account eligible for government payments, 2) That the bank has submitted the DBT Mandate to NPCI.</p>
        `;
    }
}

function searchFAQ() {
    const query = document.getElementById('faqSearch').value.toLowerCase();
    const resultsDiv = document.getElementById('faqResults');
    
    if (query.length < 3) {
        resultsDiv.innerHTML = '<p style="color: #6b7280;">Type at least 3 characters to search...</p>';
        return;
    }
    
    const matches = faqs.filter(faq => faq.q.includes(query) || faq.a.toLowerCase().includes(query));
    
    if (matches.length === 0) {
        resultsDiv.innerHTML = '<p style="color: #dc2626;">No matches found. Try different keywords!</p>';
    } else {
        resultsDiv.innerHTML = matches.map(faq => `
            <div style="background: #f0fdf4; padding: 1rem; border-radius: 0.5rem; margin-bottom: 0.5rem; border-left: 4px solid #16a34a;">
                <p style="font-weight: 600; color: #166534; margin-bottom: 0.5rem;">Q: ${faq.q.charAt(0).toUpperCase() + faq.q.slice(1)}</p>
                <p style="color: #15803d;">A: ${faq.a}</p>
            </div>
        `).join('');
    }
}

// --- CHATBOT CORE LOGIC & SIMULATION ---
const chatResponses = {
    greeting: "Hello! I'm the Confusion Hunter Assistant. My specialty is **Aadhaar DBT**, but I'm trained on 1000+ general topics too! Ask me anything!",
    
    // Core DBT Responses
    difference: "Great question! **Aadhaar Linking** is a basic KYC step. **DBT Seeding** is the special request you make at the bank so your account is marked in the **NPCI Mapper** to receive government benefits like scholarships. You need the latter for payments!",
    seeding: "To enable DBT seeding:\n\n1. Visit your bank branch with your **Aadhaar** and **Passbook**.\n2. Ask specifically for **'DBT Seeding'** or **'NPCI Mapping'**.\n3. Fill and submit the **Mandate Form**.\n4. **Verify status** in 2 days.",
    status: "You can check your DBT seeding status at the **UIDAI portal** (Aadhaar Services -> Check Aadhaar/Bank Linkage Status) or directly by visiting your **Bank Branch** and asking them to confirm the NPCI Mapper status.",
    bank: "For DBT seeding, you need to visit YOUR bank branch. Bring: • Aadhaar card (original) • Bank passbook • Valid ID proof. Ask for the DBT Seeding form.",
    time: "DBT seeding usually takes **24-48 hours** to reflect after the bank submits the form to NPCI. Always get a reference number from the bank!",
    scholarship: "If your scholarship was rejected, it is highly likely that your account is **linked, but not seeded**. The solution is: Visit your bank immediately, fill out the DBT Mandate form, and confirm they submit it for NPCI mapping.",
    
    // Added Specific DBT/KYC Responses
    kyc: "KYC stands for **Know Your Customer**. It is a mandatory verification process that banks use to confirm a customer's identity and address. Aadhaar linking primarily fulfills this KYC requirement, but it is **not** the same as DBT seeding.",
    name_mismatch: "A name mismatch between your **Aadhaar** and **Bank Account** is a common reason for DBT failure. You must update your name in either the bank records or the Aadhaar database so that both are an exact match.",
    multiple_accounts: "If you have multiple bank accounts, only **one** account can be linked to the **NPCI mapper** to receive DBT payments. You need to submit a mandate form to the bank where you want to receive the benefit, designating that account as your DBT receiving account.",
    
    default: "I'm having a little trouble understanding that specific request. Please try rephrasing your question. I can help with DBT seeding, Aadhaar linking, status checks, and a wide array of general topics like science, history, and economics!"
};

// Function to simulate asynchronous API call with Google Search grounding
async function callGeminiApiSimulation(userQuery) {
    // NOTE: This simulation function mimics the behavior of a real, search-grounded Gemini API call.
    
    // Simulated Dummy Response Data (Based on user query)
    const upperQuery = userQuery.toUpperCase();
    
    const dummyResult = {
        text: `Definition: **${upperQuery}** is a complex concept central to modern ${Math.random() < 0.5 ? 'technology and digital systems' : 'society and cultural understanding'}. It involves the systematic study of its historical and practical applications.\nRelated: Global Impact, Ethical Considerations, Future Trends`,
        sources: [
            { title: `In-depth Guide to ${upperQuery}`, uri: `https://example.com/guide/${userQuery.replace(/\s+/g, '_')}` },
            { title: `History of ${upperQuery}`, uri: `https://example.com/history/${userQuery.replace(/\s+/g, '_')}` }
        ]
    };

    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 1000)); // Simulate realistic network latency (2s - 3s)
    
    // Process the simulated structured API response
    const responseText = dummyResult.text;
    const sources = dummyResult.sources;

    let relatedSourcesText = sources.map(s => {
        return `• [${s.title}](${s.uri})`;
    }).join('\n');

    // Find the definition part and format it
    const defMatch = responseText.match(/Definition:\s*(.*?)\nRelated:/s);
    const definition = defMatch ? defMatch[1].trim() : responseText.split('\n')[0].replace('Definition:', '').trim();

    return {
        text: definition,
        related: relatedSourcesText
    };
}


function getBotResponse(userMessage) {
    const msg = userMessage.toLowerCase();
    
    // 1. Core DBT/Aadhaar Topics (Priority 1)
    if (msg.match(/\b(hello|hi|hey|namaste)\b/)) return chatResponses.greeting;
    if (msg.match(/\b(thank|thanks|ty)\b/)) return "You're welcome! Feel free to ask anything else.";

    if (msg.includes('difference') || (msg.includes('link') && msg.includes('seed'))) return chatResponses.difference;
    if (msg.match(/\b(how|do|enable|activate|process|steps)\b/) && msg.includes('seed')) return chatResponses.seeding;
    if (msg.match(/\b(check|status|verify|confirm|see|show me)\b/)) return chatResponses.status;
    if (msg.match(/\b(bank|visit|document|form|mandate)\b/)) return chatResponses.bank;
    if (msg.match(/\b(time|long|duration|when)\b/)) return chatResponses.time;
    if (msg.match(/\b(scholarship|payment|rejected|failed|not received)\b/)) return chatResponses.scholarship;

    if (msg.includes('kyc')) return chatResponses.kyc;
    if (msg.includes('mismatch') || msg.includes('wrong name')) return chatResponses.name_mismatch;
    if (msg.includes('multiple accounts') || msg.includes('two accounts')) return chatResponses.multiple_accounts;
    
    // 2. General Topic Handler (Priority 2) - Use a combined knowledge base
    let matchedTopic = null;
    let bestMatchKey = null;

    // Check for general topics (for instant local response simulation)
    for (const [key, info] of Object.entries(generalTopics)) {
        if (msg.includes(key)) {
            matchedTopic = info;
            bestMatchKey = key;
            break;
        }
    }

    if (matchedTopic) {
        const relatedList = matchedTopic.related.map(r => `• ${r}`).join('\n');
        // Format the local response to look like the AI API response for consistency
        return `*Simulated AI Response (Local Cache)*\n\nDefinition: ${matchedTopic.def}\n\n*Related Topics You Might Find Interesting:*\n${relatedList}\n\nI specialize in Aadhaar DBT. Would you like to ask a question related to that?`;
    }

    // 3. Simulated Gemini API Call (Fallback to real-time search simulation)
    return 'API_CALL_NEEDED:' + userMessage;
}

// --- CHATBOT SEND/RENDER LOGIC ---

async function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // 1. Add User Message
    messageIdCounter++;
    chatMessages.push({
        id: messageIdCounter,
        type: 'user',
        text: message
    });
    
    input.value = '';
    
    // 2. Determine Response Strategy
    const initialResponse = getBotResponse(message);

    if (initialResponse.startsWith('API_CALL_NEEDED:')) {
        // Show typing indicator
        const loadingId = messageIdCounter++;
        chatMessages.push({ id: loadingId, type: 'bot', text: '...typing', isLoading: true });
        renderChat();

        // Simulate Gemini API call
        const userQuery = initialResponse.substring('API_CALL_NEEDED:'.length);
        
        try {
            const apiResult = await callGeminiApiSimulation(userQuery);
            
            // Remove loading indicator
            chatMessages = chatMessages.filter(m => m.id !== loadingId);

            // Construct final AI response text
            const finalResponseText = `*Simulated Gemini Response (Search Grounded)*\n\nDefinition: ${apiResult.text}\n\n*Related Sources/Topics:*\n${apiResult.related}\n\nI specialize in Aadhaar DBT. Would you like to ask a question related to that?`;

            // Add final AI message
            messageIdCounter++;
            chatMessages.push({
                id: messageIdCounter,
                type: 'bot',
                text: finalResponseText,
                feedback: null
            });

        } catch (error) {
            console.error("Simulated API Error:", error);
            chatMessages = chatMessages.filter(m => m.id !== loadingId);
            messageIdCounter++;
            chatMessages.push({
                id: messageIdCounter,
                type: 'bot',
                text: 'Sorry, I ran into a simulated network error while searching for that. Please try another query!',
                feedback: null
            });
        }
    } else {
        // Direct response (DBT or local general cache)
        messageIdCounter++;
        chatMessages.push({
            id: messageIdCounter,
            type: 'bot',
            text: initialResponse,
            feedback: null
        });
    }

    renderChat();
}

function handleChatKeypress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function handleFeedback(messageId, rating) {
    const message = chatMessages.find(m => m.id === messageId);
    if (!message || message.feedback !== null) return; // Only allow one feedback per message

    // Log/Store Feedback (Simulation)
    message.feedback = rating;
    console.log(`Feedback received for message ${messageId}: ${rating}`);

    // Re-render to update the message bubble with the new status
    renderChat();
}

function renderChat() {
    const container = document.getElementById('chatMessages');
    const chatWindow = document.getElementById('chatWindow');
    if (!container || !chatWindow) return; // Guard against element not existing
    
    container.innerHTML = '';
    
    chatMessages.forEach(msg => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${msg.type}`;
        
        const bubble = document.createElement('div');
        bubble.className = `message-bubble ${msg.type}`;
        
        // Handle typing indicator specially
        if (msg.isLoading) {
            bubble.classList.add('typing');
            bubble.innerHTML = '<span></span><span></span><span></span>';
        } else {
            // Use pre-wrap to handle line breaks in chatbot responses
            const formattedText = msg.text.replace(/\n/g, '<br>');
            bubble.innerHTML = formattedText;
        }
        
        messageDiv.appendChild(bubble);
        
        // Add feedback controls only for bot messages (and not loading indicators)
        if (msg.type === 'bot' && !msg.isLoading) {
            const controlsDiv = document.createElement('div');
            controlsDiv.id = `feedback-controls-${msg.id}`;
            controlsDiv.className = 'feedback-controls';
            
            if (msg.feedback === null) {
                controlsDiv.innerHTML = `
                    <span>Was this helpful?</span>
                    <button class="feedback-button" onclick="handleFeedback(${msg.id}, 'up')">👍</button>
                    <button class="feedback-button" onclick="handleFeedback(${msg.id}, 'down')">👎</button>
                `;
            } else {
                // Display status if feedback was given
                const statusText = msg.feedback === 'up' 
                    ? 'Feedback noted! Thank you for the positive rating.' 
                    : 'Feedback noted. We will review this response for improvement.';
                const statusColor = msg.feedback === 'up' ? '#16a34a' : '#92400e';
                
                controlsDiv.innerHTML = `
                    <span class="feedback-status" style="color: ${statusColor};">
                        ${statusText}
                    </span>
                `;
            }
            bubble.appendChild(controlsDiv);
        }
        
        container.appendChild(messageDiv);
    });
    
    // Auto-scroll to bottom
    container.scrollTop = container.scrollHeight;
}

// --- INITIALIZATION ---
window.onload = function() {
    showPage('home');
    changeLanguage(); // Apply default 'en' language
};
