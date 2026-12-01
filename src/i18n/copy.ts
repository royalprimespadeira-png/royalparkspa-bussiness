import type { Language } from './languageTypes';

const ARABIC_COPY: Record<string, string> = {
  Home: 'الرئيسية',
  About: 'من نحن',
  Services: 'الخدمات',
  Therapists: 'المعالجون',
  Gallery: 'معرض الصور',
  Contact: 'اتصل بنا',
  FAQs: 'الأسئلة الشائعة',
  'Call Now': 'اتصل الآن',
  Call: 'اتصال',
  at: 'على',
  WhatsApp: 'واتساب',
  'Primary Navigation': 'التنقل الرئيسي',
  'Royal Park Spa home': 'الصفحة الرئيسية لرويال بارك سبا',
  'Call Royal Park Spa': 'اتصل برويال بارك سبا',
  'Call Royal Park Spa at +971 58 101 3435':
    'اتصل برويال بارك سبا على +971 58 101 3435',
  'The Park Hotel, Port Saeed, Deira': 'فندق ذا بارك، ميناء سعيد، ديرة',
  '19 Spa Treatments & Jacuzzi': '19 علاج سبا وجاكوزي',
  'The Park Hotel, 27 Street, Road, Port Saeed, Deira, United Arab Emirates':
    'فندق ذا بارك، شارع 27، ميناء سعيد، ديرة، الإمارات العربية المتحدة',
  'The Park Hotel, 27 Street, Road': 'فندق ذا بارك، شارع 27، طريق',
  'Port Saeed, Deira': 'ميناء سعيد، ديرة',
  'United Arab Emirates': 'الإمارات العربية المتحدة',
  'Female spa therapist standing in a warmly lit treatment room at Royal Park Spa in Deira, Dubai':
    'معالجة سبا تقف في غرفة علاج مضاءة بإضاءة دافئة في رويال بارك سبا بديرة، دبي',
  'Female spa therapist in a warm, softly lit treatment room at Royal Park Spa in Deira, Dubai':
    'معالجة سبا في غرفة علاج دافئة بإضاءة ناعمة في رويال بارك سبا بديرة، دبي',
  'Portrait of a woman illustrating the massage offer':
    'صورة لامرأة توضح عرض التدليك',
  'Royal Park Spa Lounge': 'صالة رويال بارك سبا',
  'Royal Park Spa Sanctuary': 'واحة رويال بارك سبا',
  'Book via WhatsApp': 'احجز عبر واتساب',
  'Book an appointment via WhatsApp': 'احجز موعدًا عبر واتساب',
  'Enquire on WhatsApp': 'استفسر عبر واتساب',
  'Return Home': 'العودة إلى الرئيسية',
  'Page Not Found': 'الصفحة غير موجودة',
  'We Could Not Find That Page': 'تعذّر العثور على هذه الصفحة',
  'The treatment or page you requested is unavailable. Return to Royal Park Spa to explore all 20 spa services in Deira, Dubai.':
    'العلاج أو الصفحة المطلوبة غير متاحة. عُد إلى رويال بارك سبا لاستكشاف 20 خدمة سبا في ديرة، دبي.',
  'Port Saeed, Deira · Dubai': 'ميناء سعيد، ديرة · دبي',
  'Port Saeed, Deira, Dubai, UAE.': 'ميناء سعيد، ديرة، دبي، الإمارات العربية المتحدة.',
  'Welcome to Your Sanctuary in Deira': 'مرحبًا بكم في واحتكم في ديرة',
  'Discover a peaceful wellness experience in Deira, Dubai, with relaxing spa treatments in a welcoming and comfortable environment. Nestled inside The Park Hotel in Port Saeed, Royal Park Spa offers serene private suites, 19 spa treatments, and Jacuzzi relaxation.':
    'استمتعوا بتجربة عافية هادئة وعلاجات سبا مريحة في أجواء ترحيبية ومريحة في ديرة، دبي. يقع رويال بارك سبا داخل فندق ذا بارك في ميناء سعيد، ويقدم أجنحة خاصة هادئة و19 علاجًا للاسترخاء وجلسات جاكوزي.',
  'Explore Services': 'استكشف الخدمات',
  'Wellness Menu · 20 Spa Services': 'قائمة العافية · 20 خدمة سبا',
  'Explore Our Spa Services': 'استكشفوا خدمات السبا',
  'Filter spa services by category': 'تصفية خدمات السبا حسب الفئة',
  'About Royal Park Spa': 'عن رويال بارك سبا',
  'Experience Relaxation and Wellness in Deira': 'استمتعوا بالاسترخاء والعافية في ديرة',
  'Set within The Park Hotel on 27 Street in Port Saeed, Royal Park Spa welcomes Deira residents, professionals, and Dubai travelers seeking a calm, restorative sanctuary away from the pace of the city.':
    'يقع رويال بارك سبا في فندق ذا بارك بشارع 27 في ميناء سعيد، ويرحب بسكان ديرة والمهنيين وزوار دبي الباحثين عن ملاذ هادئ ومريح بعيدًا عن صخب المدينة.',
  'Whether you visit for a classic Swedish or Aromatherapy massage, focused Deep Tissue bodywork, a traditional Moroccan or Turkish hammam ritual, or a soothing botanical facial, each visit is paced around quiet comfort, cleanliness, and genuine hospitality.':
    'سواء اخترتم التدليك السويدي الكلاسيكي أو تدليك العلاج بالروائح، أو تدليك الأنسجة العميقة، أو طقوس الحمّام المغربي أو التركي، أو جلسة عناية نباتية مهدئة للوجه، نحرص في كل زيارة على الراحة والهدوء والنظافة وحسن الضيافة.',
  'Our wellness menu features 19 spa treatments plus Jacuzzi relaxation, so you can choose the experience that suits you—confirmed through direct WhatsApp or telephone enquiry with our reception team.':
    'تضم قائمة العافية لدينا 19 علاج سبا بالإضافة إلى الاسترخاء في الجاكوزي. اختاروا التجربة المناسبة لكم، وتواصلوا مباشرة مع الاستقبال عبر واتساب أو الهاتف لتأكيد التفاصيل.',
  'Comfortable Spa Environment': 'بيئة سبا مريحة',
  'Clean, thoughtfully arranged private treatment rooms and quiet lounge spaces designed for complete ease from the moment you arrive.':
    'غرف علاج خاصة ونظيفة ومنسقة بعناية، ومساحات استراحة هادئة تمنحكم الراحة منذ لحظة الوصول.',
  'Professional Therapists': 'معالجون متخصصون',
  'Attentive wellness specialists who listen closely to your comfort preferences and maintain respectful, unhurried care throughout every session.':
    'متخصصون في العافية يصغون إلى تفضيلاتكم ويقدمون رعاية محترمة وهادئة طوال الجلسة.',
  'Relaxing Atmosphere': 'أجواء باعثة على الاسترخاء',
  'Soft warm lighting, gentle botanical aromas, and acoustic calm offer a peaceful pause from the lively rhythm of Deira, Dubai.':
    'إضاءة دافئة وروائح نباتية لطيفة وأجواء هادئة تمنحكم استراحة مريحة من إيقاع ديرة النابض بالحياة.',
  'Personalized Experience': 'تجربة مصممة لكم',
  'Every treatment—from pressure level and warm oils to targeted focus areas—is adapted thoughtfully to suit your visit.':
    'نكيّف كل علاج بعناية وفق تفضيلاتكم، من مستوى الضغط والزيوت الدافئة إلى مناطق التركيز.',
  'Discover relaxing wellness experiences designed to create a peaceful and comfortable spa experience in Deira, Dubai. Select a service to read its details or message us directly to confirm availability.':
    'اكتشفوا تجارب عافية مريحة في أجواء هادئة ومميزة في ديرة، دبي. اختاروا خدمة لقراءة تفاصيلها أو راسلونا لتأكيد التوفر.',
  'Showing {visible} of {total} services': 'عرض {visible} من أصل {total} خدمة',
  'All Services': 'جميع الخدمات',
  'Signature Massages': 'جلسات التدليك المميزة',
  'Therapeutic Bodywork': 'علاجات الجسم',
  'Holistic Therapies': 'علاجات شمولية',
  'Hammam & Bath Rituals': 'طقوس الحمّام والاستحمام',
  'Body Scrubs & Wraps': 'تقشير الجسم ولفائفه',
  'Facial & Skin Wellness': 'العناية بالوجه والبشرة',
  'Couples & VIP': 'للأزواج وكبار الشخصيات',
  'Spa Facilities': 'مرافق السبا',
  'Duration on enquiry': 'المدة عند الاستفسار',
  'Session duration confirmed on enquiry': 'تُؤكد مدة الجلسة عند الاستفسار',
  'View treatment details': 'عرض تفاصيل العلاج',
  'Wellness Specialists': 'متخصصو العافية',
  'Meet Our Professional Therapists': 'تعرّفوا على معالجينا المتخصصين',
  'Meet our dedicated wellness professionals committed to creating a relaxing, comfortable, and welcoming experience. Share any treatment or specialist preference when booking so our Deira reception can prepare your session thoughtfully.':
    'تعرّفوا على فريق العافية المتخصص الذي يحرص على توفير تجربة مريحة ومرحّبة. أخبرونا بتفضيلاتكم عند الحجز ليتمكن فريق الاستقبال في ديرة من تجهيز جلستكم.',
  'Experience': 'الخبرة',
  'Languages': 'اللغات',
  'Qualifications': 'المؤهلات',
  'Availability': 'التوفر',
  'Confirmed on enquiry': 'يُؤكد عند الاستفسار',
  'By appointment': 'حسب الموعد',
  'Inside Our Sanctuary': 'داخل واحتنا',
  'Spaces Crafted for Calm': 'مساحات صُممت للهدوء',
  'Preview our serene treatment suites, warm marble hammam chamber, and tranquil wellness lounge in Port Saeed, Deira. Select any image to view closer.':
    'شاهدوا أجنحة العلاج الهادئة وغرفة الحمّام الرخامية الدافئة وصالة العافية في ميناء سعيد، ديرة. اختاروا أي صورة لعرضها عن قرب.',
  '{count} sanctuary views': '{count} مشاهد من السبا',
  'Open full view of {title}': 'عرض صورة {title} بالحجم الكامل',
  'Close gallery lightbox': 'إغلاق معرض الصور',
  'Previous gallery image': 'الصورة السابقة',
  'Next gallery image': 'الصورة التالية',
  'Guest Information': 'معلومات للزوار',
  'Frequently Asked Questions': 'الأسئلة الشائعة',
  'Helpful details about visiting Royal Park Spa at The Park Hotel in Port Saeed, Deira. For current session availability or personal requests, our reception is happy to assist directly.':
    'معلومات مفيدة عن زيارة رويال بارك سبا في فندق ذا بارك، ميناء سعيد، ديرة. يسعد فريق الاستقبال بمساعدتكم بشأن توفر الجلسات والطلبات الخاصة.',
  'Visit & Enquiries': 'الزيارة والاستفسارات',
  'Contact Royal Park Spa in Deira': 'تواصلوا مع رويال بارك سبا في ديرة',
  'Conveniently located inside The Park Hotel in Port Saeed, Deira. Reach our reception directly by phone, WhatsApp, or email to confirm appointment availability and directions.':
    'يقع السبا داخل فندق ذا بارك في ميناء سعيد، ديرة. تواصلوا مع الاستقبال عبر الهاتف أو واتساب أو البريد الإلكتروني لتأكيد المواعيد والحصول على الاتجاهات.',
  'Location': 'الموقع',
  'Our Address': 'عنواننا',
  'View on Google Maps': 'عرض على خرائط Google',
  'Get Directions': 'الحصول على الاتجاهات',
  'Direct Reception': 'الاستقبال مباشرة',
  'Phone & WhatsApp': 'الهاتف وواتساب',
  'Message or call us directly for current appointment times and treatment guidance.':
    'راسلونا أو اتصلوا بنا لمعرفة المواعيد المتاحة والإرشاد حول العلاجات.',
  'Written Enquiries': 'استفسارات مكتوبة',
  'Email Us': 'راسلونا عبر البريد',
  'Send general enquiries or group spa questions directly to our email inbox.':
    'أرسلوا استفساراتكم العامة أو أسئلتكم عن حجوزات المجموعات إلى بريدنا الإلكتروني.',
  'Send Email': 'إرسال بريد إلكتروني',
  'WhatsApp Enquiry Form': 'نموذج استفسار واتساب',
  'Prepare Your Booking Enquiry': 'جهّزوا استفسار الحجز',
  'Fill in your details below to format a clean appointment message ready to send straight to our reception on WhatsApp. Because this website runs purely on the frontend without storing form data on an external server, nothing is submitted until you choose to open WhatsApp.':
    'أدخلوا بياناتكم أدناه لإعداد رسالة موعد وإرسالها مباشرة إلى الاستقبال عبر واتساب. لا تُحفظ البيانات على خادم خارجي، ولن يتم إرسال أي شيء حتى تختاروا فتح واتساب.',
  'Prefer speaking directly? Call': 'تفضلون التواصل مباشرة؟ اتصلوا على',
  'or email': 'أو راسلونا على',
  'Full Name': 'الاسم الكامل',
  '(optional)': '(اختياري)',
  'Phone / WhatsApp Number': 'رقم الهاتف أو واتساب',
  'Email Address': 'البريد الإلكتروني',
  'Treatment of Interest': 'العلاج المطلوب',
  'General Wellness Enquiry': 'استفسار عام عن العافية',
  Message: 'الرسالة',
  'Your name': 'اسمكم',
  'Share your preferred day, time, or any treatment questions...':
    'اكتبوا اليوم والوقت المفضلين أو أي أسئلة عن العلاج...',
  'Prepare WhatsApp Enquiry': 'إعداد استفسار واتساب',
  'Continue to WhatsApp': 'المتابعة إلى واتساب',
  'Clear form': 'مسح النموذج',
  'Click below to open WhatsApp with your details pre-filled and send directly to Royal Park Spa reception ({phone}).':
    'اضغطوا أدناه لفتح واتساب مع تفاصيلكم المعبأة مسبقًا وإرسالها مباشرة إلى استقبال رويال بارك سبا ({phone}).',
  'Your WhatsApp enquiry message is ready.': 'رسالة استفسار واتساب جاهزة.',
  'Please enter your name.': 'يرجى إدخال الاسم.',
  'Please enter a valid phone or WhatsApp number.':
    'يرجى إدخال رقم هاتف أو واتساب صحيح.',
  'Please enter a valid email address.': 'يرجى إدخال بريد إلكتروني صحيح.',
  'Please share a brief note about your preferred visit or enquiry.':
    'يرجى كتابة نبذة قصيرة عن زيارتكم أو استفساركم.',
  'A tranquil luxury wellness sanctuary at The Park Hotel in Port Saeed, Deira, Dubai—offering 19 spa treatments and Jacuzzi relaxation in a calm, comfortable setting.':
    'ملاذ فاخر وهادئ للعافية في فندق ذا بارك، ميناء سعيد، ديرة، دبي، يقدم 19 علاج سبا وتجربة استرخاء في الجاكوزي.',
  'WhatsApp Reception ({phone})': 'واتساب الاستقبال ({phone})',
  Navigation: 'التنقل',
  'Massage & Holistic': 'التدليك والعلاجات الشمولية',
  'Hammam, Body & Suites': 'الحمّام وعلاجات الجسم والأجنحة',
  'Privacy Policy': 'سياسة الخصوصية',
  'Terms of Use': 'شروط الاستخدام',
  'Close legal notice': 'إغلاق الإشعار القانوني',
  'Close massage offer': 'إغلاق عرض التدليك',
  'This website operates as a frontend informational guide for Royal Park Spa at The Park Hotel, Port Saeed, Deira, United Arab Emirates.':
    'يعمل هذا الموقع كدليل معلوماتي لرويال بارك سبا في فندق ذا بارك، ميناء سعيد، ديرة، الإمارات العربية المتحدة.',
  'Details typed into the WhatsApp enquiry form stay solely in your browser to prepare a WhatsApp link and are never stored on a website database. For privacy questions, email':
    'تبقى البيانات المدخلة في نموذج واتساب على جهازكم لإعداد رابط الرسالة، ولا تُحفظ في قاعدة بيانات الموقع. للاستفسارات المتعلقة بالخصوصية، راسلوا',
  'All spa treatments presented by Royal Park Spa are professional, non-medical relaxation and wellness services offered at our Port Saeed, Deira location.':
    'جميع العلاجات المقدمة في رويال بارك سبا هي خدمات مهنية غير طبية للاسترخاء والعافية، وتتوفر في موقعنا بميناء سعيد، ديرة.',
  'Treatment availability, session durations, and appointment timings are confirmed directly by our reception desk via phone or WhatsApp at':
    'يؤكد فريق الاستقبال توفر العلاجات ومدد الجلسات ومواعيد الحجز مباشرة عبر الهاتف أو واتساب على الرقم',
  'SPECIAL SPA OFFER': 'عرض سبا مميز',
  'Relax with a Massage': 'استمتعوا بجلسة تدليك مريحة',
  'starting price': 'يبدأ السعر من',
  'Selected massage offers from AED 99. Contact our team to confirm eligible treatments, availability, and booking details.':
    'تبدأ أسعار عروض مختارة للتدليك من 99 درهمًا. تواصلوا معنا لتأكيد العلاجات المشمولة والتوفر وتفاصيل الحجز.',
  'Close navigation menu': 'إغلاق قائمة التنقل',
  'Open navigation menu': 'فتح قائمة التنقل',
  'Mobile Navigation': 'قائمة التنقل',
  'Mobile Primary Navigation': 'قائمة التنقل الرئيسية',
  'Skip to main content': 'تخطي إلى المحتوى الرئيسي',
  Current: 'الصفحة الحالية',
  'Switch website language to Arabic': 'تغيير لغة الموقع إلى العربية',
  'Switch website language to English': 'تغيير لغة الموقع إلى الإنجليزية',
  'Chat with Royal Park Spa on WhatsApp': 'تواصلوا مع رويال بارك سبا عبر واتساب',
  'Continue Exploring': 'تابعوا الاستكشاف',
  'Related Spa Treatments': 'علاجات سبا ذات صلة',
  'Back to all 20 services': 'العودة إلى جميع الخدمات العشرين',
  'View all 20 services': 'عرض جميع الخدمات العشرين',
  'Available at Royal Park Spa': 'متوفر في رويال بارك سبا',
  Breadcrumb: 'مسار التنقل',
  'What to Expect': 'ما يمكن توقعه',
  'Before Your Session': 'قبل الجلسة',
  'Treatment Questions': 'أسئلة حول العلاج',
  'Home breadcrumb': 'الرئيسية',
  'Services breadcrumb': 'الخدمات',
  'Book an appointment': 'احجزوا موعدًا',
  'Specialist Team {number}': 'فريق متخصص {number}',
};

export function getCopy(language: Language, englishText: string): string {
  return language === 'ar' ? ARABIC_COPY[englishText] ?? englishText : englishText;
}

export function formatCopy(
  language: Language,
  englishText: string,
  values: Record<string, string | number>
): string {
  return Object.entries(values).reduce(
    (text, [key, value]) => text.replaceAll(`{${key}}`, String(value)),
    getCopy(language, englishText)
  );
}
