// Vocabulary data: an array of word families.
// Shape: { family, color (1-8), members: string[], words: [{ term, meaning, example, translation }] }
// Auto-generated from the source spreadsheet.
const VOCAB_DATA = [
  {
    "family": "enhance",
    "color": 1,
    "members": [
      "enhance",
      "enhanced",
      "enhancement",
      "enhances",
      "enhancing"
    ],
    "words": [
      {
        "term": "enhance",
        "meaning": "بهبود بخشیدن، تقویت کردن",
        "example": "The new policy is designed to enhance the quality of education across rural areas.",
        "translation": "سیاست جدید برای بهبود کیفیت آموزش در مناطق روستایی طراحی شده است."
      },
      {
        "term": "enhanced",
        "meaning": "بهبودیافته، تقویت‌شده",
        "example": "The enhanced security measures reduced the number of break-ins significantly.",
        "translation": "تدابیر امنیتی تقویت‌شده تعداد سرقت‌ها را به طور قابل‌توجهی کاهش داد."
      },
      {
        "term": "enhancement",
        "meaning": "بهبود، ارتقا",
        "example": "The company invested heavily in the enhancement of its customer service platform.",
        "translation": "شرکت سرمایه‌گذاری زیادی در ارتقای پلتفرم خدمات مشتریان خود کرد."
      },
      {
        "term": "enhances",
        "meaning": "بهبود می‌بخشد",
        "example": "Regular exercise enhances both physical and mental health.",
        "translation": "ورزش منظم سلامت جسمی و روانی را بهبود می‌بخشد."
      },
      {
        "term": "enhancing",
        "meaning": "در حال بهبود بخشیدن",
        "example": "The team is focused on enhancing the user experience of the application.",
        "translation": "تیم بر بهبود تجربه کاربری برنامه تمرکز کرده است."
      }
    ]
  },
  {
    "family": "promote",
    "color": 2,
    "members": [
      "promote",
      "promoted",
      "promotes",
      "promoting",
      "promotion"
    ],
    "words": [
      {
        "term": "promote",
        "meaning": "ترویج دادن، ارتقا دادن",
        "example": "The campaign aims to promote healthy eating habits among schoolchildren.",
        "translation": "این کمپین هدفش ترویج عادات غذایی سالم در میان دانش‌آموزان است."
      },
      {
        "term": "promoted",
        "meaning": "ترویج‌شده، ارتقا‌یافته",
        "example": "She was promoted to senior manager after five years of dedicated service.",
        "translation": "او پس از پنج سال خدمت صادقانه به مدیر ارشد ارتقا یافت."
      },
      {
        "term": "promotes",
        "meaning": "ترویج می‌دهد",
        "example": "This supplement promotes faster recovery after intense exercise.",
        "translation": "این مکمل بهبود سریع‌تر پس از ورزش شدید را ترویج می‌دهد."
      },
      {
        "term": "promoting",
        "meaning": "در حال ترویج",
        "example": "The organization has been promoting environmental awareness for over a decade.",
        "translation": "این سازمان بیش از یک دهه است که آگاهی زیست‌محیطی را ترویج می‌کند."
      },
      {
        "term": "promotion",
        "meaning": "ارتقا، ترویج",
        "example": "The promotion of renewable energy sources is a key government priority.",
        "translation": "ترویج منابع انرژی تجدیدپذیر اولویت اصلی دولت است."
      }
    ]
  },
  {
    "family": "alleviate",
    "color": 3,
    "members": [
      "alleviate",
      "alleviated",
      "alleviates",
      "alleviating",
      "alleviation"
    ],
    "words": [
      {
        "term": "alleviate",
        "meaning": "کاهش دادن، تسکین دادن",
        "example": "The government introduced new measures to alleviate the burden on low-income families.",
        "translation": "دولت تدابیر جدیدی برای کاهش بار مالی خانواده‌های کم‌درآمد معرفی کرد."
      },
      {
        "term": "alleviated",
        "meaning": "تسکین‌یافته، کاهش‌یافته",
        "example": "The pain was partially alleviated by the medication.",
        "translation": "درد تا حدی با دارو تسکین یافت."
      },
      {
        "term": "alleviates",
        "meaning": "تسکین می‌دهد",
        "example": "This treatment alleviates symptoms of chronic anxiety.",
        "translation": "این درمان علائم اضطراب مزمن را تسکین می‌دهد."
      },
      {
        "term": "alleviating",
        "meaning": "در حال تسکین دادن",
        "example": "The program focuses on alleviating poverty in urban slums.",
        "translation": "این برنامه بر کاهش فقر در محلات فقیرنشین شهری تمرکز دارد."
      },
      {
        "term": "alleviation",
        "meaning": "تسکین، کاهش",
        "example": "The alleviation of suffering is the primary goal of humanitarian work.",
        "translation": "کاهش رنج و درد هدف اصلی کارهای بشردوستانه است."
      }
    ]
  },
  {
    "family": "suppress",
    "color": 4,
    "members": [
      "suppress",
      "suppressed",
      "suppresses",
      "suppression",
      "suppressive"
    ],
    "words": [
      {
        "term": "suppress",
        "meaning": "سرکوب کردن، مهار کردن",
        "example": "The government attempted to suppress the protests by restricting media coverage.",
        "translation": "دولت تلاش کرد با محدود کردن پوشش رسانه‌ای اعتراضات را سرکوب کند."
      },
      {
        "term": "suppressed",
        "meaning": "سرکوب‌شده",
        "example": "The suppressed emotions eventually manifested as physical symptoms.",
        "translation": "احساسات سرکوب‌شده در نهایت به صورت علائم جسمانی بروز کردند."
      },
      {
        "term": "suppresses",
        "meaning": "سرکوب می‌کند",
        "example": "This drug suppresses the immune system to prevent organ rejection.",
        "translation": "این دارو سیستم ایمنی را سرکوب می‌کند تا رد پیوند را جلوگیری کند."
      },
      {
        "term": "suppression",
        "meaning": "سرکوب، مهار",
        "example": "The suppression of free speech is a serious violation of human rights.",
        "translation": "سرکوب آزادی بیان نقض جدی حقوق بشر است."
      },
      {
        "term": "suppressive",
        "meaning": "سرکوبگر",
        "example": "The suppressive policies of the regime led to widespread unrest.",
        "translation": "سیاست‌های سرکوبگر رژیم منجر به ناآرامی گسترده شد."
      }
    ]
  },
  {
    "family": "reinforce",
    "color": 5,
    "members": [
      "reinforce",
      "reinforced",
      "reinforces",
      "reinforcing",
      "reinforcement"
    ],
    "words": [
      {
        "term": "reinforce",
        "meaning": "تقویت کردن، مستحکم کردن",
        "example": "The study's findings reinforce the argument that early intervention is crucial.",
        "translation": "یافته‌های مطالعه استدلال اینکه مداخله زودهنگام حیاتی است را تقویت می‌کند."
      },
      {
        "term": "reinforced",
        "meaning": "تقویت‌شده",
        "example": "The bridge was reinforced with steel cables to withstand earthquakes.",
        "translation": "پل با کابل‌های فولادی تقویت شد تا در برابر زلزله مقاومت کند."
      },
      {
        "term": "reinforces",
        "meaning": "تقویت می‌کند",
        "example": "This evidence reinforces the need for stricter safety regulations.",
        "translation": "این شواهد نیاز به مقررات ایمنی سخت‌گیرانه‌تر را تقویت می‌کند."
      },
      {
        "term": "reinforcing",
        "meaning": "در حال تقویت کردن",
        "example": "The teacher is reinforcing the grammar points through repeated exercises.",
        "translation": "معلم نکات دستوری را از طریق تمرین‌های مکرر تقویت می‌کند."
      },
      {
        "term": "reinforcement",
        "meaning": "تقویت، پشتیبانی",
        "example": "Positive reinforcement is more effective than punishment in shaping behavior.",
        "translation": "تقویت مثبت در شکل‌دهی رفتار مؤثرتر از تنبیه است."
      }
    ]
  },
  {
    "family": "diminish",
    "color": 6,
    "members": [
      "diminish",
      "diminished",
      "diminishes",
      "diminishing",
      "diminution"
    ],
    "words": [
      {
        "term": "diminish",
        "meaning": "کاهش دادن، کم کردن",
        "example": "The medication helped diminish the patient's pain within hours.",
        "translation": "دارو به کاهش درد بیمار در عرض چند ساعت کمک کرد."
      },
      {
        "term": "diminished",
        "meaning": "کاهش‌یافته",
        "example": "His influence in the company has diminished considerably over the years.",
        "translation": "نفوذ او در شرکت در طول سال‌ها به طور قابل‌توجهی کاهش یافته است."
      },
      {
        "term": "diminishes",
        "meaning": "کاهش می‌دهد",
        "example": "The effect of the drug diminishes after several hours.",
        "translation": "اثر دارو پس از چند ساعت کاهش می‌یابد."
      },
      {
        "term": "diminishing",
        "meaning": "در حال کاهش",
        "example": "The diminishing resources forced the organization to reconsider its strategy.",
        "translation": "منابع در حال کاهش سازمان را مجبور کرد استراتژی خود را بازنگری کند."
      },
      {
        "term": "diminution",
        "meaning": "کاهش، تقلیل",
        "example": "There has been a noticeable diminution in air quality in the region.",
        "translation": "کاهش قابل‌توجهی در کیفیت هوا در منطقه مشاهده شده است."
      }
    ]
  },
  {
    "family": "complicate",
    "color": 7,
    "members": [
      "complicate",
      "complicated",
      "complication",
      "complications"
    ],
    "words": [
      {
        "term": "complicate",
        "meaning": "پیچیده کردن",
        "example": "The new regulations will complicate the process of obtaining a visa.",
        "translation": "مقررات جدید فرآیند دریافت ویزا را پیچیده‌تر خواهد کرد."
      },
      {
        "term": "complicated",
        "meaning": "پیچیده",
        "example": "The patient's condition is complicated by underlying heart disease.",
        "translation": "وضعیت بیمار به دلیل بیماری زمینه‌ای قلبی پیچیده شده است."
      },
      {
        "term": "complication",
        "meaning": "عارضه، پیچیدگی",
        "example": "Bleeding is a common complication after this type of surgery.",
        "translation": "خونریزی یک عارضه شایع پس از این نوع جراحی است."
      },
      {
        "term": "complications",
        "meaning": "عوارض، پیچیدگی‌ها",
        "example": "The doctor warned about potential complications following the procedure.",
        "translation": "پزشک درباره عوارض احتمالی پس از عمل هشدار داد."
      }
    ]
  },
  {
    "family": "terminate",
    "color": 8,
    "members": [
      "terminate",
      "terminal",
      "terminated",
      "termination",
      "terminates"
    ],
    "words": [
      {
        "term": "terminate",
        "meaning": "خاتمه دادن، پایان دادن",
        "example": "The company decided to terminate the contract due to repeated violations.",
        "translation": "شرکت تصمیم گرفت به دلیل نقض‌های مکرر قرارداد را خاتمه دهد."
      },
      {
        "term": "terminal",
        "meaning": "پایانی، نهایی",
        "example": "The terminal stage of the disease is often accompanied by severe pain.",
        "translation": "مرحله پایانی بیماری اغلب با درد شدید همراه است."
      },
      {
        "term": "terminated",
        "meaning": "خاتمه‌یافته",
        "example": "The agreement was terminated after both parties failed to reach a compromise.",
        "translation": "توافق پس از ناکامی هر دو طرف در رسیدن به سازش خاتمه یافت."
      },
      {
        "term": "termination",
        "meaning": "خاتمه، پایان",
        "example": "The termination of the project was announced in a brief statement.",
        "translation": "خاتمه پروژه در بیانیه‌ای کوتاه اعلام شد."
      },
      {
        "term": "terminates",
        "meaning": "خاتمه می‌دهد",
        "example": "The contract automatically terminates after three years.",
        "translation": "قرارداد به طور خودکار پس از سه سال خاتمه می‌یابد."
      }
    ]
  },
  {
    "family": "disturb",
    "color": 1,
    "members": [
      "disturb",
      "disturbance",
      "disturbances",
      "disturbed",
      "disturbing"
    ],
    "words": [
      {
        "term": "disturb",
        "meaning": "مختل کردن، مزاحم شدن",
        "example": "The loud construction noise disturbed the residents throughout the night.",
        "translation": "صدای بلند ساخت‌وساز تمام شب ساکنان را مختل کرد."
      },
      {
        "term": "disturbance",
        "meaning": "اختلال، آشوب",
        "example": "The patient experienced a severe sleep disturbance after the surgery.",
        "translation": "بیمار پس از جراحی دچار اختلال شدید خواب شد."
      },
      {
        "term": "disturbances",
        "meaning": "اختلالات، آشوب‌ها",
        "example": "The report documented several disturbances in the power supply.",
        "translation": "گزارش چندین اختلال در تأمین برق را مستند کرد."
      },
      {
        "term": "disturbed",
        "meaning": "مختل‌شده، ناراحت",
        "example": "The disturbed ecosystem took decades to recover.",
        "translation": "اکوسیستم مختل‌شده دهه‌ها طول کشید تا بازیابی شود."
      },
      {
        "term": "disturbing",
        "meaning": "نگران‌کننده",
        "example": "The study revealed disturbing trends in teenage mental health.",
        "translation": "مطالعه روندهای نگران‌کننده در سلامت روان نوجوانان را آشکار کرد."
      }
    ]
  },
  {
    "family": "trivial",
    "color": 2,
    "members": [
      "trivial",
      "triviality",
      "trivially"
    ],
    "words": [
      {
        "term": "trivial",
        "meaning": "بی‌اهمیت، جزئی",
        "example": "The committee dismissed the complaint as a trivial matter unworthy of investigation.",
        "translation": "کمیته شکایت را به عنوان موضوعی بی‌اهمیت و ناشایست برای بررسی رد کرد."
      },
      {
        "term": "triviality",
        "meaning": "بی‌اهمیتی، جزئیات",
        "example": "The triviality of the issue surprised everyone who attended the meeting.",
        "translation": "بی‌اهمیتی موضوع همه حاضران در جلسه را شگفت‌زده کرد."
      },
      {
        "term": "trivially",
        "meaning": "به طور جزئی",
        "example": "The problem can be trivially solved with a simple calculation.",
        "translation": "مشکل را می‌توان به طور جزئی با یک محاسبه ساده حل کرد."
      }
    ]
  },
  {
    "family": "eradicate",
    "color": 3,
    "members": [
      "eradicate",
      "eradicated",
      "eradicating",
      "eradication"
    ],
    "words": [
      {
        "term": "eradicate",
        "meaning": "ریشه‌کن کردن",
        "example": "The global vaccination campaign aims to eradicate polio by 2030.",
        "translation": "کمپین جهانی واکسیناسیون هدفش ریشه‌کن کردن فلج اطفال تا سال ۲۰۳۰ است."
      },
      {
        "term": "eradicated",
        "meaning": "ریشه‌کن‌شده",
        "example": "Smallpox was officially eradicated in 1980 after decades of effort.",
        "translation": "آبله پس از دهه‌ها تلاش در سال ۱۹۸۰ رسماً ریشه‌کن شد."
      },
      {
        "term": "eradicating",
        "meaning": "در حال ریشه‌کن کردن",
        "example": "The organization has been eradicating invasive species from the island.",
        "translation": "این سازمان گونه‌های مهاجم را از جزیره ریشه‌کن می‌کند."
      },
      {
        "term": "eradication",
        "meaning": "ریشه‌کنی",
        "example": "The eradication of malaria remains one of the greatest public health challenges.",
        "translation": "ریشه‌کنی مالاریا یکی از بزرگ‌ترین چالش‌های سلامت عمومی باقی مانده است."
      }
    ]
  },
  {
    "family": "sustain",
    "color": 4,
    "members": [
      "sustain",
      "sustained",
      "sustainable",
      "sustaining",
      "sustainability"
    ],
    "words": [
      {
        "term": "sustain",
        "meaning": "حفظ کردن، تحمل کردن",
        "example": "The economy must sustain growth while protecting the environment.",
        "translation": "اقتصاد باید رشد را حفظ کند در حالی که از محیط زیست محافظت می‌کند."
      },
      {
        "term": "sustained",
        "meaning": "پایدار، مستمر",
        "example": "The patient suffered sustained injuries from the accident.",
        "translation": "بیمار از حادثه آسیب‌های مستمر متحمل شد."
      },
      {
        "term": "sustainable",
        "meaning": "پایدار",
        "example": "The company is committed to sustainable development practices.",
        "translation": "شرکت متعهد به شیوه‌های توسعه پایدار است."
      },
      {
        "term": "sustaining",
        "meaning": "در حال حفظ کردن",
        "example": "The organization is sustaining its operations despite funding cuts.",
        "translation": "سازمان با وجود کاهش بودجه عملیات خود را حفظ می‌کند."
      },
      {
        "term": "sustainability",
        "meaning": "پایداری",
        "example": "Environmental sustainability requires a collective effort from all nations.",
        "translation": "پایداری زیست‌محیطی نیازمند تلاش جمعی همه ملت‌هاست."
      }
    ]
  },
  {
    "family": "exacerbate",
    "color": 5,
    "members": [
      "exacerbate",
      "exacerbated",
      "exacerbates",
      "exacerbating",
      "exacerbation"
    ],
    "words": [
      {
        "term": "exacerbate",
        "meaning": "تشدید کردن",
        "example": "The economic crisis exacerbated the already tense political situation.",
        "translation": "بحران اقتصادی وضعیت سیاسی متشنج را تشدید کرد."
      },
      {
        "term": "exacerbated",
        "meaning": "تشدید‌شده",
        "example": "The patient's condition was exacerbated by delayed treatment.",
        "translation": "وضعیت بیمار با درمان تأخیری تشدید شد."
      },
      {
        "term": "exacerbates",
        "meaning": "تشدید می‌کند",
        "example": "Climate change exacerbates the frequency of natural disasters.",
        "translation": "تغییرات اقلیمی فراوانی بلایای طبیعی را تشدید می‌کند."
      },
      {
        "term": "exacerbating",
        "meaning": "در حال تشدید کردن",
        "example": "The new tax policy is exacerbating inequality in the region.",
        "translation": "سیاست مالیاتی جدید نابرابری در منطقه را تشدید می‌کند."
      },
      {
        "term": "exacerbation",
        "meaning": "تشدید",
        "example": "The exacerbation of symptoms required immediate medical intervention.",
        "translation": "تشدید علائم نیازمند مداخله فوری پزشکی بود."
      }
    ]
  },
  {
    "family": "elevate",
    "color": 6,
    "members": [
      "elevate",
      "elevated",
      "elevates",
      "elevating",
      "elevation"
    ],
    "words": [
      {
        "term": "elevate",
        "meaning": "بالا بردن، ارتقا دادن",
        "example": "The new position will elevate her to a leadership role in the department.",
        "translation": "موقعیت جدید او را به نقشی رهبری در بخش ارتقا خواهد داد."
      },
      {
        "term": "elevated",
        "meaning": "بالا‌رفته، مرتفع",
        "example": "The patient's blood pressure was dangerously elevated.",
        "translation": "فشار خون بیمار به طور خطرناکی بالا رفته بود."
      },
      {
        "term": "elevates",
        "meaning": "بالا می‌برد",
        "example": "Regular exercise elevates mood and reduces stress levels.",
        "translation": "ورزش منظم روحیه را بالا می‌برد و سطح استرس را کاهش می‌دهد."
      },
      {
        "term": "elevating",
        "meaning": "در حال بالا بردن",
        "example": "The company is elevating its standards for product quality.",
        "translation": "شرکت استانداردهای خود را برای کیفیت محصول بالا می‌برد."
      },
      {
        "term": "elevation",
        "meaning": "ارتفاع، ارتقا",
        "example": "The elevation of the mountain makes breathing difficult for visitors.",
        "translation": "ارتفاع کوه تنفس را برای بازدیدکنندگان دشوار می‌کند."
      }
    ]
  },
  {
    "family": "hinder",
    "color": 7,
    "members": [
      "hinder",
      "hindered",
      "hinders",
      "hindering",
      "hindrance"
    ],
    "words": [
      {
        "term": "hinder",
        "meaning": "مانع شدن، بازداشتن",
        "example": "Lack of funding continues to hinder progress on the research project.",
        "translation": "کمبود بودجه همچنان مانع پیشرفت پروژه تحقیقاتی می‌شود."
      },
      {
        "term": "hindered",
        "meaning": "بازداشته‌شده",
        "example": "The rescue efforts were hindered by severe weather conditions.",
        "translation": "تلاش‌های نجات توسط شرایط جوی شدید مختل شد."
      },
      {
        "term": "hinders",
        "meaning": "مانع می‌شود",
        "example": "Excessive regulation hinders innovation in the technology sector.",
        "translation": "مقررات بیش از حد مانع نوآوری در بخش فناوری می‌شود."
      },
      {
        "term": "hindering",
        "meaning": "در حال مانع شدن",
        "example": "The language barrier is hindering communication between the teams.",
        "translation": "مانع زبانی در حال مختل کردن ارتباط بین تیم‌هاست."
      },
      {
        "term": "hindrance",
        "meaning": "مانع، بازدارنده",
        "example": "The lack of infrastructure is a major hindrance to economic development.",
        "translation": "کمبود زیرساخت مانع اصلی توسعه اقتصادی است."
      }
    ]
  },
  {
    "family": "subside",
    "color": 8,
    "members": [
      "subside",
      "subsided",
      "subsides",
      "subsiding"
    ],
    "words": [
      {
        "term": "subside",
        "meaning": "فروکش کردن، آرام گرفتن",
        "example": "The storm finally subsided after three days of heavy rain.",
        "translation": "طوفان پس از سه روز باران شدید در نهایت فروکش کرد."
      },
      {
        "term": "subsided",
        "meaning": "فروکش‌کرده",
        "example": "The swelling subsided gradually after the ice was applied.",
        "translation": "تورم پس از استفاده از یخ به تدریج فروکش کرد."
      },
      {
        "term": "subsides",
        "meaning": "فروکش می‌کند",
        "example": "The pain usually subsides within a few hours after taking the medication.",
        "translation": "درد معمولاً ظرف چند ساعت پس از مصرف دارو فروکش می‌کند."
      },
      {
        "term": "subsiding",
        "meaning": "در حال فروکش کردن",
        "example": "The floodwaters are slowly subsiding, allowing residents to return.",
        "translation": "آب‌های سیل به آرامی در حال فروکش کردن هستند و به ساکنان اجازه بازگشت می‌دهند."
      }
    ]
  },
  {
    "family": "contract",
    "color": 1,
    "members": [
      "contract",
      "contracted",
      "contraction",
      "contracts"
    ],
    "words": [
      {
        "term": "contract",
        "meaning": "قرارداد؛ منقبض شدن",
        "example": "The muscles contract when you exercise, which helps maintain strength.",
        "translation": "عضلات هنگام ورزش منقبض می‌شوند که به حفظ قدرت کمک می‌کند."
      },
      {
        "term": "contracted",
        "meaning": "منقبض‌شده؛ مبتلا‌شده",
        "example": "The patient contracted a severe infection during the hospital stay.",
        "translation": "بیمار در طول اقامت در بیمارستان به عفونت شدیدی مبتلا شد."
      },
      {
        "term": "contraction",
        "meaning": "انقباض",
        "example": "Uterine contractions are a sign that labor has begun.",
        "translation": "انقباضات رحم نشانه آغاز زایمان است."
      },
      {
        "term": "contracts",
        "meaning": "قراردادها؛ منقبض می‌شود",
        "example": "The company signed several contracts with international partners.",
        "translation": "شرکت چندین قرارداد با شرکای بین‌المللی امضا کرد."
      }
    ]
  },
  {
    "family": "impair",
    "color": 2,
    "members": [
      "impair",
      "impaired",
      "impairment",
      "impairs"
    ],
    "words": [
      {
        "term": "impair",
        "meaning": "آسیب زدن، مختل کردن",
        "example": "Chronic alcohol consumption can impair liver function significantly.",
        "translation": "مصرف مزمن الکل می‌تواند عملکرد کبد را به طور قابل‌توجهی مختل کند."
      },
      {
        "term": "impaired",
        "meaning": "مختل‌شده، آسیب‌دیده",
        "example": "The patient has impaired vision due to diabetes.",
        "translation": "بیمار به دلیل دیابت دچار اختلال بینایی شده است."
      },
      {
        "term": "impairment",
        "meaning": "اختلال، نقص",
        "example": "Hearing impairment can affect a child's language development.",
        "translation": "اختلال شنوایی می‌تواند بر رشد زبانی کودک تأثیر بگذارد."
      },
      {
        "term": "impairs",
        "meaning": "مختل می‌کند",
        "example": "Sleep deprivation impairs cognitive performance and decision-making.",
        "translation": "کمبود خواب عملکرد شناختی و تصمیم‌گیری را مختل می‌کند."
      }
    ]
  },
  {
    "family": "resist",
    "color": 3,
    "members": [
      "resist",
      "resistance",
      "resistant",
      "resisted",
      "resistible"
    ],
    "words": [
      {
        "term": "resist",
        "meaning": "مقاومت کردن",
        "example": "The body's immune system resists infections through various mechanisms.",
        "translation": "سیستم ایمنی بدن از طریق مکانیسم‌های مختلف در برابر عفونت‌ها مقاومت می‌کند."
      },
      {
        "term": "resistance",
        "meaning": "مقاومت",
        "example": "The bacteria developed resistance to the antibiotic after repeated exposure.",
        "translation": "باکتری پس از مواجهه مکرر به آنتی‌بیوتیک مقاومت پیدا کرد."
      },
      {
        "term": "resistant",
        "meaning": "مقاوم",
        "example": "Some strains of bacteria are resistant to multiple antibiotics.",
        "translation": "برخی سویه‌های باکتری به چندین آنتی‌بیوتیک مقاوم هستند."
      },
      {
        "term": "resisted",
        "meaning": "مقاومت‌شده",
        "example": "The proposed changes were resisted by the majority of employees.",
        "translation": "تغییرات پیشنهادی توسط اکثریت کارکنان مقاومت شد."
      },
      {
        "term": "resistible",
        "meaning": "قابل مقاومت",
        "example": "The temptation to check social media is almost resistible with self-discipline.",
        "translation": "وسوسه چک کردن رسانه‌های اجتماعی با خودdisciplini تقریباً قابل مقاومت است."
      }
    ]
  },
  {
    "family": "aggravate",
    "color": 4,
    "members": [
      "aggravate",
      "aggravated",
      "aggravates",
      "aggravating",
      "aggravation"
    ],
    "words": [
      {
        "term": "aggravate",
        "meaning": "تشدید کردن، وخیم‌تر کردن",
        "example": "Stress can aggravate existing health conditions such as hypertension.",
        "translation": "استرس می‌تواند شرایط سلامتی موجود مانند فشار خون بالا را تشدید کند."
      },
      {
        "term": "aggravated",
        "meaning": "تشدید‌شده",
        "example": "The patient's asthma was aggravated by the poor air quality.",
        "translation": "آسم بیمار با کیفیت بد هوا تشدید شد."
      },
      {
        "term": "aggravates",
        "meaning": "تشدید می‌کند",
        "example": "Smoking aggravates respiratory diseases and increases the risk of cancer.",
        "translation": "سیگار کشیدن بیماری‌های تنفسی را تشدید می‌کند و خطر سرطان را افزایش می‌دهد."
      },
      {
        "term": "aggravating",
        "meaning": "تشدیدکننده",
        "example": "The aggravating factors included poor nutrition and lack of exercise.",
        "translation": "عوامل تشدیدکننده شامل تغذیه نامناسب و کمبود ورزش بود."
      },
      {
        "term": "aggravation",
        "meaning": "تشدید، وخامت",
        "example": "The aggravation of the conflict led to international intervention.",
        "translation": "تشدید درگیری منجر به مداخله بین‌المللی شد."
      }
    ]
  },
  {
    "family": "decline",
    "color": 5,
    "members": [
      "decline",
      "declined",
      "declines",
      "declining",
      "decline"
    ],
    "words": [
      {
        "term": "decline",
        "meaning": "کاهش یافتن، افت کردن",
        "example": "The birth rate has continued to decline over the past decade.",
        "translation": "نرخ زاد و ولد در دهه گذشته به کاهش ادامه داده است."
      },
      {
        "term": "declined",
        "meaning": "کاهش‌یافته؛ رد‌شده",
        "example": "The patient's health declined rapidly after the diagnosis.",
        "translation": "سلامت بیمار پس از تشخیص به سرعت کاهش یافت."
      },
      {
        "term": "declines",
        "meaning": "کاهش می‌یابد",
        "example": "The effectiveness of the vaccine declines over time.",
        "translation": "اثربخشی واکسن با گذشت زمان کاهش می‌یابد."
      },
      {
        "term": "declining",
        "meaning": "در حال کاهش",
        "example": "The declining population has raised concerns about economic sustainability.",
        "translation": "جمعیت در حال کاهش نگرانی‌هایی درباره پایداری اقتصادی ایجاد کرده است."
      },
      {
        "term": "decline",
        "meaning": "افت، کاهش",
        "example": "The decline in bee populations poses a serious threat to agriculture.",
        "translation": "کاهش جمعیت زنبورها تهدید جدی برای کشاورزی است."
      }
    ]
  },
  {
    "family": "augment",
    "color": 6,
    "members": [
      "augment",
      "augmented",
      "augments",
      "augmentation"
    ],
    "words": [
      {
        "term": "augment",
        "meaning": "افزایش دادن، تقویت کردن",
        "example": "The surgeon decided to augment the procedure with additional imaging techniques.",
        "translation": "جراح تصمیم گرفت روش را با تکنیک‌های تصویربرداری اضافی تقویت کند."
      },
      {
        "term": "augmented",
        "meaning": "افزایش‌یافته",
        "example": "The augmented reality application allows users to visualize furniture in their homes.",
        "translation": "برنامه واقعیت افزوده به کاربران اجازه می‌دهد مبلمان را در خانه‌هایشان تجسم کنند."
      },
      {
        "term": "augments",
        "meaning": "افزایش می‌دهد",
        "example": "The new evidence augments the case for stricter environmental regulations.",
        "translation": "شواهد جدید پرونده مقررات زیست‌محیطی سخت‌گیرانه‌تر را تقویت می‌کند."
      },
      {
        "term": "augmentation",
        "meaning": "افزایش، تقویت",
        "example": "The augmentation of the security system cost the company millions.",
        "translation": "تقویت سیستم امنیتی میلیون‌ها برای شرکت هزینه داشت."
      }
    ]
  },
  {
    "family": "conceal",
    "color": 7,
    "members": [
      "conceal",
      "concealed",
      "conceals",
      "concealing",
      "concealment"
    ],
    "words": [
      {
        "term": "conceal",
        "meaning": "پنهان کردن",
        "example": "The suspect attempted to conceal evidence from the investigators.",
        "translation": "مظنون تلاش کرد شواهد را از بازرسان پنهان کند."
      },
      {
        "term": "concealed",
        "meaning": "پنهان‌شده",
        "example": "The concealed camera recorded the entire incident without anyone noticing.",
        "translation": "دوربین پنهان‌شده کل حادثه را بدون اینکه کسی متوجه شود ثبت کرد."
      },
      {
        "term": "conceals",
        "meaning": "پنهان می‌کند",
        "example": "The report conceals important facts about the company's financial situation.",
        "translation": "گزارش حقایق مهم درباره وضعیت مالی شرکت را پنهان می‌کند."
      },
      {
        "term": "concealing",
        "meaning": "در حال پنهان کردن",
        "example": "He was accused of concealing crucial information from the board.",
        "translation": "او متهم به پنهان کردن اطلاعات حیاتی از هیئت مدیره شد."
      },
      {
        "term": "concealment",
        "meaning": "پنهان‌کاری",
        "example": "The concealment of assets during bankruptcy proceedings is illegal.",
        "translation": "پنهان‌کاری دارایی‌ها در طول مراحل ورشکستگی غیرقانونی است."
      }
    ]
  },
  {
    "family": "eliminate",
    "color": 8,
    "members": [
      "eliminate",
      "eliminated",
      "eliminates",
      "elimination",
      "eliminating"
    ],
    "words": [
      {
        "term": "eliminate",
        "meaning": "حذف کردن، از بین بردن",
        "example": "The new procedure can eliminate the need for invasive surgery.",
        "translation": "روش جدید می‌تواند نیاز به جراحی تهاجمی را حذف کند."
      },
      {
        "term": "eliminated",
        "meaning": "حذف‌شده",
        "example": "The team was eliminated from the tournament after losing the semifinal.",
        "translation": "تیم پس از باخت در نیمه‌نهایی از مسابقات حذف شد."
      },
      {
        "term": "eliminates",
        "meaning": "حذف می‌کند",
        "example": "This software eliminates the risk of human error in data entry.",
        "translation": "این نرم‌افزار خطر خطای انسانی در ورود داده را حذف می‌کند."
      },
      {
        "term": "elimination",
        "meaning": "حذف",
        "example": "The elimination of tariffs boosted trade between the two countries.",
        "translation": "حذف تعرفه‌ها تجارت بین دو کشور را رونق داد."
      },
      {
        "term": "eliminating",
        "meaning": "در حال حذف کردن",
        "example": "The company is eliminating unnecessary positions to reduce costs.",
        "translation": "شرکت در حال حذف موقعیت‌های غیرضروری برای کاهش هزینه‌هاست."
      }
    ]
  },
  {
    "family": "contaminate",
    "color": 1,
    "members": [
      "contaminate",
      "contaminated",
      "contamination",
      "contaminants",
      "contaminating"
    ],
    "words": [
      {
        "term": "contaminate",
        "meaning": "آلوده کردن",
        "example": "Industrial waste can contaminate groundwater and affect entire communities.",
        "translation": "زباله‌های صنعتی می‌توانند آب‌های زیرزمینی را آلوده کنند و کل جوامع را تحت تأثیر قرار دهند."
      },
      {
        "term": "contaminated",
        "meaning": "آلوده",
        "example": "The contaminated water supply caused an outbreak of cholera.",
        "translation": "منبع آب آلوده باعث شیوع وبا شد."
      },
      {
        "term": "contamination",
        "meaning": "آلودگی",
        "example": "The soil contamination was traced back to a nearby chemical plant.",
        "translation": "آلودگی خاک به یک کارخانه شیمیایی مجاور نسبت داده شد."
      },
      {
        "term": "contaminants",
        "meaning": "آلاینده‌ها",
        "example": "The filter removes harmful contaminants from the drinking water.",
        "translation": "فیلتر آلاینده‌های مضر را از آب آشامیدنی حذف می‌کند."
      },
      {
        "term": "contaminating",
        "meaning": "در حال آلوده کردن",
        "example": "The factory was fined for contaminating the river with toxic chemicals.",
        "translation": "کارخانه به دلیل آلوده کردن رودخانه با مواد شیمیایی سمی جریمه شد."
      }
    ]
  },
  {
    "family": "maintain",
    "color": 2,
    "members": [
      "maintain",
      "maintained",
      "maintains",
      "maintaining",
      "maintenance"
    ],
    "words": [
      {
        "term": "maintain",
        "meaning": "حفظ کردن، نگهداری کردن",
        "example": "It is crucial to maintain proper hygiene to prevent the spread of infection.",
        "translation": "حفظ بهداشت مناسب برای جلوگیری از گسترش عفونت حیاتی است."
      },
      {
        "term": "maintained",
        "meaning": "حفظ‌شده",
        "example": "The equipment must be properly maintained to ensure safety.",
        "translation": "تجهیزات باید به درستی نگهداری شوند تا ایمنی تضمین شود."
      },
      {
        "term": "maintains",
        "meaning": "حفظ می‌کند",
        "example": "The hospital maintains high standards of patient care.",
        "translation": "بیمارستان استانداردهای بالایی از مراقبت بیماران را حفظ می‌کند."
      },
      {
        "term": "maintaining",
        "meaning": "در حال حفظ کردن",
        "example": "Maintaining a balanced diet is essential for long-term health.",
        "translation": "حفظ رژیم غذایی متعادل برای سلامت طولانی‌مدت ضروری است."
      },
      {
        "term": "maintenance",
        "meaning": "نگهداری",
        "example": "Regular maintenance of the machinery reduces the risk of breakdowns.",
        "translation": "نگهداری منظم ماشین‌آلات خطر خرابی را کاهش می‌دهد."
      }
    ]
  },
  {
    "family": "deteriorate",
    "color": 3,
    "members": [
      "deteriorate",
      "deteriorated",
      "deteriorating",
      "deterioration"
    ],
    "words": [
      {
        "term": "deteriorate",
        "meaning": "وخیم‌تر شدن، بدتر شدن",
        "example": "The patient's condition began to deteriorate rapidly after the surgery.",
        "translation": "وضعیت بیمار پس از جراحی به سرعت شروع به وخیم‌تر شدن کرد."
      },
      {
        "term": "deteriorated",
        "meaning": "وخیم‌شده",
        "example": "The deteriorated infrastructure requires immediate repair.",
        "translation": "زیرساخت وخیم‌شده نیازمند تعمیر فوری است."
      },
      {
        "term": "deteriorating",
        "meaning": "در حال وخیم‌تر شدن",
        "example": "The deteriorating air quality in the city is a major health concern.",
        "translation": "کیفیت هوای در حال وخیم‌تر شدن شهر یک نگرانی عمده سلامتی است."
      },
      {
        "term": "deterioration",
        "meaning": "وخامت، deterioration",
        "example": "The deterioration of the patient's mental state alarmed the medical team.",
        "translation": "وخامت وضعیت روانی بیمار تیم پزشکی را نگران کرد."
      }
    ]
  },
  {
    "family": "cease",
    "color": 4,
    "members": [
      "cease",
      "ceased",
      "ceases",
      "ceasing",
      "cessation"
    ],
    "words": [
      {
        "term": "cease",
        "meaning": "متوقف کردن، دست کشیدن",
        "example": "The company will cease operations in the region by the end of the year.",
        "translation": "شرکت تا پایان سال عملیات خود را در منطقه متوقف خواهد کرد."
      },
      {
        "term": "ceased",
        "meaning": "متوقف‌شده",
        "example": "The pain ceased after the administration of the medication.",
        "translation": "درد پس از تجویز دارو متوقف شد."
      },
      {
        "term": "ceases",
        "meaning": "متوقف می‌شود",
        "example": "The warranty ceases to be valid if the product is modified.",
        "translation": "ضمانت در صورت تغییر محصول متوقف می‌شود."
      },
      {
        "term": "ceasing",
        "meaning": "در حال متوقف کردن",
        "example": "The factory is ceasing production due to declining demand.",
        "translation": "کارخانه به دلیل کاهش تقاضا تولید را متوقف می‌کند."
      },
      {
        "term": "cessation",
        "meaning": "توقف، قطع",
        "example": "The cessation of hostilities was welcomed by the international community.",
        "translation": "توقف خصومت‌ها توسط جامعه بین‌المللی مورد استقبال قرار گرفت."
      }
    ]
  },
  {
    "family": "restrict",
    "color": 5,
    "members": [
      "restrict",
      "restricted",
      "restricting",
      "restriction",
      "restrictions"
    ],
    "words": [
      {
        "term": "restrict",
        "meaning": "محدود کردن",
        "example": "The new law restricts the sale of tobacco to people under 21.",
        "translation": "قانون جدید فروش تنباکو به افراد زیر ۲۱ سال را محدود می‌کند."
      },
      {
        "term": "restricted",
        "meaning": "محدود",
        "example": "Access to the laboratory is restricted to authorized personnel only.",
        "translation": "دسترسی به آزمایشگاه فقط برای پرسنل مجاز محدود شده است."
      },
      {
        "term": "restricting",
        "meaning": "در حال محدود کردن",
        "example": "The government is restricting imports to protect domestic industries.",
        "translation": "دولت در حال محدود کردن واردات برای حمایت از صنایع داخلی است."
      },
      {
        "term": "restriction",
        "meaning": "محدودیت",
        "example": "Travel restrictions were imposed to contain the spread of the virus.",
        "translation": "محدودیت‌های سفر برای مهار گسترش ویروس اعمال شد."
      },
      {
        "term": "restrictions",
        "meaning": "محدودیت‌ها",
        "example": "The restrictions on freedom of assembly were widely criticized.",
        "translation": "محدودیت‌های آزادی تجمع به طور گسترده مورد انتقاد قرار گرفت."
      }
    ]
  },
  {
    "family": "susceptible",
    "color": 6,
    "members": [
      "susceptible",
      "susceptibility"
    ],
    "words": [
      {
        "term": "susceptible",
        "meaning": "مستعد، آسیب‌پذیر",
        "example": "Young children are particularly susceptible to respiratory infections.",
        "translation": "کودکان خردسال به طور خاص مستعد عفونت‌های تنفسی هستند."
      },
      {
        "term": "susceptibility",
        "meaning": "استعداد، آسیب‌پذیری",
        "example": "Genetic factors influence a person's susceptibility to certain diseases.",
        "translation": "عوامل ژنتیکی بر استعداد فرد به بیماری‌های خاص تأثیر می‌گذارند."
      }
    ]
  },
  {
    "family": "persist",
    "color": 7,
    "members": [
      "persist",
      "persisted",
      "persistence",
      "persistent",
      "persistently"
    ],
    "words": [
      {
        "term": "persist",
        "meaning": "ادامه دادن، پافشاری کردن",
        "example": "The symptoms persist despite the treatment, which concerns the doctors.",
        "translation": "علائم با وجود درمان ادامه دارند که پزشکان را نگران کرده است."
      },
      {
        "term": "persisted",
        "meaning": "ادامه‌یافته",
        "example": "The patient's fever persisted for more than a week.",
        "translation": "تب بیمار بیش از یک هفته ادامه یافت."
      },
      {
        "term": "persistence",
        "meaning": "پایداری، اصرار",
        "example": "The persistence of the infection required a change in antibiotic therapy.",
        "translation": "پایداری عفونت نیازمند تغییر در درمان آنتی‌بیوتیکی بود."
      },
      {
        "term": "persistent",
        "meaning": "پایدار، مداوم",
        "example": "The persistent cough was a warning sign of a more serious condition.",
        "translation": "سرفه مداوم نشانه هشداردهنده وضعیت جدی‌تری بود."
      },
      {
        "term": "persistently",
        "meaning": "به طور مداوم",
        "example": "She persistently complained about the noise despite repeated warnings.",
        "translation": "او به طور مداوم درباره سر و صدا شکایت می‌کرد با وجود هشدارهای مکرر."
      }
    ]
  },
  {
    "family": "abandon",
    "color": 8,
    "members": [
      "abandon",
      "abandoned",
      "abandoning",
      "abandonment",
      "abandons"
    ],
    "words": [
      {
        "term": "abandon",
        "meaning": "رها کردن، ترک کردن",
        "example": "The researchers had to abandon the experiment due to safety concerns.",
        "translation": "محققان مجبور شدند آزمایش را به دلیل نگرانی‌های ایمنی رها کنند."
      },
      {
        "term": "abandoned",
        "meaning": "رها‌شده",
        "example": "The abandoned building became a shelter for homeless people.",
        "translation": "ساختمان رها‌شده به پناهگاهی برای بی‌خانمان‌ها تبدیل شد."
      },
      {
        "term": "abandoning",
        "meaning": "در حال رها کردن",
        "example": "The company is abandoning its traditional business model.",
        "translation": "شرکت در حال رها کردن مدل کسب‌وکار سنتی خود است."
      },
      {
        "term": "abandonment",
        "meaning": "رهاسازی",
        "example": "The abandonment of the project wasted millions of dollars.",
        "translation": "رهاسازی پروژه میلیون‌ها دلار هدر داد."
      },
      {
        "term": "abandons",
        "meaning": "رها می‌کند",
        "example": "The company abandons its old strategy in favor of a new approach.",
        "translation": "شرکت استراتژی قدیمی خود را به نفع رویکرد جدید رها می‌کند."
      }
    ]
  },
  {
    "family": "dismiss",
    "color": 1,
    "members": [
      "dismiss",
      "dismissed",
      "dismissal",
      "dismissible"
    ],
    "words": [
      {
        "term": "dismiss",
        "meaning": "رد کردن، اخراج کردن",
        "example": "The court decided to dismiss the case due to lack of evidence.",
        "translation": "دادگاه تصمیم گرفت پرونده را به دلیل کمبود شواهد رد کند."
      },
      {
        "term": "dismissed",
        "meaning": "رد‌شده، اخراج‌شده",
        "example": "The employee was dismissed for repeated violations of company policy.",
        "translation": "کارمند به دلیل نقض‌های مکرر سیاست شرکت اخراج شد."
      },
      {
        "term": "dismissal",
        "meaning": "رد، اخراج",
        "example": "The dismissal of the complaint surprised the plaintiff's lawyer.",
        "translation": "رد شکایت وکیل شاکی را شگفت‌زده کرد."
      },
      {
        "term": "dismissible",
        "meaning": "قابل رد",
        "example": "The claim was deemed dismissible by the reviewing committee.",
        "translation": "ادعا توسط کمیته بازبینی قابل رد تشخیص داده شد."
      }
    ]
  },
  {
    "family": "ignore",
    "color": 2,
    "members": [
      "ignore",
      "ignored",
      "ignores",
      "ignorance",
      "ignorant"
    ],
    "words": [
      {
        "term": "ignore",
        "meaning": "نادیده گرفتن",
        "example": "The doctor warned that ignoring the symptoms could lead to serious complications.",
        "translation": "پزشک هشدار داد که نادیده گرفتن علائم می‌تواند به عوارض جدی منجر شود."
      },
      {
        "term": "ignored",
        "meaning": "نادیده‌گرفته‌شده",
        "example": "The warning signs were ignored by the management, leading to the accident.",
        "translation": "علائم هشداردهنده توسط مدیریت نادیده گرفته شد و منجر به حادثه شد."
      },
      {
        "term": "ignores",
        "meaning": "نادیده می‌گیرد",
        "example": "The system ignores commands that do not match the required format.",
        "translation": "سیستم دستوراتی را که با قالب مورد نیاز مطابقت ندارند نادیده می‌گیرد."
      },
      {
        "term": "ignorance",
        "meaning": "جهل، ناآگاهی",
        "example": "His ignorance of the basic safety rules caused the accident.",
        "translation": "ناآگاهی او از قوانین اولیه ایمنی باعث حادثه شد."
      },
      {
        "term": "ignorant",
        "meaning": "ناآگاه",
        "example": "The ignorant patient refused to follow the doctor's advice.",
        "translation": "بیمار ناآگاه از پیروی توصیه پزشک امتناع کرد."
      }
    ]
  },
  {
    "family": "contain",
    "color": 3,
    "members": [
      "contain",
      "contained",
      "contains",
      "containing",
      "containment"
    ],
    "words": [
      {
        "term": "contain",
        "meaning": "مهار کردن، شامل بودن",
        "example": "The firefighters worked all night to contain the blaze.",
        "translation": "آتش‌نشانان تمام شب کار کردند تا آتش را مهار کنند."
      },
      {
        "term": "contained",
        "meaning": "مهار‌شده، شامل‌شده",
        "example": "The contained virus did not spread to other areas.",
        "translation": "ویروس مهارشده به مناطق دیگر گسترش نیافت."
      },
      {
        "term": "contains",
        "meaning": "شامل است",
        "example": "The report contains detailed information about the environmental impact.",
        "translation": "گزارش شامل اطلاعات دقیقی درباره تأثیر زیست‌محیطی است."
      },
      {
        "term": "containing",
        "meaning": "شامل",
        "example": "The bottle containing the chemical must be stored carefully.",
        "translation": "بطری حاوی ماده شیمیایی باید با دقت نگهداری شود."
      },
      {
        "term": "containment",
        "meaning": "مهار",
        "example": "The containment of the epidemic required international cooperation.",
        "translation": "مهار اپیدمی نیازمند همکاری بین‌المللی بود."
      }
    ]
  },
  {
    "family": "incidence",
    "color": 4,
    "members": [
      "incidence",
      "incidents",
      "incidence"
    ],
    "words": [
      {
        "term": "incidence",
        "meaning": "میزان بروز، فراوانی",
        "example": "The incidence of lung cancer has increased among young adults.",
        "translation": "میزان بروز سرطان ریه در میان بزرگسالان جوان افزایش یافته است."
      },
      {
        "term": "incidents",
        "meaning": "حوادث",
        "example": "The report documented several safety incidents at the factory.",
        "translation": "گزارش چندین حادثه ایمنی در کارخانه را مستند کرد."
      },
      {
        "term": "incidence",
        "meaning": "بروز",
        "example": "The incidence of diabetes is rising globally due to lifestyle changes.",
        "translation": "بروز دیابت به دلیل تغییرات سبک زندگی در سراسر جهان در حال افزایش است."
      }
    ]
  },
  {
    "family": "initiate",
    "color": 5,
    "members": [
      "initiate",
      "initiated",
      "initiates",
      "initiation",
      "initiatives"
    ],
    "words": [
      {
        "term": "initiate",
        "meaning": "آغاز کردن، شروع کردن",
        "example": "The government decided to initiate an investigation into the corruption allegations.",
        "translation": "دولت تصمیم گرفت تحقیقی درباره اتهامات فساد آغاز کند."
      },
      {
        "term": "initiated",
        "meaning": "آغاز‌شده",
        "example": "The program was initiated to address the needs of underserved communities.",
        "translation": "برنامه برای رسیدگی به نیازهای جوامع کم‌برخوردار آغاز شد."
      },
      {
        "term": "initiates",
        "meaning": "آغاز می‌کند",
        "example": "The immune system initiates a response when it detects a foreign substance.",
        "translation": "سیستم ایمنی هنگام تشخیص ماده خارجی پاسخ را آغاز می‌کند."
      },
      {
        "term": "initiation",
        "meaning": "آغاز",
        "example": "The initiation of the project was delayed due to budget issues.",
        "translation": "آغاز پروژه به دلیل مسائل بودجه به تعویق افتاد."
      },
      {
        "term": "initiatives",
        "meaning": "ابتکارات",
        "example": "The company launched several initiatives to reduce its carbon footprint.",
        "translation": "شرکت چندین ابتکار برای کاهش ردپای کربنی خود راه‌اندازی کرد."
      }
    ]
  },
  {
    "family": "integrate",
    "color": 6,
    "members": [
      "integrate",
      "integrated",
      "integrating",
      "integrity"
    ],
    "words": [
      {
        "term": "integrate",
        "meaning": "یکپارچه کردن، ادغام کردن",
        "example": "The school aims to integrate technology into the curriculum effectively.",
        "translation": "مدرسه هدفش یکپارچه کردن فناوری در برنامه درسی به طور مؤثر است."
      },
      {
        "term": "integrated",
        "meaning": "یکپارچه، ادغام‌شده",
        "example": "The integrated system allows different departments to share data seamlessly.",
        "translation": "سیستم یکپارچه به بخش‌های مختلف اجازه می‌دهد داده‌ها را به یکپارچگی به اشتراک بگذارند."
      },
      {
        "term": "integrating",
        "meaning": "در حال ادغام کردن",
        "example": "The company is integrating its two software platforms into one.",
        "translation": "شرکت دو پلتفرم نرم‌افزاری خود را در یکی ادغام می‌کند."
      },
      {
        "term": "integrity",
        "meaning": "یکپارچگی، درستی",
        "example": "The integrity of the data must be preserved during the transfer.",
        "translation": "یکپارچگی داده‌ها باید در طول انتقال حفظ شود."
      }
    ]
  },
  {
    "family": "contribute",
    "color": 7,
    "members": [
      "contribute",
      "contributed",
      "contribution",
      "contributions",
      "contributing"
    ],
    "words": [
      {
        "term": "contribute",
        "meaning": "کمک کردن، سهم داشتن",
        "example": "Poor diet and lack of exercise contribute to the development of heart disease.",
        "translation": "رژیم غذایی نامناسب و کمبود ورزش به توسعه بیماری قلبی کمک می‌کنند."
      },
      {
        "term": "contributed",
        "meaning": "کمک‌کرده",
        "example": "Several factors contributed to the decline in the bird population.",
        "translation": "چندین عامل به کاهش جمعیت پرندگان کمک کردند."
      },
      {
        "term": "contribution",
        "meaning": "سهم، کمک",
        "example": "The contribution of nurses to patient care is invaluable.",
        "translation": "سهم پرستاران در مراقبت از بیماران بسیار ارزشمند است."
      },
      {
        "term": "contributions",
        "meaning": "مشارکت‌ها",
        "example": "The scientist's contributions to the field of genetics were widely recognized.",
        "translation": "مشارکت‌های دانشمند در زمینه ژنتیک به طور گسترده‌ای شناخته شد."
      },
      {
        "term": "contributing",
        "meaning": "در حال کمک کردن",
        "example": "The contributing factors to the accident are still under investigation.",
        "translation": "عوامل کمک‌کننده به حادثه هنوز تحت بررسی هستند."
      }
    ]
  },
  {
    "family": "disrupt",
    "color": 8,
    "members": [
      "disrupt",
      "disrupted",
      "disrupting",
      "disruption",
      "disruptive"
    ],
    "words": [
      {
        "term": "disrupt",
        "meaning": "مختل کردن",
        "example": "The strike disrupted public transportation services across the city.",
        "translation": "اعتصاب خدمات حمل‌ونقل عمومی را در سراسر شهر مختل کرد."
      },
      {
        "term": "disrupted",
        "meaning": "مختل‌شده",
        "example": "The disrupted supply chain caused delays in production.",
        "translation": "زنجیره تأمین مختل‌شده باعث تأخیر در تولید شد."
      },
      {
        "term": "disrupting",
        "meaning": "در حال مختل کردن",
        "example": "The protesters were disrupting the normal flow of traffic.",
        "translation": "معترضان جریان عادی ترافیک را مختل می‌کردند."
      },
      {
        "term": "disruption",
        "meaning": "اختلال",
        "example": "The disruption of power supply affected thousands of homes.",
        "translation": "اختلال در تأمین برق هزاران خانه را تحت تأثیر قرار داد."
      },
      {
        "term": "disruptive",
        "meaning": "مخرب، مختل‌کننده",
        "example": "The disruptive behavior of the student required parental intervention.",
        "translation": "رفتار مخرب دانش‌آموز نیازمند مداخله والدین بود."
      }
    ]
  },
  {
    "family": "disseminate",
    "color": 1,
    "members": [
      "disseminate",
      "disseminated",
      "disseminating",
      "dissemination"
    ],
    "words": [
      {
        "term": "disseminate",
        "meaning": "انتشار دادن، پراکنده کردن",
        "example": "The organization disseminates health information through social media channels.",
        "translation": "سازمان اطلاعات بهداشتی را از طریق کانال‌های رسانه‌های اجتماعی منتشر می‌کند."
      },
      {
        "term": "disseminated",
        "meaning": "منتشر‌شده",
        "example": "The research findings were disseminated to the medical community.",
        "translation": "یافته‌های تحقیق به جامعه پزشکی منتشر شد."
      },
      {
        "term": "disseminating",
        "meaning": "در حال انتشار دادن",
        "example": "The agency is disseminating warnings about the approaching storm.",
        "translation": "آژانس هشدارهایی درباره طوفان در حال نزدیک شدن منتشر می‌کند."
      },
      {
        "term": "dissemination",
        "meaning": "انتشار",
        "example": "The dissemination of false information can cause public panic.",
        "translation": "انتشار اطلاعات نادرست می‌تواند باعث وحشت عمومی شود."
      }
    ]
  },
  {
    "family": "fatal",
    "color": 2,
    "members": [
      "fatal",
      "fatality",
      "fatally"
    ],
    "words": [
      {
        "term": "fatal",
        "meaning": "کشنده، مهلک",
        "example": "The disease can be fatal if not treated promptly.",
        "translation": "این بیماری در صورت عدم درمان به موقع می‌تواند کشنده باشد."
      },
      {
        "term": "fatality",
        "meaning": "مرگ‌ومیر",
        "example": "The fatality rate from the infection has decreased with new treatments.",
        "translation": "نرخ مرگ‌ومیر ناشی از عفونت با درمان‌های جدید کاهش یافته است."
      },
      {
        "term": "fatally",
        "meaning": "به طور کشنده",
        "example": "The driver was fatally injured in the collision.",
        "translation": "راننده در برخورد به طور کشنده مجروح شد."
      }
    ]
  },
  {
    "family": "accomplish",
    "color": 3,
    "members": [
      "accomplish",
      "accomplished",
      "accomplishment",
      "accomplishments"
    ],
    "words": [
      {
        "term": "accomplish",
        "meaning": "انجام دادن، به انجام رساندن",
        "example": "The team worked tirelessly to accomplish the project ahead of schedule.",
        "translation": "تیم بی‌وقفه کار کرد تا پروژه را پیش از موعد به انجام رساند."
      },
      {
        "term": "accomplished",
        "meaning": "accomplished، ماهر",
        "example": "She is an accomplished surgeon with over twenty years of experience.",
        "translation": "او جراح ماهری با بیش از بیست سال تجربه است."
      },
      {
        "term": "accomplishment",
        "meaning": "دستاورد",
        "example": "Completing the marathon was a major accomplishment for the beginner.",
        "translation": "تکمیل ماراتن دستاورد بزرگی برای مبتدی بود."
      },
      {
        "term": "accomplishments",
        "meaning": "دستاوردها",
        "example": "His accomplishments in the field of physics earned him international recognition.",
        "translation": "دستاوردهای او در زمینه فیزیک برایش شناخت بین‌المللی به ارمغان آورد."
      }
    ]
  },
  {
    "family": "approve",
    "color": 4,
    "members": [
      "approve",
      "approval",
      "approved",
      "approving"
    ],
    "words": [
      {
        "term": "approve",
        "meaning": "تأیید کردن، تصویب کردن",
        "example": "The committee voted to approve the new budget proposal.",
        "translation": "کمیته رأی به تأیید پیشنهاد بودجه جدید داد."
      },
      {
        "term": "approval",
        "meaning": "تأیید، تصویب",
        "example": "The drug requires approval from the regulatory agency before it can be marketed.",
        "translation": "دارو قبل از عرضه به بازار نیازمند تأیید آژانس نظارتی است."
      },
      {
        "term": "approved",
        "meaning": "تأیید‌شده",
        "example": "The approved treatment plan includes surgery followed by rehabilitation.",
        "translation": "برنامه درمانی تأییدشده شامل جراحی و سپس توان‌بخشی است."
      },
      {
        "term": "approving",
        "meaning": "در حال تأیید کردن",
        "example": "The board is approving the new strategic plan for the coming year.",
        "translation": "هیئت مدیره در حال تأیید برنامه استراتژیک جدید برای سال آینده است."
      }
    ]
  },
  {
    "family": "distort",
    "color": 5,
    "members": [
      "distort",
      "distorted",
      "distortion"
    ],
    "words": [
      {
        "term": "distort",
        "meaning": "تحریف کردن",
        "example": "The media sometimes distorts facts to attract more viewers.",
        "translation": "رسانه‌ها گاهی حقایق را تحریف می‌کنند تا بینندگان بیشتری جذب کنند."
      },
      {
        "term": "distorted",
        "meaning": "تحریف‌شده",
        "example": "The distorted interpretation of the study's results led to public confusion.",
        "translation": "تفسیر تحریف‌شده نتایج مطالعه منجر به سردرگمی عمومی شد."
      },
      {
        "term": "distortion",
        "meaning": "تحریف",
        "example": "The lens creates a distortion of the image at the edges.",
        "translation": "لنز اعوجاجی در لبه‌های تصویر ایجاد می‌کند."
      }
    ]
  },
  {
    "family": "implicate",
    "color": 6,
    "members": [
      "implicate",
      "implicated",
      "implication",
      "implications",
      "implication"
    ],
    "words": [
      {
        "term": "implicate",
        "meaning": "implicated، درگیر کردن",
        "example": "The investigation implicated several senior officials in the scandal.",
        "translation": "تحقیق چندین مقام ارشد را در رسوایی درگیر کرد."
      },
      {
        "term": "implicated",
        "meaning": "درگیر‌شده",
        "example": "The implicated employees were suspended pending further investigation.",
        "translation": "کارکنان درگیرشده تا بررسی بیشتر به حالت تعلیق درآمدند."
      },
      {
        "term": "implication",
        "meaning": "پیامد، دلالت",
        "example": "The economic implications of the new policy are far-reaching.",
        "translation": "پیامدهای اقتصادی سیاست جدید بسیار گسترده است."
      },
      {
        "term": "implications",
        "meaning": "پیامدها",
        "example": "The health implications of air pollution require immediate action.",
        "translation": "پیامدهای بهداشتی آلودگی هوا نیازمند اقدام فوری است."
      },
      {
        "term": "implication",
        "meaning": "پیامد",
        "example": "The economic implications of the new healthcare policy are significant.",
        "translation": "پیامدهای اقتصادی سیاست جدید بهداشتی قابل‌توجه است."
      }
    ]
  },
  {
    "family": "invade",
    "color": 7,
    "members": [
      "invade",
      "invaded",
      "invaders",
      "invasion"
    ],
    "words": [
      {
        "term": "invade",
        "meaning": "حمله کردن، تهاجم کردن",
        "example": "The bacteria can invade the bloodstream and cause systemic infection.",
        "translation": "باکتری می‌تواند به جریان خون حمله کند و عفونت سیستمیک ایجاد کند."
      },
      {
        "term": "invaded",
        "meaning": "مورد تهاجم قرار‌گرفته",
        "example": "The country was invaded by foreign forces, leading to years of conflict.",
        "translation": "کشور توسط نیروهای خارجی مورد تهاجم قرار گرفت که به سال‌ها درگیری منجر شد."
      },
      {
        "term": "invaders",
        "meaning": "مهاجمان",
        "example": "The body's immune system recognizes and destroys foreign invaders.",
        "translation": "سیستم ایمنی بدن مهاجمان خارجی را شناسایی و نابود می‌کند."
      },
      {
        "term": "invasion",
        "meaning": "تهاجم، حمله",
        "example": "The invasion of privacy by tech companies has raised serious concerns.",
        "translation": "نقض حریم خصوصی توسط شرکت‌های فناوری نگرانی‌های جدی ایجاد کرده است."
      }
    ]
  },
  {
    "family": "restore",
    "color": 8,
    "members": [
      "restore",
      "restored",
      "restores",
      "restoring",
      "restoration"
    ],
    "words": [
      {
        "term": "restore",
        "meaning": "بازگرداندن، ترمیم کردن",
        "example": "The surgeon managed to restore the patient's vision through a delicate procedure.",
        "translation": "جراح موفق شد بینایی بیمار را از طریق یک عمل ظریف بازگرداند."
      },
      {
        "term": "restored",
        "meaning": "بازگردانده‌شده",
        "example": "The old building was carefully restored to its original condition.",
        "translation": "ساختمان قدیمی با دقت به وضعیت اولیه خود بازگردانده شد."
      },
      {
        "term": "restores",
        "meaning": "بازمی‌گرداند",
        "example": "The treatment restores the normal function of the kidneys.",
        "translation": "درمان عملکرد طبیعی کلیه‌ها را بازمی‌گرداند."
      },
      {
        "term": "restoring",
        "meaning": "در حال بازگرداندن",
        "example": "The team is restoring the damaged ecosystem to its natural state.",
        "translation": "تیم در حال بازگرداندن اکوسیستم آسیب‌دیده به حالت طبیعی آن است."
      },
      {
        "term": "restoration",
        "meaning": "بازسازی، ترمیم",
        "example": "The restoration of the historic monument took five years to complete.",
        "translation": "بازسازی بنای تاریخی پنج سال طول کشید."
      }
    ]
  },
  {
    "family": "survive",
    "color": 1,
    "members": [
      "survive",
      "survival",
      "survived",
      "survives",
      "surviving"
    ],
    "words": [
      {
        "term": "survive",
        "meaning": "زنده ماندن، جان سالم به در بردن",
        "example": "The patient survived the surgery against all odds.",
        "translation": "بیمار برخلاف همه احتمال‌ها از جراحی جان سالم به در برد."
      },
      {
        "term": "survival",
        "meaning": "بقا",
        "example": "The survival rate for this type of cancer has improved significantly.",
        "translation": "نرخ بقا برای این نوع سرطان به طور قابل‌توجهی بهبود یافته است."
      },
      {
        "term": "survived",
        "meaning": "زنده‌مانده",
        "example": "The survived passengers were immediately taken to the hospital.",
        "translation": "مسافران زنده‌مانده فوراً به بیمارستان منتقل شدند."
      },
      {
        "term": "survives",
        "meaning": "زنده می‌ماند",
        "example": "The virus survives on surfaces for several hours.",
        "translation": "ویروس چندین ساعت روی سطوح زنده می‌ماند."
      },
      {
        "term": "surviving",
        "meaning": "بازمانده",
        "example": "The surviving family members were notified of the accident.",
        "translation": "اعضای بازمانده خانواده از حادثه مطلع شدند."
      }
    ]
  },
  {
    "family": "tranquil",
    "color": 2,
    "members": [
      "tranquil",
      "tranquility",
      "tranquilized"
    ],
    "words": [
      {
        "term": "tranquil",
        "meaning": "آرام، ساکت",
        "example": "The tranquil setting of the garden provides a perfect escape from city life.",
        "translation": "محیط آرام باغ فراری عالی از زندگی شهری فراهم می‌کند."
      },
      {
        "term": "tranquility",
        "meaning": "آرامش",
        "example": "The tranquility of the lake was interrupted by the sound of motorboats.",
        "translation": "آرامش دریاچه با صدای قایق‌های موتوری قطع شد."
      },
      {
        "term": "tranquilized",
        "meaning": "آرام‌شده (با دارو)",
        "example": "The agitated patient was tranquilized to prevent self-harm.",
        "translation": "بیمار آشفته با دارو آرام شد تا از خودآزاری جلوگیری شود."
      }
    ]
  },
  {
    "family": "inhibit",
    "color": 3,
    "members": [
      "inhibit",
      "inhibited",
      "inhibiting",
      "inhibition",
      "inhibitions"
    ],
    "words": [
      {
        "term": "inhibit",
        "meaning": "مهار کردن، جلوگیری کردن",
        "example": "Certain chemicals can inhibit the growth of bacteria in food.",
        "translation": "مواد شیمیایی خاصی می‌توانند رشد باکتری‌ها در غذا را مهار کنند."
      },
      {
        "term": "inhibited",
        "meaning": "مهار‌شده",
        "example": "The enzyme is inhibited by the presence of certain metal ions.",
        "translation": "آنزیم با حضور برخی یون‌های فلزی مهار می‌شود."
      },
      {
        "term": "inhibiting",
        "meaning": "در حال مهار کردن",
        "example": "The drug works by inhibiting the replication of the virus.",
        "translation": "دارو با مهار تکثیر ویروس عمل می‌کند."
      },
      {
        "term": "inhibition",
        "meaning": "مهار",
        "example": "The inhibition of the immune response can lead to increased vulnerability.",
        "translation": "مهار پاسخ ایمنی می‌تواند به آسیب‌پذیری بیشتر منجر شود."
      },
      {
        "term": "inhibitions",
        "meaning": "موانع، بازداری‌ها",
        "example": "The medication helped the patient overcome his social inhibitions.",
        "translation": "دارو به بیمار کمک کرد بر موانع اجتماعی خود غلبه کند."
      }
    ]
  },
  {
    "family": "avoid",
    "color": 4,
    "members": [
      "avoid",
      "avoidance",
      "avoided",
      "avoids"
    ],
    "words": [
      {
        "term": "avoid",
        "meaning": "اجتناب کردن",
        "example": "It is important to avoid contact with infected individuals.",
        "translation": "مهم است از تماس با افراد آلوده اجتناب شود."
      },
      {
        "term": "avoidance",
        "meaning": "اجتناب",
        "example": "The avoidance of gluten is essential for people with celiac disease.",
        "translation": "اجتناب از گلوتن برای افراد با بیماری سلیاک ضروری است."
      },
      {
        "term": "avoided",
        "meaning": "اجتناب‌شده",
        "example": "The accident was narrowly avoided by the quick reaction of the driver.",
        "translation": "حادثه با واکنش سریع راننده به سختی اجتناب شد."
      },
      {
        "term": "avoids",
        "meaning": "اجتناب می‌کند",
        "example": "The system avoids duplication of data by using a unique identifier.",
        "translation": "سیستم با استفاده از شناسه منحصربه‌فرد از تکرار داده‌ها اجتناب می‌کند."
      }
    ]
  },
  {
    "family": "aggregate",
    "color": 5,
    "members": [
      "aggregate",
      "aggregated",
      "aggregates",
      "aggregations"
    ],
    "words": [
      {
        "term": "aggregate",
        "meaning": "جمع کردن، جمع کل",
        "example": "The study aggregates data from over twenty different sources.",
        "translation": "مطالعه داده‌ها را از بیش از بیست منبع مختلف جمع‌آوری می‌کند."
      },
      {
        "term": "aggregated",
        "meaning": "تجمیع‌شده",
        "example": "The aggregated results showed a significant improvement in patient outcomes.",
        "translation": "نتایج تجمیع‌شده بهبود قابل‌توجهی در پیامدهای بیماران نشان داد."
      },
      {
        "term": "aggregates",
        "meaning": "جمع‌ها",
        "example": "The data aggregates reveal patterns that individual studies may miss.",
        "translation": "تجمع داده‌ها الگوهایی را آشکار می‌کند که مطالعات فردی ممکن است از دست بدهند."
      },
      {
        "term": "aggregations",
        "meaning": "تجمعات",
        "example": "The aggregations of platelets form a clot at the site of injury.",
        "translation": "تجمعات پلاکت‌ها لخته‌ای در محل آسیب تشکیل می‌دهند."
      }
    ]
  },
  {
    "family": "hazard",
    "color": 6,
    "members": [
      "hazard",
      "hazardous",
      "hazards",
      "hazardously"
    ],
    "words": [
      {
        "term": "hazard",
        "meaning": "خطر",
        "example": "Smoking is a significant health hazard that affects millions of people.",
        "translation": "سیگار کشیدن یک خطر بهداشتی مهم است که میلیون‌ها نفر را تحت تأثیر قرار می‌دهد."
      },
      {
        "term": "hazardous",
        "meaning": "خطرناک",
        "example": "The disposal of hazardous waste requires special procedures.",
        "translation": "دفع زباله‌های خطرناک نیازمند رویه‌های ویژه است."
      },
      {
        "term": "hazards",
        "meaning": "خطرات",
        "example": "The report outlines the hazards of prolonged exposure to radiation.",
        "translation": "گزارش خطرات مواجهه طولانی‌مدت با تشعشع را شرح می‌دهد."
      },
      {
        "term": "hazardously",
        "meaning": "به طور خطرناک",
        "example": "The chemicals were hazardously stored without proper labeling.",
        "translation": "مواد شیمیایی به طور خطرناک بدون برچسب‌گذاری مناسب نگهداری شدند."
      }
    ]
  },
  {
    "family": "afflict",
    "color": 7,
    "members": [
      "afflict",
      "afflicted",
      "affliction",
      "afflictions",
      "afflicts"
    ],
    "words": [
      {
        "term": "afflict",
        "meaning": "رنج دادن، مبتلا کردن",
        "example": "The disease afflicts millions of people worldwide every year.",
        "translation": "این بیماری سالانه میلیون‌ها نفر را در سراسر جهان مبتلا می‌کند."
      },
      {
        "term": "afflicted",
        "meaning": "مبتلا، رنج‌دیده",
        "example": "The program provides support for children afflicted with rare diseases.",
        "translation": "این برنامه برای کودکان مبتلا به بیماری‌های نادر حمایت فراهم می‌کند."
      },
      {
        "term": "affliction",
        "meaning": "رنج، مصیبت",
        "example": "Chronic pain is a terrible affliction that affects every aspect of life.",
        "translation": "درد مزمن رنج وحشتناکی است که هر جنبه‌ای از زندگی را تحت تأثیر قرار می‌دهد."
      },
      {
        "term": "afflictions",
        "meaning": "رنج‌ها",
        "example": "The community has endured many afflictions over the centuries.",
        "translation": "این جامعه در طول قرن‌ها رنج‌های زیادی را تحمل کرده است."
      },
      {
        "term": "afflicts",
        "meaning": "مبتلا می‌کند",
        "example": "The condition afflicts approximately one in every thousand children.",
        "translation": "این بیماری تقریباً یک در هر هزار کودک را مبتلا می‌کند."
      }
    ]
  },
  {
    "family": "manifest",
    "color": 8,
    "members": [
      "manifest",
      "manifestation",
      "manifestations",
      "manifesting"
    ],
    "words": [
      {
        "term": "manifest",
        "meaning": "بروز دادن، آشکار شدن",
        "example": "The symptoms of the disease may manifest years after the initial infection.",
        "translation": "علائم بیماری ممکن است سال‌ها پس از عفونت اولیه بروز دهند."
      },
      {
        "term": "manifestation",
        "meaning": "تظاهر، نشانه",
        "example": "Fever is a common manifestation of many infections.",
        "translation": "تب نشانه شایعی از بسیاری عفونت‌هاست."
      },
      {
        "term": "manifestations",
        "meaning": "تظاهرات، نشانه‌ها",
        "example": "The clinical manifestations of the disorder vary widely among patients.",
        "translation": "تظاهرات بالینی اختلال در میان بیماران بسیار متفاوت است."
      },
      {
        "term": "manifesting",
        "meaning": "در حال بروز دادن",
        "example": "The patient is manifesting signs of respiratory distress.",
        "translation": "بیمار در حال بروز دادن علائم دیسترس تنفسی است."
      }
    ]
  },
  {
    "family": "superficial",
    "color": 1,
    "members": [
      "superficial",
      "superficially"
    ],
    "words": [
      {
        "term": "superficial",
        "meaning": "سطحی",
        "example": "The superficial wound healed quickly without leaving a scar.",
        "translation": "زخم سطحی به سرعت بدون برجای گذاشتن جای زخم بهبود یافت."
      },
      {
        "term": "superficially",
        "meaning": "به طور سطحی",
        "example": "The two conditions appear superficially similar but differ in their underlying causes.",
        "translation": "دو بیماری به طور سطحی مشابه به نظر می‌رسند اما در علل زمینه‌ای متفاوتند."
      }
    ]
  },
  {
    "family": "potentiate",
    "color": 2,
    "members": [
      "potentiate",
      "potentiated",
      "potentiation"
    ],
    "words": [
      {
        "term": "potentiate",
        "meaning": "تقویت کردن، تشدید کردن",
        "example": "The drug potentiates the effects of anesthesia, requiring careful dosage adjustment.",
        "translation": "دارو اثرات بی‌هوشی را تقویت می‌کند و نیازمند تنظیم دقیق دوز است."
      },
      {
        "term": "potentiated",
        "meaning": "تقویت‌شده",
        "example": "The effect was potentiated by the addition of the second compound.",
        "translation": "اثر با افزودن ترکیب دوم تقویت شد."
      },
      {
        "term": "potentiation",
        "meaning": "تقویت",
        "example": "The potentiation of the immune response is the goal of the new vaccine.",
        "translation": "تقویت پاسخ ایمنی هدف واکسن جدید است."
      }
    ]
  },
  {
    "family": "provoke",
    "color": 3,
    "members": [
      "provoke",
      "provoked",
      "provokes",
      "provoking",
      "provocation"
    ],
    "words": [
      {
        "term": "provoke",
        "meaning": "برانگیختن، تحریک کردن",
        "example": "The controversial statement provoked strong reactions from the audience.",
        "translation": "سخنان بحث‌برانگیز واکنش‌های شدیدی از سوی مخاطبان برانگیخت."
      },
      {
        "term": "provoked",
        "meaning": "برانگیخته",
        "example": "The patient was provoked by the loud noise, leading to an anxiety attack.",
        "translation": "بیمار با صدای بلند برانگیخته شد و به حمله اضطرابی دچار شد."
      },
      {
        "term": "provokes",
        "meaning": "برمی‌انگیزد",
        "example": "The allergen provokes an immune response in sensitive individuals.",
        "translation": "آلرژن در افراد حساس پاسخ ایمنی برمی‌انگیزد."
      },
      {
        "term": "provoking",
        "meaning": "برانگیزنده",
        "example": "The provoking stimulus was identified as the cause of the allergic reaction.",
        "translation": "محرک برانگیزنده به عنوان علت واکنش آلرژیک شناسایی شد."
      },
      {
        "term": "provocation",
        "meaning": "تحریک",
        "example": "The provocation of the immune system can lead to autoimmune diseases.",
        "translation": "تحریک سیستم ایمنی می‌تواند به بیماری‌های خودایمنی منجر شود."
      }
    ]
  },
  {
    "family": "challenge",
    "color": 4,
    "members": [
      "challenge",
      "challenged",
      "challenging",
      "challenges"
    ],
    "words": [
      {
        "term": "challenge",
        "meaning": "به چالش کشیدن",
        "example": "The new findings challenge the traditional understanding of the disease's origin.",
        "translation": "یافته‌های جدید درک سنتی از منشأ بیماری را به چالش می‌کشند."
      },
      {
        "term": "challenged",
        "meaning": "به چالش‌کشیده‌شده",
        "example": "The theory was challenged by several independent research groups.",
        "translation": "این نظریه توسط چندین گروه تحقیقاتی مستقل به چالش کشیده شد."
      },
      {
        "term": "challenging",
        "meaning": "چالش‌برانگیز",
        "example": "Treating drug-resistant infections is a challenging task for physicians.",
        "translation": "درمان عفونت‌های مقاوم به دارو وظیفه چالش‌برانگیزی برای پزشکان است."
      },
      {
        "term": "challenges",
        "meaning": "چالش‌ها",
        "example": "The health system faces numerous challenges in providing equitable care.",
        "translation": "سیستم بهداشتی با چالش‌های متعددی در ارائه مراقبت عادلانه روبروست."
      }
    ]
  },
  {
    "family": "commence",
    "color": 5,
    "members": [
      "commence",
      "commenced",
      "commencement"
    ],
    "words": [
      {
        "term": "commence",
        "meaning": "آغاز کردن، شروع کردن",
        "example": "The clinical trial will commence next month after final approval.",
        "translation": "کارآزمایی بالینی پس از تأیید نهایی ماه آینده آغاز خواهد شد."
      },
      {
        "term": "commenced",
        "meaning": "آغاز‌شده",
        "example": "The surgery commenced at 8 AM and lasted for four hours.",
        "translation": "جراحی ساعت ۸ صبح آغاز شد و چهار ساعت به طول انجامید."
      },
      {
        "term": "commencement",
        "meaning": "آغاز",
        "example": "The commencement of the treatment significantly improved the patient's condition.",
        "translation": "آغاز درمان وضعیت بیمار را به طور قابل‌توجهی بهبود بخشید."
      }
    ]
  },
  {
    "family": "deficient",
    "color": 6,
    "members": [
      "deficient",
      "deficiency",
      "deficiencies"
    ],
    "words": [
      {
        "term": "deficient",
        "meaning": "کمبود‌دار، ناقص",
        "example": "The patient was deficient in vitamin D, which explained the bone pain.",
        "translation": "بیمار کمبود ویتامین D داشت که درد استخوان را توضیح می‌داد."
      },
      {
        "term": "deficiency",
        "meaning": "کمبود، نقص",
        "example": "Iron deficiency is one of the most common nutritional disorders worldwide.",
        "translation": "کمبود آهن یکی از شایع‌ترین اختلالات تغذیه‌ای در سراسر جهان است."
      },
      {
        "term": "deficiencies",
        "meaning": "کمبودها، نقص‌ها",
        "example": "The report identified several deficiencies in the hospital's infection control protocols.",
        "translation": "گزارش چندین نقص در پروتکل‌های کنترل عفونت بیمارستان را شناسایی کرد."
      }
    ]
  },
  {
    "family": "intervene",
    "color": 7,
    "members": [
      "intervene",
      "intervened",
      "intervention",
      "interventions",
      "intervene"
    ],
    "words": [
      {
        "term": "intervene",
        "meaning": "مداخله کردن",
        "example": "The doctor decided to intervene surgically when the medication failed to work.",
        "translation": "پزشک تصمیم گرفت زمانی که دارو مؤثر نبود جراحی مداخله کند."
      },
      {
        "term": "intervened",
        "meaning": "مداخله‌کرده",
        "example": "The government intervened to prevent the collapse of the banking system.",
        "translation": "دولت مداخله کرد تا از فروپاشی سیستم بانکی جلوگیری کند."
      },
      {
        "term": "intervention",
        "meaning": "مداخله",
        "example": "Early intervention is crucial in preventing the progression of the disease.",
        "translation": "مداخله زودهنگام در جلوگیری از پیشرفت بیماری حیاتی است."
      },
      {
        "term": "interventions",
        "meaning": "مداخلات",
        "example": "The study evaluated the effectiveness of various lifestyle interventions.",
        "translation": "مطالعه اثربخشی مداخلات مختلف سبک زندگی را ارزیابی کرد."
      },
      {
        "term": "intervene",
        "meaning": "مداخله کردن",
        "example": "The doctor decided to intervene immediately when the patient's condition worsened.",
        "translation": "پزشک تصمیم گرفت وقتی وضعیت بیمار وخیم شد فوراً مداخله کند."
      }
    ]
  },
  {
    "family": "intimidate",
    "color": 8,
    "members": [
      "intimidate",
      "intimidating",
      "intimidation"
    ],
    "words": [
      {
        "term": "intimidate",
        "meaning": "مرعوب کردن، تهدید کردن",
        "example": "The suspect tried to intimidate the witness into changing her testimony.",
        "translation": "مظنون تلاش کرد شاهد را برای تغییر شهادتش مرعوب کند."
      },
      {
        "term": "intimidating",
        "meaning": "ترسناک",
        "example": "The large hospital environment can be intimidating for young patients.",
        "translation": "محیط بزرگ بیمارستان می‌تواند برای بیماران جوان ترسناک باشد."
      },
      {
        "term": "intimidation",
        "meaning": "ارعاب",
        "example": "The intimidation of medical staff by patients has become a serious concern.",
        "translation": "ارعاب کارکنان پزشکی توسط بیماران به نگرانی جدی تبدیل شده است."
      }
    ]
  },
  {
    "family": "adverse",
    "color": 1,
    "members": [
      "adverse",
      "adversity"
    ],
    "words": [
      {
        "term": "adverse",
        "meaning": "نامطلوب، مخالف",
        "example": "The medication may cause adverse effects in some patients.",
        "translation": "دارو ممکن است در برخی بیماران عوارض نامطلوب ایجاد کند."
      },
      {
        "term": "adversity",
        "meaning": "سختی، ناملایمات",
        "example": "The patient showed remarkable resilience in the face of adversity.",
        "translation": "بیمار انعطاف‌پذیری قابل‌توجهی در مواجهه با سختی نشان داد."
      }
    ]
  },
  {
    "family": "elicit",
    "color": 2,
    "members": [
      "elicit",
      "elicited",
      "elicitation"
    ],
    "words": [
      {
        "term": "elicit",
        "meaning": "برانگیختن، استخراج کردن",
        "example": "The researcher tried to elicit honest responses from the participants.",
        "translation": "محقق تلاش کرد پاسخ‌های صادقانه‌ای از شرکت‌کنندگان برانگیزد."
      },
      {
        "term": "elicited",
        "meaning": "برانگیخته",
        "example": "The treatment elicited a strong immune response in most patients.",
        "translation": "درمان پاسخ ایمنی قوی در اکثر بیماران برانگیخت."
      },
      {
        "term": "elicitation",
        "meaning": "استخراج",
        "example": "The elicitation of detailed patient histories is essential for accurate diagnosis.",
        "translation": "استخراج شرح‌حال دقیق بیماران برای تشخیص صحیح ضروری است."
      }
    ]
  },
  {
    "family": "hamper",
    "color": 3,
    "members": [
      "hamper",
      "hampered"
    ],
    "words": [
      {
        "term": "hamper",
        "meaning": "مانع شدن، مشکل ایجاد کردن",
        "example": "The lack of proper equipment hampered the rescue operation.",
        "translation": "کمبود تجهیزات مناسب عملیات نجات را مختل کرد."
      },
      {
        "term": "hampered",
        "meaning": "مختل‌شده",
        "example": "The research was hampered by insufficient funding and staff shortages.",
        "translation": "تحقیق توسط کمبود بودجه و کمبود کارکنان مختل شد."
      }
    ]
  },
  {
    "family": "undermine",
    "color": 4,
    "members": [
      "undermine",
      "undermined"
    ],
    "words": [
      {
        "term": "undermine",
        "meaning": "تضعیف کردن، سست کردن",
        "example": "The constant criticism undermined the patient's confidence in the treatment plan.",
        "translation": "انتقاد مداوم اعتماد بیمار به برنامه درمانی را تضعیف کرد."
      },
      {
        "term": "undermined",
        "meaning": "تضعیف‌شده",
        "example": "The effectiveness of the vaccine was undermined by improper storage.",
        "translation": "اثربخشی واکسن با نگهداری نامناسب تضعیف شد."
      }
    ]
  },
  {
    "family": "remedy",
    "color": 5,
    "members": [
      "remedy",
      "remedial",
      "remedies",
      "remediation"
    ],
    "words": [
      {
        "term": "remedy",
        "meaning": "درمان، راه‌حل",
        "example": "The new drug offers a promising remedy for patients with resistant infections.",
        "translation": "داروی جدید درمان امیدوارکننده‌ای برای بیماران با عفونت‌های مقاوم ارائه می‌دهد."
      },
      {
        "term": "remedial",
        "meaning": "اصلاحی، جبرانی",
        "example": "The school offers remedial classes for students who need extra help.",
        "translation": "مدرسه کلاس‌های جبرانی برای دانش‌آموزانی که نیاز به کمک اضافی دارند ارائه می‌دهد."
      },
      {
        "term": "remedies",
        "meaning": "درمان‌ها، راه‌حل‌ها",
        "example": "Home remedies can sometimes relieve minor ailments but are no substitute for medical care.",
        "translation": "درمان‌های خانگی گاهی می‌توانند ناخوشی‌های جزئی را تسکین دهند اما جایگزین مراقبت پزشکی نیستند."
      },
      {
        "term": "remediation",
        "meaning": "اصلاح، رفع",
        "example": "The environmental remediation of the contaminated site will take several years.",
        "translation": "اصلاح زیست‌محیطی سایت آلوده چندین سال طول خواهد کشید."
      }
    ]
  },
  {
    "family": "confirm",
    "color": 6,
    "members": [
      "confirm",
      "confirmation",
      "confirmed"
    ],
    "words": [
      {
        "term": "confirm",
        "meaning": "تأیید کردن",
        "example": "The biopsy results confirmed the diagnosis of malignant cells.",
        "translation": "نتایج بیوپسی تشخیص سلول‌های بدخیم را تأیید کرد."
      },
      {
        "term": "confirmation",
        "meaning": "تأیید",
        "example": "Laboratory confirmation is required before the treatment can begin.",
        "translation": "تأیید آزمایشگاهی قبل از شروع درمان لازم است."
      },
      {
        "term": "confirmed",
        "meaning": "تأیید‌شده",
        "example": "The confirmed cases of the disease have risen sharply in recent weeks.",
        "translation": "موارد تأییدشده بیماری در هفته‌های اخیر به شدت افزایش یافته است."
      }
    ]
  },
  {
    "family": "controversy",
    "color": 7,
    "members": [
      "controversial",
      "controversy",
      "controversies"
    ],
    "words": [
      {
        "term": "controversial",
        "meaning": "بحث‌برانگیز",
        "example": "The controversial study divided the scientific community into opposing camps.",
        "translation": "مطالعه بحث‌برانگیز جامعه علمی را به اردوگاه‌های مخالف تقسیم کرد."
      },
      {
        "term": "controversy",
        "meaning": "جنجال، اختلاف نظر",
        "example": "The controversy surrounding the new treatment has not yet been resolved.",
        "translation": "جنجال پیرامون درمان جدید هنوز حل نشده است."
      },
      {
        "term": "controversies",
        "meaning": "جنجال‌ها",
        "example": "The journal published a review of the major controversies in the field.",
        "translation": "مجله مروری بر جنجال‌های عمده در این زمینه منتشر کرد."
      }
    ]
  },
  {
    "family": "vigorous",
    "color": 8,
    "members": [
      "vigor",
      "vigorous",
      "vigorously"
    ],
    "words": [
      {
        "term": "vigor",
        "meaning": "قدرت، انرژی",
        "example": "The patient recovered his vigor after several weeks of rehabilitation.",
        "translation": "بیمار پس از چند هفته توان‌بخشی انرژی خود را بازیافت."
      },
      {
        "term": "vigorous",
        "meaning": "شدید، پرانرژی",
        "example": "Vigorous exercise can improve cardiovascular health significantly.",
        "translation": "ورزش شدید می‌تواند سلامت قلبی‌عروقی را به طور قابل‌توجهی بهبود بخشد."
      },
      {
        "term": "vigorously",
        "meaning": "به شدت",
        "example": "The body vigorously defends itself against invading pathogens.",
        "translation": "بدن به شدت از خود در برابر پاتوژن‌های مهاجم دفاع می‌کند."
      }
    ]
  },
  {
    "family": "abundant",
    "color": 1,
    "members": [
      "abundance",
      "abundant",
      "abundantly"
    ],
    "words": [
      {
        "term": "abundance",
        "meaning": "فراوانی",
        "example": "The abundance of nutrients in the soil supports healthy plant growth.",
        "translation": "فراوانی مواد مغذی در خاک رشد سالم گیاه را حمایت می‌کند."
      },
      {
        "term": "abundant",
        "meaning": "فراوان",
        "example": "The region has abundant natural resources that have not yet been fully exploited.",
        "translation": "منطقه منابع طبیعی فراوانی دارد که هنوز به طور کامل بهره‌برداری نشده‌اند."
      },
      {
        "term": "abundantly",
        "meaning": "به فراوانی",
        "example": "The compound is abundantly present in the leaves of the plant.",
        "translation": "ترکیب به فراوانی در برگ‌های گیاه وجود دارد."
      }
    ]
  },
  {
    "family": "induce",
    "color": 2,
    "members": [
      "induce",
      "induced",
      "induces",
      "induction"
    ],
    "words": [
      {
        "term": "induce",
        "meaning": "القا کردن، ایجاد کردن",
        "example": "Certain medications can induce drowsiness and impair driving ability.",
        "translation": "برخی داروها می‌توانند خواب‌آلودگی القا کنند و توانایی رانندگی را مختل کنند."
      },
      {
        "term": "induced",
        "meaning": "القا‌شده",
        "example": "The drug-induced liver damage was reversible after discontinuation.",
        "translation": "آسیب کبدی القاشده با دارو پس از قطع دارو برگشت‌پذیر بود."
      },
      {
        "term": "induces",
        "meaning": "القا می‌کند",
        "example": "The virus induces the production of specific antibodies in the host.",
        "translation": "ویروس تولید آنتی‌بادی‌های خاص را در میزبان القا می‌کند."
      },
      {
        "term": "induction",
        "meaning": "القا",
        "example": "The induction of labor is sometimes necessary when the pregnancy is overdue.",
        "translation": "القای زایمان گاهی زمانی که بارداری از موعد گذشته باشد لازم است."
      }
    ]
  },
  {
    "family": "resume",
    "color": 3,
    "members": [
      "resume",
      "resumed",
      "resuming"
    ],
    "words": [
      {
        "term": "resume",
        "meaning": "از سر گرفتن، ادامه دادن",
        "example": "The patient was able to resume normal activities a week after the surgery.",
        "translation": "بیمار توانست یک هفته پس از جراحی فعالیت‌های عادی را از سر بگیرد."
      },
      {
        "term": "resumed",
        "meaning": "از سر‌گرفته",
        "example": "The negotiations resumed after a three-month hiatus.",
        "translation": "مذاکرات پس از سه ماه وقفه از سر گرفته شد."
      },
      {
        "term": "resuming",
        "meaning": "در حال از سر گرفتن",
        "example": "The patient is gradually resuming his daily routine.",
        "translation": "بیمار به تدریج روال روزانه خود را از سر می‌گیرد."
      }
    ]
  },
  {
    "family": "accumulate",
    "color": 4,
    "members": [
      "accumulate",
      "accumulated",
      "accumulating",
      "accumulation"
    ],
    "words": [
      {
        "term": "accumulate",
        "meaning": "جمع شدن، انباشته شدن",
        "example": "Plaque can accumulate in the arteries and lead to heart disease.",
        "translation": "پلاک می‌تواند در شریان‌ها جمع شود و به بیماری قلبی منجر گردد."
      },
      {
        "term": "accumulated",
        "meaning": "انباشته‌شده",
        "example": "The accumulated evidence strongly supports the new treatment approach.",
        "translation": "شواهد انباشته‌شده به شدت رویکرد درمانی جدید را حمایت می‌کند."
      },
      {
        "term": "accumulating",
        "meaning": "در حال انباشته شدن",
        "example": "The fluid is accumulating in the lungs, causing breathing difficulties.",
        "translation": "مایع در ریه‌ها در حال جمع شدن است و تنفس را دشوار می‌کند."
      },
      {
        "term": "accumulation",
        "meaning": "تجمع",
        "example": "The accumulation of fat in the liver can lead to serious complications.",
        "translation": "تجمع چربی در کبد می‌تواند به عوارض جدی منجر شود."
      }
    ]
  },
  {
    "family": "assist",
    "color": 5,
    "members": [
      "assist",
      "assistance",
      "assisted"
    ],
    "words": [
      {
        "term": "assist",
        "meaning": "کمک کردن",
        "example": "The nurse assisted the surgeon during the complicated procedure.",
        "translation": "پرستار در طول عمل پیچیده به جراح کمک کرد."
      },
      {
        "term": "assistance",
        "meaning": "کمک",
        "example": "The patient requires assistance with daily activities after the stroke.",
        "translation": "بیمار پس از سکته به کمک در فعالیت‌های روزانه نیاز دارد."
      },
      {
        "term": "assisted",
        "meaning": "کمک‌شده",
        "example": "The assisted-living facility provides support for elderly residents.",
        "translation": "مرکز زندگی کمک‌شده حمایت از ساکنان سالمند را فراهم می‌کند."
      }
    ]
  },
  {
    "family": "benign",
    "color": 6,
    "members": [
      "benign",
      "benignity"
    ],
    "words": [
      {
        "term": "benign",
        "meaning": "خوش‌خیم",
        "example": "The biopsy revealed that the tumor was benign and not cancerous.",
        "translation": "بیوپسی نشان داد که تومور خوش‌خیم است و سرطانی نیست."
      },
      {
        "term": "benignity",
        "meaning": "خوش‌خیمی",
        "example": "The benignity of the tumor was confirmed by multiple pathologists.",
        "translation": "خوش‌خیمی تومور توسط چندین پاتولوژیست تأیید شد."
      }
    ]
  },
  {
    "family": "compensate",
    "color": 7,
    "members": [
      "compensate",
      "compensated",
      "compensating",
      "compensation",
      "compensations"
    ],
    "words": [
      {
        "term": "compensate",
        "meaning": "جبران کردن",
        "example": "The body compensates for the loss of function by activating other mechanisms.",
        "translation": "بدن با فعال کردن مکانیسم‌های دیگر فقدان عملکرد را جبران می‌کند."
      },
      {
        "term": "compensated",
        "meaning": "جبران‌شده",
        "example": "The patient's liver function was compensated despite the damage.",
        "translation": "عملکرد کبد بیمار با وجود آسیب جبران‌شده بود."
      },
      {
        "term": "compensating",
        "meaning": "در حال جبران کردن",
        "example": "The kidneys are compensating for the reduced cardiac output.",
        "translation": "کلیه‌ها در حال جبران کاهش برون‌ده قلبی هستند."
      },
      {
        "term": "compensation",
        "meaning": "جبران",
        "example": "The body's compensation for chronic hypoxia may mask the severity of the condition.",
        "translation": "جبران بدن برای هیپوکسی مزمن ممکن است شدت بیماری را پنهان کند."
      },
      {
        "term": "compensations",
        "meaning": "جبران‌ها",
        "example": "Physiological compensations allow the body to function under stress.",
        "translation": "جبران‌های فیزیولوژیکی به بدن اجازه می‌دهند تحت استرس عمل کند."
      }
    ]
  },
  {
    "family": "consolidate",
    "color": 8,
    "members": [
      "consolidate",
      "consolidated",
      "consolidating",
      "consolidation"
    ],
    "words": [
      {
        "term": "consolidate",
        "meaning": "تثبیت کردن، یکپارچه کردن",
        "example": "The treatment aims to consolidate the patient's recovery before discharge.",
        "translation": "درمان هدفش تثبیت بهبود بیمار قبل از ترخیص است."
      },
      {
        "term": "consolidated",
        "meaning": "تثبیت‌شده",
        "example": "The consolidated memory of the event may be inaccurate.",
        "translation": "حافظه تثبیت‌شده رویداد ممکن است نادرست باشد."
      },
      {
        "term": "consolidating",
        "meaning": "در حال تثبیت کردن",
        "example": "The body is consolidating the newly acquired information during sleep.",
        "translation": "بدن در طول خواب در حال تثبیت اطلاعات تازه کسب‌شده است."
      },
      {
        "term": "consolidation",
        "meaning": "تثبیت",
        "example": "Memory consolidation occurs primarily during deep sleep.",
        "translation": "تثبیت حافظه عمدتاً در طول خواب عمیق رخ می‌دهد."
      }
    ]
  },
  {
    "family": "constrict",
    "color": 1,
    "members": [
      "constrict",
      "constricted",
      "constriction"
    ],
    "words": [
      {
        "term": "constrict",
        "meaning": "منقبض کردن، تنگ کردن",
        "example": "The blood vessels constrict in response to cold temperatures.",
        "translation": "رگ‌های خونی در پاسخ به دمای سرد منقبض می‌شوند."
      },
      {
        "term": "constricted",
        "meaning": "منقبض‌شده",
        "example": "The constricted airways made it difficult for the patient to breathe.",
        "translation": "راه‌های هوایی منقبض‌شده تنفس را برای بیمار دشوار کرد."
      },
      {
        "term": "constriction",
        "meaning": "انقباض",
        "example": "The constriction of the pupils is a normal response to bright light.",
        "translation": "انقباض مردمک‌ها پاسخ طبیعی به نور شدید است."
      }
    ]
  },
  {
    "family": "disperse",
    "color": 2,
    "members": [
      "disperse",
      "dispersed",
      "dispersing",
      "dispersion"
    ],
    "words": [
      {
        "term": "disperse",
        "meaning": "پراکنده کردن",
        "example": "The wind dispersed the pollen grains over a wide area.",
        "translation": "باد دانه‌های گرده را در منطقه وسیعی پراکنده کرد."
      },
      {
        "term": "dispersed",
        "meaning": "پراکنده‌شده",
        "example": "The dispersed particles remained suspended in the air for hours.",
        "translation": "ذرات پراکنده‌شده ساعاتی در هوا معلق ماندند."
      },
      {
        "term": "dispersing",
        "meaning": "در حال پراکنده کردن",
        "example": "The device is dispersing the medication in the form of a fine mist.",
        "translation": "دستگاه دارو را به صورت مه ریز پراکنده می‌کند."
      },
      {
        "term": "dispersion",
        "meaning": "پراکندگی",
        "example": "The dispersion of pollutants in the atmosphere is influenced by wind patterns.",
        "translation": "پراکندگی آلاینده‌ها در جو تحت تأثیر الگوهای باد است."
      }
    ]
  },
  {
    "family": "invigorate",
    "color": 3,
    "members": [
      "invigorate",
      "invigorating",
      "invigoration",
      "invigorative"
    ],
    "words": [
      {
        "term": "invigorate",
        "meaning": "نیرو بخشیدن، جان دادن",
        "example": "The cool breeze invigorated the hikers after hours of walking.",
        "translation": "نسیم خنک پس از ساعاتی پیاده‌روی به کوهنوردان نیرو بخشید."
      },
      {
        "term": "invigorating",
        "meaning": "نیروبخش",
        "example": "A cold shower in the morning has an invigorating effect on the body.",
        "translation": "دوش سرد صبحگاهی اثر نیروبخشی بر بدن دارد."
      },
      {
        "term": "invigoration",
        "meaning": "تقویت، نیروبخشی",
        "example": "The invigoration of the immune system is essential for fighting infections.",
        "translation": "تقویت سیستم ایمنی برای مبارزه با عفونت‌ها ضروری است."
      },
      {
        "term": "invigorative",
        "meaning": "نیروبخش",
        "example": "The invigorative properties of the herb have been known for centuries.",
        "translation": "خواص نیروبخش این گیاه برای قرن‌ها شناخته شده است."
      }
    ]
  },
  {
    "family": "neutral",
    "color": 4,
    "members": [
      "neutral",
      "neutralize",
      "neutralized"
    ],
    "words": [
      {
        "term": "neutral",
        "meaning": "خنثی",
        "example": "The pH of pure water is neutral, neither acidic nor basic.",
        "translation": "pH آب خالص خنثی است، نه اسیدی و نه بازی."
      },
      {
        "term": "neutralize",
        "meaning": "خنثی کردن",
        "example": "The antacid neutralizes the excess stomach acid.",
        "translation": "آنتی‌اسید اسید اضافی معده را خنثی می‌کند."
      },
      {
        "term": "neutralized",
        "meaning": "خنثی‌شده",
        "example": "The toxic substance was neutralized before disposal.",
        "translation": "ماده سمی قبل از دفع خنثی شد."
      }
    ]
  },
  {
    "family": "prohibit",
    "color": 5,
    "members": [
      "prohibit",
      "prohibited",
      "prohibition"
    ],
    "words": [
      {
        "term": "prohibit",
        "meaning": "ممنوع کردن",
        "example": "The law prohibits the sale of tobacco to minors.",
        "translation": "قانون فروش تنباکو به افراد زیر سن قانونی را ممنوع می‌کند."
      },
      {
        "term": "prohibited",
        "meaning": "ممنوع",
        "example": "Smoking is strictly prohibited in all hospital areas.",
        "translation": "سیگار کشیدن در تمام مناطق بیمارستان اکیداً ممنوع است."
      },
      {
        "term": "prohibition",
        "meaning": "ممنوعیت",
        "example": "The prohibition of certain food additives has been recommended by health experts.",
        "translation": "ممنوعیت برخی افزودنی‌های غذایی توسط کارشناسان بهداشت توصیه شده است."
      }
    ]
  },
  {
    "family": "release",
    "color": 6,
    "members": [
      "release",
      "released",
      "releasing",
      "release"
    ],
    "words": [
      {
        "term": "release",
        "meaning": "آزاد کردن، انتشار دادن",
        "example": "The medication releases slowly into the bloodstream over twelve hours.",
        "translation": "دارو به آرامی طی دوازده ساعت در جریان خون آزاد می‌شود."
      },
      {
        "term": "released",
        "meaning": "آزاد‌شده",
        "example": "The released hormones regulate various bodily functions.",
        "translation": "هورمون‌های آزادشده عملکردهای مختلف بدن را تنظیم می‌کنند."
      },
      {
        "term": "releasing",
        "meaning": "در حال آزاد کردن",
        "example": "The gland is releasing excessive amounts of the hormone.",
        "translation": "غده مقادیر بیش از حد هورمون را آزاد می‌کند."
      },
      {
        "term": "release",
        "meaning": "انتشار",
        "example": "The release of adrenaline prepares the body for fight or flight.",
        "translation": "انتشار آدرنالین بدن را برای جنگ یا گریز آماده می‌کند."
      }
    ]
  },
  {
    "family": "vital",
    "color": 7,
    "members": [
      "vital",
      "vitality"
    ],
    "words": [
      {
        "term": "vital",
        "meaning": "حیاتی، ضروری",
        "example": "Oxygen is vital for the survival of all human cells.",
        "translation": "اکسیژن برای بقای همه سلول‌های انسانی حیاتی است."
      },
      {
        "term": "vitality",
        "meaning": "سرزندگی، حیات",
        "example": "The vitality of the patient improved significantly after the blood transfusion.",
        "translation": "سرزندگی بیمار پس از تزریق خون به طور قابل‌توجهی بهبود یافت."
      }
    ]
  },
  {
    "family": "advantage",
    "color": 8,
    "members": [
      "advantage",
      "advantageous",
      "advantages"
    ],
    "words": [
      {
        "term": "advantage",
        "meaning": "مزیت، برتری",
        "example": "One advantage of this drug is its low risk of side effects.",
        "translation": "یکی از مزایای این دارو خطر کم عوارض جانبی آن است."
      },
      {
        "term": "advantageous",
        "meaning": "مزیت‌دار، سودمند",
        "example": "Early diagnosis is advantageous for successful treatment outcomes.",
        "translation": "تشخیص زودهنگام برای نتایج درمانی موفق سودمند است."
      },
      {
        "term": "advantages",
        "meaning": "مزایا",
        "example": "The advantages of minimally invasive surgery include faster recovery times.",
        "translation": "مزایای جراحی کم‌تهاجمی شامل زمان بهبودی سریع‌تر است."
      }
    ]
  },
  {
    "family": "compromise",
    "color": 1,
    "members": [
      "compromise",
      "compromised"
    ],
    "words": [
      {
        "term": "compromise",
        "meaning": "به خطر انداختن، سازش",
        "example": "The infection compromised the patient's immune system, making recovery difficult.",
        "translation": "عفونت سیستم ایمنی بیمار را به خطر انداخت و بهبود را دشوار کرد."
      },
      {
        "term": "compromised",
        "meaning": "به خطر افتاده",
        "example": "The compromised immune system could not fight off the secondary infection.",
        "translation": "سیستم ایمنی به خطر افتاده نتوانست با عفونت ثانویه مقابله کند."
      }
    ]
  },
  {
    "family": "detect",
    "color": 2,
    "members": [
      "detect",
      "detected",
      "detection"
    ],
    "words": [
      {
        "term": "detect",
        "meaning": "تشخیص دادن، کشف کردن",
        "example": "The test can detect the presence of the virus even in asymptomatic patients.",
        "translation": "آزمایش می‌تواند وجود ویروس را حتی در بیماران بدون علامت تشخیص دهد."
      },
      {
        "term": "detected",
        "meaning": "تشخیص‌داده‌شده",
        "example": "The cancer was detected at an early stage, which improved the prognosis.",
        "translation": "سرطان در مرحله اولیه تشخیص داده شد که پیش‌آگهی را بهبود بخشید."
      },
      {
        "term": "detection",
        "meaning": "تشخیص",
        "example": "Early detection of the disease is key to successful treatment.",
        "translation": "تشخیص زودهنگام بیماری کلید درمان موفق است."
      }
    ]
  },
  {
    "family": "determine",
    "color": 3,
    "members": [
      "determine",
      "determines",
      "determinant",
      "determinants",
      "determination"
    ],
    "words": [
      {
        "term": "determine",
        "meaning": "تعیین کردن، مشخص کردن",
        "example": "The biopsy will determine whether the tumor is malignant or benign.",
        "translation": "بیوپسی تعیین خواهد کرد که تومور بدخیم است یا خوش‌خیم."
      },
      {
        "term": "determines",
        "meaning": "تعیین می‌کند",
        "example": "The genetic makeup determines a person's susceptibility to certain diseases.",
        "translation": "ساختار ژنتیکی استعداد فرد به بیماری‌های خاص را تعیین می‌کند."
      },
      {
        "term": "determinant",
        "meaning": "عامل تعیین‌کننده",
        "example": "Age is a major determinant of the risk of complications from surgery.",
        "translation": "سن عامل تعیین‌کننده اصلی خطر عوارض جراحی است."
      },
      {
        "term": "determinants",
        "meaning": "عوامل تعیین‌کننده",
        "example": "Social determinants of health include income, education, and housing.",
        "translation": "عوامل تعیین‌کننده اجتماعی سلامت شامل درآمد، تحصیلات و مسکن است."
      },
      {
        "term": "determination",
        "meaning": "تعیین، عزم",
        "example": "The determination of the exact cause of the disease required extensive testing.",
        "translation": "تعیین علت دقیق بیماری نیازمند آزمایش‌های گسترده بود."
      }
    ]
  },
  {
    "family": "detrimental",
    "color": 4,
    "members": [
      "detrimental",
      "detriment"
    ],
    "words": [
      {
        "term": "detrimental",
        "meaning": "مضر، زیان‌بار",
        "example": "Prolonged stress has a detrimental effect on cardiovascular health.",
        "translation": "استرس طولانی‌مدت اثر مضر بر سلامت قلبی‌عروقی دارد."
      },
      {
        "term": "detriment",
        "meaning": "زیان، ضرر",
        "example": "Smoking is a detriment to both individual health and public welfare.",
        "translation": "سیگار کشیدن زیانی برای سلامت فردی و رفاه عمومی است."
      }
    ]
  },
  {
    "family": "immerse",
    "color": 5,
    "members": [
      "immersed",
      "immersion"
    ],
    "words": [
      {
        "term": "immersed",
        "meaning": "غوطه‌ور، غرق‌شده",
        "example": "The surgeon immersed the instrument in a sterile solution before the procedure.",
        "translation": "جراح ابزار را قبل از عمل در محلول استریل غوطه‌ور کرد."
      },
      {
        "term": "immersion",
        "meaning": "غوطه‌وری، غرقگی",
        "example": "The immersion of the burn wound in cold water helped reduce the pain.",
        "translation": "غوطه‌ور کردن زخم سوختگی در آب سرد به کاهش درد کمک کرد."
      }
    ]
  },
  {
    "family": "interact",
    "color": 6,
    "members": [
      "interact",
      "interaction",
      "interactions"
    ],
    "words": [
      {
        "term": "interact",
        "meaning": "تعامل کردن",
        "example": "Certain medications can interact with each other and cause serious side effects.",
        "translation": "برخی داروها می‌توانند با یکدیگر تعامل کنند و عوارض جانبی جدی ایجاد کنند."
      },
      {
        "term": "interaction",
        "meaning": "تعامل",
        "example": "The interaction between the drug and the patient's existing medication caused a reaction.",
        "translation": "تعامل بین دارو و داروی موجود بیمار باعث واکنش شد."
      },
      {
        "term": "interactions",
        "meaning": "تعاملات",
        "example": "The study examined the interactions between different immune cells.",
        "translation": "مطالعه تعاملات بین سلول‌های ایمنی مختلف را بررسی کرد."
      }
    ]
  },
  {
    "family": "replicate",
    "color": 7,
    "members": [
      "replicate",
      "replicated",
      "replication",
      "replications"
    ],
    "words": [
      {
        "term": "replicate",
        "meaning": "تکرار کردن، همانندسازی کردن",
        "example": "The virus replicates rapidly inside the host cells.",
        "translation": "ویروس به سرعت درون سلول‌های میزبان همانندسازی می‌کند."
      },
      {
        "term": "replicated",
        "meaning": "تکرار‌شده",
        "example": "The study's findings were replicated by three independent research teams.",
        "translation": "یافته‌های مطالعه توسط سه تیم تحقیقاتی مستقل تکرار شد."
      },
      {
        "term": "replication",
        "meaning": "همانندسازی، تکرار",
        "example": "The replication of the virus is inhibited by the antiviral drug.",
        "translation": "همانندسازی ویروس توسط داروی ضدویروسی مهار می‌شود."
      },
      {
        "term": "replications",
        "meaning": "تکرارها",
        "example": "The experiment was conducted with multiple replications to ensure accuracy.",
        "translation": "آزمایش با تکرارهای متعدد برای اطمینان از دقت انجام شد."
      }
    ]
  },
  {
    "family": "stabilize",
    "color": 8,
    "members": [
      "stability",
      "stabilize",
      "stabilized"
    ],
    "words": [
      {
        "term": "stability",
        "meaning": "پایداری",
        "example": "The stability of the patient's condition allowed for transfer to a regular ward.",
        "translation": "پایداری وضعیت بیمار اجازه انتقال به بخش عادی را داد."
      },
      {
        "term": "stabilize",
        "meaning": "تثبیت کردن",
        "example": "The medical team worked to stabilize the patient's vital signs after the crash.",
        "translation": "تیم پزشکی برای تثبیت علائم حیاتی بیمار پس از تصادف تلاش کرد."
      },
      {
        "term": "stabilized",
        "meaning": "تثبیت‌شده",
        "example": "The patient's blood pressure stabilized after the administration of fluids.",
        "translation": "فشار خون بیمار پس از تجویز مایعات تثبیت شد."
      }
    ]
  },
  {
    "family": "threaten",
    "color": 1,
    "members": [
      "threaten",
      "threatened",
      "threatening"
    ],
    "words": [
      {
        "term": "threaten",
        "meaning": "تهدید کردن",
        "example": "The spreading infection threatens the life of the immunocompromised patient.",
        "translation": "عفونت در حال گسترش جان بیمار دارای نقص ایمنی را تهدید می‌کند."
      },
      {
        "term": "threatened",
        "meaning": "تهدید‌شده",
        "example": "The threatened miscarriage required immediate medical attention.",
        "translation": "سقط تهدیدشده نیازمند توجه فوری پزشکی بود."
      },
      {
        "term": "threatening",
        "meaning": "تهدیدکننده",
        "example": "The threatening symptoms prompted the patient to seek emergency care.",
        "translation": "علائم تهدیدکننده بیمار را به جستجوی مراقبت اورژانسی واداشت."
      }
    ]
  },
  {
    "family": "trigger",
    "color": 2,
    "members": [
      "trigger",
      "triggered",
      "triggers",
      "triggering"
    ],
    "words": [
      {
        "term": "trigger",
        "meaning": "ایجاد کردن، برانگیختن",
        "example": "Certain foods can trigger allergic reactions in sensitive individuals.",
        "translation": "برخی غذاها می‌توانند در افراد حساس واکنش‌های آلرژیک ایجاد کنند."
      },
      {
        "term": "triggered",
        "meaning": "ایجاد‌شده، برانگیخته",
        "example": "The attack was triggered by exposure to cold air.",
        "translation": "حمله با مواجهه با هوای سرد برانگیخته شد."
      },
      {
        "term": "triggers",
        "meaning": "محرک‌ها",
        "example": "The study identified several triggers of asthma attacks in children.",
        "translation": "مطالعه چندین محرک حملات آسم در کودکان را شناسایی کرد."
      },
      {
        "term": "triggering",
        "meaning": "برانگیزنده",
        "example": "The triggering factor for the patient's condition remained unknown.",
        "translation": "عامل برانگیزنده وضعیت بیمار ناشناخته باقی ماند."
      }
    ]
  },
  {
    "family": "attenuate",
    "color": 3,
    "members": [
      "attenuate",
      "attenuated",
      "attenuation"
    ],
    "words": [
      {
        "term": "attenuate",
        "meaning": "کاهش دادن، تضعیف کردن",
        "example": "The vaccine contains an attenuated form of the virus.",
        "translation": "واکسن حاوی شکل ضعیف‌شده ویروس است."
      },
      {
        "term": "attenuated",
        "meaning": "تضعیف‌شده",
        "example": "The attenuated strain of the bacteria cannot cause the disease but can trigger immunity.",
        "translation": "سویه تضعیف‌شده باکتری نمی‌تواند بیماری ایجاد کند اما می‌تواند ایمنی را برانگیزد."
      },
      {
        "term": "attenuation",
        "meaning": "کاهش، تضعیف",
        "example": "The attenuation of the immune response is a side effect of certain medications.",
        "translation": "کاهش پاسخ ایمنی عارضه جانبی برخی داروهاست."
      }
    ]
  },
  {
    "family": "concern",
    "color": 4,
    "members": [
      "concern",
      "concerned",
      "concerning",
      "concerns"
    ],
    "words": [
      {
        "term": "concern",
        "meaning": "نگرانی؛ مربوط بودن",
        "example": "The patient's liver enzyme levels raised concern among the medical team.",
        "translation": "سطوح آنزیم‌های کبد بیمار نگرانی در تیم پزشکی ایجاد کرد."
      },
      {
        "term": "concerned",
        "meaning": "نگران، مربوط",
        "example": "The concerned family members were informed about the surgery's outcome.",
        "translation": "اعضای نگران خانواده از نتیجه جراحی مطلع شدند."
      },
      {
        "term": "concerning",
        "meaning": "نگران‌کننده",
        "example": "The concerning trend in antibiotic resistance requires global action.",
        "translation": "روند نگران‌کننده مقاومت آنتی‌بیوتیکی نیازمند اقدام جهانی است."
      },
      {
        "term": "concerns",
        "meaning": "نگرانی‌ها",
        "example": "The study addressed concerns about the long-term safety of the treatment.",
        "translation": "مطالعه به نگرانی‌ها درباره ایمنی طولانی‌مدت درمان پرداخت."
      }
    ]
  },
  {
    "family": "conform",
    "color": 5,
    "members": [
      "conform",
      "conformation",
      "conforming",
      "conformity"
    ],
    "words": [
      {
        "term": "conform",
        "meaning": "مطابقت داشتن، پیروی کردن",
        "example": "The new drug must conform to strict safety standards before approval.",
        "translation": "داروی جدید باید قبل از تأیید با استانداردهای ایمنی سخت‌گیرانه مطابقت داشته باشد."
      },
      {
        "term": "conformation",
        "meaning": "ساختار، شکل",
        "example": "The conformation of the protein determines its biological function.",
        "translation": "ساختار پروتئین عملکرد بیولوژیکی آن را تعیین می‌کند."
      },
      {
        "term": "conforming",
        "meaning": "مطابق",
        "example": "The conforming products passed all the quality control tests.",
        "translation": "محصولات مطابق همه آزمون‌های کنترل کیفیت را گذراندند."
      },
      {
        "term": "conformity",
        "meaning": "انطباق، هم‌رنگی",
        "example": "The conformity of the results across different laboratories confirmed the findings.",
        "translation": "انطباق نتایج در آزمایشگاه‌های مختلف یافته‌ها را تأیید کرد."
      }
    ]
  },
  {
    "family": "exhaust",
    "color": 6,
    "members": [
      "exhaust",
      "exhausted",
      "exhaustion",
      "exhausting"
    ],
    "words": [
      {
        "term": "exhaust",
        "meaning": "خسته کردن؛ تخلیه کردن",
        "example": "The long surgery exhausted the surgical team completely.",
        "translation": "جراحی طولانی تیم جراحی را کاملاً خسته کرد."
      },
      {
        "term": "exhausted",
        "meaning": "خسته",
        "example": "The exhausted patient fell asleep immediately after the procedure.",
        "translation": "بیمار خسته بلافاصله پس از عمل به خواب رفت."
      },
      {
        "term": "exhaustion",
        "meaning": "خستگی مفرط؛ تخلیه",
        "example": "The patient was admitted to the hospital suffering from extreme exhaustion.",
        "translation": "بیمار در حالی که از خستگی مفرط رنج می‌برد در بیمارستان بستری شد."
      },
      {
        "term": "exhausting",
        "meaning": "خسته‌کننده",
        "example": "The recovery process was exhausting for both the patient and the family.",
        "translation": "فرآیند بهبود برای بیمار و خانواده خسته‌کننده بود."
      }
    ]
  },
  {
    "family": "explore",
    "color": 7,
    "members": [
      "explore",
      "exploration",
      "explored"
    ],
    "words": [
      {
        "term": "explore",
        "meaning": "کاوش کردن، بررسی کردن",
        "example": "The doctor decided to explore the abdomen to determine the source of bleeding.",
        "translation": "پزشک تصمیم گرفت شکم را بررسی کند تا منبع خونریزی را تعیین کند."
      },
      {
        "term": "exploration",
        "meaning": "کاوش، بررسی",
        "example": "The surgical exploration revealed that the appendix had ruptured.",
        "translation": "بررسی جراحی نشان داد که آپاندیس پاره شده بود."
      },
      {
        "term": "explored",
        "meaning": "بررسی‌شده",
        "example": "Several treatment options were explored before the final decision was made.",
        "translation": "چندین گزینه درمانی قبل از تصمیم نهایی بررسی شد."
      }
    ]
  },
  {
    "family": "generate",
    "color": 8,
    "members": [
      "generate",
      "generated",
      "generates",
      "generation"
    ],
    "words": [
      {
        "term": "generate",
        "meaning": "تولید کردن، ایجاد کردن",
        "example": "The immune system generates antibodies in response to the vaccine.",
        "translation": "سیستم ایمنی در پاسخ به واکسن آنتی‌بادی تولید می‌کند."
      },
      {
        "term": "generated",
        "meaning": "تولید‌شده",
        "example": "The generated data were analyzed using advanced statistical methods.",
        "translation": "داده‌های تولیدشده با روش‌های آماری پیشرفته تحلیل شدند."
      },
      {
        "term": "generates",
        "meaning": "تولید می‌کند",
        "example": "The heart generates electrical impulses that regulate the heartbeat.",
        "translation": "قلب تکانه‌های الکتریکی تولید می‌کند که ضربان قلب را تنظیم می‌کنند."
      },
      {
        "term": "generation",
        "meaning": "تولید، نسل",
        "example": "The generation of new neurons continues throughout life in certain brain regions.",
        "translation": "تولید نورون‌های جدید در طول زندگی در برخی مناطق مغزی ادامه دارد."
      }
    ]
  },
  {
    "family": "jeopardize",
    "color": 1,
    "members": [
      "jeopardize",
      "jeopardized"
    ],
    "words": [
      {
        "term": "jeopardize",
        "meaning": "به خطر انداختن",
        "example": "Ignoring the doctor's instructions could jeopardize the patient's recovery.",
        "translation": "نادیده گرفتن دستورات پزشک می‌تواند بهبود بیمار را به خطر اندازد."
      },
      {
        "term": "jeopardized",
        "meaning": "به خطر‌افتاده",
        "example": "The compromised immune system jeopardized the patient's chances of recovery.",
        "translation": "سیستم ایمنی آسیب‌دیده شانس بهبود بیمار را به خطر انداخت."
      }
    ]
  },
  {
    "family": "obscure",
    "color": 2,
    "members": [
      "obscure",
      "obscured",
      "obscurity"
    ],
    "words": [
      {
        "term": "obscure",
        "meaning": "پنهان کردن، مبهم کردن",
        "example": "The dense clouds obscured the view of the mountain peak.",
        "translation": "ابرهای غلیظ دید قله کوه را مبهم کردند."
      },
      {
        "term": "obscured",
        "meaning": "مبهم‌شده",
        "example": "The underlying cause of the symptoms was obscured by the complexity of the case.",
        "translation": "علت زمینه‌ای علائم به دلیل پیچیدگی مورد مبهم شده بود."
      },
      {
        "term": "obscurity",
        "meaning": "گمنامی، ابهام",
        "example": "The drug's mechanism of action remained in obscurity for decades.",
        "translation": "مکانیسم عمل دارو دهه‌ها در ابهام باقی ماند."
      }
    ]
  },
  {
    "family": "optimize",
    "color": 3,
    "members": [
      "optimize",
      "optimized",
      "optimal",
      "optimism"
    ],
    "words": [
      {
        "term": "optimize",
        "meaning": "بهینه کردن",
        "example": "The dosage was optimized to minimize side effects while maximizing efficacy.",
        "translation": "دوز بهینه شد تا عوارض جانبی را به حداقل برساند و اثربخشی را به حداکثر برساند."
      },
      {
        "term": "optimized",
        "meaning": "بهینه‌شده",
        "example": "The optimized treatment protocol reduced hospital stay by two days.",
        "translation": "پروتکل درمانی بهینه‌شده مدت بستری را دو روز کاهش داد."
      },
      {
        "term": "optimal",
        "meaning": "بهینه",
        "example": "The optimal temperature for the vaccine storage is between 2 and 8 degrees Celsius.",
        "translation": "دمای بهینه برای نگهداری واکسن بین ۲ تا ۸ درجه سانتی‌گراد است."
      },
      {
        "term": "optimism",
        "meaning": "خوش‌بینی",
        "example": "Despite the severity of the diagnosis, the patient maintained a sense of optimism.",
        "translation": "با وجود شدت تشخیص، بیمار حس خوش‌بینی خود را حفظ کرد."
      }
    ]
  },
  {
    "family": "perform",
    "color": 4,
    "members": [
      "perforate",
      "perforated",
      "perforation"
    ],
    "words": [
      {
        "term": "perforate",
        "meaning": "سوراخ کردن",
        "example": "The ulcer perforated the intestinal wall, requiring emergency surgery.",
        "translation": "زخم دیواره روده را سوراخ کرد و نیازمند جراحی اورژانسی شد."
      },
      {
        "term": "perforated",
        "meaning": "سوراخ‌شده",
        "example": "The perforated eardrum healed on its own within a few weeks.",
        "translation": "پرده گوش سوراخ‌شده ظرف چند هفته خودبه‌خود بهبود یافت."
      },
      {
        "term": "perforation",
        "meaning": "سوراخ‌شدگی",
        "example": "The perforation of the bowel is a life-threatening complication of the disease.",
        "translation": "سوراخ‌شدگی روده یک عارضه تهدیدکننده حیات بیماری است."
      }
    ]
  },
  {
    "family": "underestimate",
    "color": 5,
    "members": [
      "underestimate",
      "underestimating",
      "underestimation",
      "under"
    ],
    "words": [
      {
        "term": "underestimate",
        "meaning": "دست‌کم گرفتن",
        "example": "Doctors should not underestimate the severity of the patient's symptoms.",
        "translation": "پزشکان نباید شدت علائم بیمار را دست‌کم بگیرند."
      },
      {
        "term": "underestimating",
        "meaning": "دست‌کم گرفتن (در حال)",
        "example": "Underestimating the risk of infection can lead to serious consequences.",
        "translation": "دست‌کم گرفتن خطر عفونت می‌تواند به پیامدهای جدی منجر شود."
      },
      {
        "term": "underestimation",
        "meaning": "کم‌برآورد",
        "example": "The underestimation of the disease's prevalence hindered effective public health planning.",
        "translation": "کم‌برآورد شیوع بیماری برنامه‌ریزی مؤثر بهداشت عمومی را مختل کرد."
      },
      {
        "term": "under",
        "meaning": "زیر، کم",
        "example": "The under-diagnosis of the condition leads to delayed treatment.",
        "translation": "کم‌تشخیصی بیماری به درمان تأخیری منجر می‌شود."
      }
    ]
  },
  {
    "family": "impede",
    "color": 6,
    "members": [
      "impede",
      "impeded"
    ],
    "words": [
      {
        "term": "impede",
        "meaning": "مانع شدن، کند کردن",
        "example": "Swelling can impede blood flow to the injured area, slowing healing.",
        "translation": "تورم می‌تواند جریان خون به ناحیه آسیب‌دیده را مختل کند و بهبود را کند نماید."
      },
      {
        "term": "impeded",
        "meaning": "مختل‌شده",
        "example": "The healing process was impeded by the patient's poor nutritional status.",
        "translation": "فرآیند بهبود به دلیل وضعیت تغذیه‌ای نامناسب بیمار مختل شد."
      }
    ]
  },
  {
    "family": "interrupt",
    "color": 7,
    "members": [
      "interrupt",
      "interrupting",
      "interruption",
      "interruptions"
    ],
    "words": [
      {
        "term": "interrupt",
        "meaning": "قطع کردن، مختل کردن",
        "example": "The treatment was interrupted due to the patient's adverse reaction.",
        "translation": "درمان به دلیل واکنش نامطلوب بیمار قطع شد."
      },
      {
        "term": "interrupting",
        "meaning": "در حال قطع کردن",
        "example": "The nurse kept interrupting the doctor during the examination.",
        "translation": "پرستار در طول معاینه مرتب صحبت پزشک را قطع می‌کرد."
      },
      {
        "term": "interruption",
        "meaning": "قطع، وقفه",
        "example": "The interruption of the blood supply to the brain causes a stroke.",
        "translation": "قطع خون‌رسانی به مغز باعث سکته می‌شود."
      },
      {
        "term": "interruptions",
        "meaning": "وقفه‌ها",
        "example": "Frequent interruptions in sleep can impair cognitive function.",
        "translation": "وقفه‌های مکرر در خواب می‌توانند عملکرد شناختی را مختل کنند."
      }
    ]
  },
  {
    "family": "appreciate",
    "color": 8,
    "members": [
      "appreciate",
      "appreciation",
      "appreciated"
    ],
    "words": [
      {
        "term": "appreciate",
        "meaning": "قدردانی کردن، درک کردن",
        "example": "The doctor appreciated the patient's cooperation during the difficult procedure.",
        "translation": "پزشک از همکاری بیمار در طول عمل دشوار قدردانی کرد."
      },
      {
        "term": "appreciation",
        "meaning": "قدردانی، درک",
        "example": "A deeper appreciation of the risks involved is necessary before consenting to the surgery.",
        "translation": "درک عمیق‌تر از خطرات موجود قبل از رضایت به جراحی ضروری است."
      },
      {
        "term": "appreciated",
        "meaning": "قدردانی‌شده",
        "example": "The importance of early diagnosis is widely appreciated in the medical community.",
        "translation": "اهمیت تشخیص زودهنگام در جامعه پزشکی به طور گسترده درک شده است."
      }
    ]
  },
  {
    "family": "endure",
    "color": 1,
    "members": [
      "endure",
      "endurance",
      "endured",
      "enduring"
    ],
    "words": [
      {
        "term": "endure",
        "meaning": "تحمل کردن، دوام آوردن",
        "example": "The patient had to endure months of painful rehabilitation.",
        "translation": "بیمار مجبور بود ماه‌ها توان‌بخشی دردناک را تحمل کند."
      },
      {
        "term": "endurance",
        "meaning": "استقامت",
        "example": "The marathon requires both physical endurance and mental toughness.",
        "translation": "ماراتن نیازمند استقامت جسمی و قدرت روانی است."
      },
      {
        "term": "endured",
        "meaning": "تحمل‌شده",
        "example": "The pain endured by the patient was clearly visible in his face.",
        "translation": "درد تحمل‌شده توسط بیمار به وضوح در چهره‌اش نمایان بود."
      },
      {
        "term": "enduring",
        "meaning": "ماندگار",
        "example": "The enduring effects of the trauma lasted for years after the event.",
        "translation": "اثرات ماندگار تروما سال‌ها پس از رویداد ادامه داشت."
      }
    ]
  },
  {
    "family": "intent",
    "color": 2,
    "members": [
      "intent",
      "intentional",
      "intentionally",
      "intentions"
    ],
    "words": [
      {
        "term": "intent",
        "meaning": "قصد، منظور",
        "example": "The intent of the treatment was to relieve pain rather than cure the disease.",
        "translation": "قصد درمان تسکین درد بود نه درمان بیماری."
      },
      {
        "term": "intentional",
        "meaning": "عمدی",
        "example": "The patient's non-compliance was intentional despite clear instructions.",
        "translation": "عدم پیروی بیمار با وجود دستورات واضح عمدی بود."
      },
      {
        "term": "intentionally",
        "meaning": "به طور عمدی",
        "example": "The medication was intentionally withheld to observe the natural progression of the disease.",
        "translation": "دارو به طور عمدی داده نشد تا پیشرفت طبیعی بیماری مشاهده شود."
      },
      {
        "term": "intentions",
        "meaning": "نیت‌ها",
        "example": "The doctor's good intentions were evident in his careful explanation.",
        "translation": "نیت‌های خوب پزشک در توضیح دقیق او آشکار بود."
      }
    ]
  },
  {
    "family": "promise",
    "color": 3,
    "members": [
      "promise",
      "promising"
    ],
    "words": [
      {
        "term": "promise",
        "meaning": "وعده دادن؛ امیدبخش بودن",
        "example": "The early results promise a significant improvement in the treatment of the disease.",
        "translation": "نتایج اولیه بهبود قابل‌توجهی در درمان بیماری را وعده می‌دهند."
      },
      {
        "term": "promising",
        "meaning": "امیدبخش",
        "example": "The promising results of the clinical trial raised hopes for a new therapy.",
        "translation": "نتایج امیدبخش کارآزمایی بالینی امیدها برای درمان جدید را برانگیخت."
      }
    ]
  },
  {
    "family": "reluctant",
    "color": 4,
    "members": [
      "reluctance",
      "reluctant",
      "reluctantly"
    ],
    "words": [
      {
        "term": "reluctance",
        "meaning": "اکراه، بی‌میلی",
        "example": "The patient expressed reluctance to undergo the invasive procedure.",
        "translation": "بیمار اکراه خود را از انجام عمل تهاجمی ابراز کرد."
      },
      {
        "term": "reluctant",
        "meaning": "بی‌میل، اکراه‌کننده",
        "example": "The doctor was reluctant to prescribe antibiotics for a viral infection.",
        "translation": "پزشک تمایلی به تجویز آنتی‌بیوتیک برای عفونت ویروسی نداشت."
      },
      {
        "term": "reluctantly",
        "meaning": "با اکراه",
        "example": "The patient reluctantly agreed to the surgery after understanding the risks.",
        "translation": "بیمار پس از درک خطرات با اکراه به جراحی رضایت داد."
      }
    ]
  },
  {
    "family": "transmit",
    "color": 5,
    "members": [
      "transmission",
      "transmissible",
      "transmitted",
      "transmit"
    ],
    "words": [
      {
        "term": "transmission",
        "meaning": "انتقال",
        "example": "The transmission of the virus occurs through respiratory droplets.",
        "translation": "انتقال ویروس از طریق قطرات تنفسی رخ می‌دهد."
      },
      {
        "term": "transmissible",
        "meaning": "قابل انتقال",
        "example": "The new strain appears to be more transmissible than the original.",
        "translation": "سویه جدید به نظر می‌رسد از سویه اصلی قابل انتقال‌تر باشد."
      },
      {
        "term": "transmitted",
        "meaning": "منتقل‌شده",
        "example": "The disease is transmitted through contaminated water.",
        "translation": "بیماری از طریق آب آلوده منتقل می‌شود."
      },
      {
        "term": "transmit",
        "meaning": "منتقل کردن",
        "example": "The disease is transmitted through direct contact with infected individuals.",
        "translation": "بیماری از طریق تماس مستقیم با افراد آلوده منتقل می‌شود."
      }
    ]
  },
  {
    "family": "contradict",
    "color": 6,
    "members": [
      "contradict",
      "contradicted",
      "contradiction",
      "contradictions",
      "contradicts"
    ],
    "words": [
      {
        "term": "contradict",
        "meaning": "تناقض داشتن، رد کردن",
        "example": "The new evidence contradicts the previously accepted theory.",
        "translation": "شواهد جدید با نظریه قبلاً پذیرفته‌شده تناقض دارد."
      },
      {
        "term": "contradicted",
        "meaning": "رد‌شده",
        "example": "The witness's statement was contradicted by the physical evidence.",
        "translation": "اظهارات شاهد توسط شواهد فیزیکی رد شد."
      },
      {
        "term": "contradiction",
        "meaning": "تناقض",
        "example": "There is a contradiction between the patient's symptoms and the test results.",
        "translation": "بین علائم بیمار و نتایج آزمایش تناقض وجود دارد."
      },
      {
        "term": "contradictions",
        "meaning": "تناقض‌ها",
        "example": "The review identified several contradictions in the published literature.",
        "translation": "مرور چندین تناقض در ادبیات منتشرشده را شناسایی کرد."
      },
      {
        "term": "contradicts",
        "meaning": "تناقض دارد",
        "example": "The patient's account contradicts the medical records.",
        "translation": "روایت بیمار با سوابق پزشکی تناقض دارد."
      }
    ]
  },
  {
    "family": "detain",
    "color": 7,
    "members": [
      "detain",
      "detained",
      "detainment"
    ],
    "words": [
      {
        "term": "detain",
        "meaning": "بازداشت کردن، نگه داشتن",
        "example": "The patient was detained in the hospital for further observation.",
        "translation": "بیمار برای مشاهده بیشتر در بیمارستان نگه داشته شد."
      },
      {
        "term": "detained",
        "meaning": "بازداشت‌شده",
        "example": "The detained individuals were interviewed by the immigration authorities.",
        "translation": "افراد بازداشت‌شده توسط مقامات مهاجرت مصاحبه شدند."
      },
      {
        "term": "detainment",
        "meaning": "بازداشت",
        "example": "The detainment of the suspect exceeded the legal limit.",
        "translation": "بازداشت مظنون از حد قانونی فراتر رفت."
      }
    ]
  },
  {
    "family": "obstruct",
    "color": 8,
    "members": [
      "obstruct",
      "obstructed",
      "obstruction",
      "obstructions"
    ],
    "words": [
      {
        "term": "obstruct",
        "meaning": "مسدود کردن، مانع شدن",
        "example": "The tumor is obstructing the airway and causing breathing difficulties.",
        "translation": "تومور راه هوایی را مسدود کرده و تنفس را دشوار می‌کند."
      },
      {
        "term": "obstructed",
        "meaning": "مسدود‌شده",
        "example": "The obstructed blood vessel required immediate surgical intervention.",
        "translation": "رگ خونی مسدودشده نیازمند مداخله فوری جراحی بود."
      },
      {
        "term": "obstruction",
        "meaning": "انسداد",
        "example": "The intestinal obstruction caused severe abdominal pain.",
        "translation": "انسداد روده درد شدید شکمی ایجاد کرد."
      },
      {
        "term": "obstructions",
        "meaning": "انسدادها",
        "example": "The imaging revealed multiple obstructions in the urinary tract.",
        "translation": "تصویربرداری چندین انسداد در مجاری ادراری را نشان داد."
      }
    ]
  },
  {
    "family": "prevent",
    "color": 1,
    "members": [
      "prevent",
      "preventable",
      "preventive",
      "prevents"
    ],
    "words": [
      {
        "term": "prevent",
        "meaning": "جلوگیری کردن",
        "example": "Regular exercise can prevent the development of chronic diseases.",
        "translation": "ورزش منظم می‌تواند از توسعه بیماری‌های مزمن جلوگیری کند."
      },
      {
        "term": "preventable",
        "meaning": "قابل پیشگیری",
        "example": "Many cases of this disease are preventable through vaccination.",
        "translation": "بسیاری از موارد این بیماری از طریق واکسیناسیون قابل پیشگیری هستند."
      },
      {
        "term": "preventive",
        "meaning": "پیشگیرانه",
        "example": "The hospital has implemented preventive measures to reduce infection rates.",
        "translation": "بیمارستان اقدامات پیشگیرانه را برای کاهش نرخ عفونت اجرا کرده است."
      },
      {
        "term": "prevents",
        "meaning": "جلوگیری می‌کند",
        "example": "This medication prevents blood clots from forming after surgery.",
        "translation": "این دارو از تشکیل لخته خون پس از جراحی جلوگیری می‌کند."
      }
    ]
  },
  {
    "family": "retain",
    "color": 2,
    "members": [
      "retain",
      "retained",
      "retention"
    ],
    "words": [
      {
        "term": "retain",
        "meaning": "نگه داشتن، حفظ کردن",
        "example": "The patient must retain the medication in the mouth for several minutes.",
        "translation": "بیمار باید دارو را چند دقیقه در دهان نگه دارد."
      },
      {
        "term": "retained",
        "meaning": "نگه‌داشته‌شده",
        "example": "The retained surgical sponge was discovered during a follow-up examination.",
        "translation": "اسفنج جراحی باقی‌مانده در معاینه بعدی کشف شد."
      },
      {
        "term": "retention",
        "meaning": "نگهداری، احتباس",
        "example": "Fluid retention in the lungs can cause shortness of breath.",
        "translation": "احتباس مایعات در ریه‌ها می‌تواند باعث تنگی نفس شود."
      }
    ]
  },
  {
    "family": "boost",
    "color": 3,
    "members": [
      "boost",
      "boosted",
      "boosting"
    ],
    "words": [
      {
        "term": "boost",
        "meaning": "تقویت کردن، افزایش دادن",
        "example": "The vaccine boosts the immune system's ability to fight the virus.",
        "translation": "واکسن توان سیستم ایمنی برای مبارزه با ویروس را تقویت می‌کند."
      },
      {
        "term": "boosted",
        "meaning": "تقویت‌شده",
        "example": "The patient's energy levels were boosted by the blood transfusion.",
        "translation": "سطح انرژی بیمار با تزریق خون تقویت شد."
      },
      {
        "term": "boosting",
        "meaning": "در حال تقویت کردن",
        "example": "The treatment is boosting the production of red blood cells.",
        "translation": "درمان در حال تقویت تولید گلبول‌های قرمز است."
      }
    ]
  },
  {
    "family": "disappoint",
    "color": 4,
    "members": [
      "disappoint",
      "disappointing",
      "disappointed"
    ],
    "words": [
      {
        "term": "disappoint",
        "meaning": "ناامید کردن",
        "example": "The results of the clinical trial disappointed the researchers.",
        "translation": "نتایج کارآزمایی بالینی محققان را ناامید کرد."
      },
      {
        "term": "disappointing",
        "meaning": "ناامیدکننده",
        "example": "The disappointing response to the treatment required a change in the treatment plan.",
        "translation": "پاسخ ناامیدکننده به درمان تغییر برنامه درمانی را ضروری کرد."
      },
      {
        "term": "disappointed",
        "meaning": "ناامید",
        "example": "The patient was disappointed that the treatment did not relieve the pain immediately.",
        "translation": "بیمار ناامید بود که درمان درد را فوراً تسکین نداد."
      }
    ]
  },
  {
    "family": "distract",
    "color": 5,
    "members": [
      "distract",
      "distracting",
      "distraction"
    ],
    "words": [
      {
        "term": "distract",
        "meaning": "منحرف کردن، حواس را پرت کردن",
        "example": "The noise from the construction distracted the patient during the examination.",
        "translation": "صدای ساخت‌وساز در طول معاینه حواس بیمار را پرت کرد."
      },
      {
        "term": "distracting",
        "meaning": "حواس‌پرت‌کن",
        "example": "The distracting environment made it difficult for the doctor to concentrate.",
        "translation": "محیط حواس‌پرت‌کن تمرکز پزشک را دشوار کرد."
      },
      {
        "term": "distraction",
        "meaning": "حواس‌پرتی",
        "example": "Distraction techniques can help reduce pain during minor procedures.",
        "translation": "تکنیک‌های حواس‌پرتی می‌توانند به کاهش درد در طول اقدامات جزئی کمک کنند."
      }
    ]
  },
  {
    "family": "distribute",
    "color": 6,
    "members": [
      "distribute",
      "distributed",
      "distribution"
    ],
    "words": [
      {
        "term": "distribute",
        "meaning": "توزیع کردن",
        "example": "The organization distributes medical supplies to remote communities.",
        "translation": "سازمان تجهیزات پزشکی را در جوامع دورافتاده توزیع می‌کند."
      },
      {
        "term": "distributed",
        "meaning": "توزیع‌شده",
        "example": "The distributed healthcare system ensures that all citizens have access to care.",
        "translation": "سیستم مراقبت بهداشتی توزیع‌شده تضمین می‌کند که همه شهروندان به مراقبت دسترسی دارند."
      },
      {
        "term": "distribution",
        "meaning": "توزیع",
        "example": "The distribution of the medication to rural areas remains a challenge.",
        "translation": "توزیع دارو در مناطق روستایی یک چالش باقی مانده است."
      }
    ]
  },
  {
    "family": "encompass",
    "color": 7,
    "members": [
      "encompass"
    ],
    "words": [
      {
        "term": "encompass",
        "meaning": "در بر گرفتن، شامل شدن",
        "example": "The study encompasses a wide range of symptoms associated with the disease.",
        "translation": "مطالعه طیف گسترده‌ای از علائم مرتبط با بیماری را در بر می‌گیرد."
      }
    ]
  },
  {
    "family": "fluctuate",
    "color": 8,
    "members": [
      "fluctuate",
      "fluctuations"
    ],
    "words": [
      {
        "term": "fluctuate",
        "meaning": "نوسان داشتن",
        "example": "The patient's blood pressure fluctuated throughout the day.",
        "translation": "فشار خون بیمار در طول روز نوسان داشت."
      },
      {
        "term": "fluctuations",
        "meaning": "نوسانات",
        "example": "The fluctuations in hormone levels may explain the mood swings.",
        "translation": "نوسانات سطح هورمون‌ها ممکن است نوسانات خلقی را توضیح دهد."
      }
    ]
  },
  {
    "family": "implement",
    "color": 1,
    "members": [
      "implement",
      "implementation",
      "implemented",
      "implementing"
    ],
    "words": [
      {
        "term": "implement",
        "meaning": "اجرا کردن، پیاده‌سازی کردن",
        "example": "The hospital plans to implement a new electronic health record system.",
        "translation": "بیمارستان قصد دارد سیستم جدید پرونده الکترونیک سلامت را اجرا کند."
      },
      {
        "term": "implementation",
        "meaning": "اجرا، پیاده‌سازی",
        "example": "The implementation of the new guidelines requires extensive staff training.",
        "translation": "اجرای دستورالعمل‌های جدید نیازمند آموزش گسترده کارکنان است."
      },
      {
        "term": "implemented",
        "meaning": "اجرا‌شده",
        "example": "The implemented safety measures significantly reduced workplace accidents.",
        "translation": "تدابیر ایمنی اجراشده حوادث محل کار را به طور قابل‌توجهی کاهش داد."
      },
      {
        "term": "implementing",
        "meaning": "در حال اجرا کردن",
        "example": "The hospital is implementing new protocols for infection control.",
        "translation": "بیمارستان در حال اجرای پروتکل‌های جدید برای کنترل عفونت است."
      }
    ]
  },
  {
    "family": "incentive",
    "color": 2,
    "members": [
      "incentive",
      "incentives"
    ],
    "words": [
      {
        "term": "incentive",
        "meaning": "انگیزه",
        "example": "The government offers tax incentives to encourage organ donation.",
        "translation": "دولت مشوق‌های مالیاتی برای تشویق اهدای عضو ارائه می‌دهد."
      },
      {
        "term": "incentives",
        "meaning": "مشوق‌ها",
        "example": "Financial incentives have been effective in increasing vaccination rates.",
        "translation": "مشوق‌های مالی در افزایش نرخ واکسیناسیون مؤثر بوده‌اند."
      }
    ]
  },
  {
    "family": "ingest",
    "color": 3,
    "members": [
      "ingest",
      "ingested",
      "ingestion"
    ],
    "words": [
      {
        "term": "ingest",
        "meaning": "بلعیدن، مصرف کردن",
        "example": "The patient accidentally ingested a toxic substance and required immediate treatment.",
        "translation": "بیمار به طور تصادفی ماده سمی بلعید و نیازمند درمان فوری شد."
      },
      {
        "term": "ingested",
        "meaning": "بلعیده‌شده",
        "example": "The ingested medication was absorbed through the stomach lining.",
        "translation": "داروی بلعیده‌شده از طریق پوشش معده جذب شد."
      },
      {
        "term": "ingestion",
        "meaning": "بلع",
        "example": "The ingestion of contaminated food can cause severe gastrointestinal illness.",
        "translation": "بلع غذای آلوده می‌تواند بیماری شدید گوارشی ایجاد کند."
      }
    ]
  },
  {
    "family": "negligible",
    "color": 4,
    "members": [
      "negligence",
      "negligent",
      "negligible"
    ],
    "words": [
      {
        "term": "negligence",
        "meaning": "بی‌مبالاتی، سهل‌انگاری",
        "example": "The doctor was accused of negligence for failing to diagnose the condition early.",
        "translation": "پزشک به دلیل عدم تشخیص زودهنگام بیماری به بی‌مبالاتی متهم شد."
      },
      {
        "term": "negligent",
        "meaning": "بی‌ملاحظه",
        "example": "The negligent behavior of the staff led to a serious medical error.",
        "translation": "رفتار بی‌ملاحظه کارکنان منجر به خطای پزشکی جدی شد."
      },
      {
        "term": "negligible",
        "meaning": "ناچیز",
        "example": "The risk of side effects from the vaccine is negligible compared to the benefits.",
        "translation": "خطر عوارض جانبی واکسن در مقایسه با مزایا ناچیز است."
      }
    ]
  },
  {
    "family": "prevalent",
    "color": 5,
    "members": [
      "prevalence",
      "prevalent"
    ],
    "words": [
      {
        "term": "prevalence",
        "meaning": "شیوع",
        "example": "The prevalence of diabetes has increased dramatically in recent decades.",
        "translation": "شیوع دیابت در دهه‌های اخیر به طور چشمگیری افزایش یافته است."
      },
      {
        "term": "prevalent",
        "meaning": "شایع",
        "example": "Malnutrition is still prevalent in many developing countries.",
        "translation": "سوءتغذیه هنوز در بسیاری از کشورهای در حال توسعه شایع است."
      }
    ]
  },
  {
    "family": "reveal",
    "color": 6,
    "members": [
      "reveal",
      "revealed",
      "revealing"
    ],
    "words": [
      {
        "term": "reveal",
        "meaning": "آشکار کردن، نشان دادن",
        "example": "The MRI revealed a small tumor that had not been detected before.",
        "translation": "MRI تومور کوچکی را آشکار کرد که قبلاً تشخیص داده نشده بود."
      },
      {
        "term": "revealed",
        "meaning": "آشکار‌شده",
        "example": "The revealed data showed a strong correlation between smoking and lung cancer.",
        "translation": "داده‌های آشکارشده همبستگی قوی بین سیگار و سرطان ریه را نشان داد."
      },
      {
        "term": "revealing",
        "meaning": "افشاگرانه",
        "example": "The revealing study uncovered widespread corruption in the healthcare system.",
        "translation": "مطالعه افشاگرانه فساد گسترده در سیستم بهداشتی را کشف کرد."
      }
    ]
  },
  {
    "family": "robust",
    "color": 7,
    "members": [
      "robust",
      "robustness"
    ],
    "words": [
      {
        "term": "robust",
        "meaning": "قوی، مستحکم",
        "example": "The patient has a robust immune system despite his advanced age.",
        "translation": "بیمار با وجود سن بالا سیستم ایمنی قوی دارد."
      },
      {
        "term": "robustness",
        "meaning": "استحکام، قوت",
        "example": "The robustness of the study's design ensures the reliability of its findings.",
        "translation": "استحکام طراحی مطالعه اطمینان از پایایی یافته‌های آن را تضمین می‌کند."
      }
    ]
  },
  {
    "family": "vulnerable",
    "color": 8,
    "members": [
      "vulnerability",
      "vulnerable"
    ],
    "words": [
      {
        "term": "vulnerability",
        "meaning": "آسیب‌پذیری",
        "example": "The elderly have increased vulnerability to respiratory infections.",
        "translation": "سالمندان آسیب‌پذیری بیشتری به عفونت‌های تنفسی دارند."
      },
      {
        "term": "vulnerable",
        "meaning": "آسیب‌پذیر",
        "example": "The vulnerable population requires special protection during the outbreak.",
        "translation": "جمعیت آسیب‌پذیر در طول شیوع نیازمند حفاظت ویژه است."
      }
    ]
  },
  {
    "family": "withdraw",
    "color": 1,
    "members": [
      "withdraw",
      "withdrawal",
      "withdrawn"
    ],
    "words": [
      {
        "term": "withdraw",
        "meaning": "عقب کشیدن، قطع کردن",
        "example": "The patient decided to withdraw from the clinical trial due to side effects.",
        "translation": "بیمار به دلیل عوارض جانبی تصمیم گرفت از کارآزمایی بالینی خارج شود."
      },
      {
        "term": "withdrawal",
        "meaning": "کناره‌گیری، قطع",
        "example": "The withdrawal of the drug must be done gradually to avoid withdrawal symptoms.",
        "translation": "قطع دارو باید به تدریج انجام شود تا از علائم ترک جلوگیری شود."
      },
      {
        "term": "withdrawn",
        "meaning": "عقب‌کشیده‌شده",
        "example": "The drug was withdrawn from the market after reports of serious adverse effects.",
        "translation": "دارو پس از گزارش عوارض جانبی جدی از بازار جمع‌آوری شد."
      }
    ]
  },
  {
    "family": "alternate",
    "color": 2,
    "members": [
      "alternate",
      "alternative",
      "alternatives"
    ],
    "words": [
      {
        "term": "alternate",
        "meaning": "جایگزین کردن، یکی در میان",
        "example": "The doctor decided to alternate between the two medications to reduce side effects.",
        "translation": "پزشک تصمیم گرفت برای کاهش عوارض جانبی بین دو دارو یکی در میان مصرف کند."
      },
      {
        "term": "alternative",
        "meaning": "جایگزین",
        "example": "Complementary medicine is often used as an alternative to conventional treatment.",
        "translation": "طب مکمل اغلب به عنوان جایگزینی برای درمان متعارف استفاده می‌شود."
      },
      {
        "term": "alternatives",
        "meaning": "جایگزین‌ها",
        "example": "The doctor discussed several treatment alternatives with the patient.",
        "translation": "پزشک چندین گزینه درمانی جایگزین را با بیمار بحث کرد."
      }
    ]
  },
  {
    "family": "amplify",
    "color": 3,
    "members": [
      "amplify"
    ],
    "words": [
      {
        "term": "amplify",
        "meaning": "تقویت کردن، تشدید کردن",
        "example": "The immune response can amplify the damage to healthy tissues.",
        "translation": "پاسخ ایمنی می‌تواند آسیب به بافت‌های سالم را تقویت کند."
      }
    ]
  },
  {
    "family": "associate",
    "color": 4,
    "members": [
      "associate",
      "associated",
      "association",
      "associations"
    ],
    "words": [
      {
        "term": "associate",
        "meaning": "مرتبط کردن، همراه بودن",
        "example": "Smoking is strongly associated with an increased risk of lung cancer.",
        "translation": "سیگار کشیدن به شدت با افزایش خطر سرطان ریه مرتبط است."
      },
      {
        "term": "associated",
        "meaning": "مرتبط",
        "example": "The condition is associated with several other autoimmune disorders.",
        "translation": "این بیماری با چندین اختلال خودایمنی دیگر مرتبط است."
      },
      {
        "term": "association",
        "meaning": "ارتباط، همراهی",
        "example": "The study found a strong association between air pollution and asthma.",
        "translation": "مطالعه ارتباط قوی بین آلودگی هوا و آسم یافت."
      },
      {
        "term": "associations",
        "meaning": "ارتباطات",
        "example": "The research explored the associations between diet and chronic disease.",
        "translation": "تحقیق ارتباطات بین رژیم غذایی و بیماری مزمن را بررسی کرد."
      }
    ]
  },
  {
    "family": "beneficial",
    "color": 5,
    "members": [
      "beneficial",
      "beneficially"
    ],
    "words": [
      {
        "term": "beneficial",
        "meaning": "سودمند، مفید",
        "example": "Moderate exercise is beneficial for both physical and mental health.",
        "translation": "ورزش متوسط برای سلامت جسمی و روانی مفید است."
      },
      {
        "term": "beneficially",
        "meaning": "به طور سودمند",
        "example": "The new policy is expected to beneficially impact public health services.",
        "translation": "انتظار می‌رود سیاست جدید به طور سودمند بر خدمات بهداشت عمومی تأثیر بگذارد."
      }
    ]
  },
  {
    "family": "confer",
    "color": 6,
    "members": [
      "confer"
    ],
    "words": [
      {
        "term": "confer",
        "meaning": "اعطا کردن، مشورت کردن",
        "example": "Certain genes confer resistance to specific diseases.",
        "translation": "برخی ژن‌ها مقاومت به بیماری‌های خاص را اعطا می‌کنند."
      }
    ]
  },
  {
    "family": "confront",
    "color": 7,
    "members": [
      "confront",
      "confrontation"
    ],
    "words": [
      {
        "term": "confront",
        "meaning": "مقابله کردن، روبرو شدن",
        "example": "The medical team had to confront the ethical dilemma of rationing care.",
        "translation": "تیم پزشکی مجبور شد با معضل اخلاقی جیره‌بندی مراقبت‌ها روبرو شود."
      },
      {
        "term": "confrontation",
        "meaning": "تقابل، مواجهه",
        "example": "The confrontation between the patient and the medical staff escalated quickly.",
        "translation": "تقابل بین بیمار و کارکنان پزشکی به سرعت تشدید شد."
      }
    ]
  },
  {
    "family": "dilate",
    "color": 8,
    "members": [
      "dilatation",
      "dilate"
    ],
    "words": [
      {
        "term": "dilatation",
        "meaning": "گشاد شدن",
        "example": "The dilatation of the blood vessels reduces blood pressure.",
        "translation": "گشاد شدن رگ‌های خونی فشار خون را کاهش می‌دهد."
      },
      {
        "term": "dilate",
        "meaning": "گشاد کردن",
        "example": "The pupils dilate in response to darkness or heightened emotion.",
        "translation": "مردمک‌ها در پاسخ به تاریکی یا هیجان شدید گشاد می‌شوند."
      }
    ]
  },
  {
    "family": "discard",
    "color": 1,
    "members": [
      "discard"
    ],
    "words": [
      {
        "term": "discard",
        "meaning": "دور انداختن",
        "example": "Used syringes must be discarded immediately in the designated container.",
        "translation": "سرنگ‌های استفاده‌شده باید فوراً در ظرف مخصوص دور انداخته شوند."
      }
    ]
  },
  {
    "family": "discharge",
    "color": 2,
    "members": [
      "discharge",
      "discharged",
      "discharge"
    ],
    "words": [
      {
        "term": "discharge",
        "meaning": "ترخیص کردن؛ تخلیه کردن",
        "example": "The patient was discharged from the hospital after three days of observation.",
        "translation": "بیمار پس از سه روز مشاهده از بیمارستان ترخیص شد."
      },
      {
        "term": "discharged",
        "meaning": "ترخیص‌شده",
        "example": "The discharged patients are advised to return for follow-up appointments.",
        "translation": "بیماران ترخیص‌شده توصیه می‌شوند برای ویزیت‌های پیگیری مراجعه کنند."
      },
      {
        "term": "discharge",
        "meaning": "ترشح، تخلیه",
        "example": "The discharge from the wound was tested for signs of infection.",
        "translation": "ترشح از زخم برای علائم عفونت آزمایش شد."
      }
    ]
  },
  {
    "family": "exhibit",
    "color": 3,
    "members": [
      "exhibit",
      "exhibited",
      "exhibition",
      "exhibitions"
    ],
    "words": [
      {
        "term": "exhibit",
        "meaning": "نشان دادن، نمایش دادن",
        "example": "The patient exhibited classic symptoms of the disease during the examination.",
        "translation": "بیمار در طول معاینه علائم کلاسیک بیماری را نشان داد."
      },
      {
        "term": "exhibited",
        "meaning": "نشان‌داده‌شده",
        "example": "The exhibited symptoms were consistent with the diagnosis of pneumonia.",
        "translation": "علائم نشان‌داده‌شده با تشخیص ذات‌الریه سازگار بودند."
      },
      {
        "term": "exhibition",
        "meaning": "نمایشگاه، نمایش",
        "example": "The exhibition of the new surgical technique attracted doctors from around the world.",
        "translation": "نمایش تکنیک جراحی جدید پزشکانی از سراسر جهان را جذب کرد."
      },
      {
        "term": "exhibitions",
        "meaning": "نمایشگاه‌ها",
        "example": "Medical exhibitions provide opportunities for companies to present their latest products.",
        "translation": "نمایشگاه‌های پزشکی فرصت‌هایی برای شرکت‌ها فراهم می‌کنند تا آخرین محصولات خود را ارائه دهند."
      }
    ]
  },
  {
    "family": "give up",
    "color": 4,
    "members": [
      "give up"
    ],
    "words": [
      {
        "term": "give up",
        "meaning": "تسلیم شدن، رها کردن",
        "example": "The patient refused to give up hope despite the poor prognosis.",
        "translation": "بیمار با وجود پیش‌آگهی بد از امید دست نکشید."
      }
    ]
  },
  {
    "family": "hostile",
    "color": 5,
    "members": [
      "hostile",
      "hostility"
    ],
    "words": [
      {
        "term": "hostile",
        "meaning": "خصمانه، دشمنانه",
        "example": "The patient became hostile when asked about his medical history.",
        "translation": "بیمار وقتی درباره سابقه پزشکی‌اش سؤال شد خصمانه شد."
      },
      {
        "term": "hostility",
        "meaning": "خصومت",
        "example": "The hostility between the two departments has hindered patient care.",
        "translation": "خصومت بین دو بخش مراقبت از بیمار را مختل کرده است."
      }
    ]
  },
  {
    "family": "impartial",
    "color": 6,
    "members": [
      "impartial"
    ],
    "words": [
      {
        "term": "impartial",
        "meaning": "بی‌طرف",
        "example": "The ethics committee must remain impartial when reviewing the research proposal.",
        "translation": "کمیته اخلاق باید هنگام بررسی پیشنهاد تحقیق بی‌طرف بماند."
      }
    ]
  },
  {
    "family": "impress",
    "color": 7,
    "members": [
      "impress",
      "impressed",
      "impressive",
      "impressively"
    ],
    "words": [
      {
        "term": "impress",
        "meaning": "تحت تأثیر قرار دادن",
        "example": "The patient's rapid recovery impressed the medical team.",
        "translation": "بهبود سریع بیمار تیم پزشکی را تحت تأثیر قرار داد."
      },
      {
        "term": "impressed",
        "meaning": "تحت تأثیر قرار‌گرفته",
        "example": "The doctors were impressed by the effectiveness of the new treatment.",
        "translation": "پزشکان تحت تأثیر اثربخشی درمان جدید قرار گرفتند."
      },
      {
        "term": "impressive",
        "meaning": "تأثیرگذار",
        "example": "The impressive results of the study led to immediate changes in hospital policy.",
        "translation": "نتایج تأثیرگذار مطالعه منجر به تغییرات فوری در سیاست بیمارستان شد."
      },
      {
        "term": "impressively",
        "meaning": "به طور تأثیرگذار",
        "example": "The patient responded impressively to the chemotherapy.",
        "translation": "بیمار به طور تأثیرگذاری به شیمی‌درمانی پاسخ داد."
      }
    ]
  },
  {
    "family": "incline",
    "color": 8,
    "members": [
      "inclination",
      "inclined",
      "inclinations"
    ],
    "words": [
      {
        "term": "inclination",
        "meaning": "تمایل، گرایش",
        "example": "The patient expressed an inclination to seek a second opinion.",
        "translation": "بیمار تمایل خود را به جستجوی نظر دوم ابراز کرد."
      },
      {
        "term": "inclined",
        "meaning": "متمایل",
        "example": "The doctor was inclined to believe that stress was a contributing factor.",
        "translation": "پزشک متمایل بود باور کند که استرس عامل کمک‌کننده است."
      },
      {
        "term": "inclinations",
        "meaning": "تمایلات",
        "example": "The patient's suicidal inclinations required immediate psychological intervention.",
        "translation": "تمایلات خودکشی بیمار نیازمند مداخله فوری روان‌شناختی بود."
      }
    ]
  },
  {
    "family": "neglect",
    "color": 1,
    "members": [
      "neglect"
    ],
    "words": [
      {
        "term": "neglect",
        "meaning": "بی‌توجهی کردن، غفلت کردن",
        "example": "The patient neglected to take the medication as prescribed.",
        "translation": "بیمار در مصرف دارو طبق دستور غفلت کرد."
      }
    ]
  },
  {
    "family": "proliferate",
    "color": 2,
    "members": [
      "proliferate",
      "proliferation",
      "proliferation"
    ],
    "words": [
      {
        "term": "proliferate",
        "meaning": "تکثیر شدن",
        "example": "Cancer cells proliferate uncontrollably in the body.",
        "translation": "سلول‌های سرطانی به طور کنترل‌نشده در بدن تکثیر می‌شوند."
      },
      {
        "term": "proliferation",
        "meaning": "تکثیر",
        "example": "The proliferation of antibiotic-resistant bacteria is a major public health concern.",
        "translation": "تکثیر باکتری‌های مقاوم به آنتی‌بیوتیک یک نگرانی عمده بهداشت عمومی است."
      },
      {
        "term": "proliferation",
        "meaning": "تکثیر",
        "example": "The proliferation of cancer cells was inhibited by the chemotherapy.",
        "translation": "تکثیر سلول‌های سرطانی توسط شیمی‌درمانی مهار شد."
      }
    ]
  },
  {
    "family": "pursue",
    "color": 3,
    "members": [
      "pursue"
    ],
    "words": [
      {
        "term": "pursue",
        "meaning": "دنبال کردن",
        "example": "The patient decided to pursue alternative treatment options after conventional therapy failed.",
        "translation": "بیمار پس از شکست درمان متعارف تصمیم گرفت گزینه‌های درمانی جایگزین را دنبال کند."
      }
    ]
  },
  {
    "family": "reject",
    "color": 4,
    "members": [
      "reject"
    ],
    "words": [
      {
        "term": "reject",
        "meaning": "رد کردن",
        "example": "The body's immune system rejected the transplanted organ.",
        "translation": "سیستم ایمنی بدن عضو پیوندی را رد کرد."
      }
    ]
  },
  {
    "family": "remain",
    "color": 5,
    "members": [
      "remain"
    ],
    "words": [
      {
        "term": "remain",
        "meaning": "باقی ماندن",
        "example": "The patient remained in stable condition after the surgery.",
        "translation": "بیمار پس از جراحی در وضعیت پایدار باقی ماند."
      }
    ]
  },
  {
    "family": "retrieve",
    "color": 6,
    "members": [
      "retrieve",
      "retrieval",
      "retrieved",
      "retrieving"
    ],
    "words": [
      {
        "term": "retrieve",
        "meaning": "بازیابی کردن",
        "example": "The surgeon managed to retrieve the foreign object from the patient's lung.",
        "translation": "جراح موفق شد جسم خارجی را از ریه بیمار بازیابی کند."
      },
      {
        "term": "retrieval",
        "meaning": "بازیابی",
        "example": "The retrieval of the swallowed object required an endoscopic procedure.",
        "translation": "بازیابی جسم بلعیده‌شده نیازمند اقدام آندوسکوپی بود."
      },
      {
        "term": "retrieved",
        "meaning": "بازیابی‌شده",
        "example": "The retrieved tissue samples were sent to the pathology laboratory.",
        "translation": "نمونه‌های بافت بازیابی‌شده به آزمایشگاه پاتولوژی فرستاده شدند."
      },
      {
        "term": "retrieving",
        "meaning": "در حال بازیابی کردن",
        "example": "The surgeon is retrieving the fragments of the shattered bone.",
        "translation": "جراح در حال بازیابی قطعات استخوان خردشده است."
      }
    ]
  },
  {
    "family": "spare",
    "color": 7,
    "members": [
      "spare",
      "spared",
      "sparingly"
    ],
    "words": [
      {
        "term": "spare",
        "meaning": "در امان گذاشتن، آسیب نرساندن",
        "example": "The disease spared the patient's lungs but affected the liver.",
        "translation": "بیماری ریه‌های بیمار را در امان گذاشت اما کبد را درگیر کرد."
      },
      {
        "term": "spared",
        "meaning": "در امان",
        "example": "The spared tissues were examined for signs of microscopic damage.",
        "translation": "بافت‌های در امان از نظر علائم آسیب میکروسکوپی بررسی شدند."
      },
      {
        "term": "sparingly",
        "meaning": "به ندرت، با صرفه‌جویی",
        "example": "The medication should be used sparingly due to its side effects.",
        "translation": "دارو باید به دلیل عوارض جانبی‌اش به ندرت مصرف شود."
      }
    ]
  },
  {
    "family": "stimulate",
    "color": 8,
    "members": [
      "stimulate",
      "stimulating",
      "stimulation"
    ],
    "words": [
      {
        "term": "stimulate",
        "meaning": "تحریک کردن",
        "example": "The treatment is designed to stimulate the production of new blood vessels.",
        "translation": "درمان برای تحریک تولید رگ‌های خونی جدید طراحی شده است."
      },
      {
        "term": "stimulating",
        "meaning": "تحریک‌کننده",
        "example": "The stimulating effect of caffeine can interfere with sleep.",
        "translation": "اثر تحریک‌کننده کافئین می‌تواند با خواب تداخل کند."
      },
      {
        "term": "stimulation",
        "meaning": "تحریک",
        "example": "Electrical stimulation of the nerve can help manage chronic pain.",
        "translation": "تحریک الکتریکی عصب می‌تواند به مدیریت درد مزمن کمک کند."
      }
    ]
  },
  {
    "family": "strengthen",
    "color": 1,
    "members": [
      "strengthen"
    ],
    "words": [
      {
        "term": "strengthen",
        "meaning": "تقویت کردن",
        "example": "Regular weight-bearing exercise strengthens bones and prevents osteoporosis.",
        "translation": "ورزش منظم وزن‌بردار استخوان‌ها را تقویت می‌کند و از پوکی استخوان جلوگیری می‌کند."
      }
    ]
  },
  {
    "family": "submission",
    "color": 2,
    "members": [
      "submission",
      "submissive"
    ],
    "words": [
      {
        "term": "submission",
        "meaning": "تسلیم، ارائه",
        "example": "The submission of the research proposal must follow the journal's guidelines.",
        "translation": "ارائه پیشنهاد تحقیق باید از دستورالعمل‌های مجله پیروی کند."
      },
      {
        "term": "submissive",
        "meaning": "تسلیم‌شونده",
        "example": "The patient's submissive attitude made it difficult for him to ask questions.",
        "translation": "نگرش تسلیم‌شونده بیمار پرسیدن سؤال را برایش دشوار می‌کرد."
      }
    ]
  },
  {
    "family": "substantiate",
    "color": 3,
    "members": [
      "substantial",
      "substantiate",
      "substantiated"
    ],
    "words": [
      {
        "term": "substantial",
        "meaning": "قابل‌توجه، اساسی",
        "example": "The patient experienced substantial improvement after the treatment.",
        "translation": "بیمار پس از درمان بهبود قابل‌توجهی را تجربه کرد."
      },
      {
        "term": "substantiate",
        "meaning": "مستند کردن، اثبات کردن",
        "example": "The researchers could not substantiate their claims with sufficient evidence.",
        "translation": "محققان نتوانستند ادعاهای خود را با شواهد کافی مستند کنند."
      },
      {
        "term": "substantiated",
        "meaning": "مستند‌شده",
        "example": "The substantiated reports led to an investigation of the hospital's practices.",
        "translation": "گزارش‌های مستندشده به تحقیق درباره شیوه‌های بیمارستان منجر شد."
      }
    ]
  },
  {
    "family": "underlying",
    "color": 4,
    "members": [
      "underlying"
    ],
    "words": [
      {
        "term": "underlying",
        "meaning": "زمینه‌ای، بنیادی",
        "example": "The doctor must identify the underlying cause of the patient's symptoms.",
        "translation": "پزشک باید علت زمینه‌ای علائم بیمار را شناسایی کند."
      }
    ]
  },
  {
    "family": "compete",
    "color": 5,
    "members": [
      "competence",
      "competencies",
      "competent",
      "competing"
    ],
    "words": [
      {
        "term": "competence",
        "meaning": "صلاحیت، شایستگی",
        "example": "The competence of the surgical team was evident in the successful outcome.",
        "translation": "صلاحیت تیم جراحی در نتیجه موفق آشکار بود."
      },
      {
        "term": "competencies",
        "meaning": "صلاحیت‌ها",
        "example": "The medical school curriculum focuses on developing core clinical competencies.",
        "translation": "برنامه درسی دانشکده پزشکی بر توسعه صلاحیت‌های بالینی اصلی تمرکز دارد."
      },
      {
        "term": "competent",
        "meaning": "صلاحیت‌دار",
        "example": "The patient was declared mentally competent to make decisions about his treatment.",
        "translation": "بیمار از نظر ذهنی صلاحیت‌دار برای تصمیم‌گیری درباره درمانش اعلام شد."
      },
      {
        "term": "competing",
        "meaning": "رقیب، رقابتی",
        "example": "The competing theories about the disease's origin have not yet been resolved.",
        "translation": "نظریه‌های رقیب درباره منشأ بیماری هنوز حل نشده‌اند."
      }
    ]
  },
  {
    "family": "prolong",
    "color": 6,
    "members": [
      "prolong",
      "prolongation",
      "prolonging"
    ],
    "words": [
      {
        "term": "prolong",
        "meaning": "طولانی کردن",
        "example": "The treatment aims to prolong the patient's life without compromising its quality.",
        "translation": "درمان هدفش طولانی کردن زندگی بیمار بدون به خطر انداختن کیفیت آن است."
      },
      {
        "term": "prolongation",
        "meaning": "طولانی شدن",
        "example": "The prolongation of the surgery increased the risk of complications.",
        "translation": "طولانی شدن جراحی خطر عوارض را افزایش داد."
      },
      {
        "term": "prolonging",
        "meaning": "در حال طولانی کردن",
        "example": "The doctor is prolonging the patient's hospital stay for further observation.",
        "translation": "پزشک اقامت بیمار در بیمارستان را برای مشاهده بیشتر طولانی می‌کند."
      }
    ]
  },
  {
    "family": "adopt",
    "color": 7,
    "members": [
      "adopt",
      "adopted",
      "adoption"
    ],
    "words": [
      {
        "term": "adopt",
        "meaning": "اتخاذ کردن، پذیرفتن",
        "example": "The hospital decided to adopt a new protocol for infection control.",
        "translation": "بیمارستان تصمیم گرفت پروتکل جدیدی برای کنترل عفونت اتخاذ کند."
      },
      {
        "term": "adopted",
        "meaning": "اتخاذ‌شده",
        "example": "The adopted guidelines significantly reduced the rate of hospital-acquired infections.",
        "translation": "دستورالعمل‌های اتخاذشده نرخ عفونت‌های بیمارستانی را به طور قابل‌توجهی کاهش داد."
      },
      {
        "term": "adoption",
        "meaning": "پذیرش، اتخاذ",
        "example": "The adoption of the new technology improved diagnostic accuracy.",
        "translation": "پذیرش فناوری جدید دقت تشخیصی را بهبود بخشید."
      }
    ]
  },
  {
    "family": "aggressive",
    "color": 8,
    "members": [
      "aggressive"
    ],
    "words": [
      {
        "term": "aggressive",
        "meaning": "تهاجمی، پرخاشگر",
        "example": "The cancer is highly aggressive and requires immediate treatment.",
        "translation": "سرطان به شدت تهاجمی است و نیازمند درمان فوری است."
      }
    ]
  },
  {
    "family": "deform",
    "color": 1,
    "members": [
      "deformation",
      "deformed"
    ],
    "words": [
      {
        "term": "deformation",
        "meaning": "تغییر شکل، دفرماسیون",
        "example": "The deformation of the cells is a sign of the disease.",
        "translation": "تغییر شکل سلول‌ها نشانه بیماری است."
      },
      {
        "term": "deformed",
        "meaning": "دفرم‌شده",
        "example": "The deformed joints were a result of years of untreated inflammation.",
        "translation": "مفاصل دفرم‌شده نتیجه سال‌ها التهاب درمان‌نشده بود."
      }
    ]
  },
  {
    "family": "drawback",
    "color": 2,
    "members": [
      "drawback"
    ],
    "words": [
      {
        "term": "drawback",
        "meaning": "عیب، نقطه ضعف",
        "example": "A major drawback of the treatment is its high cost.",
        "translation": "عیب اصلی درمان هزینه بالای آن است."
      }
    ]
  },
  {
    "family": "infect",
    "color": 3,
    "members": [
      "infect",
      "infected",
      "infection",
      "infecting",
      "infective"
    ],
    "words": [
      {
        "term": "infect",
        "meaning": "عفونت دادن",
        "example": "The wound can easily become infected if not cleaned properly.",
        "translation": "زخم در صورت عدم تمیز کردن مناسب می‌تواند به راحتی عفونی شود."
      },
      {
        "term": "infected",
        "meaning": "عفونی، آلوده",
        "example": "The infected wound required treatment with antibiotics.",
        "translation": "زخم عفونی نیازمند درمان با آنتی‌بیوتیک بود."
      },
      {
        "term": "infection",
        "meaning": "عفونت",
        "example": "The patient developed a severe infection after the surgery.",
        "translation": "بیمار پس از جراحی عفونت شدیدی ایجاد کرد."
      },
      {
        "term": "infecting",
        "meaning": "در حال عفونت دادن",
        "example": "The bacteria are infecting the surrounding healthy tissues.",
        "translation": "باکتری‌ها در حال عفونی کردن بافت‌های سالم اطراف هستند."
      },
      {
        "term": "infective",
        "meaning": "عفونت‌زا",
        "example": "The infective stage of the disease occurs during the first week.",
        "translation": "مرحله عفونت‌زای بیماری در هفته اول رخ می‌دهد."
      }
    ]
  },
  {
    "family": "mitigate",
    "color": 4,
    "members": [
      "mitigate"
    ],
    "words": [
      {
        "term": "mitigate",
        "meaning": "کاهش دادن، تسکین دادن",
        "example": "The doctor recommended lifestyle changes to mitigate the risk of heart disease.",
        "translation": "پزشک تغییرات سبک زندگی را برای کاهش خطر بیماری قلبی توصیه کرد."
      }
    ]
  },
  {
    "family": "postpone",
    "color": 5,
    "members": [
      "postpone"
    ],
    "words": [
      {
        "term": "postpone",
        "meaning": "به تعویق انداختن",
        "example": "The surgery was postponed due to the patient's elevated blood pressure.",
        "translation": "جراحی به دلیل فشار خون بالای بیمار به تعویق افتاد."
      }
    ]
  },
  {
    "family": "redundant",
    "color": 6,
    "members": [
      "redundancies",
      "redundancy",
      "redundant"
    ],
    "words": [
      {
        "term": "redundancies",
        "meaning": "اضافه‌ها، تکرارها",
        "example": "The report contained redundancies that made it unnecessarily long.",
        "translation": "گزارش حاوی تکرارهایی بود که آن را بی‌دلیل طولانی می‌کرد."
      },
      {
        "term": "redundancy",
        "meaning": "افزونگی، اخراج",
        "example": "The redundancy of the data ensures accuracy but requires more storage.",
        "translation": "افزونگی داده‌ها دقت را تضمین می‌کند اما نیازمند فضای ذخیره‌سازی بیشتری است."
      },
      {
        "term": "redundant",
        "meaning": "اضافی، بیکار‌شده",
        "example": "The redundant information was removed to make the report more concise.",
        "translation": "اطلاعات اضافی حذف شد تا گزارش مختصرتر شود."
      }
    ]
  },
  {
    "family": "relieve",
    "color": 7,
    "members": [
      "relieve",
      "relieved",
      "relief"
    ],
    "words": [
      {
        "term": "relieve",
        "meaning": "تسکین دادن",
        "example": "The medication helped relieve the patient's chronic pain.",
        "translation": "دارو به تسکین درد مزمن بیمار کمک کرد."
      },
      {
        "term": "relieved",
        "meaning": "آسوده",
        "example": "The patient was relieved to hear that the tumor was benign.",
        "translation": "بیمار از شنیدن اینکه تومور خوش‌خیم است آسوده شد."
      },
      {
        "term": "relief",
        "meaning": "تسکین",
        "example": "The patient expressed relief after the pain was finally controlled.",
        "translation": "بیمار پس از کنترل نهایی درد ابراز آسودگی کرد."
      }
    ]
  },
  {
    "family": "repair",
    "color": 8,
    "members": [
      "repair"
    ],
    "words": [
      {
        "term": "repair",
        "meaning": "تعمیر کردن، ترمیم کردن",
        "example": "The surgeon repaired the damaged heart valve during the operation.",
        "translation": "جراح در طول عمل دریچه قلب آسیب‌دیده را ترمیم کرد."
      }
    ]
  },
  {
    "family": "sophisticate",
    "color": 1,
    "members": [
      "sophisticated",
      "sophisticating",
      "sophistication"
    ],
    "words": [
      {
        "term": "sophisticated",
        "meaning": "پیچیده، پیشرفته",
        "example": "The hospital uses sophisticated equipment for minimally invasive surgery.",
        "translation": "بیمارستان از تجهیزات پیشرفته برای جراحی کم‌تهاجمی استفاده می‌کند."
      },
      {
        "term": "sophisticating",
        "meaning": "پیچیده‌تر کردن",
        "example": "The new regulations are sophisticating the process of clinical trials.",
        "translation": "مقررات جدید فرآیند کارآزمایی‌های بالینی را پیچیده‌تر می‌کنند."
      },
      {
        "term": "sophistication",
        "meaning": "پیچیدگی، پیشرفتگی",
        "example": "The sophistication of the diagnostic tool makes it accessible only to specialized centers.",
        "translation": "پیچیدگی ابزار تشخیصی آن را فقط برای مراکز تخصصی قابل دسترس می‌کند."
      }
    ]
  },
  {
    "family": "account",
    "color": 2,
    "members": [
      "accountability",
      "accountable"
    ],
    "words": [
      {
        "term": "accountability",
        "meaning": "پاسخگویی",
        "example": "The hospital's accountability to patients is a key ethical principle.",
        "translation": "پاسخگویی بیمارستان به بیماران یک اصل اخلاقی کلیدی است."
      },
      {
        "term": "accountable",
        "meaning": "پاسخگو",
        "example": "Doctors are accountable for their decisions regarding patient care.",
        "translation": "پزشکان برای تصمیمات خود درباره مراقبت از بیماران پاسخگو هستند."
      }
    ]
  },
  {
    "family": "allocate",
    "color": 3,
    "members": [
      "allocate",
      "allocation"
    ],
    "words": [
      {
        "term": "allocate",
        "meaning": "تخصیص دادن",
        "example": "The government decided to allocate more funds to healthcare infrastructure.",
        "translation": "دولت تصمیم گرفت بودجه بیشتری به زیرساخت‌های بهداشتی اختصاص دهد."
      },
      {
        "term": "allocation",
        "meaning": "تخصیص",
        "example": "The allocation of resources must be based on evidence and need.",
        "translation": "تخصیص منابع باید بر اساس شواهد و نیاز باشد."
      }
    ]
  },
  {
    "family": "collaborate",
    "color": 4,
    "members": [
      "collaborated",
      "collaborating",
      "collaboration"
    ],
    "words": [
      {
        "term": "collaborated",
        "meaning": "همکاری‌کرده",
        "example": "The two hospitals collaborated on the clinical trial of the new drug.",
        "translation": "دو بیمارستان در کارآزمایی بالینی داروی جدید همکاری کردند."
      },
      {
        "term": "collaborating",
        "meaning": "در حال همکاری کردن",
        "example": "The researchers from different fields are collaborating to find a cure.",
        "translation": "محققان از رشته‌های مختلف برای یافتن درمان در حال همکاری هستند."
      },
      {
        "term": "collaboration",
        "meaning": "همکاری",
        "example": "International collaboration is essential for tackling global health challenges.",
        "translation": "همکاری بین‌المللی برای مقابله با چالش‌های بهداشتی جهانی ضروری است."
      }
    ]
  },
  {
    "family": "confuse",
    "color": 5,
    "members": [
      "confuse",
      "confusing",
      "confusion"
    ],
    "words": [
      {
        "term": "confuse",
        "meaning": "گیج کردن",
        "example": "The conflicting information confused the patient about his treatment options.",
        "translation": "اطلاعات متناقض بیمار را درباره گزینه‌های درمانی‌اش گیج کرد."
      },
      {
        "term": "confusing",
        "meaning": "گیج‌کننده",
        "example": "The doctor explained the confusing test results in simple terms.",
        "translation": "پزشک نتایج آزمایش گیج‌کننده را با عبارات ساده توضیح داد."
      },
      {
        "term": "confusion",
        "meaning": "سردرگمی",
        "example": "The patient's confusion may be a side effect of the medication.",
        "translation": "سردرگمی بیمار ممکن است عارضه جانبی دارو باشد."
      }
    ]
  },
  {
    "family": "constrain",
    "color": 6,
    "members": [
      "constrain",
      "constraint"
    ],
    "words": [
      {
        "term": "constrain",
        "meaning": "محدود کردن",
        "example": "The lack of funding constrained the scope of the research project.",
        "translation": "کمبود بودجه دامنه پروژه تحقیقاتی را محدود کرد."
      },
      {
        "term": "constraint",
        "meaning": "محدودیت",
        "example": "Time constraints limited the number of patients that could be enrolled in the study.",
        "translation": "محدودیت‌های زمانی تعداد بیماران قابل ثبت‌نام در مطالعه را محدود کرد."
      }
    ]
  },
  {
    "family": "criticize",
    "color": 7,
    "members": [
      "critical",
      "critically",
      "criticize",
      "criticized"
    ],
    "words": [
      {
        "term": "critical",
        "meaning": "بحرانی، انتقادی",
        "example": "The patient was in critical condition after the accident.",
        "translation": "بیمار پس از حادثه در وضعیت بحرانی بود."
      },
      {
        "term": "critically",
        "meaning": "به طور بحرانی",
        "example": "The critically ill patient was transferred to the intensive care unit.",
        "translation": "بیمار به شدت بدحال به بخش مراقبت‌های ویژه منتقل شد."
      },
      {
        "term": "criticize",
        "meaning": "انتقاد کردن",
        "example": "The study was criticized for its small sample size.",
        "translation": "مطالعه به دلیل حجم نمونه کوچکش مورد انتقاد قرار گرفت."
      },
      {
        "term": "criticized",
        "meaning": "مورد انتقاد قرار‌گرفته",
        "example": "The criticized hospital policies were revised after the review.",
        "translation": "سیاست‌های مورد انتقاد بیمارستان پس از بازبینی اصلاح شدند."
      }
    ]
  },
  {
    "family": "debilitate",
    "color": 8,
    "members": [
      "debilitating"
    ],
    "words": [
      {
        "term": "debilitating",
        "meaning": "ناتوان‌کننده",
        "example": "Chronic fatigue is a debilitating condition that affects daily functioning.",
        "translation": "خستگی مزمن یک بیماری ناتوان‌کننده است که بر عملکرد روزانه تأثیر می‌گذارد."
      }
    ]
  },
  {
    "family": "emit",
    "color": 1,
    "members": [
      "emit"
    ],
    "words": [
      {
        "term": "emit",
        "meaning": "منتشر کردن، ساطع کردن",
        "example": "Certain cells emit signals that attract immune cells to the site of infection.",
        "translation": "برخی سلول‌ها سیگنال‌هایی منتشر می‌کنند که سلول‌های ایمنی را به محل عفونت جذب می‌کنند."
      }
    ]
  },
  {
    "family": "evade",
    "color": 2,
    "members": [
      "evade"
    ],
    "words": [
      {
        "term": "evade",
        "meaning": "فرار کردن، طفره رفتن",
        "example": "The bacteria can evade the immune system by constantly changing their surface proteins.",
        "translation": "باکتری می‌تواند با تغییر مداوم پروتئین‌های سطحی خود از سیستم ایمنی فرار کند."
      }
    ]
  },
  {
    "family": "evolve",
    "color": 3,
    "members": [
      "evolve"
    ],
    "words": [
      {
        "term": "evolve",
        "meaning": "تکامل یافتن",
        "example": "The virus continues to evolve, making vaccine development challenging.",
        "translation": "ویروس به تکامل ادامه می‌دهد و توسعه واکسن را چالش‌برانگیز می‌کند."
      }
    ]
  },
  {
    "family": "expect",
    "color": 4,
    "members": [
      "expectancy",
      "expectation",
      "expectations"
    ],
    "words": [
      {
        "term": "expectancy",
        "meaning": "امید، انتظار",
        "example": "The life expectancy has increased significantly due to advances in medicine.",
        "translation": "امید به زندگی به دلیل پیشرفت‌های پزشکی به طور قابل‌توجهی افزایش یافته است."
      },
      {
        "term": "expectation",
        "meaning": "انتظار",
        "example": "The patient's expectations regarding recovery were realistic.",
        "translation": "انتظارات بیمار درباره بهبودی واقع‌بینانه بود."
      },
      {
        "term": "expectations",
        "meaning": "انتظارات",
        "example": "The doctor explained the treatment's realistic expectations to the patient.",
        "translation": "پزشک انتظارات واقع‌بینانه درمان را به بیمار توضیح داد."
      }
    ]
  },
  {
    "family": "expire",
    "color": 5,
    "members": [
      "expiration",
      "expire",
      "expires"
    ],
    "words": [
      {
        "term": "expiration",
        "meaning": "انقضا",
        "example": "The expiration date of the medication is printed on the packaging.",
        "translation": "تاریخ انقضای دارو روی بسته‌بندی چاپ شده است."
      },
      {
        "term": "expire",
        "meaning": "منقضی شدن",
        "example": "The patent on the drug will expire next year, allowing cheaper generic versions.",
        "translation": "حق ثبت اختراع دارو سال آینده منقضی می‌شود و نسخه‌های ژنریک ارزان‌تر را ممکن می‌کند."
      },
      {
        "term": "expires",
        "meaning": "منقضی می‌شود",
        "example": "The prescription expires after six months from the date of issue.",
        "translation": "نسخه شش ماه پس از تاریخ صدور منقضی می‌شود."
      }
    ]
  },
  {
    "family": "facilitate",
    "color": 6,
    "members": [
      "facilitate",
      "facilitate"
    ],
    "words": [
      {
        "term": "facilitate",
        "meaning": "تسهیل کردن",
        "example": "The new software is designed to facilitate communication between doctors and patients.",
        "translation": "نرم‌افزار جدید برای تسهیل ارتباط بین پزشکان و بیماران طراحی شده است."
      },
      {
        "term": "facilitate",
        "meaning": "تسهیل کردن",
        "example": "The new equipment facilitates more accurate diagnosis of the condition.",
        "translation": "تجهیزات جدید تشخیص دقیق‌تر بیماری را تسهیل می‌کند."
      }
    ]
  },
  {
    "family": "inspect",
    "color": 7,
    "members": [
      "inspect",
      "inspected",
      "inspection"
    ],
    "words": [
      {
        "term": "inspect",
        "meaning": "بازرسی کردن",
        "example": "The health inspector inspected the restaurant kitchen for compliance with safety standards.",
        "translation": "بازرس بهداشت آشپزخانه رستوران را از نظر انطباق با استانداردهای ایمنی بازرسی کرد."
      },
      {
        "term": "inspected",
        "meaning": "بازرسی‌شده",
        "example": "The inspected facilities met all the required safety criteria.",
        "translation": "تأسیسات بازرسی‌شده همه معیارهای ایمنی لازم را برآورده کردند."
      },
      {
        "term": "inspection",
        "meaning": "بازرسی",
        "example": "Regular inspection of medical equipment ensures patient safety.",
        "translation": "بازرسی منظم تجهیزات پزشکی ایمنی بیمار را تضمین می‌کند."
      }
    ]
  },
  {
    "family": "instruct",
    "color": 8,
    "members": [
      "instruction",
      "instructions",
      "instructs"
    ],
    "words": [
      {
        "term": "instruction",
        "meaning": "دستورالعمل",
        "example": "The patient was given clear instructions on how to take the medication.",
        "translation": "دستورالعمل‌های واضحی درباره نحوه مصرف دارو به بیمار داده شد."
      },
      {
        "term": "instructions",
        "meaning": "دستورالعمل‌ها",
        "example": "Following the instructions carefully is essential for the treatment to be effective.",
        "translation": "پیروی دقیق از دستورالعمل‌ها برای اثربخشی درمان ضروری است."
      },
      {
        "term": "instructs",
        "meaning": "دستور می‌دهد",
        "example": "The doctor instructs the patient to return for a follow-up in two weeks.",
        "translation": "پزشک به بیمار دستور می‌دهد دو هفته دیگر برای پیگیری مراجعه کند."
      }
    ]
  },
  {
    "family": "intense",
    "color": 1,
    "members": [
      "intense",
      "intensive"
    ],
    "words": [
      {
        "term": "intense",
        "meaning": "شدید",
        "example": "The patient experienced intense pain after the procedure.",
        "translation": "بیمار پس از عمل درد شدیدی را تجربه کرد."
      },
      {
        "term": "intensive",
        "meaning": "فشرده، ویژه",
        "example": "The patient was transferred to the intensive care unit for close monitoring.",
        "translation": "بیمار برای پایش دقیق به بخش مراقبت‌های ویژه منتقل شد."
      }
    ]
  },
  {
    "family": "palliate",
    "color": 2,
    "members": [
      "palliate",
      "palliative"
    ],
    "words": [
      {
        "term": "palliate",
        "meaning": "تسکین دادن",
        "example": "The treatment aims to palliate the symptoms rather than cure the disease.",
        "translation": "درمان هدفش تسکین علائم است نه درمان بیماری."
      },
      {
        "term": "palliative",
        "meaning": "تسکینی",
        "example": "Palliative care focuses on improving the quality of life for patients with serious illnesses.",
        "translation": "مراقبت تسکینی بر بهبود کیفیت زندگی بیماران با بیماری‌های جدی تمرکز دارد."
      }
    ]
  },
  {
    "family": "penetrate",
    "color": 3,
    "members": [
      "penetrate",
      "penetrated",
      "penetration"
    ],
    "words": [
      {
        "term": "penetrate",
        "meaning": "نفوذ کردن",
        "example": "The drug is designed to penetrate the blood-brain barrier.",
        "translation": "دارو برای نفوذ به سد خونی-مغزی طراحی شده است."
      },
      {
        "term": "penetrated",
        "meaning": "نفوذ‌کرده",
        "example": "The penetrated tissue showed signs of deep infection.",
        "translation": "بافت نفوذکرده علائم عفونت عمیق را نشان داد."
      },
      {
        "term": "penetration",
        "meaning": "نفوذ",
        "example": "The penetration of the drug into the target tissue determines its effectiveness.",
        "translation": "نفوذ دارو به بافت هدف اثربخشی آن را تعیین می‌کند."
      }
    ]
  },
  {
    "family": "recover",
    "color": 4,
    "members": [
      "recovery",
      "recover",
      "recovered",
      "recovering"
    ],
    "words": [
      {
        "term": "recovery",
        "meaning": "بهبودی",
        "example": "The patient's recovery was faster than expected after the surgery.",
        "translation": "بهبودی بیمار پس از جراحی سریع‌تر از حد انتظار بود."
      },
      {
        "term": "recover",
        "meaning": "بهبود یافتن",
        "example": "The patient is expected to recover fully within six weeks.",
        "translation": "انتظار می‌رود بیمار ظرف شش هفته به طور کامل بهبود یابد."
      },
      {
        "term": "recovered",
        "meaning": "بهبود‌یافته",
        "example": "The recovered patient was discharged from the hospital.",
        "translation": "بیمار بهبودیافته از بیمارستان ترخیص شد."
      },
      {
        "term": "recovering",
        "meaning": "در حال بهبود",
        "example": "The recovering patient was advised to avoid strenuous activities.",
        "translation": "بیمار در حال بهبود توصیه شد از فعالیت‌های شدید اجتناب کند."
      }
    ]
  },
  {
    "family": "retard",
    "color": 5,
    "members": [
      "retardation",
      "retarded",
      "retarding"
    ],
    "words": [
      {
        "term": "retardation",
        "meaning": "تأخیر، کندی",
        "example": "The drug may cause mental retardation if taken during pregnancy.",
        "translation": "دارو در صورت مصرف در دوران بارداری ممکن است باعث کندی ذهنی شود."
      },
      {
        "term": "retarded",
        "meaning": "کند‌شده",
        "example": "The retarded healing process required additional treatment.",
        "translation": "فرآیند بهبود کندشده نیازمند درمان اضافی بود."
      },
      {
        "term": "retarding",
        "meaning": "کندکننده",
        "example": "The compound has a retarding effect on the growth of bacteria.",
        "translation": "ترکیب اثر کندکننده بر رشد باکتری‌ها دارد."
      }
    ]
  },
  {
    "family": "segregate",
    "color": 6,
    "members": [
      "segregate",
      "segregates",
      "segregation"
    ],
    "words": [
      {
        "term": "segregate",
        "meaning": "جدا کردن",
        "example": "The infected patients were segregated from the general population to prevent transmission.",
        "translation": "بیماران آلوده برای جلوگیری از انتقال از جمعیت عمومی جدا شدند."
      },
      {
        "term": "segregates",
        "meaning": "جدا می‌کند",
        "example": "The system segregates hazardous materials from regular waste.",
        "translation": "سیستم مواد خطرناک را از زباله‌های معمولی جدا می‌کند."
      },
      {
        "term": "segregation",
        "meaning": "جداسازی",
        "example": "The segregation of waste into different categories facilitates recycling.",
        "translation": "جداسازی زباله به دسته‌های مختلف بازیافت را تسهیل می‌کند."
      }
    ]
  },
  {
    "family": "achieve",
    "color": 7,
    "members": [
      "achieve",
      "achievements"
    ],
    "words": [
      {
        "term": "achieve",
        "meaning": "دست یافتن، به دست آوردن",
        "example": "The patient managed to achieve full recovery after months of rehabilitation.",
        "translation": "بیمار موفق شد پس از ماه‌ها توان‌بخشی به بهبود کامل دست یابد."
      },
      {
        "term": "achievements",
        "meaning": "دستاوردها",
        "example": "The achievements of modern medicine have dramatically improved life expectancy.",
        "translation": "دستاوردهای پزشکی مدرن امید به زندگی را به طور چشمگیری بهبود بخشیده‌اند."
      }
    ]
  },
  {
    "family": "adhere",
    "color": 8,
    "members": [
      "adhere"
    ],
    "words": [
      {
        "term": "adhere",
        "meaning": "چسبیدن، پایبند بودن",
        "example": "The patient must adhere to the medication schedule to prevent recurrence.",
        "translation": "بیمار باید به برنامه دارویی پایبند باشد تا از عود جلوگیری شود."
      }
    ]
  },
  {
    "family": "administer",
    "color": 1,
    "members": [
      "administration",
      "administrative"
    ],
    "words": [
      {
        "term": "administration",
        "meaning": "تجویز، مدیریت",
        "example": "The administration of the drug must be done under medical supervision.",
        "translation": "تجویز دارو باید تحت نظارت پزشکی انجام شود."
      },
      {
        "term": "administrative",
        "meaning": "اداری",
        "example": "The administrative staff handles patient records and appointments.",
        "translation": "کارکنان اداری سوابق بیماران و نوبت‌ها را مدیریت می‌کنند."
      }
    ]
  },
  {
    "family": "apprehensive",
    "color": 2,
    "members": [
      "apprehension",
      "apprehensive"
    ],
    "words": [
      {
        "term": "apprehension",
        "meaning": "نگرانی، دلهره",
        "example": "The patient expressed apprehension about the upcoming surgery.",
        "translation": "بیمار نگرانی خود را درباره جراحی پیش رو ابراز کرد."
      },
      {
        "term": "apprehensive",
        "meaning": "نگران",
        "example": "The apprehensive patient asked many questions before consenting to the procedure.",
        "translation": "بیمار نگران قبل از رضایت به عمل سؤالات زیادی پرسید."
      }
    ]
  },
  {
    "family": "assess",
    "color": 3,
    "members": [
      "assess",
      "assessing",
      "assessment"
    ],
    "words": [
      {
        "term": "assess",
        "meaning": "ارزیابی کردن",
        "example": "The doctor needs to assess the severity of the patient's condition before prescribing treatment.",
        "translation": "پزشک باید قبل از تجویز درمان شدت وضعیت بیمار را ارزیابی کند."
      },
      {
        "term": "assessing",
        "meaning": "در حال ارزیابی کردن",
        "example": "The medical team is assessing the patient's response to the new medication.",
        "translation": "تیم پزشکی در حال ارزیابی پاسخ بیمار به داروی جدید است."
      },
      {
        "term": "assessment",
        "meaning": "ارزیابی",
        "example": "A thorough assessment of the patient's medical history is essential.",
        "translation": "ارزیابی کامل سابقه پزشکی بیمار ضروری است."
      }
    ]
  },
  {
    "family": "collapse",
    "color": 4,
    "members": [
      "collapse"
    ],
    "words": [
      {
        "term": "collapse",
        "meaning": "فروپاشی، سقوط",
        "example": "The patient's cardiovascular collapse required immediate resuscitation.",
        "translation": "فروپاشی قلبی-عروقی بیمار نیازمند احیای فوری بود."
      }
    ]
  },
  {
    "family": "conduct",
    "color": 5,
    "members": [
      "conduct",
      "conductive",
      "conducts"
    ],
    "words": [
      {
        "term": "conduct",
        "meaning": "انجام دادن، هدایت کردن",
        "example": "The researchers conducted a clinical trial to test the new drug.",
        "translation": "محققان یک کارآزمایی بالینی برای آزمایش داروی جدید انجام دادند."
      },
      {
        "term": "conductive",
        "meaning": "رسانا",
        "example": "The conductive properties of the material allow electrical signals to pass through.",
        "translation": "خواص رسانای ماده اجازه عبور سیگنال‌های الکتریکی را می‌دهد."
      },
      {
        "term": "conducts",
        "meaning": "انجام می‌دهد",
        "example": "The heart conducts electrical impulses that regulate its rhythm.",
        "translation": "قلب تکانه‌های الکتریکی را هدایت می‌کند که ریتم آن را تنظیم می‌کنند."
      }
    ]
  },
  {
    "family": "confidential",
    "color": 6,
    "members": [
      "confidential",
      "confidentiality"
    ],
    "words": [
      {
        "term": "confidential",
        "meaning": "محرمانه",
        "example": "All patient medical records are strictly confidential.",
        "translation": "تمام سوابق پزشکی بیماران اکیداً محرمانه است."
      },
      {
        "term": "confidentiality",
        "meaning": "محرمانگی",
        "example": "The confidentiality of patient information is protected by law.",
        "translation": "محرمانگی اطلاعات بیماران توسط قانون محافظت می‌شود."
      }
    ]
  },
  {
    "family": "consequence",
    "color": 7,
    "members": [
      "consequence"
    ],
    "words": [
      {
        "term": "consequence",
        "meaning": "پیامد",
        "example": "The consequence of delayed treatment can be severe.",
        "translation": "پیامد درمان تأخیری می‌تواند شدید باشد."
      }
    ]
  },
  {
    "family": "conserve",
    "color": 8,
    "members": [
      "conservation",
      "conservative",
      "conserved"
    ],
    "words": [
      {
        "term": "conservation",
        "meaning": "حفاظت، بقا",
        "example": "The conservation of natural resources is essential for future generations.",
        "translation": "حفاظت از منابع طبیعی برای نسل‌های آینده ضروری است."
      },
      {
        "term": "conservative",
        "meaning": "محافظه‌کارانه",
        "example": "The conservative treatment approach avoided surgery and focused on physical therapy.",
        "translation": "رویکرد درمانی محافظه‌کارانه از جراحی اجتناب کرد و بر فیزیوتراپی تمرکز کرد."
      },
      {
        "term": "conserved",
        "meaning": "حفظ‌شده",
        "example": "The conserved energy in the body is used during periods of fasting.",
        "translation": "انرژی حفظ‌شده در بدن در دوره‌های روزه‌داری استفاده می‌شود."
      }
    ]
  },
  {
    "family": "consist",
    "color": 1,
    "members": [
      "consisted",
      "consistency",
      "consistent"
    ],
    "words": [
      {
        "term": "consisted",
        "meaning": "شامل بوده",
        "example": "The treatment consisted of a combination of medication and physical therapy.",
        "translation": "درمان شامل ترکیبی از دارو و فیزیوتراپی بود."
      },
      {
        "term": "consistency",
        "meaning": "یکنواختی، ثبات",
        "example": "The consistency of the medication's effect depends on regular intake.",
        "translation": "یکنواختی اثر دارو به مصرف منظم بستگی دارد."
      },
      {
        "term": "consistent",
        "meaning": "سازگار، ثابت",
        "example": "The results were consistent across all the tested subjects.",
        "translation": "نتایج در همه افراد آزمایش‌شده سازگار بود."
      }
    ]
  },
  {
    "family": "constitute",
    "color": 2,
    "members": [
      "constitute",
      "constituted",
      "constitution"
    ],
    "words": [
      {
        "term": "constitute",
        "meaning": "تشکیل دادن",
        "example": "The abnormal cells constitute a significant portion of the tumor.",
        "translation": "سلول‌های غیرطبیعی بخش قابل‌توجهی از تومور را تشکیل می‌دهند."
      },
      {
        "term": "constituted",
        "meaning": "تشکیل‌شده",
        "example": "The committee was constituted to review the hospital's safety protocols.",
        "translation": "کمیته برای بررسی پروتکل‌های ایمنی بیمارستان تشکیل شد."
      },
      {
        "term": "constitution",
        "meaning": "ساختار، قانون اساسی",
        "example": "The constitution of the patient's genetic makeup influences disease susceptibility.",
        "translation": "ساختار ژنتیکی بیمار بر استعداد بیماری تأثیر می‌گذارد."
      }
    ]
  },
  {
    "family": "convenient",
    "color": 3,
    "members": [
      "convenience",
      "convenient"
    ],
    "words": [
      {
        "term": "convenience",
        "meaning": "راحتی",
        "example": "The online appointment system provides convenience for patients.",
        "translation": "سیستم نوبت‌دهی آنلاین راحتی را برای بیماران فراهم می‌کند."
      },
      {
        "term": "convenient",
        "meaning": "راحت",
        "example": "The clinic is conveniently located near the public transportation station.",
        "translation": "کلینیک به راحتی نزدیک ایستگاه حمل‌ونقل عمومی واقع شده است."
      }
    ]
  },
  {
    "family": "convert",
    "color": 4,
    "members": [
      "convert",
      "converted",
      "convertible"
    ],
    "words": [
      {
        "term": "convert",
        "meaning": "تبدیل کردن",
        "example": "The body converts food into energy through the process of metabolism.",
        "translation": "بدن غذا را از طریق فرآیند متابولیسم به انرژی تبدیل می‌کند."
      },
      {
        "term": "converted",
        "meaning": "تبدیل‌شده",
        "example": "The converted enzyme was more stable than the original form.",
        "translation": "آنزیم تبدیل‌شده از شکل اصلی پایدارتر بود."
      },
      {
        "term": "convertible",
        "meaning": "قابل تبدیل",
        "example": "The convertible seats in the hospital can be adjusted for patient comfort.",
        "translation": "صندلی‌های قابل تبدیل در بیمارستان می‌توانند برای راحتی بیمار تنظیم شوند."
      }
    ]
  },
  {
    "family": "convince",
    "color": 5,
    "members": [
      "convinced",
      "convincing",
      "convincingly"
    ],
    "words": [
      {
        "term": "convinced",
        "meaning": "متقاعد‌شده",
        "example": "The doctor convinced the patient to undergo the recommended surgery.",
        "translation": "پزشک بیمار را متقاعد کرد که جراحی توصیه‌شده را انجام دهد."
      },
      {
        "term": "convincing",
        "meaning": "قانع‌کننده",
        "example": "The evidence supporting the new treatment was not convincing enough.",
        "translation": "شواهد حمایت‌کننده از درمان جدید به اندازه کافی قانع‌کننده نبود."
      },
      {
        "term": "convincingly",
        "meaning": "به طور قانع‌کننده‌ای",
        "example": "The researcher convincingly demonstrated the effectiveness of the new method.",
        "translation": "محقق به طور قانع‌کننده‌ای اثربخشی روش جدید را نشان داد."
      }
    ]
  },
  {
    "family": "credible",
    "color": 6,
    "members": [
      "credible",
      "credibly"
    ],
    "words": [
      {
        "term": "credible",
        "meaning": "باورپذیر، معتبر",
        "example": "The study provides credible evidence that the treatment is effective.",
        "translation": "مطالعه شواهد معتبری ارائه می‌دهد که درمان مؤثر است."
      },
      {
        "term": "credibly",
        "meaning": "به طور معتبر",
        "example": "The witness testified credibly about the events leading to the accident.",
        "translation": "شاهد به طور معتبر درباره رویدادهای منتهی به حادثه شهادت داد."
      }
    ]
  },
  {
    "family": "dedicate",
    "color": 7,
    "members": [
      "dedicate",
      "dedicated",
      "dedications"
    ],
    "words": [
      {
        "term": "dedicate",
        "meaning": "اختصاص دادن، وقف کردن",
        "example": "The doctor dedicated his career to finding a cure for the disease.",
        "translation": "پزشک حرفه خود را وقف یافتن درمانی برای این بیماری کرد."
      },
      {
        "term": "dedicated",
        "meaning": "اختصاص‌یافته",
        "example": "The dedicated team of nurses worked around the clock to care for the patients.",
        "translation": "تیم اختصاص‌یافته پرستاران شبانه‌روز برای مراقبت از بیماران کار کردند."
      },
      {
        "term": "dedications",
        "meaning": "تقدیم‌ها",
        "example": "The book's dedications included a tribute to the patients who participated in the study.",
        "translation": "تقدیم‌های کتاب شامل ادای احترام به بیمارانی بود که در مطالعه شرکت کردند."
      }
    ]
  },
  {
    "family": "deleterious",
    "color": 8,
    "members": [
      "deleterious"
    ],
    "words": [
      {
        "term": "deleterious",
        "meaning": "مضر",
        "example": "The deleterious effects of smoking on lung function are well documented.",
        "translation": "اثرات مضر سیگار بر عملکرد ریه به خوبی مستند شده است."
      }
    ]
  },
  {
    "family": "deliberate",
    "color": 1,
    "members": [
      "deliberate",
      "deliberately"
    ],
    "words": [
      {
        "term": "deliberate",
        "meaning": "عمدی، آگاهانه",
        "example": "The doctor made a deliberate choice to use the less invasive procedure.",
        "translation": "پزشک انتخاب عمدی برای استفاده از روش کم‌تهاجمی‌تر کرد."
      },
      {
        "term": "deliberately",
        "meaning": "به طور عمدی",
        "example": "The patient was deliberately non-compliant with the treatment plan.",
        "translation": "بیمار به طور عمدی با برنامه درمانی ناسازگار بود."
      }
    ]
  },
  {
    "family": "deliver",
    "color": 2,
    "members": [
      "deliver"
    ],
    "words": [
      {
        "term": "deliver",
        "meaning": "تحویل دادن؛ رساندن",
        "example": "The nurse delivered the medication to the patient's room.",
        "translation": "پرستار دارو را به اتاق بیمار رساند."
      }
    ]
  },
  {
    "family": "deprive",
    "color": 3,
    "members": [
      "deprivation",
      "deprived",
      "depriving"
    ],
    "words": [
      {
        "term": "deprivation",
        "meaning": "محرومیت",
        "example": "Sleep deprivation can impair cognitive function and immune response.",
        "translation": "محرومیت از خواب می‌تواند عملکرد شناختی و پاسخ ایمنی را مختل کند."
      },
      {
        "term": "deprived",
        "meaning": "محروم",
        "example": "The deprived tissues suffered from lack of oxygen.",
        "translation": "بافت‌های محروم از کمبود اکسیژن رنج می‌بردند."
      },
      {
        "term": "depriving",
        "meaning": "در حال محروم کردن",
        "example": "Depriving the brain of oxygen for even a few minutes can cause permanent damage.",
        "translation": "محروم کردن مغز از اکسیژن حتی برای چند دقیقه می‌تواند آسیب دائمی ایجاد کند."
      }
    ]
  },
  {
    "family": "devise",
    "color": 4,
    "members": [
      "devise"
    ],
    "words": [
      {
        "term": "devise",
        "meaning": "ابداع کردن، طراحی کردن",
        "example": "The researchers devised a new method for early detection of the disease.",
        "translation": "محققان روش جدیدی برای تشخیص زودهنگام بیماری ابداع کردند."
      }
    ]
  },
  {
    "family": "disgust",
    "color": 5,
    "members": [
      "disgust"
    ],
    "words": [
      {
        "term": "disgust",
        "meaning": "انزجار",
        "example": "The sight of the infected wound caused disgust among the medical students.",
        "translation": "منظره زخم عفونی در میان دانشجویان پزشکی انزجار ایجاد کرد."
      }
    ]
  },
  {
    "family": "disinfect",
    "color": 6,
    "members": [
      "disinfectant",
      "disinfectants",
      "disinfects"
    ],
    "words": [
      {
        "term": "disinfectant",
        "meaning": "ضدعفونی‌کننده",
        "example": "The hospital uses a strong disinfectant to clean the operating rooms.",
        "translation": "بیمارستان از ضدعفونی‌کننده قوی برای تمیز کردن اتاق‌های عمل استفاده می‌کند."
      },
      {
        "term": "disinfectants",
        "meaning": "ضدعفونی‌کننده‌ها",
        "example": "Different disinfectants are used for different types of surfaces.",
        "translation": "ضدعفونی‌کننده‌های مختلف برای انواع سطوح مختلف استفاده می‌شوند."
      },
      {
        "term": "disinfects",
        "meaning": "ضدعفونی می‌کند",
        "example": "The nurse disinfects the wound before applying the bandage.",
        "translation": "پرستار زخم را قبل از بستن بانداژ ضدعفونی می‌کند."
      }
    ]
  },
  {
    "family": "disintegrate",
    "color": 7,
    "members": [
      "disintegrate",
      "disintegrated",
      "disintegration"
    ],
    "words": [
      {
        "term": "disintegrate",
        "meaning": "متلاشی شدن",
        "example": "The tumor cells began to disintegrate after the chemotherapy session.",
        "translation": "سلول‌های تومور پس از جلسه شیمی‌درمانی شروع به متلاشی شدن کردند."
      },
      {
        "term": "disintegrated",
        "meaning": "متلاشی‌شده",
        "example": "The disintegrated tissue was absorbed by the body's immune cells.",
        "translation": "بافت متلاشی‌شده توسط سلول‌های ایمنی بدن جذب شد."
      },
      {
        "term": "disintegration",
        "meaning": "متلاشی شدن",
        "example": "The disintegration of the blood clot is a natural part of the healing process.",
        "translation": "متلاشی شدن لخته خون بخش طبیعی فرآیند بهبود است."
      }
    ]
  },
  {
    "family": "elaborate",
    "color": 8,
    "members": [
      "elaborate"
    ],
    "words": [
      {
        "term": "elaborate",
        "meaning": "شرح دادن، مفصل گفتن",
        "example": "The doctor elaborated on the risks and benefits of the proposed surgery.",
        "translation": "پزشک خطرات و مزایای جراحی پیشنهادی را شرح داد."
      }
    ]
  },
  {
    "family": "elucidate",
    "color": 1,
    "members": [
      "elucidate"
    ],
    "words": [
      {
        "term": "elucidate",
        "meaning": "روشن کردن، توضیح دادن",
        "example": "The study aims to elucidate the underlying mechanisms of the disease.",
        "translation": "مطالعه هدفش روشن کردن مکانیسم‌های زمینه‌ای بیماری است."
      }
    ]
  },
  {
    "family": "exclude",
    "color": 2,
    "members": [
      "exclusion",
      "exclusive"
    ],
    "words": [
      {
        "term": "exclusion",
        "meaning": "حذف، محرومیت",
        "example": "The exclusion of patients with pre-existing conditions from the trial raised ethical concerns.",
        "translation": "حذف بیماران با شرایط قبلی از کارآزمایی نگرانی‌های اخلاقی ایجاد کرد."
      },
      {
        "term": "exclusive",
        "meaning": "انحصاری",
        "example": "The exclusive rights to the new drug belong to the pharmaceutical company.",
        "translation": "حقوق انحصاری داروی جدید متعلق به شرکت داروسازی است."
      }
    ]
  },
  {
    "family": "exploit",
    "color": 3,
    "members": [
      "exploit"
    ],
    "words": [
      {
        "term": "exploit",
        "meaning": "بهره‌برداری کردن",
        "example": "The company was accused of exploiting the patients' vulnerability for profit.",
        "translation": "شرکت به بهره‌برداری از آسیب‌پذیری بیماران برای سود متهم شد."
      }
    ]
  },
  {
    "family": "favor",
    "color": 4,
    "members": [
      "favor",
      "favorable"
    ],
    "words": [
      {
        "term": "favor",
        "meaning": "حمایت کردن، مساعد بودن",
        "example": "The evidence favors the use of the new treatment over the conventional one.",
        "translation": "شواهد به نفع استفاده از درمان جدید نسبت به درمان متعارف است."
      },
      {
        "term": "favorable",
        "meaning": "مساعد",
        "example": "The patient's response to the treatment was favorable.",
        "translation": "پاسخ بیمار به درمان مساعد بود."
      }
    ]
  },
  {
    "family": "feasible",
    "color": 5,
    "members": [
      "feasibility",
      "feasible",
      "feasibly"
    ],
    "words": [
      {
        "term": "feasibility",
        "meaning": "امکان‌پذیری",
        "example": "The feasibility of the new surgical procedure was tested on animal models.",
        "translation": "امکان‌پذیری روش جراحی جدید روی مدل‌های حیوانی آزمایش شد."
      },
      {
        "term": "feasible",
        "meaning": "عملی، امکان‌پذیر",
        "example": "The proposed treatment is feasible but requires significant resources.",
        "translation": "درمان پیشنهادی عملی است اما نیازمند منابع قابل‌توجهی است."
      },
      {
        "term": "feasibly",
        "meaning": "به طور عملی",
        "example": "The procedure can feasibly be performed in an outpatient setting.",
        "translation": "این عمل به طور عملی می‌تواند در محیط سرپایی انجام شود."
      }
    ]
  },
  {
    "family": "fulfill",
    "color": 6,
    "members": [
      "fulfill",
      "fulfilled",
      "fulfilling"
    ],
    "words": [
      {
        "term": "fulfill",
        "meaning": "برآورده کردن",
        "example": "The hospital aims to fulfill the highest standards of patient care.",
        "translation": "بیمارستان هدفش برآورده کردن بالاترین استانداردهای مراقبت از بیماران است."
      },
      {
        "term": "fulfilled",
        "meaning": "برآورده‌شده",
        "example": "The patient's expectations of recovery were fulfilled after the successful surgery.",
        "translation": "انتظارات بیمار از بهبودی پس از جراحی موفق برآورده شد."
      },
      {
        "term": "fulfilling",
        "meaning": "در حال برآورده کردن",
        "example": "The medical team is fulfilling the patient's need for pain relief.",
        "translation": "تیم پزشکی در حال برآورده کردن نیاز بیمار به تسکین درد است."
      }
    ]
  },
  {
    "family": "immune",
    "color": 7,
    "members": [
      "immune",
      "immunity",
      "immunize",
      "immunized"
    ],
    "words": [
      {
        "term": "immune",
        "meaning": "ایمن",
        "example": "The immune system protects the body against foreign invaders.",
        "translation": "سیستم ایمنی بدن را در برابر مهاجمان خارجی محافظت می‌کند."
      },
      {
        "term": "immunity",
        "meaning": "ایمنی",
        "example": "The vaccine provides immunity against the virus for several years.",
        "translation": "واکسن ایمنی در برابر ویروس را برای چندین سال فراهم می‌کند."
      },
      {
        "term": "immunize",
        "meaning": "ایمن کردن",
        "example": "The program aims to immunize all children against preventable diseases.",
        "translation": "برنامه هدفش ایمن کردن همه کودکان در برابر بیماری‌های قابل پیشگیری است."
      },
      {
        "term": "immunized",
        "meaning": "ایمن‌شده",
        "example": "The immunized population is protected from the outbreak.",
        "translation": "جمعیت ایمن‌شده از شیوع بیماری محافظت می‌شود."
      }
    ]
  },
  {
    "family": "inherit",
    "color": 8,
    "members": [
      "inherit"
    ],
    "words": [
      {
        "term": "inherit",
        "meaning": "ارث بردن",
        "example": "The disease is inherited from one generation to the next.",
        "translation": "این بیماری از یک نسل به نسل بعدی به ارث می‌رسد."
      }
    ]
  },
  {
    "family": "inject",
    "color": 1,
    "members": [
      "inject",
      "injection",
      "injections",
      "injects"
    ],
    "words": [
      {
        "term": "inject",
        "meaning": "تزریق کردن",
        "example": "The nurse injected the medication into the patient's vein.",
        "translation": "پرستار دارو را به ورید بیمار تزریق کرد."
      },
      {
        "term": "injection",
        "meaning": "تزریق",
        "example": "The injection site should be cleaned before the procedure.",
        "translation": "محل تزریق باید قبل از عمل تمیز شود."
      },
      {
        "term": "injections",
        "meaning": "تزریق‌ها",
        "example": "The patient receives daily injections of insulin to manage diabetes.",
        "translation": "بیمار تزریق‌های روزانه انسولین برای مدیریت دیابت دریافت می‌کند."
      },
      {
        "term": "injects",
        "meaning": "تزریق می‌کند",
        "example": "The automatic injector injects the medication when pressed against the skin.",
        "translation": "تزریق‌کننده خودکار دارو را هنگام فشار بر پوست تزریق می‌کند."
      }
    ]
  },
  {
    "family": "inspire",
    "color": 2,
    "members": [
      "inspiration",
      "inspiring"
    ],
    "words": [
      {
        "term": "inspiration",
        "meaning": "الهام",
        "example": "The patient's courage was an inspiration to the entire medical team.",
        "translation": "شجاعت بیمار الهام‌بخش کل تیم پزشکی بود."
      },
      {
        "term": "inspiring",
        "meaning": "الهام‌بخش",
        "example": "The inspiring story of recovery motivated other patients to continue their treatment.",
        "translation": "داستان الهام‌بخش بهبودی بیماران دیگر را به ادامه درمان تشویق کرد."
      }
    ]
  },
  {
    "family": "irrelevant",
    "color": 3,
    "members": [
      "irrelevant",
      "irrelevantly"
    ],
    "words": [
      {
        "term": "irrelevant",
        "meaning": "بی‌ربط",
        "example": "The patient's irrelevant remarks made it difficult for the doctor to assess his mental state.",
        "translation": "اظهارات بی‌ربط بیمار ارزیابی وضعیت روانی را برای پزشک دشوار کرد."
      },
      {
        "term": "irrelevantly",
        "meaning": "به طور بی‌ربط",
        "example": "He spoke irrelevantly about unrelated topics during the consultation.",
        "translation": "او در طول مشاوره به طور بی‌ربط درباره موضوعات نامرتبط صحبت کرد."
      }
    ]
  },
  {
    "family": "irreversible",
    "color": 4,
    "members": [
      "irreversibility",
      "irreversible"
    ],
    "words": [
      {
        "term": "irreversibility",
        "meaning": "برگشت‌ناپذیری",
        "example": "The irreversibility of the damage was confirmed by multiple specialists.",
        "translation": "برگشت‌ناپذیری آسیب توسط چندین متخصص تأیید شد."
      },
      {
        "term": "irreversible",
        "meaning": "برگشت‌ناپذیر",
        "example": "The damage to the optic nerve was determined to be irreversible.",
        "translation": "آسیب به عصب بینایی برگشت‌ناپذیر تشخیص داده شد."
      }
    ]
  },
  {
    "family": "mature",
    "color": 5,
    "members": [
      "maturation",
      "mature",
      "maturity"
    ],
    "words": [
      {
        "term": "maturation",
        "meaning": "بلوغ",
        "example": "The maturation of the immune system occurs gradually during childhood.",
        "translation": "بلوغ سیستم ایمنی به تدریج در طول کودکی رخ می‌دهد."
      },
      {
        "term": "mature",
        "meaning": "بالغ",
        "example": "The mature cells have reached their full functional capacity.",
        "translation": "سلول‌های بالغ به ظرفیت عملکردی کامل خود رسیده‌اند."
      },
      {
        "term": "maturity",
        "meaning": "بلوغ",
        "example": "The baby's lung maturity is assessed before a premature delivery.",
        "translation": "بلوغ ریه نوزاد قبل از زایمان زودرس ارزیابی می‌شود."
      }
    ]
  },
  {
    "family": "morbid",
    "color": 6,
    "members": [
      "morbid"
    ],
    "words": [
      {
        "term": "morbid",
        "meaning": "ناخوشایند، بیمارگونه",
        "example": "The patient had a morbid fear of surgery.",
        "translation": "بیمار ترس بیمارگونه از جراحی داشت."
      }
    ]
  },
  {
    "family": "object",
    "color": 7,
    "members": [
      "objection",
      "objective"
    ],
    "words": [
      {
        "term": "objection",
        "meaning": "اعتراض",
        "example": "The patient raised an objection to the proposed treatment plan.",
        "translation": "بیمار به برنامه درمانی پیشنهادی اعتراض کرد."
      },
      {
        "term": "objective",
        "meaning": "هدف",
        "example": "The objective of the study was to evaluate the drug's safety.",
        "translation": "هدف مطالعه ارزیابی ایمنی دارو بود."
      }
    ]
  },
  {
    "family": "obstacle",
    "color": 8,
    "members": [
      "obstacle"
    ],
    "words": [
      {
        "term": "obstacle",
        "meaning": "مانع",
        "example": "The lack of transportation is a major obstacle to accessing healthcare.",
        "translation": "کمبود حمل‌ونقل مانع اصلی دسترسی به مراقبت‌های بهداشتی است."
      }
    ]
  },
  {
    "family": "outbreak",
    "color": 1,
    "members": [
      "outbreak"
    ],
    "words": [
      {
        "term": "outbreak",
        "meaning": "شیوع",
        "example": "The outbreak of the disease was traced to a contaminated water source.",
        "translation": "شیوع بیماری به منبع آب آلوده نسبت داده شد."
      }
    ]
  },
  {
    "family": "persuasive",
    "color": 2,
    "members": [
      "persuasion",
      "persuasive"
    ],
    "words": [
      {
        "term": "persuasion",
        "meaning": "ترغیب",
        "example": "The doctor used persuasion to convince the patient to undergo the procedure.",
        "translation": "پزشک از ترغیب برای متقاعد کردن بیمار به انجام عمل استفاده کرد."
      },
      {
        "term": "persuasive",
        "meaning": "متقاعدکننده",
        "example": "The persuasive arguments for the treatment convinced the patient to proceed.",
        "translation": "استدلال‌های متقاعدکننده برای درمان، بیمار را متقاعد به ادامه کرد."
      }
    ]
  },
  {
    "family": "precede",
    "color": 3,
    "members": [
      "precedence"
    ],
    "words": [
      {
        "term": "precedence",
        "meaning": "اولویت",
        "example": "The safety of the patient takes precedence over all other considerations.",
        "translation": "ایمنی بیمار بر همه ملاحظات دیگر اولویت دارد."
      }
    ]
  },
  {
    "family": "precipitate",
    "color": 4,
    "members": [
      "precipitate",
      "precipitated",
      "precipitating"
    ],
    "words": [
      {
        "term": "precipitate",
        "meaning": "تسریع کردن، ایجاد کردن",
        "example": "Certain medications can precipitate a drop in blood pressure.",
        "translation": "برخی داروها می‌توانند افت فشار خون را تسریع کنند."
      },
      {
        "term": "precipitated",
        "meaning": "تسریع‌شده",
        "example": "The crisis was precipitated by the sudden withdrawal of funding.",
        "translation": "بحران با قطع ناگهانی بودجه تسریع شد."
      },
      {
        "term": "precipitating",
        "meaning": "تسریع‌کننده",
        "example": "The precipitating factor of the attack was identified as stress.",
        "translation": "عامل تسریع‌کننده حمله استرس تشخیص داده شد."
      }
    ]
  },
  {
    "family": "quit",
    "color": 5,
    "members": [
      "quit"
    ],
    "words": [
      {
        "term": "quit",
        "meaning": "ترک کردن، دست کشیدن",
        "example": "The patient was advised to quit smoking to improve lung function.",
        "translation": "به بیمار توصیه شد برای بهبود عملکرد ریه سیگار را ترک کند."
      }
    ]
  },
  {
    "family": "refrain from",
    "color": 6,
    "members": [
      "refrain from"
    ],
    "words": [
      {
        "term": "refrain from",
        "meaning": "خودداری کردن از",
        "example": "The patient should refrain from eating solid food before the surgery.",
        "translation": "بیمار باید قبل از جراحی از خوردن غذای جامد خودداری کند."
      }
    ]
  },
  {
    "family": "rehearse",
    "color": 7,
    "members": [
      "rehearsal",
      "rehearse",
      "rehearsed"
    ],
    "words": [
      {
        "term": "rehearsal",
        "meaning": "تمرین",
        "example": "The surgical team conducted a rehearsal of the complex procedure before the actual operation.",
        "translation": "تیم جراحی تمرین عمل پیچیده را قبل از عمل واقعی انجام داد."
      },
      {
        "term": "rehearse",
        "meaning": "تمرین کردن",
        "example": "The medical students rehearsed the emergency procedure until they could perform it flawlessly.",
        "translation": "دانشجویان پزشکی رویه اورژانسی را تمرین کردند تا بتوانند آن را بی‌نقص انجام دهند."
      },
      {
        "term": "rehearsed",
        "meaning": "تمرین‌شده",
        "example": "The rehearsed response to the emergency ensured the patient received timely care.",
        "translation": "پاسخ تمرین‌شده به اورژانس تضمین کرد بیمار مراقبت به موقع دریافت کند."
      }
    ]
  },
  {
    "family": "saturate",
    "color": 8,
    "members": [
      "saturation"
    ],
    "words": [
      {
        "term": "saturation",
        "meaning": "اشباع",
        "example": "The oxygen saturation of the patient's blood was critically low.",
        "translation": "اشباع اکسیژن خون بیمار به طور بحرانی پایین بود."
      }
    ]
  },
  {
    "family": "scant",
    "color": 1,
    "members": [
      "scant",
      "scantly"
    ],
    "words": [
      {
        "term": "scant",
        "meaning": "کم، ناچیز",
        "example": "There is scant evidence supporting the use of this supplement for the condition.",
        "translation": "شواهد ناچیزی از استفاده این مکمل برای این بیماری حمایت می‌کند."
      },
      {
        "term": "scantly",
        "meaning": "به ندرت",
        "example": "The research on the topic is scantly documented in the literature.",
        "translation": "تحقیق درباره این موضوع به ندرت در ادبیات مستند شده است."
      }
    ]
  },
  {
    "family": "sedentary",
    "color": 2,
    "members": [
      "sedentary"
    ],
    "words": [
      {
        "term": "sedentary",
        "meaning": "کم‌تحرک",
        "example": "A sedentary lifestyle increases the risk of heart disease and diabetes.",
        "translation": "سبک زندگی کم‌تحرک خطر بیماری قلبی و دیابت را افزایش می‌دهد."
      }
    ]
  },
  {
    "family": "skeptical",
    "color": 3,
    "members": [
      "skepticism",
      "skeptical"
    ],
    "words": [
      {
        "term": "skepticism",
        "meaning": "شک‌گرایی",
        "example": "The medical community initially viewed the new treatment with skepticism.",
        "translation": "جامعه پزشکی در ابتدا به درمان جدید با شک‌گرایی نگاه کرد."
      },
      {
        "term": "skeptical",
        "meaning": "شک‌گرا",
        "example": "The skeptical patient asked for a second opinion before agreeing to the surgery.",
        "translation": "بیمار شک‌گرا قبل از موافقت با جراحی نظر دوم خواست."
      }
    ]
  },
  {
    "family": "subtle",
    "color": 4,
    "members": [
      "subtle"
    ],
    "words": [
      {
        "term": "subtle",
        "meaning": "ظریف، نامحسوس",
        "example": "The early signs of the disease can be subtle and easily overlooked.",
        "translation": "علائم اولیه بیماری می‌توانند ظریف و به راحتی نادیده گرفته شوند."
      }
    ]
  },
  {
    "family": "suspend",
    "color": 5,
    "members": [
      "suspend"
    ],
    "words": [
      {
        "term": "suspend",
        "meaning": "معلق کردن، به تعویق انداختن",
        "example": "The hospital decided to suspend elective surgeries during the outbreak.",
        "translation": "بیمارستان تصمیم گرفت جراحی‌های انتخابی را در طول شیوع به تعویق اندازد."
      }
    ]
  },
  {
    "family": "tolerate",
    "color": 6,
    "members": [
      "tolerable",
      "tolerance"
    ],
    "words": [
      {
        "term": "tolerable",
        "meaning": "قابل تحمل",
        "example": "The side effects of the medication were tolerable for most patients.",
        "translation": "عوارض جانبی دارو برای اکثر بیماران قابل تحمل بود."
      },
      {
        "term": "tolerance",
        "meaning": "تحمل",
        "example": "The patient developed tolerance to the pain medication after several weeks.",
        "translation": "بیمار پس از چند هفته نسبت به داروی درد تحمل پیدا کرد."
      }
    ]
  },
  {
    "family": "undergo",
    "color": 7,
    "members": [
      "undergo"
    ],
    "words": [
      {
        "term": "undergo",
        "meaning": "تحت درمان قرار گرفتن، متحمل شدن",
        "example": "The patient will undergo surgery to remove the tumor next week.",
        "translation": "بیمار هفته آینده برای برداشتن تومور تحت جراحی قرار خواهد گرفت."
      }
    ]
  },
  {
    "family": "undertake",
    "color": 8,
    "members": [
      "undertake"
    ],
    "words": [
      {
        "term": "undertake",
        "meaning": "undertake، به عهده گرفتن",
        "example": "The hospital decided to undertake a comprehensive review of its safety protocols.",
        "translation": "بیمارستان تصمیم گرفت بازبینی جامعی از پروتکل‌های ایمنی خود به عهده بگیرد."
      }
    ]
  },
  {
    "family": "verify",
    "color": 1,
    "members": [
      "verifiable",
      "verified",
      "verify"
    ],
    "words": [
      {
        "term": "verifiable",
        "meaning": "قابل تأیید",
        "example": "The claims made by the manufacturer must be verifiable by independent testing.",
        "translation": "ادعاهای سازنده باید با آزمایش مستقل قابل تأیید باشند."
      },
      {
        "term": "verified",
        "meaning": "تأیید‌شده",
        "example": "The verified data confirmed the effectiveness of the new treatment.",
        "translation": "داده‌های تأییدشده اثربخشی درمان جدید را تأیید کرد."
      },
      {
        "term": "verify",
        "meaning": "تأیید کردن",
        "example": "The laboratory will verify the accuracy of the test results.",
        "translation": "آزمایشگاه دقت نتایج آزمایش را تأیید خواهد کرد."
      }
    ]
  },
  {
    "family": "accelerate",
    "color": 2,
    "members": [
      "accelerate"
    ],
    "words": [
      {
        "term": "accelerate",
        "meaning": "تسریع کردن",
        "example": "The new drug accelerates the healing process of chronic wounds.",
        "translation": "داروی جدید فرآیند بهبود زخم‌های مزمن را تسریع می‌کند."
      }
    ]
  },
  {
    "family": "disclose",
    "color": 3,
    "members": [
      "disclose"
    ],
    "words": [
      {
        "term": "disclose",
        "meaning": "فاش کردن",
        "example": "The patient refused to disclose his medical history to the new doctor.",
        "translation": "بیمار از فاش کردن سابقه پزشکی خود به پزشک جدید امتناع کرد."
      }
    ]
  },
  {
    "family": "repress",
    "color": 4,
    "members": [
      "repress",
      "represses",
      "repression",
      "repressions",
      "repressive"
    ],
    "words": [
      {
        "term": "repress",
        "meaning": "سرکوب کردن",
        "example": "The immune system represses the replication of the virus.",
        "translation": "سیستم ایمنی همانندسازی ویروس را سرکوب می‌کند."
      },
      {
        "term": "represses",
        "meaning": "سرکوب می‌کند",
        "example": "The drug represses the production of inflammatory substances.",
        "translation": "دارو تولید مواد التهابی را سرکوب می‌کند."
      },
      {
        "term": "repression",
        "meaning": "سرکوب",
        "example": "The repression of the immune response is necessary to prevent rejection.",
        "translation": "سرکوب پاسخ ایمنی برای جلوگیری از رد ضروری است."
      },
      {
        "term": "repressions",
        "meaning": "سرکوب‌ها",
        "example": "The psychological repressions can manifest as physical symptoms.",
        "translation": "سرکوب‌های روانی می‌توانند به صورت علائم جسمانی بروز کنند."
      },
      {
        "term": "repressive",
        "meaning": "سرکوبگر",
        "example": "The repressive effects of the drug on bone marrow function require monitoring.",
        "translation": "اثرات سرکوبگر دارو بر عملکرد مغز استخوان نیازمند پایش است."
      }
    ]
  },
  {
    "family": "viable",
    "color": 5,
    "members": [
      "viability",
      "viable"
    ],
    "words": [
      {
        "term": "viability",
        "meaning": "قابلیت حیات",
        "example": "The viability of the transplanted organ depends on the speed of the procedure.",
        "translation": "قابلیت حیات عضو پیوندی به سرعت عمل بستگی دارد."
      },
      {
        "term": "viable",
        "meaning": "قابل اجرا، زنده",
        "example": "The viable option for the patient was a less invasive procedure.",
        "translation": "گزینه قابل اجرا برای بیمار یک روش کم‌تهاجمی‌تر بود."
      }
    ]
  },
  {
    "family": "amputate",
    "color": 6,
    "members": [
      "amputate",
      "amputated",
      "amputation"
    ],
    "words": [
      {
        "term": "amputate",
        "meaning": "قطع کردن (عضو)",
        "example": "The surgeon had to amputate the patient's leg to stop the spread of infection.",
        "translation": "جراح مجبور شد پای بیمار را برای جلوگیری از گسترش عفونت قطع کند."
      },
      {
        "term": "amputated",
        "meaning": "قطع‌شده",
        "example": "The amputated limb was examined for signs of further disease.",
        "translation": "عضو قطع‌شده از نظر علائم بیماری بیشتر بررسی شد."
      },
      {
        "term": "amputation",
        "meaning": "قطع عضو",
        "example": "The patient underwent an amputation below the knee after the accident.",
        "translation": "بیمار پس از حادثه قطع عضو زیر زانو را تجربه کرد."
      }
    ]
  },
  {
    "family": "fragile",
    "color": 7,
    "members": [
      "fragile",
      "fragility"
    ],
    "words": [
      {
        "term": "fragile",
        "meaning": "شکننده، ضعیف",
        "example": "The premature baby's immune system is extremely fragile.",
        "translation": "سیستم ایمنی نوزاد نارس به شدت شکننده است."
      },
      {
        "term": "fragility",
        "meaning": "شکنندگی",
        "example": "The fragility of the patient's condition required constant monitoring.",
        "translation": "شکنندگی وضعیت بیمار نیازمند پایش مداوم بود."
      }
    ]
  },
  {
    "family": "insidious",
    "color": 8,
    "members": [
      "insidious"
    ],
    "words": [
      {
        "term": "insidious",
        "meaning": "موذی، فریبنده",
        "example": "The disease has an insidious onset, often remaining undetected for years.",
        "translation": "این بیماری شروع موذیانه‌ای دارد و اغلب سال‌ها تشخیص داده نمی‌شود."
      }
    ]
  },
  {
    "family": "lethal",
    "color": 1,
    "members": [
      "lethal"
    ],
    "words": [
      {
        "term": "lethal",
        "meaning": "کشنده",
        "example": "The lethal dose of the substance was determined through animal testing.",
        "translation": "دوز کشنده ماده از طریق آزمایش حیوانی تعیین شد."
      }
    ]
  },
  {
    "family": "manipulate",
    "color": 2,
    "members": [
      "manipulate",
      "manipulated",
      "manipulation"
    ],
    "words": [
      {
        "term": "manipulate",
        "meaning": "دستکاری کردن",
        "example": "The surgeon carefully manipulated the tissues to expose the underlying tumor.",
        "translation": "جراح بافت‌ها را با دقت دستکاری کرد تا تومور زمینه‌ای را آشکار کند."
      },
      {
        "term": "manipulated",
        "meaning": "دستکاری‌شده",
        "example": "The manipulated genes were inserted into the host cells.",
        "translation": "ژن‌های دستکاری‌شده به سلول‌های میزبان وارد شدند."
      },
      {
        "term": "manipulation",
        "meaning": "دستکاری",
        "example": "The manipulation of the immune system is the basis of immunotherapy.",
        "translation": "دستکاری سیستم ایمنی اساس ایمونوتراپی است."
      }
    ]
  },
  {
    "family": "privilege",
    "color": 3,
    "members": [
      "privilege"
    ],
    "words": [
      {
        "term": "privilege",
        "meaning": "امتیاز، حق ویژه",
        "example": "Access to the experimental treatment was considered a privilege available only to trial participants.",
        "translation": "دسترسی به درمان آزمایشی امتیازی در نظر گرفته شد که فقط برای شرکت‌کنندگان کارآزمایی در دسترس بود."
      }
    ]
  },
  {
    "family": "recommend",
    "color": 4,
    "members": [
      "recommend",
      "recommendation",
      "recommendations",
      "recommended"
    ],
    "words": [
      {
        "term": "recommend",
        "meaning": "توصیه کردن",
        "example": "The doctor recommended regular exercise and a balanced diet for the patient.",
        "translation": "پزشک ورزش منظم و رژیم غذایی متعادل را به بیمار توصیه کرد."
      },
      {
        "term": "recommendation",
        "meaning": "توصیه",
        "example": "The recommendation of the specialist was to proceed with surgery.",
        "translation": "توصیه متخصص ادامه با جراحی بود."
      },
      {
        "term": "recommendations",
        "meaning": "توصیه‌ها",
        "example": "The clinical guidelines include specific recommendations for managing the condition.",
        "translation": "دستورالعمل‌های بالینی توصیه‌های خاصی برای مدیریت بیماری ارائه می‌دهند."
      },
      {
        "term": "recommended",
        "meaning": "توصیه‌شده",
        "example": "The recommended dosage should not be exceeded without medical advice.",
        "translation": "دوز توصیه‌شده نباید بدون مشورت پزشکی تجاوز شود."
      }
    ]
  },
  {
    "family": "represent",
    "color": 5,
    "members": [
      "represent",
      "representative",
      "represents"
    ],
    "words": [
      {
        "term": "represent",
        "meaning": "نشان دادن، نمایندگی کردن",
        "example": "The symptoms represent a classic presentation of the disease.",
        "translation": "علائم نشان‌دهنده تظاهر کلاسیک بیماری هستند."
      },
      {
        "term": "representative",
        "meaning": "نمونه‌ای، نماینده",
        "example": "The sample must be representative of the entire patient population.",
        "translation": "نمونه باید نماینده‌ای از کل جمعیت بیماران باشد."
      },
      {
        "term": "represents",
        "meaning": "نشان‌دهنده است",
        "example": "This case represents a rare variant of the condition.",
        "translation": "این مورد نشان‌دهنده گونه نادری از بیماری است."
      }
    ]
  },
  {
    "family": "advent",
    "color": 6,
    "members": [
      "advent"
    ],
    "words": [
      {
        "term": "advent",
        "meaning": "ظهور، ورود",
        "example": "The advent of antibiotics revolutionized the treatment of bacterial infections.",
        "translation": "ظهور آنتی‌بیوتیک‌ها درمان عفونت‌های باکتریایی را متحول کرد."
      }
    ]
  },
  {
    "family": "ambiguous",
    "color": 7,
    "members": [
      "ambiguity",
      "ambiguous"
    ],
    "words": [
      {
        "term": "ambiguity",
        "meaning": "ابهام",
        "example": "The ambiguity of the test results required further investigation.",
        "translation": "ابهام نتایج آزمایش نیازمند بررسی بیشتر بود."
      },
      {
        "term": "ambiguous",
        "meaning": "مبهم",
        "example": "The initial symptoms were ambiguous and did not point to a clear diagnosis.",
        "translation": "علائم اولیه مبهم بودند و به تشخیص واضحی اشاره نمی‌کردند."
      }
    ]
  },
  {
    "family": "applicable",
    "color": 8,
    "members": [
      "applicability",
      "applicable"
    ],
    "words": [
      {
        "term": "applicability",
        "meaning": "کاربردپذیری",
        "example": "The applicability of the study's findings to other populations is limited.",
        "translation": "کاربردپذیری یافته‌های مطالعه برای سایر جمعیت‌ها محدود است."
      },
      {
        "term": "applicable",
        "meaning": "قابل اجرا، مربوط",
        "example": "The new regulations are applicable to all healthcare facilities in the region.",
        "translation": "مقررات جدید برای همه مراکز بهداشتی منطقه قابل اجرا هستند."
      }
    ]
  },
  {
    "family": "aspiration",
    "color": 1,
    "members": [
      "aspiration"
    ],
    "words": [
      {
        "term": "aspiration",
        "meaning": "آرزو، آسپیراسیون",
        "example": "The patient's aspiration for a full recovery motivated him through rehabilitation.",
        "translation": "آرزوی بیمار برای بهبودی کامل او را در طول توان‌بخشی انگیزه داد."
      }
    ]
  },
  {
    "family": "attribute",
    "color": 2,
    "members": [
      "attribute"
    ],
    "words": [
      {
        "term": "attribute",
        "meaning": "نسبت دادن",
        "example": "The researchers attribute the improvement to the new treatment protocol.",
        "translation": "محققان بهبود را به پروتکل درمانی جدید نسبت می‌دهند."
      }
    ]
  },
  {
    "family": "bias",
    "color": 3,
    "members": [
      "bias"
    ],
    "words": [
      {
        "term": "bias",
        "meaning": "سوگیری",
        "example": "Publication bias can lead to an overestimation of the treatment's effectiveness.",
        "translation": "سوگیری انتشار می‌تواند به بیش‌برآورد اثربخشی درمان منجر شود."
      }
    ]
  },
  {
    "family": "combat",
    "color": 4,
    "members": [
      "combat"
    ],
    "words": [
      {
        "term": "combat",
        "meaning": "مبارزه کردن",
        "example": "The body uses various mechanisms to combat the infection.",
        "translation": "بدن از مکانیسم‌های مختلفی برای مبارزه با عفونت استفاده می‌کند."
      }
    ]
  },
  {
    "family": "condemn",
    "color": 5,
    "members": [
      "condemn",
      "condemnation",
      "condemned"
    ],
    "words": [
      {
        "term": "condemn",
        "meaning": "محکوم کردن",
        "example": "Medical organizations condemn the use of torture as a means of extracting information.",
        "translation": "سازمان‌های پزشکی استفاده از شکنجه به عنوان وسیله استخراج اطلاعات را محکوم می‌کنند."
      },
      {
        "term": "condemnation",
        "meaning": "محکومیت",
        "example": "The condemnation of the unethical research practices was unanimous.",
        "translation": "محکومیت شیوه‌های غیراخلاقی تحقیق unanimous بود."
      },
      {
        "term": "condemned",
        "meaning": "محکوم‌شده",
        "example": "The condemned building was closed for safety reasons.",
        "translation": "ساختمان محکوم‌شده به دلایل ایمنی بسته شد."
      }
    ]
  },
  {
    "family": "construct",
    "color": 6,
    "members": [
      "construct"
    ],
    "words": [
      {
        "term": "construct",
        "meaning": "ساختن، تشکیل دادن",
        "example": "The cells construct new proteins from amino acids.",
        "translation": "سلول‌ها پروتئین‌های جدید را از اسیدهای آمینه می‌سازند."
      }
    ]
  },
  {
    "family": "devastate",
    "color": 7,
    "members": [
      "devastating"
    ],
    "words": [
      {
        "term": "devastating",
        "meaning": "ویران‌کننده",
        "example": "The diagnosis of terminal cancer was devastating news for the family.",
        "translation": "تشخیص سرطان پایانی خبر ویران‌کننده‌ای برای خانواده بود."
      }
    ]
  },
  {
    "family": "dispose",
    "color": 8,
    "members": [
      "disposable",
      "disposables",
      "disposal"
    ],
    "words": [
      {
        "term": "disposable",
        "meaning": "یکبارمصرف",
        "example": "The hospital uses disposable syringes to prevent cross-contamination.",
        "translation": "بیمارستان از سرنگ‌های یکبارمصرف برای جلوگیری از آلودگی متقاطع استفاده می‌کند."
      },
      {
        "term": "disposables",
        "meaning": "اقلام یکبارمصرف",
        "example": "The disposables are collected in specialized containers for safe disposal.",
        "translation": "اقلام یکبارمصرف در ظروف مخصوص برای دفع ایمن جمع‌آوری می‌شوند."
      },
      {
        "term": "disposal",
        "meaning": "دفع",
        "example": "The proper disposal of medical waste is crucial to public health.",
        "translation": "دفع مناسب زباله‌های پزشکی برای سلامت عمومی حیاتی است."
      }
    ]
  },
  {
    "family": "dissolve",
    "color": 1,
    "members": [
      "dissolve"
    ],
    "words": [
      {
        "term": "dissolve",
        "meaning": "حل شدن",
        "example": "The capsule dissolves in the stomach and releases the medication.",
        "translation": "کپسول در معده حل می‌شود و دارو را آزاد می‌کند."
      }
    ]
  },
  {
    "family": "dormant",
    "color": 2,
    "members": [
      "dormant"
    ],
    "words": [
      {
        "term": "dormant",
        "meaning": "خفته، نهفته",
        "example": "The virus can remain dormant in the body for years before causing symptoms.",
        "translation": "ویروس می‌تواند سال‌ها در بدن خفته بماند قبل از ایجاد علائم."
      }
    ]
  },
  {
    "family": "emerge",
    "color": 3,
    "members": [
      "emerge"
    ],
    "words": [
      {
        "term": "emerge",
        "meaning": "ظاهر شدن، پدیدار شدن",
        "example": "New evidence emerged suggesting that the disease had a different origin.",
        "translation": "شواهد جدیدی پدیدار شد که نشان می‌داد بیماری منشأ متفاوتی دارد."
      }
    ]
  },
  {
    "family": "endanger",
    "color": 4,
    "members": [
      "endanger"
    ],
    "words": [
      {
        "term": "endanger",
        "meaning": "به خطر انداختن",
        "example": "Neglecting treatment can endanger the patient's life.",
        "translation": "نادیده گرفتن درمان می‌تواند جان بیمار را به خطر اندازد."
      }
    ]
  },
  {
    "family": "exposure",
    "color": 5,
    "members": [
      "exposure"
    ],
    "words": [
      {
        "term": "exposure",
        "meaning": "مواجهه، در معرض بودن",
        "example": "Prolonged exposure to UV radiation increases the risk of skin cancer.",
        "translation": "مواجهه طولانی‌مدت با اشعه UV خطر سرطان پوست را افزایش می‌دهد."
      }
    ]
  },
  {
    "family": "improve",
    "color": 6,
    "members": [
      "improve"
    ],
    "words": [
      {
        "term": "improve",
        "meaning": "بهبود بخشیدن",
        "example": "The new drug significantly improved the patient's quality of life.",
        "translation": "داروی جدید کیفیت زندگی بیمار را به طور قابل‌توجهی بهبود بخشید."
      }
    ]
  },
  {
    "family": "incision",
    "color": 7,
    "members": [
      "incised",
      "incision",
      "incisions"
    ],
    "words": [
      {
        "term": "incised",
        "meaning": "بریده‌شده",
        "example": "The surgeon incised the skin to access the underlying tissues.",
        "translation": "جراح پوست را برید تا به بافت‌های زیرین دسترسی پیدا کند."
      },
      {
        "term": "incision",
        "meaning": "برش",
        "example": "The incision healed without leaving a noticeable scar.",
        "translation": "برش بدون برجای گذاشتن جای زخم قابل توجهی بهبود یافت."
      },
      {
        "term": "incisions",
        "meaning": "برش‌ها",
        "example": "Multiple small incisions were made during the laparoscopic procedure.",
        "translation": "برش‌های کوچک متعددی در طول عمل لاپاراسکوپی ایجاد شد."
      }
    ]
  },
  {
    "family": "inconclusive",
    "color": 8,
    "members": [
      "inconclusive"
    ],
    "words": [
      {
        "term": "inconclusive",
        "meaning": "بی‌نتیجه",
        "example": "The test results were inconclusive, requiring additional testing.",
        "translation": "نتایج آزمایش بی‌نتیجه بود و نیازمند آزمایش بیشتری بود."
      }
    ]
  },
  {
    "family": "indulge",
    "color": 1,
    "members": [
      "indulgence",
      "indulgent"
    ],
    "words": [
      {
        "term": "indulgence",
        "meaning": "زیاده‌روی، افراط",
        "example": "Indulgence in unhealthy foods can lead to obesity and related diseases.",
        "translation": "افراط در غذاهای ناسالم می‌تواند به چاقی و بیماری‌های مرتبط منجر شود."
      },
      {
        "term": "indulgent",
        "meaning": "افراطی، زیاده‌رو",
        "example": "The indulgent consumption of sugar contributed to the development of diabetes.",
        "translation": "مصرف زیاده‌روی شکر به توسعه دیابت کمک کرد."
      }
    ]
  },
  {
    "family": "intensify",
    "color": 2,
    "members": [
      "intensify"
    ],
    "words": [
      {
        "term": "intensify",
        "meaning": "تشدید کردن",
        "example": "The symptoms intensified after the patient stopped taking the medication.",
        "translation": "علائم پس از قطع مصرف دارو توسط بیمار تشدید شد."
      }
    ]
  },
  {
    "family": "interfere",
    "color": 3,
    "members": [
      "interfere",
      "interference",
      "interferences"
    ],
    "words": [
      {
        "term": "interfere",
        "meaning": "مداخله کردن، مزاحمت ایجاد کردن",
        "example": "The new medication may interfere with the effectiveness of other drugs.",
        "translation": "داروی جدید ممکن است با اثربخشی سایر داروها مداخله کند."
      },
      {
        "term": "interference",
        "meaning": "مداخله، تداخل",
        "example": "The interference of the immune system with the transplanted organ must be controlled.",
        "translation": "تداخل سیستم ایمنی با عضو پیوندی باید کنترل شود."
      },
      {
        "term": "interferences",
        "meaning": "تداخل‌ها",
        "example": "The researchers controlled for interferences that could affect the results.",
        "translation": "محققان تداخل‌هایی را که می‌توانست بر نتایج تأثیر بگذارد کنترل کردند."
      }
    ]
  },
  {
    "family": "invasion",
    "color": 4,
    "members": [
      "invasion",
      "invasive"
    ],
    "words": [
      {
        "term": "invasion",
        "meaning": "تهاجم، هجوم",
        "example": "The invasion of the bacteria into the bloodstream caused systemic infection.",
        "translation": "هجوم باکتری به جریان خون عفونت سیستمیک ایجاد کرد."
      },
      {
        "term": "invasive",
        "meaning": "تهاجمی",
        "example": "The invasive procedure required a longer recovery time than expected.",
        "translation": "روش تهاجمی زمان بهبودی طولانی‌تری از حد انتظار نیاز داشت."
      }
    ]
  },
  {
    "family": "malformation",
    "color": 5,
    "members": [
      "malformation",
      "malformed"
    ],
    "words": [
      {
        "term": "malformation",
        "meaning": "ناهنجاری",
        "example": "The congenital malformation was detected during the ultrasound examination.",
        "translation": "ناهنجاری مادرزادی در طول معاینه سونوگرافی تشخیص داده شد."
      },
      {
        "term": "malformed",
        "meaning": "ناقص، ناهنجار",
        "example": "The malformed cells were unable to perform their normal functions.",
        "translation": "سلول‌های ناهنجار قادر به انجام عملکردهای طبیعی خود نبودند."
      }
    ]
  },
  {
    "family": "measure",
    "color": 6,
    "members": [
      "measure"
    ],
    "words": [
      {
        "term": "measure",
        "meaning": "اندازه‌گیری کردن",
        "example": "The doctor measured the patient's blood pressure and temperature.",
        "translation": "پزشک فشار خون و دمای بیمار را اندازه‌گیری کرد."
      }
    ]
  },
  {
    "family": "merit",
    "color": 7,
    "members": [
      "merit"
    ],
    "words": [
      {
        "term": "merit",
        "meaning": "شایستگی، ارزش",
        "example": "The proposal has considerable merit, but further research is needed.",
        "translation": "پیشنهاد ارزش قابل‌توجهی دارد اما تحقیقات بیشتری لازم است."
      }
    ]
  },
  {
    "family": "obtain",
    "color": 8,
    "members": [
      "obtain"
    ],
    "words": [
      {
        "term": "obtain",
        "meaning": "به دست آوردن",
        "example": "The researchers obtained consent from all participants before starting the study.",
        "translation": "محققان قبل از شروع مطالعه رضایت همه شرکت‌کنندگان را به دست آوردند."
      }
    ]
  },
  {
    "family": "overwhelm",
    "color": 1,
    "members": [
      "overwhelm"
    ],
    "words": [
      {
        "term": "overwhelm",
        "meaning": "غلبه کردن، overwhelmed",
        "example": "The immune system was overwhelmed by the massive bacterial load.",
        "translation": "سیستم ایمنی توسط بار عظیم باکتری overwhelmed شد."
      }
    ]
  },
  {
    "family": "perception",
    "color": 2,
    "members": [
      "perceptible",
      "perception",
      "perceptions"
    ],
    "words": [
      {
        "term": "perceptible",
        "meaning": "قابل ادراک",
        "example": "The changes in the patient's condition were barely perceptible to the untrained eye.",
        "translation": "تغییرات وضعیت بیمار برای چشم آموزش‌ندیده به سختی قابل ادراک بود."
      },
      {
        "term": "perception",
        "meaning": "ادراک",
        "example": "Pain perception varies significantly between individuals.",
        "translation": "ادراک درد بین افراد به طور قابل‌توجهی متفاوت است."
      },
      {
        "term": "perceptions",
        "meaning": "ادراکات",
        "example": "The study examined patients' perceptions of their quality of life after treatment.",
        "translation": "مطالعه ادراکات بیماران از کیفیت زندگی‌شان پس از درمان را بررسی کرد."
      }
    ]
  },
  {
    "family": "potent",
    "color": 3,
    "members": [
      "potent"
    ],
    "words": [
      {
        "term": "potent",
        "meaning": "قوی، مؤثر",
        "example": "The drug is a potent inhibitor of the enzyme responsible for inflammation.",
        "translation": "دارو مهارکننده قوی آنزیم مسئول التهاب است."
      }
    ]
  },
  {
    "family": "preserve",
    "color": 4,
    "members": [
      "preserve"
    ],
    "words": [
      {
        "term": "preserve",
        "meaning": "حفظ کردن",
        "example": "The surgeon managed to preserve the function of the surrounding healthy tissue.",
        "translation": "جراح موفق شد عملکرد بافت سالم اطراف را حفظ کند."
      }
    ]
  },
  {
    "family": "progression",
    "color": 5,
    "members": [
      "progress",
      "progression",
      "progressively"
    ],
    "words": [
      {
        "term": "progress",
        "meaning": "پیشرفت",
        "example": "The patient showed steady progress in his recovery after the surgery.",
        "translation": "بیمار پیشرفت مداومی در بهبودی پس از جراحی نشان داد."
      },
      {
        "term": "progression",
        "meaning": "پیشرفت، گسترش",
        "example": "The progression of the disease was slowed by the early intervention.",
        "translation": "پیشرفت بیماری با مداخله زودهنگام کند شد."
      },
      {
        "term": "progressively",
        "meaning": "به تدریج",
        "example": "The patient's vision progressively improved over the course of treatment.",
        "translation": "بینایی بیمار به تدریج در طول درمان بهبود یافت."
      }
    ]
  },
  {
    "family": "provisional",
    "color": 6,
    "members": [
      "provisional",
      "provisionally",
      "provision",
      "provisional",
      "provisionally"
    ],
    "words": [
      {
        "term": "provisional",
        "meaning": "موقت",
        "example": "The provisional diagnosis was confirmed after further testing.",
        "translation": "تشخیص موقت پس از آزمایش‌های بیشتر تأیید شد."
      },
      {
        "term": "provisionally",
        "meaning": "به طور موقت",
        "example": "The patient was provisionally diagnosed with pneumonia pending test results.",
        "translation": "بیمار تا زمان نتایج آزمایش به طور موقت با ذات‌الریه تشخیص داده شد."
      },
      {
        "term": "provision",
        "meaning": "فراهم کردن، تدارک",
        "example": "The provision of clean water is essential for public health.",
        "translation": "فراهم کردن آب پاک برای سلامت عمومی ضروری است."
      },
      {
        "term": "provisional",
        "meaning": "موقت",
        "example": "The provisional diagnosis was revised after the laboratory results were available.",
        "translation": "تشخیص موقت پس از در دسترس بودن نتایج آزمایشگاهی اصلاح شد."
      },
      {
        "term": "provisionally",
        "meaning": "به طور موقت",
        "example": "The patient was provisionally admitted to the hospital pending further tests.",
        "translation": "بیمار تا انجام آزمایش‌های بیشتر به طور موقت در بیمارستان بستری شد."
      }
    ]
  },
  {
    "family": "resolve",
    "color": 7,
    "members": [
      "resolve"
    ],
    "words": [
      {
        "term": "resolve",
        "meaning": "حل کردن",
        "example": "The patient's symptoms began to resolve after the administration of the correct medication.",
        "translation": "علائم بیمار پس از تجویز داروی صحیح شروع به حل شدن کرد."
      }
    ]
  },
  {
    "family": "reverse",
    "color": 8,
    "members": [
      "reverse",
      "reversed",
      "reversible"
    ],
    "words": [
      {
        "term": "reverse",
        "meaning": "معکوس کردن",
        "example": "The medication can reverse the effects of the overdose if administered promptly.",
        "translation": "دارو می‌تواند اثرات مصرف بیش از حد را در صورت تجویز سریع معکوس کند."
      },
      {
        "term": "reversed",
        "meaning": "معکوس‌شده",
        "example": "The reversed blood flow indicated a problem with the heart valve.",
        "translation": "جریان خون معکوس‌شده نشان‌دهنده مشکلی در دریچه قلب بود."
      },
      {
        "term": "reversible",
        "meaning": "برگشت‌پذیر",
        "example": "The liver damage was reversible after the medication was discontinued.",
        "translation": "آسیب کبدی پس از قطع دارو برگشت‌پذیر بود."
      }
    ]
  },
  {
    "family": "shrink",
    "color": 1,
    "members": [
      "shrink"
    ],
    "words": [
      {
        "term": "shrink",
        "meaning": "کوچک شدن",
        "example": "The tumor began to shrink after several weeks of chemotherapy.",
        "translation": "تومور پس از چند هفته شیمی‌درمانی شروع به کوچک شدن کرد."
      }
    ]
  },
  {
    "family": "suspension",
    "color": 2,
    "members": [
      "suspension"
    ],
    "words": [
      {
        "term": "suspension",
        "meaning": "تعلیق، سوسپانسیون",
        "example": "The medication is available as an oral suspension for pediatric use.",
        "translation": "دارو به صورت سوسپانسیون خوراکی برای استفاده کودکان موجود است."
      }
    ]
  },
  {
    "family": "abuse",
    "color": 3,
    "members": [
      "abuse"
    ],
    "words": [
      {
        "term": "abuse",
        "meaning": "سوءاستفاده",
        "example": "The patient reported a history of substance abuse during the initial consultation.",
        "translation": "بیمار سابقه سوءمصرف مواد را در مشاوره اولیه گزارش کرد."
      }
    ]
  },
  {
    "family": "acknowledge",
    "color": 4,
    "members": [
      "acknowledge",
      "acknowledged",
      "acknowledgement"
    ],
    "words": [
      {
        "term": "acknowledge",
        "meaning": "تأیید کردن، اذعان کردن",
        "example": "The doctor acknowledged the limitations of the current treatment options.",
        "translation": "پزشک محدودیت‌های گزینه‌های درمانی فعلی را تأیید کرد."
      },
      {
        "term": "acknowledged",
        "meaning": "تأیید‌شده",
        "example": "The acknowledged risks of the procedure were explained to the patient.",
        "translation": "خطرات تأییدشده عمل به بیمار توضیح داده شد."
      },
      {
        "term": "acknowledgement",
        "meaning": "تأیید، تقدیر",
        "example": "The study received an acknowledgement from the national health institute.",
        "translation": "مطالعه تأییدیه‌ای از مؤسسه ملی بهداشت دریافت کرد."
      }
    ]
  },
  {
    "family": "adequacy",
    "color": 5,
    "members": [
      "adequacy"
    ],
    "words": [
      {
        "term": "adequacy",
        "meaning": "کفایت",
        "example": "The adequacy of the patient's nutritional intake was assessed by the dietitian.",
        "translation": "کفایت دریافت تغذیه‌ای بیمار توسط متخصص تغذیه ارزیابی شد."
      }
    ]
  },
  {
    "family": "admit",
    "color": 6,
    "members": [
      "admit"
    ],
    "words": [
      {
        "term": "admit",
        "meaning": "پذیرش کردن",
        "example": "The patient was admitted to the hospital for further observation.",
        "translation": "بیمار برای مشاهده بیشتر در بیمارستان پذیرش شد."
      }
    ]
  },
  {
    "family": "advise",
    "color": 7,
    "members": [
      "advisable",
      "advise"
    ],
    "words": [
      {
        "term": "advisable",
        "meaning": "توصیه‌شده",
        "example": "It is advisable to avoid strenuous activity for two weeks after the surgery.",
        "translation": "توصیه می‌شود دو هفته پس از جراحی از فعالیت شدید اجتناب شود."
      },
      {
        "term": "advise",
        "meaning": "توصیه کردن",
        "example": "The doctor advised the patient to monitor his blood sugar levels regularly.",
        "translation": "پزشک به بیمار توصیه کرد سطح قند خون خود را به طور منظم پایش کند."
      }
    ]
  },
  {
    "family": "affect",
    "color": 8,
    "members": [
      "affect"
    ],
    "words": [
      {
        "term": "affect",
        "meaning": "تأثیر گذاشتن",
        "example": "The disease affects the joints and causes chronic pain.",
        "translation": "این بیماری بر مفاصل تأثیر می‌گذارد و درد مزمن ایجاد می‌کند."
      }
    ]
  },
  {
    "family": "affinity",
    "color": 1,
    "members": [
      "affinity"
    ],
    "words": [
      {
        "term": "affinity",
        "meaning": "میل، تمایل",
        "example": "The drug has a high affinity for the receptors in the brain.",
        "translation": "دارو میل بالایی به گیرنده‌های مغز دارد."
      }
    ]
  },
  {
    "family": "affluent",
    "color": 2,
    "members": [
      "affluent"
    ],
    "words": [
      {
        "term": "affluent",
        "meaning": "ثروتمند",
        "example": "The affluent population has greater access to specialized healthcare services.",
        "translation": "جمعیت ثروتمند دسترسی بیشتری به خدمات بهداشتی تخصصی دارد."
      }
    ]
  },
  {
    "family": "agile",
    "color": 3,
    "members": [
      "agile",
      "agility"
    ],
    "words": [
      {
        "term": "agile",
        "meaning": "چابک",
        "example": "The agile movements of the surgeon demonstrated years of experience.",
        "translation": "حرکات چابک جراح سال‌ها تجربه را نشان می‌داد."
      },
      {
        "term": "agility",
        "meaning": "چابکی",
        "example": "The agility of the elderly patient improved significantly with physical therapy.",
        "translation": "چابکی بیمار سالمند با فیزیوتراپی به طور قابل‌توجهی بهبود یافت."
      }
    ]
  },
  {
    "family": "agitate",
    "color": 4,
    "members": [
      "agitate",
      "agitating",
      "agitation"
    ],
    "words": [
      {
        "term": "agitate",
        "meaning": "به هیجان آوردن",
        "example": "The patient became agitated when informed about the risks of the surgery.",
        "translation": "بیمار وقتی از خطرات جراحی مطلع شد agitated شد."
      },
      {
        "term": "agitating",
        "meaning": "هیجان‌آور، آشفتن",
        "example": "The agitating environment of the emergency room increased the patient's anxiety.",
        "translation": "محیط agitating اورژانس اضطراب بیمار را افزایش داد."
      },
      {
        "term": "agitation",
        "meaning": "آشفتگی",
        "example": "The patient's agitation required the administration of a sedative.",
        "translation": "آشفتگی بیمار نیازمند تجویز آرام‌بخش بود."
      }
    ]
  },
  {
    "family": "anticipate",
    "color": 5,
    "members": [
      "anticipate"
    ],
    "words": [
      {
        "term": "anticipate",
        "meaning": "پیش‌بینی کردن",
        "example": "The doctor anticipated potential complications and took preventive measures.",
        "translation": "پزشک عوارض احتمالی را پیش‌بینی کرد و اقدامات پیشگیرانه انجام داد."
      }
    ]
  },
  {
    "family": "applaud",
    "color": 6,
    "members": [
      "applaud"
    ],
    "words": [
      {
        "term": "applaud",
        "meaning": "تحسین کردن",
        "example": "The medical community applauded the development of the new vaccine.",
        "translation": "جامعه پزشکی توسعه واکسن جدید را تحسین کرد."
      }
    ]
  },
  {
    "family": "assert",
    "color": 7,
    "members": [
      "assertion",
      "asserts"
    ],
    "words": [
      {
        "term": "assertion",
        "meaning": "ادعا",
        "example": "The assertion that the treatment was completely safe was not supported by evidence.",
        "translation": "ادعا اینکه درمان کاملاً ایمن بود توسط شواهد حمایت نمی‌شد."
      },
      {
        "term": "asserts",
        "meaning": "ادعا می‌کند",
        "example": "The study asserts that early intervention improves long-term outcomes.",
        "translation": "مطالعه ادعا می‌کند مداخله زودهنگام پیامدهای طولانی‌مدت را بهبود می‌بخشد."
      }
    ]
  },
  {
    "family": "assume",
    "color": 8,
    "members": [
      "assume"
    ],
    "words": [
      {
        "term": "assume",
        "meaning": "فرض کردن",
        "example": "The doctor assumed that the symptoms were caused by a common infection.",
        "translation": "پزشک فرض کرد که علائم توسط عفونت شایع ایجاد شده است."
      }
    ]
  },
  {
    "family": "assure",
    "color": 1,
    "members": [
      "assurance",
      "assuring"
    ],
    "words": [
      {
        "term": "assurance",
        "meaning": "اطمینان",
        "example": "The doctor gave the patient assurance that the procedure was safe.",
        "translation": "پزشک به بیمار اطمینان داد که عمل ایمن است."
      },
      {
        "term": "assuring",
        "meaning": "اطمینان‌بخش",
        "example": "The assuring words of the nurse helped calm the anxious patient.",
        "translation": "سخنان اطمینان‌بخش پرستار به آرام کردن بیمار مضطرب کمک کرد."
      }
    ]
  },
  {
    "family": "attention",
    "color": 2,
    "members": [
      "attention",
      "attentive"
    ],
    "words": [
      {
        "term": "attention",
        "meaning": "توجه",
        "example": "The patient's condition requires immediate medical attention.",
        "translation": "وضعیت بیمار نیازمند توجه فوری پزشکی است."
      },
      {
        "term": "attentive",
        "meaning": "توجه‌کننده",
        "example": "The attentive nurse noticed the subtle changes in the patient's condition.",
        "translation": "پرستار توجه‌کننده تغییرات ظریف وضعیت بیمار را متوجه شد."
      }
    ]
  },
  {
    "family": "barrier",
    "color": 3,
    "members": [
      "barrier"
    ],
    "words": [
      {
        "term": "barrier",
        "meaning": "سد، مانع",
        "example": "The blood-brain barrier prevents many drugs from reaching the brain.",
        "translation": "سد خونی-مغزی از رسیدن بسیاری از داروها به مغز جلوگیری می‌کند."
      }
    ]
  },
  {
    "family": "cheer",
    "color": 4,
    "members": [
      "cheerful",
      "cheerfulness"
    ],
    "words": [
      {
        "term": "cheerful",
        "meaning": "شاد",
        "example": "The cheerful attitude of the staff improved the patient's mood.",
        "translation": "نگرش شاد کارکنان روحیه بیمار را بهبود بخشید."
      },
      {
        "term": "cheerfulness",
        "meaning": "شادمانی",
        "example": "Her cheerfulness was contagious and lifted the spirits of other patients.",
        "translation": "شادمانی او مسری بود و روحیه بیماران دیگر را بالا برد."
      }
    ]
  },
  {
    "family": "chronic",
    "color": 5,
    "members": [
      "chronic",
      "chronically"
    ],
    "words": [
      {
        "term": "chronic",
        "meaning": "مزمن",
        "example": "The patient suffers from chronic back pain that has lasted for years.",
        "translation": "بیمار از درد مزمن کمر رنج می‌برد که سال‌ها ادامه داشته است."
      },
      {
        "term": "chronically",
        "meaning": "به طور مزمن",
        "example": "The chronically ill patient requires ongoing medical care.",
        "translation": "بیمار به طور مزمن بیمار نیازمند مراقبت پزشکی مستمر است."
      }
    ]
  },
  {
    "family": "comfort",
    "color": 6,
    "members": [
      "comfort"
    ],
    "words": [
      {
        "term": "comfort",
        "meaning": "راحتی",
        "example": "The nurse adjusted the pillows to ensure the patient's comfort.",
        "translation": "پرستار بالش‌ها را تنظیم کرد تا راحتی بیمار تضمین شود."
      }
    ]
  },
  {
    "family": "commit to",
    "color": 7,
    "members": [
      "commit to",
      "commitment to"
    ],
    "words": [
      {
        "term": "commit to",
        "meaning": "متعهد شدن به",
        "example": "The hospital committed to improving patient safety standards.",
        "translation": "بیمارستان به بهبود استانداردهای ایمنی بیماران متعهد شد."
      },
      {
        "term": "commitment to",
        "meaning": "تعهد به",
        "example": "The doctor's commitment to patient care was evident in every interaction.",
        "translation": "تعهد پزشک به مراقبت از بیماران در هر تعامل آشکار بود."
      }
    ]
  },
  {
    "family": "compel",
    "color": 8,
    "members": [
      "compel"
    ],
    "words": [
      {
        "term": "compel",
        "meaning": "مجبور کردن",
        "example": "The severity of the condition compelled the doctors to act immediately.",
        "translation": "شدت بیماری پزشکان را مجبور به اقدام فوری کرد."
      }
    ]
  },
  {
    "family": "comprehensive",
    "color": 1,
    "members": [
      "comprehensive"
    ],
    "words": [
      {
        "term": "comprehensive",
        "meaning": "جامع",
        "example": "The patient underwent a comprehensive examination to determine the cause of the symptoms.",
        "translation": "بیمار معاینه جامعی برای تعیین علت علائم انجام داد."
      }
    ]
  },
  {
    "family": "conclusion",
    "color": 2,
    "members": [
      "conclusion"
    ],
    "words": [
      {
        "term": "conclusion",
        "meaning": "نتیجه‌گیری",
        "example": "The study's conclusion was that the treatment was effective in most cases.",
        "translation": "نتیجه‌گیری مطالعه این بود که درمان در اکثر موارد مؤثر است."
      }
    ]
  },
  {
    "family": "conducive to",
    "color": 3,
    "members": [
      "conducive to"
    ],
    "words": [
      {
        "term": "conducive to",
        "meaning": "مساعد برای",
        "example": "A quiet environment is conducive to patient recovery.",
        "translation": "محیط آرام برای بهبود بیمار مساعد است."
      }
    ]
  },
  {
    "family": "confine",
    "color": 4,
    "members": [
      "confine",
      "confined",
      "confinement"
    ],
    "words": [
      {
        "term": "confine",
        "meaning": "محدود کردن",
        "example": "The infection was confined to the skin and did not spread to other organs.",
        "translation": "عفونت به پوست محدود شد و به اندام‌های دیگر گسترش نیافت."
      },
      {
        "term": "confined",
        "meaning": "محدود",
        "example": "The patient was confined to bed rest for two weeks after the surgery.",
        "translation": "بیمار پس از جراحی دو هفته به استراحت در تخت محدود شد."
      },
      {
        "term": "confinement",
        "meaning": "محدودیت",
        "example": "The confinement of the infectious patient was necessary to protect others.",
        "translation": "محدودیت بیمار عفونی برای محافظت از دیگران ضروری بود."
      }
    ]
  },
  {
    "family": "contention",
    "color": 5,
    "members": [
      "contention",
      "contents"
    ],
    "words": [
      {
        "term": "contention",
        "meaning": "ادعا، مشاجره",
        "example": "The contention that the disease is preventable is supported by extensive research.",
        "translation": "ادعا اینکه بیماری قابل پیشگیری است توسط تحقیقات گسترده حمایت می‌شود."
      },
      {
        "term": "contents",
        "meaning": "محتویات",
        "example": "The contents of the syringe must be checked before use.",
        "translation": "محتویات سرنگ باید قبل از استفاده بررسی شود."
      }
    ]
  },
  {
    "family": "contest",
    "color": 6,
    "members": [
      "contest"
    ],
    "words": [
      {
        "term": "contest",
        "meaning": "اعتراض کردن، رقابت",
        "example": "The patient decided to contest the insurance company's denial of coverage.",
        "translation": "بیمار تصمیم گرفت به رد پوشش شرکت بیمه اعتراض کند."
      }
    ]
  },
  {
    "family": "convenience",
    "color": 7,
    "members": [
      "convenience",
      "convenient"
    ],
    "words": [
      {
        "term": "convenience",
        "meaning": "راحتی",
        "example": "The convenience of the online appointment system increased patient satisfaction.",
        "translation": "راحتی سیستم نوبت‌دهی آنلاین رضایت بیماران را افزایش داد."
      },
      {
        "term": "convenient",
        "meaning": "راحت",
        "example": "The hospital's location is convenient for patients from neighboring areas.",
        "translation": "موقعیت بیمارستان برای بیماران از مناطق مجاور راحت است."
      }
    ]
  },
  {
    "family": "convention",
    "color": 8,
    "members": [
      "conventional",
      "convention"
    ],
    "words": [
      {
        "term": "conventional",
        "meaning": "متعارف",
        "example": "The conventional treatment for this condition is surgery, but alternatives exist.",
        "translation": "درمان متعارف برای این بیماری جراحی است اما گزینه‌های جایگزین وجود دارد."
      },
      {
        "term": "convention",
        "meaning": "قرارداد، عرف",
        "example": "The medical convention dictates that patient privacy must be respected.",
        "translation": "عرف پزشکی حکم می‌کند که حریم خصوصی بیمار باید رعایت شود."
      }
    ]
  },
  {
    "family": "conversion",
    "color": 1,
    "members": [
      "conversion"
    ],
    "words": [
      {
        "term": "conversion",
        "meaning": "تبدیل",
        "example": "The conversion of fat into energy occurs during prolonged exercise.",
        "translation": "تبدیل چربی به انرژی در طول ورزش طولانی‌مدت رخ می‌دهد."
      }
    ]
  },
  {
    "family": "crucial",
    "color": 2,
    "members": [
      "crucial"
    ],
    "words": [
      {
        "term": "crucial",
        "meaning": "حیاتی، تعیین‌کننده",
        "example": "The early detection of the disease is crucial for successful treatment.",
        "translation": "تشخیص زودهنگام بیماری برای درمان موفق حیاتی است."
      }
    ]
  },
  {
    "family": "decay",
    "color": 3,
    "members": [
      "decay"
    ],
    "words": [
      {
        "term": "decay",
        "meaning": "پوسیدگی، تحلیل",
        "example": "The decay of the tooth enamel was caused by excessive sugar consumption.",
        "translation": "پوسیدگی مینای دندان توسط مصرف بیش از حد شکر ایجاد شد."
      }
    ]
  },
  {
    "family": "degenerate",
    "color": 4,
    "members": [
      "degenerate",
      "degenerating",
      "degeneration"
    ],
    "words": [
      {
        "term": "degenerate",
        "meaning": "انحطاط یافتن، بدتر شدن",
        "example": "The cells began to degenerate after the blood supply was cut off.",
        "translation": "سلول‌ها پس از قطع خون‌رسانی شروع به انحطاط کردند."
      },
      {
        "term": "degenerating",
        "meaning": "در حال انحطاط",
        "example": "The degenerating joint tissue caused severe pain and stiffness.",
        "translation": "بافت مفصلی در حال انحطاط درد شدید و سفتی ایجاد کرد."
      },
      {
        "term": "degeneration",
        "meaning": "انحطاط",
        "example": "The degeneration of the optic nerve can lead to permanent blindness.",
        "translation": "انحطاط عصب بینایی می‌تواند به نابینایی دائمی منجر شود."
      }
    ]
  },
  {
    "family": "deplete",
    "color": 5,
    "members": [
      "depleted",
      "depletion"
    ],
    "words": [
      {
        "term": "depleted",
        "meaning": "تخلیه‌شده",
        "example": "The patient's iron stores were depleted, causing severe anemia.",
        "translation": "ذخایر آهن بیمار تخلیه شده بود و کم‌خونی شدید ایجاد کرد."
      },
      {
        "term": "depletion",
        "meaning": "تخلیه",
        "example": "The depletion of the body's electrolytes can cause muscle weakness.",
        "translation": "تخلیه الکترولیت‌های بدن می‌تواند ضعف عضلانی ایجاد کند."
      }
    ]
  },
  {
    "family": "deprive of",
    "color": 6,
    "members": [
      "deprive of"
    ],
    "words": [
      {
        "term": "deprive of",
        "meaning": "محروم کردن از",
        "example": "The patient was deprived of oxygen for several minutes during the accident.",
        "translation": "بیمار در طول حادثه چند دقیقه از اکسیژن محروم شد."
      }
    ]
  },
  {
    "family": "derive",
    "color": 7,
    "members": [
      "derivation",
      "derive"
    ],
    "words": [
      {
        "term": "derivation",
        "meaning": "مشتق‌گیری",
        "example": "The derivation of the new drug from natural sources was a lengthy process.",
        "translation": "مشتق‌گیری داروی جدید از منابع طبیعی فرآیندی طولانی بود."
      },
      {
        "term": "derive",
        "meaning": "مشتق کردن، گرفتن",
        "example": "Many modern medicines derive from compounds found in plants.",
        "translation": "بسیاری از داروهای مدرن از ترکیبات موجود در گیاهان مشتق می‌شوند."
      }
    ]
  },
  {
    "family": "detergent",
    "color": 8,
    "members": [
      "detergent"
    ],
    "words": [
      {
        "term": "detergent",
        "meaning": "ماده شوینده",
        "example": "The hospital uses a special detergent to clean surgical instruments.",
        "translation": "بیمارستان از شوینده مخصوصی برای تمیز کردن ابزار جراحی استفاده می‌کند."
      }
    ]
  },
  {
    "family": "develop",
    "color": 1,
    "members": [
      "develop"
    ],
    "words": [
      {
        "term": "develop",
        "meaning": "توسعه دادن، ایجاد شدن",
        "example": "The patient developed a fever two days after the surgery.",
        "translation": "بیمار دو روز پس از جراحی تب ایجاد کرد."
      }
    ]
  },
  {
    "family": "disguise",
    "color": 2,
    "members": [
      "disguise"
    ],
    "words": [
      {
        "term": "disguise",
        "meaning": "پنهان کردن",
        "example": "The disease can disguise itself as a common cold in its early stages.",
        "translation": "بیماری می‌تواند در مراحل اولیه خود را به عنوان سرماخوردگی معمولی پنهان کند."
      }
    ]
  },
  {
    "family": "dislocate",
    "color": 3,
    "members": [
      "dislocated"
    ],
    "words": [
      {
        "term": "dislocated",
        "meaning": "دررفته",
        "example": "The dislocated shoulder was repositioned under anesthesia.",
        "translation": "شانه دررفته تحت بی‌هوشی به جای خود بازگردانده شد."
      }
    ]
  },
  {
    "family": "disorient",
    "color": 4,
    "members": [
      "disoriented"
    ],
    "words": [
      {
        "term": "disoriented",
        "meaning": "گیج، سردرگم",
        "example": "The patient was disoriented after waking from the anesthesia.",
        "translation": "بیمار پس از بیدار شدن از بیهوشی سردرگم بود."
      }
    ]
  },
  {
    "family": "distinguish",
    "color": 5,
    "members": [
      "distinguish"
    ],
    "words": [
      {
        "term": "distinguish",
        "meaning": "تشخیص دادن، تمایز دادن",
        "example": "It is often difficult to distinguish between viral and bacterial infections.",
        "translation": "اغلب تشخیص بین عفونت‌های ویروسی و باکتریایی دشوار است."
      }
    ]
  },
  {
    "family": "dubious",
    "color": 6,
    "members": [
      "dubious"
    ],
    "words": [
      {
        "term": "dubious",
        "meaning": "مشکوک، نامطمئن",
        "example": "The patient was dubious about the effectiveness of the alternative treatment.",
        "translation": "بیمار درباره اثربخشی درمان جایگزین نامطمئن بود."
      }
    ]
  },
  {
    "family": "efficacious",
    "color": 7,
    "members": [
      "efficacies",
      "efficacious",
      "efficacy"
    ],
    "words": [
      {
        "term": "efficacies",
        "meaning": "اثربخشی‌ها",
        "example": "The efficacies of different treatment approaches were compared in the study.",
        "translation": "اثربخشی‌های رویکردهای درمانی مختلف در مطالعه مقایسه شد."
      },
      {
        "term": "efficacious",
        "meaning": "مؤثر",
        "example": "The drug proved to be efficacious in reducing the frequency of migraines.",
        "translation": "دارو در کاهش فراوانی میگرن مؤثر ثابت شد."
      },
      {
        "term": "efficacy",
        "meaning": "اثربخشی",
        "example": "The clinical trial demonstrated the high efficacy of the new vaccine.",
        "translation": "کارآزمایی بالینی اثربخشی بالای واکسن جدید را نشان داد."
      }
    ]
  },
  {
    "family": "eligible",
    "color": 8,
    "members": [
      "eligible"
    ],
    "words": [
      {
        "term": "eligible",
        "meaning": "واجد شرایط",
        "example": "Patients over 65 are eligible for the free vaccination program.",
        "translation": "بیماران بالای ۶۵ سال واجد شرایط برنامه واکسیناسیون رایگان هستند."
      }
    ]
  },
  {
    "family": "empower",
    "color": 1,
    "members": [
      "empower"
    ],
    "words": [
      {
        "term": "empower",
        "meaning": "توانمند کردن",
        "example": "The program aims to empower patients to take control of their health.",
        "translation": "برنامه هدفش توانمند کردن بیماران برای کنترل سلامت خودشان است."
      }
    ]
  },
  {
    "family": "energize",
    "color": 2,
    "members": [
      "energy"
    ],
    "words": [
      {
        "term": "energy",
        "meaning": "انرژی",
        "example": "The patient's energy levels improved significantly after the blood transfusion.",
        "translation": "سطح انرژی بیمار پس از تزریق خون به طور قابل‌توجهی بهبود یافت."
      }
    ]
  },
  {
    "family": "enumerate",
    "color": 3,
    "members": [
      "enumerate"
    ],
    "words": [
      {
        "term": "enumerate",
        "meaning": "برشمردن",
        "example": "The doctor enumerated the possible side effects of the medication.",
        "translation": "پزشک عوارض جانبی ممکن دارو را برشمرد."
      }
    ]
  },
  {
    "family": "equilibrium",
    "color": 4,
    "members": [
      "equilibrium"
    ],
    "words": [
      {
        "term": "equilibrium",
        "meaning": "تعادل",
        "example": "The inner ear is responsible for maintaining the body's equilibrium.",
        "translation": "گوش داخلی مسئول حفظ تعادل بدن است."
      }
    ]
  },
  {
    "family": "escalate",
    "color": 5,
    "members": [
      "escalate"
    ],
    "words": [
      {
        "term": "escalate",
        "meaning": "تشدید شدن",
        "example": "The patient's symptoms escalated rapidly, requiring emergency intervention.",
        "translation": "علائم بیمار به سرعت تشدید شد و نیازمند مداخله اورژانسی بود."
      }
    ]
  },
  {
    "family": "estimate",
    "color": 6,
    "members": [
      "estimate"
    ],
    "words": [
      {
        "term": "estimate",
        "meaning": "تخمین زدن",
        "example": "The doctor estimated that the recovery would take approximately six weeks.",
        "translation": "پزشک تخمین زد که بهبودی تقریباً شش هفته طول خواهد کشید."
      }
    ]
  },
  {
    "family": "exaggerate",
    "color": 7,
    "members": [
      "exaggerate"
    ],
    "words": [
      {
        "term": "exaggerate",
        "meaning": "اغراق کردن",
        "example": "The patient tended to exaggerate the severity of his symptoms.",
        "translation": "بیمار تمایل داشت شدت علائم خود را اغراق کند."
      }
    ]
  },
  {
    "family": "exert",
    "color": 8,
    "members": [
      "exert",
      "exerted",
      "exertion"
    ],
    "words": [
      {
        "term": "exert",
        "meaning": "اعمال کردن",
        "example": "The medication exerts its effect by blocking specific receptors in the brain.",
        "translation": "دارو اثر خود را با مسدود کردن گیرنده‌های خاص در مغز اعمال می‌کند."
      },
      {
        "term": "exerted",
        "meaning": "اعمال‌شده",
        "example": "The exerted pressure on the wound helped stop the bleeding.",
        "translation": "فشار اعمال‌شده بر زخم به توقف خونریزی کمک کرد."
      },
      {
        "term": "exertion",
        "meaning": "تلاش، فشار",
        "example": "Physical exertion can trigger asthma attacks in susceptible individuals.",
        "translation": "فشار فیزیکی می‌تواند حملات آسم را در افراد مستعد برانگیزد."
      }
    ]
  },
  {
    "family": "extension",
    "color": 1,
    "members": [
      "extension",
      "extensive"
    ],
    "words": [
      {
        "term": "extension",
        "meaning": "امتداد، گسترش",
        "example": "The extension of the treatment period was necessary to achieve complete recovery.",
        "translation": "گسترش دوره درمان برای دستیابی به بهبود کامل ضروری بود."
      },
      {
        "term": "extensive",
        "meaning": "گسترده",
        "example": "The patient underwent extensive testing to rule out other conditions.",
        "translation": "بیمار آزمایش‌های گسترده‌ای برای رد سایر بیماری‌ها انجام داد."
      }
    ]
  },
  {
    "family": "fatigue",
    "color": 2,
    "members": [
      "fatigue"
    ],
    "words": [
      {
        "term": "fatigue",
        "meaning": "خستگی",
        "example": "Chronic fatigue is a common symptom of many autoimmune diseases.",
        "translation": "خستگی مزمن یک علامت شایع بسیاری از بیماری‌های خودایمنی است."
      }
    ]
  },
  {
    "family": "flourish",
    "color": 3,
    "members": [
      "flourish"
    ],
    "words": [
      {
        "term": "flourish",
        "meaning": "رشد کردن، شکوفا شدن",
        "example": "The bacteria flourish in warm, moist environments.",
        "translation": "باکتری‌ها در محیط‌های گرم و مرطوب رشد می‌کنند."
      }
    ]
  },
  {
    "family": "forbid",
    "color": 4,
    "members": [
      "forbid"
    ],
    "words": [
      {
        "term": "forbid",
        "meaning": "ممنوع کردن",
        "example": "The doctor forbade the patient from consuming alcohol during the treatment.",
        "translation": "پزشک مصرف الکل را در طول درمان برای بیمار ممنوع کرد."
      }
    ]
  },
  {
    "family": "fortify",
    "color": 5,
    "members": [
      "fortify"
    ],
    "words": [
      {
        "term": "fortify",
        "meaning": "تقویت کردن",
        "example": "Certain foods are fortified with vitamins and minerals to prevent deficiencies.",
        "translation": "برخی غذاها با ویتامین‌ها و مواد معدنی تقویت می‌شوند تا از کمبودها جلوگیری شود."
      }
    ]
  },
  {
    "family": "futile",
    "color": 6,
    "members": [
      "futile"
    ],
    "words": [
      {
        "term": "futile",
        "meaning": "بیهوده",
        "example": "The attempts to reverse the damage were futile due to the late stage of the disease.",
        "translation": "تلاش‌ها برای معکوس کردن آسیب به دلیل مرحله پیشرفته بیماری بیهوده بود."
      }
    ]
  },
  {
    "family": "illustrate",
    "color": 7,
    "members": [
      "illustrate"
    ],
    "words": [
      {
        "term": "illustrate",
        "meaning": "نشان دادن، توضیح دادن",
        "example": "The diagram illustrates the blood flow through the heart.",
        "translation": "نمودار جریان خون از طریق قلب را نشان می‌دهد."
      }
    ]
  },
  {
    "family": "impotent",
    "color": 8,
    "members": [
      "impotence",
      "impotency",
      "impotent"
    ],
    "words": [
      {
        "term": "impotence",
        "meaning": "ناتوانی",
        "example": "The drug can cause impotence as a side effect in some men.",
        "translation": "دارو می‌تواند در برخی مردان ناتوانی جنسی به عنوان عارضه جانبی ایجاد کند."
      },
      {
        "term": "impotency",
        "meaning": "ناتوانی",
        "example": "The impotency of the immune system left the patient vulnerable to infections.",
        "translation": "ناتوانی سیستم ایمنی بیمار را در برابر عفونت‌ها آسیب‌پذیر کرد."
      },
      {
        "term": "impotent",
        "meaning": "ناتوان",
        "example": "The impotent response of the body to the treatment indicated a poor prognosis.",
        "translation": "پاسخ ناتوان بدن به درمان پیش‌آگهی بدی را نشان داد."
      }
    ]
  },
  {
    "family": "incriminate",
    "color": 1,
    "members": [
      "incriminated",
      "incrimination"
    ],
    "words": [
      {
        "term": "incriminated",
        "meaning": "متهم‌شده",
        "example": "The incriminated documents were presented as evidence in the trial.",
        "translation": "اسناد متهم‌شده به عنوان شواهد در دادگاه ارائه شد."
      },
      {
        "term": "incrimination",
        "meaning": "اتهام",
        "example": "The incrimination of the medical staff was based on unreliable testimony.",
        "translation": "اتهام کارکنان پزشکی بر اساس شهادت غیرقابل اعتماد بود."
      }
    ]
  },
  {
    "family": "inflammation",
    "color": 2,
    "members": [
      "inflammable",
      "inflammation"
    ],
    "words": [
      {
        "term": "inflammable",
        "meaning": "قابل اشتعال",
        "example": "The inflammable chemicals must be stored in a fireproof cabinet.",
        "translation": "مواد شیمیایی قابل اشتعال باید در کابینت ضدحریق نگهداری شوند."
      },
      {
        "term": "inflammation",
        "meaning": "التهاب",
        "example": "The inflammation of the joints caused pain and swelling.",
        "translation": "التهاب مفاصل درد و تورم ایجاد کرد."
      }
    ]
  },
  {
    "family": "inform",
    "color": 3,
    "members": [
      "informative",
      "informed"
    ],
    "words": [
      {
        "term": "informative",
        "meaning": "آموزنده",
        "example": "The informative brochure provided patients with details about the procedure.",
        "translation": "بروشور آموزنده جزئیات عمل را در اختیار بیماران قرار داد."
      },
      {
        "term": "informed",
        "meaning": "مطلع",
        "example": "The informed consent of the patient is required before any procedure.",
        "translation": "رضایت آگاهانه بیمار قبل از هر عملی لازم است."
      }
    ]
  },
  {
    "family": "ingredient",
    "color": 4,
    "members": [
      "ingredient"
    ],
    "words": [
      {
        "term": "ingredient",
        "meaning": "ماده تشکیل‌دهنده",
        "example": "The active ingredient in the medication is responsible for its therapeutic effect.",
        "translation": "ماده مؤثر دارو مسئول اثر درمانی آن است."
      }
    ]
  },
  {
    "family": "inquiry",
    "color": 5,
    "members": [
      "inquiry"
    ],
    "words": [
      {
        "term": "inquiry",
        "meaning": "تحقیق، پرس‌وجو",
        "example": "The inquiry into the hospital's practices revealed several areas for improvement.",
        "translation": "تحقیق درباره شیوه‌های بیمارستان چندین زمینه برای بهبود را آشکار کرد."
      }
    ]
  },
  {
    "family": "insight",
    "color": 6,
    "members": [
      "insight"
    ],
    "words": [
      {
        "term": "insight",
        "meaning": "بینش",
        "example": "The study provided valuable insight into the mechanisms of the disease.",
        "translation": "مطالعه بینش ارزشمندی درباره مکانیسم‌های بیماری ارائه داد."
      }
    ]
  },
  {
    "family": "interfere with",
    "color": 7,
    "members": [
      "interfere with"
    ],
    "words": [
      {
        "term": "interfere with",
        "meaning": "تداخل کردن با",
        "example": "Certain foods can interfere with the absorption of the medication.",
        "translation": "برخی غذاها می‌توانند با جذب دارو تداخل کنند."
      }
    ]
  },
  {
    "family": "intimacy",
    "color": 8,
    "members": [
      "intimacy"
    ],
    "words": [
      {
        "term": "intimacy",
        "meaning": "صمیمیت",
        "example": "The patient's illness affected his emotional intimacy with his family.",
        "translation": "بیماری بیمار بر صمیمیت عاطفی او با خانواده‌اش تأثیر گذاشت."
      }
    ]
  },
  {
    "family": "intrusive",
    "color": 1,
    "members": [
      "intrusion",
      "intrusive"
    ],
    "words": [
      {
        "term": "intrusion",
        "meaning": "تجاوز، دخالت",
        "example": "The intrusion of privacy during the medical examination concerned the patient.",
        "translation": "تجاوز به حریم خصوصی در طول معاینه پزشکی بیمار را نگران کرد."
      },
      {
        "term": "intrusive",
        "meaning": "مزاحم، تجاوزگر",
        "example": "The intrusive procedure required the patient's informed consent.",
        "translation": "عمل تجاوزگر نیازمند رضایت آگاهانه بیمار بود."
      }
    ]
  },
  {
    "family": "justify",
    "color": 2,
    "members": [
      "justify"
    ],
    "words": [
      {
        "term": "justify",
        "meaning": "توجیه کردن",
        "example": "The severity of the patient's condition justified the emergency surgery.",
        "translation": "شدت وضعیت بیمار جراحی اورژانسی را توجیه کرد."
      }
    ]
  },
  {
    "family": "lack",
    "color": 3,
    "members": [
      "lack"
    ],
    "words": [
      {
        "term": "lack",
        "meaning": "کمبود",
        "example": "The lack of oxygen to the brain can cause permanent damage.",
        "translation": "کمبود اکسیژن به مغز می‌تواند آسیب دائمی ایجاد کند."
      }
    ]
  },
  {
    "family": "lead",
    "color": 4,
    "members": [
      "lead"
    ],
    "words": [
      {
        "term": "lead",
        "meaning": "منجر شدن",
        "example": "Prolonged exposure to sunlight can lead to skin cancer.",
        "translation": "مواجهه طولانی‌مدت با نور خورشید می‌تواند به سرطان پوست منجر شود."
      }
    ]
  },
  {
    "family": "legal",
    "color": 5,
    "members": [
      "legality",
      "legalize"
    ],
    "words": [
      {
        "term": "legality",
        "meaning": "قانونی بودن",
        "example": "The legality of the experimental treatment was questioned by the ethics committee.",
        "translation": "قانونی بودن درمان آزمایشی توسط کمیته اخلاق زیر سؤال رفت."
      },
      {
        "term": "legalize",
        "meaning": "قانونی کردن",
        "example": "The country decided to legalize the use of medical cannabis.",
        "translation": "کشور تصمیم گرفت استفاده پزشکی از شاهدانه را قانونی کند."
      }
    ]
  },
  {
    "family": "longevity",
    "color": 6,
    "members": [
      "longevity"
    ],
    "words": [
      {
        "term": "longevity",
        "meaning": "طول عمر",
        "example": "The longevity of the patient's survival was attributed to early detection and treatment.",
        "translation": "طول عمر بقای بیمار به تشخیص و درمان زودهنگام نسبت داده شد."
      }
    ]
  },
  {
    "family": "lucrative",
    "color": 7,
    "members": [
      "lucrative"
    ],
    "words": [
      {
        "term": "lucrative",
        "meaning": "سودآور",
        "example": "The development of the new drug proved to be a lucrative investment for the company.",
        "translation": "توسعه داروی جدید سرمایه‌گذاری سودآوری برای شرکت ثابت شد."
      }
    ]
  },
  {
    "family": "maintenance",
    "color": 8,
    "members": [
      "maintenance"
    ],
    "words": [
      {
        "term": "maintenance",
        "meaning": "نگهداری",
        "example": "The maintenance of the medical equipment is essential for accurate diagnosis.",
        "translation": "نگهداری تجهیزات پزشکی برای تشخیص دقیق ضروری است."
      }
    ]
  },
  {
    "family": "minimal",
    "color": 1,
    "members": [
      "minimal",
      "minimize"
    ],
    "words": [
      {
        "term": "minimal",
        "meaning": "حداقل",
        "example": "The procedure was performed with minimal blood loss.",
        "translation": "عمل با حداقل خونریزی انجام شد."
      },
      {
        "term": "minimize",
        "meaning": "به حداقل رساندن",
        "example": "The new technique minimizes the risk of infection during surgery.",
        "translation": "تکنیک جدید خطر عفونت در طول جراحی را به حداقل می‌رساند."
      }
    ]
  },
  {
    "family": "modify",
    "color": 2,
    "members": [
      "modify",
      "modification"
    ],
    "words": [
      {
        "term": "modify",
        "meaning": "اصلاح کردن",
        "example": "The treatment plan was modified to accommodate the patient's other health conditions.",
        "translation": "برنامه درمانی برای تطبیق با سایر شرایط سلامتی بیمار اصلاح شد."
      },
      {
        "term": "modification",
        "meaning": "اصلاح",
        "example": "The modification of the treatment plan improved the patient's tolerance to the medication.",
        "translation": "اصلاح برنامه درمانی تحمل بیمار به دارو را بهبود بخشید."
      }
    ]
  },
  {
    "family": "mortal",
    "color": 3,
    "members": [
      "mortal"
    ],
    "words": [
      {
        "term": "mortal",
        "meaning": "فانی، مرگبار",
        "example": "The wound proved to be mortal despite the doctors' efforts.",
        "translation": "زخم با وجود تلاش پزشکان مرگبار بود."
      }
    ]
  },
  {
    "family": "notorious",
    "color": 4,
    "members": [
      "notorious"
    ],
    "words": [
      {
        "term": "notorious",
        "meaning": "بدنام",
        "example": "The hospital was notorious for its long waiting times.",
        "translation": "بیمارستان به دلیل زمان‌های انتظار طولانی‌اش بدنام بود."
      }
    ]
  },
  {
    "family": "numb",
    "color": 5,
    "members": [
      "numb",
      "numbed",
      "numbness"
    ],
    "words": [
      {
        "term": "numb",
        "meaning": "بی‌حس",
        "example": "The patient's fingers were numb due to poor circulation.",
        "translation": "انگشتان بیمار به دلیل گردش خون ضعیف بی‌حس بودند."
      },
      {
        "term": "numbed",
        "meaning": "بی‌حس‌شده",
        "example": "The area around the wound was numbed with a local anesthetic.",
        "translation": "ناحیه اطراف زخم با بی‌حسی موضعی بی‌حس شد."
      },
      {
        "term": "numbness",
        "meaning": "بی‌حسی",
        "example": "The numbness in the patient's legs was a sign of nerve damage.",
        "translation": "بی‌حسی در پاهای بیمار نشانه آسیب عصبی بود."
      }
    ]
  },
  {
    "family": "oppose",
    "color": 6,
    "members": [
      "opposition"
    ],
    "words": [
      {
        "term": "opposition",
        "meaning": "مخالفت",
        "example": "The proposed treatment faced opposition from some members of the medical team.",
        "translation": "درمان پیشنهادی با مخالفت برخی اعضای تیم پزشکی روبرو شد."
      }
    ]
  },
  {
    "family": "orient",
    "color": 7,
    "members": [
      "orientation",
      "orients"
    ],
    "words": [
      {
        "term": "orientation",
        "meaning": "جهت‌گیری",
        "example": "The orientation of the patient during the transfer must be carefully maintained.",
        "translation": "جهت‌گیری بیمار در طول انتقال باید با دقت حفظ شود."
      },
      {
        "term": "orients",
        "meaning": "جهت‌دهی می‌کند",
        "example": "The nurse orients the patient to the hospital environment upon admission.",
        "translation": "پرستار بیمار را پس از پذیرش با محیط بیمارستان جهت‌دهی می‌کند."
      }
    ]
  },
  {
    "family": "overcome",
    "color": 8,
    "members": [
      "overcome"
    ],
    "words": [
      {
        "term": "overcome",
        "meaning": "غلبه کردن",
        "example": "The patient managed to overcome the infection after weeks of treatment.",
        "translation": "بیمار موفق شد پس از هفته‌ها درمان بر عفونت غلبه کند."
      }
    ]
  },
  {
    "family": "overlook",
    "color": 1,
    "members": [
      "overlook"
    ],
    "words": [
      {
        "term": "overlook",
        "meaning": "نادیده گرفتن",
        "example": "The doctor must not overlook the subtle signs of the disease.",
        "translation": "پزشک نباید علائم ظریف بیماری را نادیده بگیرد."
      }
    ]
  },
  {
    "family": "permeable",
    "color": 2,
    "members": [
      "permeability",
      "permeable"
    ],
    "words": [
      {
        "term": "permeability",
        "meaning": "نفوذپذیری",
        "example": "The permeability of the cell membrane determines which substances can enter.",
        "translation": "نفوذپذیری غشای سلولی تعیین می‌کند کدام مواد می‌توانند وارد شوند."
      },
      {
        "term": "permeable",
        "meaning": "نفوذپذیر",
        "example": "The skin is permeable to certain chemicals, allowing them to be absorbed.",
        "translation": "پوست به برخی مواد شیمیایی نفوذپذیر است و به آن‌ها اجازه جذب می‌دهد."
      }
    ]
  },
  {
    "family": "permission",
    "color": 3,
    "members": [
      "permissibly",
      "permission",
      "permissive"
    ],
    "words": [
      {
        "term": "permissibly",
        "meaning": "به طور مجاز",
        "example": "The patient was permissibly discharged after meeting the criteria for home care.",
        "translation": "بیمار به طور مجاز پس از احراز معیارهای مراقبت در خانه ترخیص شد."
      },
      {
        "term": "permission",
        "meaning": "اجازه",
        "example": "The doctor obtained permission from the patient to share the medical records with the specialist.",
        "translation": "پزشک اجازه بیمار را برای به اشتراک گذاشتن سوابق پزشکی با متخصص گرفت."
      },
      {
        "term": "permissive",
        "meaning": "مجاز، سهل‌گیر",
        "example": "The permissive approach to visitation improved patient satisfaction but increased infection risk.",
        "translation": "رویکرد سهل‌گیر ملاقات رضایت بیمار را بهبود بخشید اما خطر عفونت را افزایش داد."
      }
    ]
  },
  {
    "family": "pierce",
    "color": 4,
    "members": [
      "pierce"
    ],
    "words": [
      {
        "term": "pierce",
        "meaning": "سوراخ کردن، نفوذ کردن",
        "example": "The needle pierced the skin to deliver the medication into the muscle.",
        "translation": "سوزن پوست را سوراخ کرد تا دارو را به عضله برساند."
      }
    ]
  },
  {
    "family": "precaution",
    "color": 5,
    "members": [
      "precaution"
    ],
    "words": [
      {
        "term": "precaution",
        "meaning": "پیش‌بینی، احتیاط",
        "example": "Universal precautions must be followed to prevent the spread of infection.",
        "translation": "اقدامات احتیاطی جهانی باید برای جلوگیری از گسترش عفونت دنبال شوند."
      }
    ]
  },
  {
    "family": "precise",
    "color": 6,
    "members": [
      "precision",
      "precision",
      "precision"
    ],
    "words": [
      {
        "term": "precision",
        "meaning": "دقت",
        "example": "The surgeon operated with great precision to remove the tumor.",
        "translation": "جراح با دقت زیادی عمل کرد تا تومور را بردارد."
      },
      {
        "term": "precision",
        "meaning": "دقت",
        "example": "The precision of the robotic surgery system allows for minimal tissue damage.",
        "translation": "دقت سیستم جراحی رباتیک حداقل آسیب بافتی را ممکن می‌کند."
      },
      {
        "term": "precision",
        "meaning": "دقت",
        "example": "The precision of the diagnostic test is crucial for accurate treatment planning.",
        "translation": "دقت آزمایش تشخیصی برای برنامه‌ریزی درمان دقیق حیاتی است."
      }
    ]
  },
  {
    "family": "predict",
    "color": 7,
    "members": [
      "predictability",
      "predictable",
      "predictive"
    ],
    "words": [
      {
        "term": "predictability",
        "meaning": "پیش‌بینی‌پذیری",
        "example": "The predictability of the disease's progression helps doctors plan treatment.",
        "translation": "پیش‌بینی‌پذیری پیشرفت بیماری به پزشکان در برنامه‌ریزی درمان کمک می‌کند."
      },
      {
        "term": "predictable",
        "meaning": "قابل پیش‌بینی",
        "example": "The patient's response to the medication was predictable based on his genetic profile.",
        "translation": "پاسخ بیمار به دارو بر اساس پروفایل ژنتیکی او قابل پیش‌بینی بود."
      },
      {
        "term": "predictive",
        "meaning": "پیش‌بین",
        "example": "The predictive value of the biomarker was confirmed in the clinical trial.",
        "translation": "ارزش پیش‌بین بیومارکر در کارآزمایی بالینی تأیید شد."
      }
    ]
  },
  {
    "family": "prescribe",
    "color": 8,
    "members": [
      "prescribe"
    ],
    "words": [
      {
        "term": "prescribe",
        "meaning": "تجویز کردن",
        "example": "The doctor prescribed antibiotics to treat the bacterial infection.",
        "translation": "پزشک آنتی‌بیوتیک را برای درمان عفونت باکتریایی تجویز کرد."
      }
    ]
  },
  {
    "family": "prescription",
    "color": 1,
    "members": [
      "prescription"
    ],
    "words": [
      {
        "term": "prescription",
        "meaning": "نسخه",
        "example": "The prescription can be filled at any pharmacy in the region.",
        "translation": "نسخه را می‌توان در هر داروخانه‌ای در منطقه تهیه کرد."
      }
    ]
  },
  {
    "family": "prominent",
    "color": 2,
    "members": [
      "prominence",
      "prominent"
    ],
    "words": [
      {
        "term": "prominence",
        "meaning": "برجستگی",
        "example": "The prominence of the tumor in the imaging scan required immediate biopsy.",
        "translation": "برجستگی تومور در اسکن تصویربرداری نیازمند بیوپسی فوری بود."
      },
      {
        "term": "prominent",
        "meaning": "برجسته، قابل توجه",
        "example": "The prominent symptoms of the disease include fever and fatigue.",
        "translation": "علائم برجسته بیماری شامل تب و خستگی است."
      }
    ]
  },
  {
    "family": "prophylactic",
    "color": 3,
    "members": [
      "prophylactic"
    ],
    "words": [
      {
        "term": "prophylactic",
        "meaning": "پیشگیرانه",
        "example": "Prophylactic antibiotics are administered before the surgery to prevent infection.",
        "translation": "آنتی‌بیوتیک‌های پیشگیرانه قبل از جراحی برای جلوگیری از عفونت تجویز می‌شوند."
      }
    ]
  },
  {
    "family": "propose",
    "color": 4,
    "members": [
      "propose"
    ],
    "words": [
      {
        "term": "propose",
        "meaning": "پیشنهاد دادن",
        "example": "The doctor proposed an alternative treatment plan with fewer side effects.",
        "translation": "پزشک برنامه درمانی جایگزینی با عوارض جانبی کمتر پیشنهاد داد."
      }
    ]
  },
  {
    "family": "protect",
    "color": 5,
    "members": [
      "protect"
    ],
    "words": [
      {
        "term": "protect",
        "meaning": "محافظت کردن",
        "example": "The immune system protects the body against harmful pathogens.",
        "translation": "سیستم ایمنی از بدن در برابر پاتوژن‌های مضر محافظت می‌کند."
      }
    ]
  },
  {
    "family": "put off",
    "color": 6,
    "members": [
      "put off"
    ],
    "words": [
      {
        "term": "put off",
        "meaning": "به تعویق انداختن",
        "example": "The patient decided to put off the surgery until after the holidays.",
        "translation": "بیمار تصمیم گرفت جراحی را تا بعد از تعطیلات به تعویق بیندازد."
      }
    ]
  },
  {
    "family": "put out",
    "color": 7,
    "members": [
      "put out"
    ],
    "words": [
      {
        "term": "put out",
        "meaning": "خاموش کردن",
        "example": "The fire was put out before it could spread to the adjacent building.",
        "translation": "آتش قبل از اینکه به ساختمان مجاور سرایت کند خاموش شد."
      }
    ]
  },
  {
    "family": "recede",
    "color": 8,
    "members": [
      "recede"
    ],
    "words": [
      {
        "term": "recede",
        "meaning": "عقب نشستن",
        "example": "The patient's fever receded after the administration of the antibiotic.",
        "translation": "تب بیمار پس از تجویز آنتی‌بیوتیک عقب نشست."
      }
    ]
  },
  {
    "family": "recession",
    "color": 1,
    "members": [
      "recession",
      "recessive"
    ],
    "words": [
      {
        "term": "recession",
        "meaning": "رکود",
        "example": "The economic recession led to budget cuts in the healthcare sector.",
        "translation": "رکود اقتصادی به کاهش بودجه در بخش بهداشت منجر شد."
      },
      {
        "term": "recessive",
        "meaning": "مغلوب (ژنتیک)",
        "example": "The disease is caused by a recessive gene that must be inherited from both parents.",
        "translation": "بیماری توسط یک ژن مغلوب ایجاد می‌شود که باید از هر دو والد به ارث برسد."
      }
    ]
  },
  {
    "family": "recuperate",
    "color": 2,
    "members": [
      "recuperate"
    ],
    "words": [
      {
        "term": "recuperate",
        "meaning": "بهبود یافتن",
        "example": "The patient was given a private room to recuperate after the surgery.",
        "translation": "بیمار یک اتاق خصوصی برای بهبودی پس از جراحی داده شد."
      }
    ]
  },
  {
    "family": "relapse",
    "color": 3,
    "members": [
      "relapse"
    ],
    "words": [
      {
        "term": "relapse",
        "meaning": "عود کردن",
        "example": "The patient relapsed after a period of remission and required further treatment.",
        "translation": "بیمار پس از دوره فروکش عود کرد و نیازمند درمان بیشتری بود."
      }
    ]
  },
  {
    "family": "remark",
    "color": 4,
    "members": [
      "remark",
      "remarkable",
      "remarkably"
    ],
    "words": [
      {
        "term": "remark",
        "meaning": "اظهار، ملاحظه",
        "example": "The doctor's remark about the test results prompted further investigation.",
        "translation": "اظهار پزشک درباره نتایج آزمایش بررسی بیشتری را برانگیخت."
      },
      {
        "term": "remarkable",
        "meaning": "قابل توجه",
        "example": "The patient showed remarkable improvement after just one week of treatment.",
        "translation": "بیمار پس از تنها یک هفته درمان بهبود قابل توجهی نشان داد."
      },
      {
        "term": "remarkably",
        "meaning": "به طور قابل توجهی",
        "example": "The surgery was remarkably successful despite the high risks.",
        "translation": "جراحی به طور قابل توجهی موفق بود با وجود خطرات بالا."
      }
    ]
  },
  {
    "family": "removal",
    "color": 5,
    "members": [
      "removal",
      "removed"
    ],
    "words": [
      {
        "term": "removal",
        "meaning": "برداشتن",
        "example": "The removal of the tumor required a complex surgical procedure.",
        "translation": "برداشتن تومور نیازمند عمل جراحی پیچیده‌ای بود."
      },
      {
        "term": "removed",
        "meaning": "برداشته‌شده",
        "example": "The removed tissue was sent to the laboratory for analysis.",
        "translation": "بافت برداشته‌شده برای تحلیل به آزمایشگاه فرستاده شد."
      }
    ]
  },
  {
    "family": "reputation",
    "color": 6,
    "members": [
      "reputable",
      "reputation"
    ],
    "words": [
      {
        "term": "reputable",
        "meaning": "معتبر",
        "example": "The patient sought treatment at a reputable hospital known for its specialized care.",
        "translation": "بیمار در بیمارستان معتبری که به دلیل مراقبت‌های تخصصی‌اش شناخته شده بود درمان جستجو کرد."
      },
      {
        "term": "reputation",
        "meaning": "شهرت",
        "example": "The hospital's reputation for excellence attracted patients from across the country.",
        "translation": "شهرت بیمارستان به برتری بیماران را از سراسر کشور جذب کرد."
      }
    ]
  },
  {
    "family": "reserve",
    "color": 7,
    "members": [
      "reservation",
      "reserve"
    ],
    "words": [
      {
        "term": "reservation",
        "meaning": "رزرو",
        "example": "The reservation of the operating room must be made well in advance.",
        "translation": "رزرو اتاق عمل باید مدت‌ها قبل انجام شود."
      },
      {
        "term": "reserve",
        "meaning": "ذخیره",
        "example": "The body's reserve of essential nutrients can be depleted during prolonged illness.",
        "translation": "ذخیره مواد مغذی ضروری بدن می‌تواند در طول بیماری طولانی تخلیه شود."
      }
    ]
  },
  {
    "family": "resist to",
    "color": 8,
    "members": [
      "resistance to",
      "resistant to"
    ],
    "words": [
      {
        "term": "resistance to",
        "meaning": "مقاومت به",
        "example": "The bacteria developed resistance to multiple antibiotics.",
        "translation": "باکتری به چندین آنتی‌بیوتیک مقاومت پیدا کرد."
      },
      {
        "term": "resistant to",
        "meaning": "مقاوم به",
        "example": "The new strain is resistant to all available treatments.",
        "translation": "سویه جدید به همه درمان‌های موجود مقاوم است."
      }
    ]
  },
  {
    "family": "revenge",
    "color": 1,
    "members": [
      "revenge"
    ],
    "words": [
      {
        "term": "revenge",
        "meaning": "انتقام",
        "example": "The patient's anger and desire for revenge consumed him after the misdiagnosis.",
        "translation": "خشم و میل به انتقام بیمار پس از تشخیص اشتباه او را فرا گرفت."
      }
    ]
  },
  {
    "family": "revive",
    "color": 2,
    "members": [
      "revival",
      "revive"
    ],
    "words": [
      {
        "term": "revival",
        "meaning": "احیا",
        "example": "The revival of the patient after cardiac arrest was achieved through CPR.",
        "translation": "احیای بیمار پس از ایست قلبی از طریق CPR انجام شد."
      },
      {
        "term": "revive",
        "meaning": "احیا کردن",
        "example": "The medical team managed to revive the patient after 10 minutes without a heartbeat.",
        "translation": "تیم پزشکی موفق شد بیمار را پس از ۱۰ دقیقه بدون ضربان قلب احیا کند."
      }
    ]
  },
  {
    "family": "reward",
    "color": 3,
    "members": [
      "reward"
    ],
    "words": [
      {
        "term": "reward",
        "meaning": "پاداش",
        "example": "The reward for the medical staff's dedication was the recovery of all patients.",
        "translation": "پاداش فداکاری کارکنان پزشکی بهبودی همه بیماران بود."
      }
    ]
  },
  {
    "family": "rupture",
    "color": 4,
    "members": [
      "rupture"
    ],
    "words": [
      {
        "term": "rupture",
        "meaning": "پارگی",
        "example": "The rupture of the appendix caused severe abdominal pain and infection.",
        "translation": "پارگی آپاندیس درد شدید شکمی و عفونت ایجاد کرد."
      }
    ]
  },
  {
    "family": "scarcity",
    "color": 5,
    "members": [
      "scarcity"
    ],
    "words": [
      {
        "term": "scarcity",
        "meaning": "کمبود",
        "example": "The scarcity of donor organs remains a major challenge in transplantation.",
        "translation": "کمبود اعضای اهدایی یک چالش عمده در پیوند اعضا باقی مانده است."
      }
    ]
  },
  {
    "family": "simulate",
    "color": 6,
    "members": [
      "simulated",
      "simulation"
    ],
    "words": [
      {
        "term": "simulated",
        "meaning": "شبیه‌سازی‌شده",
        "example": "The simulated environment allowed the surgeons to practice the complex procedure.",
        "translation": "محیط شبیه‌سازی‌شده به جراحان اجازه داد عمل پیچیده را تمرین کنند."
      },
      {
        "term": "simulation",
        "meaning": "شبیه‌سازی",
        "example": "The medical students used simulation to practice emergency procedures.",
        "translation": "دانشجویان پزشکی از شبیه‌سازی برای تمرین رویه‌های اورژانسی استفاده کردند."
      }
    ]
  },
  {
    "family": "sluggish",
    "color": 7,
    "members": [
      "sluggish"
    ],
    "words": [
      {
        "term": "sluggish",
        "meaning": "کند، بی‌حال",
        "example": "The patient felt sluggish and fatigued due to the medication.",
        "translation": "بیمار به دلیل دارو احساس کندی و خستگی می‌کرد."
      }
    ]
  },
  {
    "family": "soar",
    "color": 8,
    "members": [
      "soar"
    ],
    "words": [
      {
        "term": "soar",
        "meaning": "افزایش یافتن",
        "example": "The patient's blood pressure soared after the administration of the medication.",
        "translation": "فشار خون بیمار پس از تجویز دارو به شدت افزایش یافت."
      }
    ]
  },
  {
    "family": "soothe",
    "color": 1,
    "members": [
      "soothe"
    ],
    "words": [
      {
        "term": "soothe",
        "meaning": "آرام کردن",
        "example": "The nurse used a cold compress to soothe the patient's skin irritation.",
        "translation": "پرستار از کمپرس سرد برای آرام کردن تحریک پوستی بیمار استفاده کرد."
      }
    ]
  },
  {
    "family": "sound",
    "color": 2,
    "members": [
      "sound"
    ],
    "words": [
      {
        "term": "sound",
        "meaning": "سالم، بی‌نقص",
        "example": "The doctor listened to the patient's sound heart and clear lungs.",
        "translation": "پزشک به قلب سالم و ریه‌های پاک بیمار گوش داد."
      }
    ]
  },
  {
    "family": "spontaneous",
    "color": 3,
    "members": [
      "spontaneous"
    ],
    "words": [
      {
        "term": "spontaneous",
        "meaning": "خودبه‌خودی",
        "example": "The spontaneous healing of the fracture occurred without surgical intervention.",
        "translation": "بهبود خودبه‌خودی شکستگی بدون مداخله جراحی رخ داد."
      }
    ]
  },
  {
    "family": "sprain",
    "color": 4,
    "members": [
      "sprain"
    ],
    "words": [
      {
        "term": "sprain",
        "meaning": "پیچ‌خوردگی",
        "example": "The ankle sprain required immobilization and physical therapy for recovery.",
        "translation": "پیچ‌خوردگی مچ پا برای بهبودی نیازمند بی‌حرکتی و فیزیوتراپی بود."
      }
    ]
  },
  {
    "family": "stamina",
    "color": 5,
    "members": [
      "stamina"
    ],
    "words": [
      {
        "term": "stamina",
        "meaning": "استقامت",
        "example": "The patient's stamina gradually returned after weeks of rehabilitation.",
        "translation": "استقامت بیمار به تدریج پس از هفته‌ها توان‌بخشی بازگشت."
      }
    ]
  },
  {
    "family": "subject",
    "color": 6,
    "members": [
      "subject",
      "subjective"
    ],
    "words": [
      {
        "term": "subject",
        "meaning": "تحت تأثیر قرار دادن",
        "example": "The patient was subjected to a series of tests to determine the cause of the symptoms.",
        "translation": "بیمار تحت یک سری آزمایش‌ها برای تعیین علت علائم قرار گرفت."
      },
      {
        "term": "subjective",
        "meaning": "ذهنی",
        "example": "Pain is a subjective experience that varies from person to person.",
        "translation": "درد یک تجربه ذهنی است که از فردی به فرد دیگر متفاوت است."
      }
    ]
  },
  {
    "family": "sufficient",
    "color": 7,
    "members": [
      "sufficiency"
    ],
    "words": [
      {
        "term": "sufficiency",
        "meaning": "کفایت",
        "example": "The sufficiency of the patient's nutritional intake was monitored during the hospital stay.",
        "translation": "کفایت دریافت تغذیه‌ای بیمار در طول بستری پایش شد."
      }
    ]
  },
  {
    "family": "supplement",
    "color": 8,
    "members": [
      "supplementation",
      "supplements"
    ],
    "words": [
      {
        "term": "supplementation",
        "meaning": "مکمل‌سازی",
        "example": "Vitamin D supplementation is recommended for patients with limited sun exposure.",
        "translation": "مکمل‌سازی ویتامین D برای بیماران با مواجهه محدود با نور خورشید توصیه می‌شود."
      },
      {
        "term": "supplements",
        "meaning": "مکمل‌ها",
        "example": "The patient was advised to take iron supplements to treat the anemia.",
        "translation": "به بیمار توصیه شد مکمل‌های آهن برای درمان کم‌خونی مصرف کند."
      }
    ]
  },
  {
    "family": "support",
    "color": 1,
    "members": [
      "supporting",
      "supportive"
    ],
    "words": [
      {
        "term": "supporting",
        "meaning": "حمایت‌کننده",
        "example": "The supporting staff ensured the patient's comfort during the long recovery.",
        "translation": "کارکنان حمایت‌کننده راحتی بیمار را در طول بهبودی طولانی تضمین کردند."
      },
      {
        "term": "supportive",
        "meaning": "حمایتگر",
        "example": "The supportive family members stayed by the patient's side throughout the treatment.",
        "translation": "اعضای خانواده حمایتگر در طول درمان در کنار بیمار ماندند."
      }
    ]
  },
  {
    "family": "surround",
    "color": 2,
    "members": [
      "surround"
    ],
    "words": [
      {
        "term": "surround",
        "meaning": "احاطه کردن",
        "example": "The hospital is surrounded by a peaceful garden that helps patients relax.",
        "translation": "بیمارستان توسط باغی آرام احاطه شده که به بیماران کمک می‌کند آرامش یابند."
      }
    ]
  },
  {
    "family": "tentative",
    "color": 3,
    "members": [
      "tentative"
    ],
    "words": [
      {
        "term": "tentative",
        "meaning": "آزمایشی، غیرقطعی",
        "example": "The tentative diagnosis was confirmed only after the biopsy results were available.",
        "translation": "تشخیص آزمایشی فقط پس از در دسترس بودن نتایج بیوپسی تأیید شد."
      }
    ]
  },
  {
    "family": "twist",
    "color": 4,
    "members": [
      "twist"
    ],
    "words": [
      {
        "term": "twist",
        "meaning": "پیچش",
        "example": "The twist in the patient's ankle caused severe pain and swelling.",
        "translation": "پیچش مچ پای بیمار درد شدید و تورم ایجاد کرد."
      }
    ]
  },
  {
    "family": "unique",
    "color": 5,
    "members": [
      "unique"
    ],
    "words": [
      {
        "term": "unique",
        "meaning": "منحصربه‌فرد",
        "example": "Each patient's immune response is unique, making personalized treatment necessary.",
        "translation": "پاسخ ایمنی هر بیمار منحصربه‌فرد است و درمان شخصی‌سازی‌شده را ضروری می‌کند."
      }
    ]
  },
  {
    "family": "vanish",
    "color": 6,
    "members": [
      "vanish"
    ],
    "words": [
      {
        "term": "vanish",
        "meaning": "ناپدید شدن",
        "example": "The patient's symptoms vanished after the treatment was completed.",
        "translation": "علائم بیمار پس از تکمیل درمان ناپدید شد."
      }
    ]
  },
  {
    "family": "worsen",
    "color": 7,
    "members": [
      "worsen"
    ],
    "words": [
      {
        "term": "worsen",
        "meaning": "بدتر شدن",
        "example": "The patient's condition worsened despite the administration of medication.",
        "translation": "وضعیت بیمار با وجود تجویز دارو بدتر شد."
      }
    ]
  },
  {
    "family": "yield",
    "color": 8,
    "members": [
      "yield"
    ],
    "words": [
      {
        "term": "yield",
        "meaning": "نتیجه دادن، تولید کردن",
        "example": "The experiment yielded valuable data about the drug's effectiveness.",
        "translation": "آزمایش داده‌های ارزشمندی درباره اثربخشی دارو نتیجه داد."
      }
    ]
  },
  {
    "family": "contagious",
    "color": 1,
    "members": [
      "contagious"
    ],
    "words": [
      {
        "term": "contagious",
        "meaning": "مسری",
        "example": "The disease is highly contagious and spreads quickly in crowded environments.",
        "translation": "بیماری به شدت مسری است و به سرعت در محیط‌های شلوغ گسترش می‌یابد."
      }
    ]
  },
  {
    "family": "infirm",
    "color": 2,
    "members": [
      "infirm"
    ],
    "words": [
      {
        "term": "infirm",
        "meaning": "ناتوان، ضعیف",
        "example": "The infirm patient required assistance with all daily activities.",
        "translation": "بیمار ناتوان در همه فعالیت‌های روزانه نیازمند کمک بود."
      }
    ]
  },
  {
    "family": "suffocate",
    "color": 3,
    "members": [
      "suffocate"
    ],
    "words": [
      {
        "term": "suffocate",
        "meaning": "خفه شدن",
        "example": "The patient began to suffocate when the oxygen supply was interrupted.",
        "translation": "بیمار هنگام قطع اکسیژن شروع به خفه شدن کرد."
      }
    ]
  },
  {
    "family": "antecedent",
    "color": 4,
    "members": [
      "antecedent"
    ],
    "words": [
      {
        "term": "antecedent",
        "meaning": "پیشینه، عامل پیشین",
        "example": "The antecedent factors of the disease include genetic predisposition and environmental exposure.",
        "translation": "عوامل پیشین بیماری شامل استعداد ژنتیکی و مواجهه محیطی است."
      }
    ]
  },
  {
    "family": "burden",
    "color": 5,
    "members": [
      "burden"
    ],
    "words": [
      {
        "term": "burden",
        "meaning": "بار",
        "example": "The burden of care falls heavily on the patient's family members.",
        "translation": "بار مراقبت به شدت بر دوش اعضای خانواده بیمار است."
      }
    ]
  },
  {
    "family": "complex",
    "color": 6,
    "members": [
      "complex",
      "complexities"
    ],
    "words": [
      {
        "term": "complex",
        "meaning": "پیچیده",
        "example": "The patient has a complex medical history that requires careful assessment.",
        "translation": "بیمار سابقه پزشکی پیچیده‌ای دارد که نیازمند ارزیابی دقیق است."
      },
      {
        "term": "complexities",
        "meaning": "پیچیدگی‌ها",
        "example": "The complexities of the immune system make it difficult to predict the response to the treatment.",
        "translation": "پیچیدگی‌های سیستم ایمنی پیش‌بینی پاسخ به درمان را دشوار می‌کند."
      }
    ]
  },
  {
    "family": "congestion",
    "color": 7,
    "members": [
      "congestion",
      "congest"
    ],
    "words": [
      {
        "term": "congestion",
        "meaning": "احتقان، گرفتگی",
        "example": "The congestion in the patient's lungs made breathing difficult.",
        "translation": "احتقان در ریه‌های بیمار تنفس را دشوار کرد."
      },
      {
        "term": "congest",
        "meaning": "دچار احتقان کردن",
        "example": "The common cold can congest the nasal passages and sinuses.",
        "translation": "سرماخوردگی معمولی می‌تواند مجاری بینی و سینوس‌ها را دچار احتقان کند."
      }
    ]
  },
  {
    "family": "consensus",
    "color": 8,
    "members": [
      "consensus"
    ],
    "words": [
      {
        "term": "consensus",
        "meaning": "اجماع",
        "example": "The medical consensus is that early intervention improves outcomes.",
        "translation": "اجماع پزشکی این است که مداخله زودهنگام پیامدها را بهبود می‌بخشد."
      }
    ]
  },
  {
    "family": "deception",
    "color": 1,
    "members": [
      "deception",
      "deceptively"
    ],
    "words": [
      {
        "term": "deception",
        "meaning": "فریب",
        "example": "The patient's deception about his symptoms delayed the correct diagnosis.",
        "translation": "فریب بیمار درباره علائمش تشخیص صحیح را به تأخیر انداخت."
      },
      {
        "term": "deceptively",
        "meaning": "به طور فریبنده",
        "example": "The disease can present deceptively with mild symptoms that worsen rapidly.",
        "translation": "بیماری می‌تواند به طور فریبنده با علائم خفیفی ظاهر شود که به سرعت بدتر می‌شوند."
      }
    ]
  },
  {
    "family": "defend",
    "color": 2,
    "members": [
      "defense",
      "defensiveness"
    ],
    "words": [
      {
        "term": "defense",
        "meaning": "دفاع",
        "example": "The body's immune defense against the virus takes several days to fully activate.",
        "translation": "دفاع ایمنی بدن در برابر ویروس چند روز طول می‌کشد تا به طور کامل فعال شود."
      },
      {
        "term": "defensiveness",
        "meaning": "تدافعی بودن",
        "example": "The patient's defensiveness about his lifestyle choices made counseling difficult.",
        "translation": "تدافعی بودن بیمار درباره انتخاب‌های سبک زندگی‌اش مشاوره را دشوار کرد."
      }
    ]
  },
  {
    "family": "depreciate",
    "color": 3,
    "members": [
      "depreciate",
      "depreciation"
    ],
    "words": [
      {
        "term": "depreciate",
        "meaning": "کاهش ارزش دادن",
        "example": "The depreciating value of the medical equipment prompted the hospital to invest in new technology.",
        "translation": "کاهش ارزش تجهیزات پزشکی بیمارستان را به سرمایه‌گذاری در فناوری جدید واداشت."
      },
      {
        "term": "depreciation",
        "meaning": "کاهش ارزش",
        "example": "The depreciation of the old diagnostic machine was reflected in its reduced accuracy.",
        "translation": "کاهش ارزش دستگاه تشخیصی قدیمی در دقت کاهش‌یافته آن منعکس شد."
      }
    ]
  },
  {
    "family": "distress",
    "color": 4,
    "members": [
      "distress"
    ],
    "words": [
      {
        "term": "distress",
        "meaning": "پریشانی، ناراحتی",
        "example": "The patient showed signs of respiratory distress and required immediate oxygen therapy.",
        "translation": "بیمار علائم پریشانی تنفسی نشان داد و نیازمند اکسیژن‌درمانی فوری بود."
      }
    ]
  },
  {
    "family": "establish",
    "color": 5,
    "members": [
      "established",
      "establishment"
    ],
    "words": [
      {
        "term": "established",
        "meaning": "برقرار‌شده",
        "example": "The established protocol for infection control has been effective for years.",
        "translation": "پروتکل برقرارشده برای کنترل عفونت سال‌ها مؤثر بوده است."
      },
      {
        "term": "establishment",
        "meaning": "استقرار، ایجاد",
        "example": "The establishment of the new clinic provided much-needed services to the community.",
        "translation": "استقرار کلینیک جدید خدمات بسیار موردنیازی به جامعه ارائه داد."
      }
    ]
  },
  {
    "family": "fracture",
    "color": 6,
    "members": [
      "fracture"
    ],
    "words": [
      {
        "term": "fracture",
        "meaning": "شکستگی",
        "example": "The fracture in the patient's hip required surgical repair.",
        "translation": "شکستگی لگن بیمار نیازمند ترمیم جراحی بود."
      }
    ]
  },
  {
    "family": "get rid of",
    "color": 7,
    "members": [
      "get rid of"
    ],
    "words": [
      {
        "term": "get rid of",
        "meaning": "خلاص شدن از",
        "example": "The patient took antibiotics to get rid of the bacterial infection.",
        "translation": "بیمار آنتی‌بیوتیک مصرف کرد تا از عفونت باکتریایی خلاص شود."
      }
    ]
  },
  {
    "family": "give rise to",
    "color": 8,
    "members": [
      "give rise to"
    ],
    "words": [
      {
        "term": "give rise to",
        "meaning": "ایجاد کردن",
        "example": "The mutation gave rise to a new strain of the virus.",
        "translation": "جهش ایجاد شده به سویه جدیدی از ویروس منجر شد."
      }
    ]
  },
  {
    "family": "hallucinate",
    "color": 1,
    "members": [
      "hallucination"
    ],
    "words": [
      {
        "term": "hallucination",
        "meaning": "توهم",
        "example": "The patient experienced visual hallucinations as a side effect of the medication.",
        "translation": "بیمار توهمات بینایی به عنوان عارضه جانبی دارو را تجربه کرد."
      }
    ]
  },
  {
    "family": "incorporate",
    "color": 2,
    "members": [
      "incorporate"
    ],
    "words": [
      {
        "term": "incorporate",
        "meaning": "وارد کردن، گنجاندن",
        "example": "The new treatment plan incorporates both medication and physical therapy.",
        "translation": "برنامه درمانی جدید هم دارو و هم فیزیوتراپی را در بر می‌گیرد."
      }
    ]
  },
  {
    "family": "indicate",
    "color": 3,
    "members": [
      "indicate",
      "indications",
      "indicative"
    ],
    "words": [
      {
        "term": "indicate",
        "meaning": "نشان دادن",
        "example": "The test results indicate that the patient has elevated liver enzymes.",
        "translation": "نتایج آزمایش نشان می‌دهند که بیمار آنزیم‌های کبدی بالایی دارد."
      },
      {
        "term": "indications",
        "meaning": "نشانه‌ها",
        "example": "The indications for this surgery include severe joint pain and limited mobility.",
        "translation": "نشانه‌های این جراحی شامل درد شدید مفصل و محدودیت حرکت است."
      },
      {
        "term": "indicative",
        "meaning": "نشان‌دهنده",
        "example": "The presence of the antibody is indicative of past infection.",
        "translation": "وجود آنتی‌بادی نشان‌دهنده عفونت قبلی است."
      }
    ]
  },
  {
    "family": "innovate",
    "color": 4,
    "members": [
      "innovation",
      "innovations",
      "innovators"
    ],
    "words": [
      {
        "term": "innovation",
        "meaning": "نوآوری",
        "example": "The innovation in surgical techniques has reduced recovery times significantly.",
        "translation": "نوآوری در تکنیک‌های جراحی زمان بهبودی را به طور قابل‌توجهی کاهش داده است."
      },
      {
        "term": "innovations",
        "meaning": "نوآوری‌ها",
        "example": "The hospital has adopted several innovations to improve patient care.",
        "translation": "بیمارستان چندین نوآوری برای بهبود مراقبت از بیماران اتخاذ کرده است."
      },
      {
        "term": "innovators",
        "meaning": "نوآوران",
        "example": "The innovators behind the new device received an award for their contribution to medicine.",
        "translation": "نوآوران پشت دستگاه جدید جایزه‌ای برای مشارکت خود در پزشکی دریافت کردند."
      }
    ]
  },
  {
    "family": "inverse",
    "color": 5,
    "members": [
      "inverse"
    ],
    "words": [
      {
        "term": "inverse",
        "meaning": "معکوس",
        "example": "There is an inverse relationship between exercise frequency and the risk of heart disease.",
        "translation": "رابطه معکوس بین فراوانی ورزش و خطر بیماری قلبی وجود دارد."
      }
    ]
  },
  {
    "family": "momentary",
    "color": 6,
    "members": [
      "momentary"
    ],
    "words": [
      {
        "term": "momentary",
        "meaning": "لحظه‌ای",
        "example": "The patient experienced momentary dizziness when standing up quickly.",
        "translation": "بیمار هنگام بلند شدن سریع سرگیجه لحظه‌ای را تجربه کرد."
      }
    ]
  },
  {
    "family": "optimist",
    "color": 7,
    "members": [
      "optimist"
    ],
    "words": [
      {
        "term": "optimist",
        "meaning": "خوش‌بین",
        "example": "Despite the serious diagnosis, the patient remained an optimist.",
        "translation": "با وجود تشخیص جدی، بیمار خوش‌بین باقی ماند."
      }
    ]
  },
  {
    "family": "permanent",
    "color": 8,
    "members": [
      "permanent",
      "permanently"
    ],
    "words": [
      {
        "term": "permanent",
        "meaning": "دائمی",
        "example": "The damage to the patient's hearing was permanent and irreversible.",
        "translation": "آسیب به شنوایی بیمار دائمی و برگشت‌ناپذیر بود."
      },
      {
        "term": "permanently",
        "meaning": "به طور دائمی",
        "example": "The patient was permanently disabled after the accident.",
        "translation": "بیمار پس از حادثه به طور دائمی ناتوان شد."
      }
    ]
  },
  {
    "family": "precious",
    "color": 1,
    "members": [
      "precious"
    ],
    "words": [
      {
        "term": "precious",
        "meaning": "ارزشمند",
        "example": "The first minutes after a stroke are precious and require immediate medical attention.",
        "translation": "دقایق اول پس از سکته ارزشمند هستند و نیازمند توجه فوری پزشکی می‌باشند."
      }
    ]
  },
  {
    "family": "prejudice",
    "color": 2,
    "members": [
      "prejudice"
    ],
    "words": [
      {
        "term": "prejudice",
        "meaning": "تعصب",
        "example": "The doctor's prejudice against alternative medicine affected his attitude toward the patient.",
        "translation": "تعصب پزشک علیه طب جایگزین بر نگرش او نسبت به بیمار تأثیر گذاشت."
      }
    ]
  },
  {
    "family": "propagate",
    "color": 3,
    "members": [
      "propagate"
    ],
    "words": [
      {
        "term": "propagate",
        "meaning": "تکثیر کردن، انتشار دادن",
        "example": "The virus propagates rapidly in the respiratory tract.",
        "translation": "ویروس به سرعت در دستگاه تنفسی تکثیر می‌شود."
      }
    ]
  },
  {
    "family": "prosper",
    "color": 4,
    "members": [
      "prosperity",
      "prosperous"
    ],
    "words": [
      {
        "term": "prosperity",
        "meaning": "رونق",
        "example": "The prosperity of the community depends on access to quality healthcare.",
        "translation": "رونق جامعه به دسترسی به مراقبت‌های بهداشتی با کیفیت بستگی دارد."
      },
      {
        "term": "prosperous",
        "meaning": "مرفه",
        "example": "The prosperous region has well-funded hospitals and medical facilities.",
        "translation": "منطقه مرفه بیمارستان‌ها و تأسیسات پزشکی با بودجه خوب دارد."
      }
    ]
  },
  {
    "family": "recreate",
    "color": 5,
    "members": [
      "recreation",
      "recreate"
    ],
    "words": [
      {
        "term": "recreation",
        "meaning": "تفریح",
        "example": "The hospital provides recreation activities to improve patients' mental well-being.",
        "translation": "بیمارستان فعالیت‌های تفریحی برای بهبود سلامت روان بیماران فراهم می‌کند."
      },
      {
        "term": "recreate",
        "meaning": "بازسازی کردن",
        "example": "The researchers attempted to recreate the conditions that caused the outbreak.",
        "translation": "محققان تلاش کردند شرایطی که شیوع را ایجاد کرد بازسازی کنند."
      }
    ]
  },
  {
    "family": "recruit",
    "color": 6,
    "members": [
      "recruit"
    ],
    "words": [
      {
        "term": "recruit",
        "meaning": "جذب کردن",
        "example": "The hospital is recruiting qualified nurses to address the staff shortage.",
        "translation": "بیمارستان در حال جذب پرستاران واجد شرایط برای رفع کمبود کارکنان است."
      }
    ]
  },
  {
    "family": "reimburse",
    "color": 7,
    "members": [
      "reimbursement",
      "reimburses"
    ],
    "words": [
      {
        "term": "reimbursement",
        "meaning": "بازپرداخت",
        "example": "The patient applied for reimbursement of the medical expenses from the insurance company.",
        "translation": "بیمار برای بازپرداخت هزینه‌های پزشکی از شرکت بیمه درخواست داد."
      },
      {
        "term": "reimburses",
        "meaning": "بازپرداخت می‌کند",
        "example": "The insurance company reimburses the patient for covered medical services.",
        "translation": "شرکت بیمه هزینه خدمات پزشکی تحت پوشش را به بیمار بازپرداخت می‌کند."
      }
    ]
  },
  {
    "family": "relinquish",
    "color": 8,
    "members": [
      "relinquish"
    ],
    "words": [
      {
        "term": "relinquish",
        "meaning": "واگذار کردن، رها کردن",
        "example": "The patient had to relinquish his driving license after the seizure.",
        "translation": "بیمار مجبور شد پس از تشنج گواهینامه رانندگی خود را واگذار کند."
      }
    ]
  },
  {
    "family": "repudiate",
    "color": 1,
    "members": [
      "repudiate"
    ],
    "words": [
      {
        "term": "repudiate",
        "meaning": "رد کردن، انکار کردن",
        "example": "The hospital administration repudiated the allegations of negligence.",
        "translation": "مدیریت بیمارستان اتهامات سهل‌انگاری را رد کرد."
      }
    ]
  },
  {
    "family": "revolve",
    "color": 2,
    "members": [
      "revolve"
    ],
    "words": [
      {
        "term": "revolve",
        "meaning": "چرخیدن",
        "example": "The treatment revolves around maintaining the patient's quality of life.",
        "translation": "درمان حول حفظ کیفیت زندگی بیمار می‌چرخد."
      }
    ]
  },
  {
    "family": "suspect",
    "color": 3,
    "members": [
      "suspect"
    ],
    "words": [
      {
        "term": "suspect",
        "meaning": "مشکوک بودن",
        "example": "The doctors suspect that the infection is caused by a drug-resistant bacterium.",
        "translation": "پزشکان مشکوک هستند که عفونت توسط باکتری مقاوم به دارو ایجاد شده است."
      }
    ]
  },
  {
    "family": "transfer",
    "color": 4,
    "members": [
      "transfer"
    ],
    "words": [
      {
        "term": "transfer",
        "meaning": "انتقال",
        "example": "The patient was transferred to the intensive care unit for closer monitoring.",
        "translation": "بیمار برای پایش دقیق‌تر به بخش مراقبت‌های ویژه منتقل شد."
      }
    ]
  },
  {
    "family": "utility",
    "color": 5,
    "members": [
      "utilization",
      "utilize"
    ],
    "words": [
      {
        "term": "utilization",
        "meaning": "استفاده",
        "example": "The utilization of the new diagnostic tool has improved early detection rates.",
        "translation": "استفاده از ابزار تشخیصی جدید نرخ تشخیص زودهنگام را بهبود بخشیده است."
      },
      {
        "term": "utilize",
        "meaning": "استفاده کردن",
        "example": "The hospital utilizes advanced imaging technology to diagnose complex conditions.",
        "translation": "بیمارستان از فناوری تصویربرداری پیشرفته برای تشخیص بیماری‌های پیچیده استفاده می‌کند."
      }
    ]
  },
  {
    "family": "ventilate",
    "color": 6,
    "members": [
      "ventilate"
    ],
    "words": [
      {
        "term": "ventilate",
        "meaning": "تهویه کردن",
        "example": "The patient was intubated and ventilated mechanically after the surgery.",
        "translation": "بیمار پس از جراحی لوله‌گذاری و به طور مکانیکی تهویه شد."
      }
    ]
  },
  {
    "family": "vulnerable to",
    "color": 7,
    "members": [
      "vulnerable to"
    ],
    "words": [
      {
        "term": "vulnerable to",
        "meaning": "آسیب‌پذیر به",
        "example": "The immunocompromised patient is vulnerable to opportunistic infections.",
        "translation": "بیمار دارای نقص ایمنی به عفونت‌های فرصت‌طلب آسیب‌پذیر است."
      }
    ]
  },
  {
    "family": "abate",
    "color": 8,
    "members": [
      "abate"
    ],
    "words": [
      {
        "term": "abate",
        "meaning": "کاهش یافتن، فروکش کردن",
        "example": "The patient's fever abated after the administration of the antibiotic.",
        "translation": "تب بیمار پس از تجویز آنتی‌بیوتیک فروکش کرد."
      }
    ]
  },
  {
    "family": "abolish",
    "color": 1,
    "members": [
      "abolish"
    ],
    "words": [
      {
        "term": "abolish",
        "meaning": "لغو کردن، از بین بردن",
        "example": "The new policy aims to abolish the practice of charging for emergency care.",
        "translation": "سیاست جدید هدفش لغو رویه دریافت هزینه برای مراقبت‌های اورژانسی است."
      }
    ]
  },
  {
    "family": "abort",
    "color": 2,
    "members": [
      "abort"
    ],
    "words": [
      {
        "term": "abort",
        "meaning": "سقط کردن، متوقف کردن",
        "example": "The mission was aborted due to the sudden deterioration of the patient's condition.",
        "translation": "مأموریت به دلیل وخامت ناگهانی وضعیت بیمار متوقف شد."
      }
    ]
  },
  {
    "family": "abstain from",
    "color": 3,
    "members": [
      "abstain from"
    ],
    "words": [
      {
        "term": "abstain from",
        "meaning": "خودداری کردن از",
        "example": "The patient should abstain from alcohol while taking this medication.",
        "translation": "بیمار باید در حین مصرف این دارو از الکل خودداری کند."
      }
    ]
  },
  {
    "family": "access",
    "color": 4,
    "members": [
      "accessibility"
    ],
    "words": [
      {
        "term": "accessibility",
        "meaning": "دسترسی‌پذیری",
        "example": "The accessibility of healthcare services in rural areas remains a challenge.",
        "translation": "دسترسی‌پذیری خدمات بهداشتی در مناطق روستایی یک چالش باقی مانده است."
      }
    ]
  },
  {
    "family": "accuracy",
    "color": 5,
    "members": [
      "accuracy"
    ],
    "words": [
      {
        "term": "accuracy",
        "meaning": "دقت",
        "example": "The accuracy of the diagnostic test is crucial for determining the appropriate treatment.",
        "translation": "دقت آزمایش تشخیصی برای تعیین درمان مناسب حیاتی است."
      }
    ]
  },
  {
    "family": "adapt to",
    "color": 6,
    "members": [
      "adaptable to",
      "adapted to"
    ],
    "words": [
      {
        "term": "adaptable to",
        "meaning": "قابل تطبیق با",
        "example": "The treatment plan must be adaptable to the patient's changing needs.",
        "translation": "برنامه درمانی باید با نیازهای در حال تغییر بیمار قابل تطبیق باشد."
      },
      {
        "term": "adapted to",
        "meaning": "تطبیق‌یافته با",
        "example": "The rehabilitation program was adapted to the patient's physical limitations.",
        "translation": "برنامه توان‌بخشی با محدودیت‌های جسمی بیمار تطبیق یافت."
      }
    ]
  },
  {
    "family": "address",
    "color": 7,
    "members": [
      "address"
    ],
    "words": [
      {
        "term": "address",
        "meaning": "رسیدگی کردن به",
        "example": "The doctor addressed the patient's concerns about the side effects of the medication.",
        "translation": "پزشک به نگرانی‌های بیمار درباره عوارض جانبی دارو رسیدگی کرد."
      }
    ]
  },
  {
    "family": "advance",
    "color": 8,
    "members": [
      "advance"
    ],
    "words": [
      {
        "term": "advance",
        "meaning": "پیشرفت",
        "example": "The advance in gene therapy offers new hope for patients with genetic disorders.",
        "translation": "پیشرفت در ژن‌درمانی امید جدیدی برای بیماران با اختلالات ژنتیکی ارائه می‌دهد."
      }
    ]
  },
  {
    "family": "affiliate",
    "color": 1,
    "members": [
      "affiliate"
    ],
    "words": [
      {
        "term": "affiliate",
        "meaning": "وابسته بودن",
        "example": "The research center is affiliated with the university's medical school.",
        "translation": "مرکز تحقیقات وابسته به دانشکده پزشکی دانشگاه است."
      }
    ]
  },
  {
    "family": "ambitious",
    "color": 2,
    "members": [
      "ambitious"
    ],
    "words": [
      {
        "term": "ambitious",
        "meaning": "جاه‌طلبانه، بلندپروازانه",
        "example": "The ambitious project aims to develop a vaccine for the disease within five years.",
        "translation": "پروژه بلندپروازانه هدفش توسعه واکسن بیماری ظرف پنج سال است."
      }
    ]
  },
  {
    "family": "amiable",
    "color": 3,
    "members": [
      "amiable"
    ],
    "words": [
      {
        "term": "amiable",
        "meaning": "خوش‌اخلاق",
        "example": "The amiable doctor made the patient feel comfortable during the examination.",
        "translation": "پزشک خوش‌اخلاق بیمار را در طول معاینه راحت کرد."
      }
    ]
  },
  {
    "family": "ancestor",
    "color": 4,
    "members": [
      "ancestor"
    ],
    "words": [
      {
        "term": "ancestor",
        "meaning": "جد، نیا",
        "example": "The genetic analysis traced the disease back to a common ancestor.",
        "translation": "تحلیل ژنتیکی بیماری را به یک جد مشترک ردیابی کرد."
      }
    ]
  },
  {
    "family": "anesthetize",
    "color": 5,
    "members": [
      "anesthetics",
      "anesthetized"
    ],
    "words": [
      {
        "term": "anesthetics",
        "meaning": "بی‌حس‌کننده‌ها",
        "example": "Different anesthetics are used depending on the type and duration of the surgery.",
        "translation": "بی‌حس‌کننده‌های مختلف بسته به نوع و مدت جراحی استفاده می‌شوند."
      },
      {
        "term": "anesthetized",
        "meaning": "بی‌حس‌شده",
        "example": "The patient was anesthetized before the surgical procedure began.",
        "translation": "بیمار قبل از شروع عمل جراحی بی‌حس شد."
      }
    ]
  },
  {
    "family": "apathetic",
    "color": 6,
    "members": [
      "apathetic"
    ],
    "words": [
      {
        "term": "apathetic",
        "meaning": "بی‌تفاوت",
        "example": "The apathetic patient showed no interest in participating in his treatment plan.",
        "translation": "بیمار بی‌تفاوت هیچ علاقه‌ای به مشارکت در برنامه درمانی‌اش نشان نداد."
      }
    ]
  },
  {
    "family": "appraise",
    "color": 7,
    "members": [
      "appraise"
    ],
    "words": [
      {
        "term": "appraise",
        "meaning": "ارزیابی کردن",
        "example": "The doctor carefully appraised the patient's condition before making a decision.",
        "translation": "پزشک قبل از تصمیم‌گیری وضعیت بیمار را با دقت ارزیابی کرد."
      }
    ]
  },
  {
    "family": "approach",
    "color": 8,
    "members": [
      "approach"
    ],
    "words": [
      {
        "term": "approach",
        "meaning": "رویکرد، نزدیک شدن",
        "example": "The new approach to pain management focuses on non-pharmacological interventions.",
        "translation": "رویکرد جدید به مدیریت درد بر مداخلات غیردارویی تمرکز دارد."
      }
    ]
  },
  {
    "family": "appropriate",
    "color": 1,
    "members": [
      "appropriate"
    ],
    "words": [
      {
        "term": "appropriate",
        "meaning": "مناسب",
        "example": "The appropriate treatment depends on the stage of the disease.",
        "translation": "درمان مناسب به مرحله بیماری بستگی دارد."
      }
    ]
  },
  {
    "family": "assumption",
    "color": 2,
    "members": [
      "assumption"
    ],
    "words": [
      {
        "term": "assumption",
        "meaning": "فرض",
        "example": "The assumption that the disease is contagious has not been confirmed.",
        "translation": "فرض اینکه بیماری مسری است تأیید نشده است."
      }
    ]
  },
  {
    "family": "attain",
    "color": 3,
    "members": [
      "attain",
      "attainment"
    ],
    "words": [
      {
        "term": "attain",
        "meaning": "دست یافتن",
        "example": "The patient attained full recovery after six months of rehabilitation.",
        "translation": "بیمار پس از شش ماه توان‌بخشی به بهبود کامل دست یافت."
      },
      {
        "term": "attainment",
        "meaning": "دستیابی",
        "example": "The attainment of the target vaccination rate required a nationwide campaign.",
        "translation": "دستیابی به نرخ هدف واکسیناسیون نیازمند کمپین سراسری بود."
      }
    ]
  },
  {
    "family": "attract",
    "color": 4,
    "members": [
      "attractive",
      "attractively"
    ],
    "words": [
      {
        "term": "attractive",
        "meaning": "جذاب",
        "example": "The attractive benefits package helped the hospital recruit qualified nurses.",
        "translation": "بسته مزایای جذاب به بیمارستان کمک کرد پرستاران واجد شرایط را جذب کند."
      },
      {
        "term": "attractively",
        "meaning": "به طور جذاب",
        "example": "The clinic was attractively designed to reduce patient anxiety.",
        "translation": "کلینیک به طور جذاب طراحی شده بود تا اضطراب بیماران را کاهش دهد."
      }
    ]
  },
  {
    "family": "attribute to",
    "color": 5,
    "members": [
      "attribute to"
    ],
    "words": [
      {
        "term": "attribute to",
        "meaning": "نسبت دادن به",
        "example": "The researchers attribute the decline in mortality to improved screening programs.",
        "translation": "محققان کاهش مرگ‌ومیر را به برنامه‌های غربالگری بهبودیافته نسبت می‌دهند."
      }
    ]
  },
  {
    "family": "autonomy",
    "color": 6,
    "members": [
      "autonomy"
    ],
    "words": [
      {
        "term": "autonomy",
        "meaning": "خودمختاری",
        "example": "Respect for patient autonomy is a fundamental principle of medical ethics.",
        "translation": "احترام به خودمختاری بیمار یک اصل بنیادی اخلاق پزشکی است."
      }
    ]
  },
  {
    "family": "benefic",
    "color": 7,
    "members": [
      "benefic"
    ],
    "words": [
      {
        "term": "benefic",
        "meaning": "مفید",
        "example": "The benefic effects of the treatment were observed within the first week.",
        "translation": "اثرات مفید درمان در هفته اول مشاهده شد."
      }
    ]
  },
  {
    "family": "benefit",
    "color": 8,
    "members": [
      "benefit"
    ],
    "words": [
      {
        "term": "benefit",
        "meaning": "فایده، سود",
        "example": "The benefits of early detection outweigh the risks of the screening test.",
        "translation": "مزایای تشخیص زودهنگام بر خطرات آزمایش غربالگری غلبه دارد."
      }
    ]
  },
  {
    "family": "benefit from",
    "color": 1,
    "members": [
      "benefit from"
    ],
    "words": [
      {
        "term": "benefit from",
        "meaning": "بهره‌مند شدن از",
        "example": "Patients with early-stage disease benefit most from the new treatment.",
        "translation": "بیماران با بیماری مرحله اولیه بیشترین بهره را از درمان جدید می‌برند."
      }
    ]
  },
  {
    "family": "bereave",
    "color": 2,
    "members": [
      "bereave"
    ],
    "words": [
      {
        "term": "bereave",
        "meaning": "داغدار کردن",
        "example": "The patient was bereaved by the loss of his spouse and required psychological support.",
        "translation": "بیمار با از دست دادن همسرش داغدار شد و نیازمند حمایت روانی بود."
      }
    ]
  },
  {
    "family": "bite",
    "color": 3,
    "members": [
      "bite"
    ],
    "words": [
      {
        "term": "bite",
        "meaning": "نیش زدن، گاز گرفتن",
        "example": "The insect bite caused an allergic reaction that required medical attention.",
        "translation": "نیش حشره واکنش آلرژیکی ایجاد کرد که نیازمند توجه پزشکی بود."
      }
    ]
  },
  {
    "family": "bizarre",
    "color": 4,
    "members": [
      "bizarre"
    ],
    "words": [
      {
        "term": "bizarre",
        "meaning": "عجیب",
        "example": "The patient reported bizarre dreams as a side effect of the medication.",
        "translation": "بیمار رؤیاهای عجیب به عنوان عارضه جانبی دارو گزارش کرد."
      }
    ]
  },
  {
    "family": "breakthrough",
    "color": 5,
    "members": [
      "breakthrough"
    ],
    "words": [
      {
        "term": "breakthrough",
        "meaning": "پیشرفت بزرگ",
        "example": "The discovery of penicillin was a major breakthrough in the treatment of bacterial infections.",
        "translation": "کشف پنی‌سیلین پیشرفت بزرگی در درمان عفونت‌های باکتریایی بود."
      }
    ]
  },
  {
    "family": "bruise",
    "color": 6,
    "members": [
      "bruise"
    ],
    "words": [
      {
        "term": "bruise",
        "meaning": "کبودی",
        "example": "The bruise on the patient's arm was a sign of internal bleeding.",
        "translation": "کبودی بازوی بیمار نشانه خونریزی داخلی بود."
      }
    ]
  },
  {
    "family": "calculate",
    "color": 7,
    "members": [
      "calculate"
    ],
    "words": [
      {
        "term": "calculate",
        "meaning": "محاسبه کردن",
        "example": "The doctor calculated the patient's body mass index to assess the risk of obesity-related diseases.",
        "translation": "پزشک شاخص توده بدنی بیمار را برای ارزیابی خطر بیماری‌های مرتبط با چاقی محاسبه کرد."
      }
    ]
  },
  {
    "family": "casual",
    "color": 8,
    "members": [
      "casual",
      "casually"
    ],
    "words": [
      {
        "term": "casual",
        "meaning": "غیررسمی، اتفاقی",
        "example": "The casual approach of the new doctor made the patient feel at ease.",
        "translation": "رویکرد غیررسمی پزشک جدید بیمار را راحت کرد."
      },
      {
        "term": "casually",
        "meaning": "به طور اتفاقی",
        "example": "The doctor casually mentioned the possibility of a serious complication, alarming the patient.",
        "translation": "پزشک به طور اتفاقی احتمال عارضه جدی را ذکر کرد و بیمار را نگران کرد."
      }
    ]
  },
  {
    "family": "character",
    "color": 1,
    "members": [
      "character"
    ],
    "words": [
      {
        "term": "character",
        "meaning": "ویژگی، شخصیت",
        "example": "The aggressive character of the tumor required immediate intervention.",
        "translation": "ویژگی تهاجمی تومور نیازمند مداخله فوری بود."
      }
    ]
  },
  {
    "family": "circulate",
    "color": 2,
    "members": [
      "circulate",
      "circulation"
    ],
    "words": [
      {
        "term": "circulate",
        "meaning": "گردش کردن",
        "example": "The blood circulates through the body to deliver oxygen and nutrients.",
        "translation": "خون برای رساندن اکسیژن و مواد مغذی در بدن گردش می‌کند."
      },
      {
        "term": "circulation",
        "meaning": "گردش",
        "example": "The patient's poor circulation caused numbness in the extremities.",
        "translation": "گردش خون ضعیف بیمار بی‌حسی در اندام‌ها ایجاد کرد."
      }
    ]
  },
  {
    "family": "collide with",
    "color": 3,
    "members": [
      "collide with"
    ],
    "words": [
      {
        "term": "collide with",
        "meaning": "برخورد کردن با",
        "example": "The car collided with the truck, causing multiple injuries.",
        "translation": "خودرو با کامیون برخورد کرد و باعث جراحات متعدد شد."
      }
    ]
  },
  {
    "family": "command",
    "color": 4,
    "members": [
      "command"
    ],
    "words": [
      {
        "term": "command",
        "meaning": "کنترل کردن، فرمان دادن",
        "example": "The patient's immune system commands the production of antibodies.",
        "translation": "سیستم ایمنی بیمار تولید آنتی‌بادی‌ها را کنترل می‌کند."
      }
    ]
  },
  {
    "family": "compensate for",
    "color": 5,
    "members": [
      "compensate for"
    ],
    "words": [
      {
        "term": "compensate for",
        "meaning": "جبران کردن برای",
        "example": "The body attempts to compensate for the loss of kidney function by increasing blood pressure.",
        "translation": "بدن تلاش می‌کند کاهش عملکرد کلیه را با افزایش فشار خون جبران کند."
      }
    ]
  },
  {
    "family": "compete with",
    "color": 6,
    "members": [
      "compete with"
    ],
    "words": [
      {
        "term": "compete with",
        "meaning": "رقابت کردن با",
        "example": "The new drug competes with the existing treatment for market share.",
        "translation": "داروی جدید با درمان موجود برای سهم بازار رقابت می‌کند."
      }
    ]
  },
  {
    "family": "complacent",
    "color": 7,
    "members": [
      "complacency"
    ],
    "words": [
      {
        "term": "complacency",
        "meaning": "رضایت از خود، غفلت",
        "example": "Complacency about vaccination rates can lead to the resurgence of preventable diseases.",
        "translation": "رضایت از خود درباره نرخ واکسیناسیون می‌تواند به بازگشت بیماری‌های قابل پیشگیری منجر شود."
      }
    ]
  },
  {
    "family": "comply with",
    "color": 8,
    "members": [
      "comply with"
    ],
    "words": [
      {
        "term": "comply with",
        "meaning": "پیروی کردن از",
        "example": "The patient must comply with the medication schedule to ensure the treatment's effectiveness.",
        "translation": "بیمار باید از برنامه دارویی پیروی کند تا اثربخشی درمان تضمین شود."
      }
    ]
  },
  {
    "family": "compose",
    "color": 1,
    "members": [
      "compose"
    ],
    "words": [
      {
        "term": "compose",
        "meaning": "تشکیل دادن",
        "example": "The tumor is composed of both benign and malignant cells.",
        "translation": "تومور از سلول‌های خوش‌خیم و بدخیم تشکیل شده است."
      }
    ]
  },
  {
    "family": "compound",
    "color": 2,
    "members": [
      "compound"
    ],
    "words": [
      {
        "term": "compound",
        "meaning": "ترکیب",
        "example": "The active compound in the plant extract has anti-inflammatory properties.",
        "translation": "ترکیب فعال در عصاره گیاه خواص ضدالتهابی دارد."
      }
    ]
  },
  {
    "family": "concentrate",
    "color": 3,
    "members": [
      "concentrate"
    ],
    "words": [
      {
        "term": "concentrate",
        "meaning": "تمرکز کردن",
        "example": "The patient found it difficult to concentrate due to the medication's side effects.",
        "translation": "بیمار به دلیل عوارض جانبی دارو تمرکز را دشوار یافت."
      }
    ]
  },
  {
    "family": "concept",
    "color": 4,
    "members": [
      "concept",
      "conceptions"
    ],
    "words": [
      {
        "term": "concept",
        "meaning": "مفهوم",
        "example": "The concept of herd immunity is essential for understanding vaccine effectiveness.",
        "translation": "مفهوم ایمنی گله‌ای برای درک اثربخشی واکسن ضروری است."
      },
      {
        "term": "conceptions",
        "meaning": "مفاهیم",
        "example": "The study examined patients' conceptions of their illness and treatment.",
        "translation": "مطالعه مفاهیم بیماران از بیماری و درمانشان را بررسی کرد."
      }
    ]
  },
  {
    "family": "concurrent",
    "color": 5,
    "members": [
      "concurrent",
      "concurrently"
    ],
    "words": [
      {
        "term": "concurrent",
        "meaning": "همزمان",
        "example": "The patient was diagnosed with two concurrent conditions that required simultaneous treatment.",
        "translation": "بیمار با دو بیماری همزمان تشخیص داده شد که نیازمند درمان همزمان بودند."
      },
      {
        "term": "concurrently",
        "meaning": "به طور همزمان",
        "example": "The hospital is concurrently implementing new safety protocols across all departments.",
        "translation": "بیمارستان به طور همزمان پروتکل‌های ایمنی جدید را در همه بخش‌ها اجرا می‌کند."
      }
    ]
  },
  {
    "family": "condensation",
    "color": 6,
    "members": [
      "condensation",
      "condensed"
    ],
    "words": [
      {
        "term": "condensation",
        "meaning": "تراکم، چگالش",
        "example": "The condensation of the vapor formed droplets on the surface of the medical equipment.",
        "translation": "تراکم بخار قطراتی روی سطح تجهیزات پزشکی تشکیل داد."
      },
      {
        "term": "condensed",
        "meaning": "متراکم‌شده",
        "example": "The condensed form of the medication is more potent but also more likely to cause side effects.",
        "translation": "فرم متراکم‌شده دارو قوی‌تر است اما احتمال عوارض جانبی بیشتری نیز دارد."
      }
    ]
  },
  {
    "family": "confession",
    "color": 7,
    "members": [
      "confession"
    ],
    "words": [
      {
        "term": "confession",
        "meaning": "اعتراف",
        "example": "The patient's confession of non-compliance helped the doctor adjust the treatment plan.",
        "translation": "اعتراف بیمار به عدم پیروی به پزشک کمک کرد برنامه درمانی را تنظیم کند."
      }
    ]
  },
  {
    "family": "confidence",
    "color": 8,
    "members": [
      "confidence",
      "confident"
    ],
    "words": [
      {
        "term": "confidence",
        "meaning": "اعتماد به نفس، اطمینان",
        "example": "The patient's confidence in her doctor was essential for a successful treatment outcome.",
        "translation": "اعتماد بیمار به پزشکش برای نتیجه موفق درمان ضروری بود."
      },
      {
        "term": "confident",
        "meaning": "مطمئن",
        "example": "The doctor was confident that the surgery would be successful.",
        "translation": "پزشک مطمئن بود که جراحی موفق خواهد بود."
      }
    ]
  },
  {
    "family": "consensus on",
    "color": 1,
    "members": [
      "consensus on"
    ],
    "words": [
      {
        "term": "consensus on",
        "meaning": "اجماع درباره",
        "example": "The scientific consensus on the safety of the vaccine is based on extensive research.",
        "translation": "اجماع علمی درباره ایمنی واکسن بر تحقیقات گسترده استوار است."
      }
    ]
  },
  {
    "family": "consider",
    "color": 2,
    "members": [
      "consider"
    ],
    "words": [
      {
        "term": "consider",
        "meaning": "در نظر گرفتن",
        "example": "The doctor considered several treatment options before making a recommendation.",
        "translation": "پزشک چندین گزینه درمانی را قبل از ارائه توصیه در نظر گرفت."
      }
    ]
  },
  {
    "family": "consultation",
    "color": 3,
    "members": [
      "consultations",
      "consulted"
    ],
    "words": [
      {
        "term": "consultations",
        "meaning": "مشاوره‌ها",
        "example": "The patient attended several consultations with different specialists before deciding on the surgery.",
        "translation": "بیمار در چندین مشاوره با متخصصان مختلف قبل از تصمیم‌گیری درباره جراحی شرکت کرد."
      },
      {
        "term": "consulted",
        "meaning": "مشورت‌شده",
        "example": "The family doctor consulted with a specialist before changing the treatment plan.",
        "translation": "پزشک خانواده قبل از تغییر برنامه درمانی با متخصص مشورت کرد."
      }
    ]
  },
  {
    "family": "continue",
    "color": 4,
    "members": [
      "continue",
      "continuous"
    ],
    "words": [
      {
        "term": "continue",
        "meaning": "ادامه دادن",
        "example": "The patient must continue taking the medication even after the symptoms disappear.",
        "translation": "بیمار باید مصرف دارو را حتی پس از ناپدید شدن علائم ادامه دهد."
      },
      {
        "term": "continuous",
        "meaning": "مداوم",
        "example": "The continuous monitoring of the patient's vital signs is necessary after the surgery.",
        "translation": "پایش مداوم علائم حیاتی بیمار پس از جراحی ضروری است."
      }
    ]
  },
  {
    "family": "convey",
    "color": 5,
    "members": [
      "convey"
    ],
    "words": [
      {
        "term": "convey",
        "meaning": "انتقال دادن",
        "example": "The doctor conveyed the diagnosis to the patient in a clear and empathetic manner.",
        "translation": "پزشک تشخیص را به شکلی واضح و همدلانه به بیمار منتقل کرد."
      }
    ]
  },
  {
    "family": "conviction",
    "color": 6,
    "members": [
      "conviction",
      "convict"
    ],
    "words": [
      {
        "term": "conviction",
        "meaning": "عقیده، محکومیت",
        "example": "The doctor's conviction that early intervention saves lives guided his practice.",
        "translation": "عقیده پزشک به اینکه مداخله زودهنگام جان‌ها را نجات می‌دهد راهنمای عملکرد او بود."
      },
      {
        "term": "convict",
        "meaning": "محکوم کردن",
        "example": "The clinic was convicted of insurance fraud after a lengthy investigation.",
        "translation": "کلینیک پس از تحقیق طولانی به تقلب بیمه‌ای محکوم شد."
      }
    ]
  },
  {
    "family": "coordinate",
    "color": 7,
    "members": [
      "coordinate",
      "coordination"
    ],
    "words": [
      {
        "term": "coordinate",
        "meaning": "هماهنگ کردن",
        "example": "The nurse coordinates the care plan among different departments.",
        "translation": "پرستار برنامه مراقبت را بین بخش‌های مختلف هماهنگ می‌کند."
      },
      {
        "term": "coordination",
        "meaning": "هماهنگی",
        "example": "The coordination between the surgical team members ensured the success of the operation.",
        "translation": "هماهنگی بین اعضای تیم جراحی موفقیت عمل را تضمین کرد."
      }
    ]
  },
  {
    "family": "counteract",
    "color": 8,
    "members": [
      "counteract"
    ],
    "words": [
      {
        "term": "counteract",
        "meaning": "مقابله کردن، خنثی کردن",
        "example": "The medication counteracts the effects of the poison in the bloodstream.",
        "translation": "دارو با اثرات سم در جریان خون مقابله می‌کند."
      }
    ]
  },
  {
    "family": "curb",
    "color": 1,
    "members": [
      "curb"
    ],
    "words": [
      {
        "term": "curb",
        "meaning": "مهار کردن",
        "example": "The new regulations aim to curb the overuse of antibiotics in agriculture.",
        "translation": "مقررات جدید هدفشان مهار مصرف بیش از حد آنتی‌بیوتیک‌ها در کشاورزی است."
      }
    ]
  },
  {
    "family": "current",
    "color": 2,
    "members": [
      "current"
    ],
    "words": [
      {
        "term": "current",
        "meaning": "جاری، فعلی",
        "example": "The current treatment guidelines recommend against the use of the drug in children.",
        "translation": "دستورالعمل‌های درمانی فعلی استفاده از دارو در کودکان را توصیه نمی‌کنند."
      }
    ]
  },
  {
    "family": "damage",
    "color": 3,
    "members": [
      "damage"
    ],
    "words": [
      {
        "term": "damage",
        "meaning": "آسیب",
        "example": "The damage to the nerve tissue was irreversible despite the treatment.",
        "translation": "آسیب به بافت عصبی با وجود درمان برگشت‌ناپذیر بود."
      }
    ]
  },
  {
    "family": "decision",
    "color": 4,
    "members": [
      "decision",
      "decisively"
    ],
    "words": [
      {
        "term": "decision",
        "meaning": "تصمیم",
        "example": "The decision to proceed with the surgery was made after careful consideration of the risks.",
        "translation": "تصمیم به ادامه جراحی پس از بررسی دقیق خطرات گرفته شد."
      },
      {
        "term": "decisively",
        "meaning": "به طور قاطع",
        "example": "The doctor acted decisively to stabilize the patient's condition.",
        "translation": "پزشک به طور قاطع برای تثبیت وضعیت بیمار اقدام کرد."
      }
    ]
  },
  {
    "family": "decompose",
    "color": 5,
    "members": [
      "decompose"
    ],
    "words": [
      {
        "term": "decompose",
        "meaning": "تجزیه شدن",
        "example": "The body decomposes after death through the action of bacteria and enzymes.",
        "translation": "بدن پس از مرگ از طریق عملکرد باکتری‌ها و آنزیم‌ها تجزیه می‌شود."
      }
    ]
  },
  {
    "family": "decontaminate",
    "color": 6,
    "members": [
      "decontaminant",
      "decontaminate"
    ],
    "words": [
      {
        "term": "decontaminant",
        "meaning": "ماده رفع آلودگی",
        "example": "The decontaminant was applied to the surfaces to eliminate the chemical residue.",
        "translation": "ماده رفع آلودگی روی سطوح اعمال شد تا باقیمانده شیمیایی را از بین ببرد."
      },
      {
        "term": "decontaminate",
        "meaning": "رفع آلودگی کردن",
        "example": "The medical staff must decontaminate their protective equipment before leaving the isolation ward.",
        "translation": "کارکنان پزشکی باید تجهیزات حفاظتی خود را قبل از خروج از بخش ایزوله رفع آلودگی کنند."
      }
    ]
  },
  {
    "family": "defect",
    "color": 7,
    "members": [
      "defect"
    ],
    "words": [
      {
        "term": "defect",
        "meaning": "نقص",
        "example": "The congenital defect was detected during the prenatal ultrasound.",
        "translation": "نقص مادرزادی در طول سونوگرافی پیش از تولد تشخیص داده شد."
      }
    ]
  },
  {
    "family": "defense",
    "color": 8,
    "members": [
      "defensiveness"
    ],
    "words": [
      {
        "term": "defensiveness",
        "meaning": "حالت تدافعی",
        "example": "The patient's defensiveness about his lifestyle choices made the consultation challenging.",
        "translation": "حالت تدافعی بیمار درباره انتخاب‌های سبک زندگی‌اش مشاوره را چالش‌برانگیز کرد."
      }
    ]
  },
  {
    "family": "define",
    "color": 1,
    "members": [
      "definitive"
    ],
    "words": [
      {
        "term": "definitive",
        "meaning": "قطعی",
        "example": "The definitive diagnosis was established after the genetic testing was completed.",
        "translation": "تشخیص قطعی پس از تکمیل آزمایش ژنتیک تعیین شد."
      }
    ]
  },
  {
    "family": "degrade",
    "color": 2,
    "members": [
      "degrade"
    ],
    "words": [
      {
        "term": "degrade",
        "meaning": "تجزیه شدن، تخریب شدن",
        "example": "The drug degrades rapidly when exposed to light and must be stored in a dark container.",
        "translation": "دارو در مواجهه با نور به سرعت تخریب می‌شود و باید در ظرف تیره نگهداری شود."
      }
    ]
  },
  {
    "family": "delay",
    "color": 3,
    "members": [
      "delay"
    ],
    "words": [
      {
        "term": "delay",
        "meaning": "تأخیر",
        "example": "The delay in seeking medical attention worsened the patient's condition.",
        "translation": "تأخیر در جستجوی مراقبت پزشکی وضعیت بیمار را وخیم‌تر کرد."
      }
    ]
  },
  {
    "family": "delight",
    "color": 4,
    "members": [
      "delight"
    ],
    "words": [
      {
        "term": "delight",
        "meaning": "خوشحالی",
        "example": "The patient expressed delight at being able to walk without assistance after the surgery.",
        "translation": "بیمار خوشحالی خود را از توانایی راه رفتن بدون کمک پس از جراحی ابراز کرد."
      }
    ]
  },
  {
    "family": "delusion",
    "color": 5,
    "members": [
      "delusion"
    ],
    "words": [
      {
        "term": "delusion",
        "meaning": "هذیان، توهم",
        "example": "The patient's delusion that he was not ill prevented him from accepting treatment.",
        "translation": "هذیان بیمار که بیمار نیست او را از پذیرش درمان بازداشت."
      }
    ]
  },
  {
    "family": "demolish",
    "color": 6,
    "members": [
      "demolish"
    ],
    "words": [
      {
        "term": "demolish",
        "meaning": "تخریب کردن",
        "example": "The old hospital building was demolished to make way for a modern facility.",
        "translation": "ساختمان قدیمی بیمارستان برای ایجاد فضای یک مرکز مدرن تخریب شد."
      }
    ]
  },
  {
    "family": "denial",
    "color": 7,
    "members": [
      "denial"
    ],
    "words": [
      {
        "term": "denial",
        "meaning": "انکار",
        "example": "The patient's denial of his symptoms delayed the diagnosis of the disease.",
        "translation": "انکار علائم توسط بیمار تشخیص بیماری را به تأخیر انداخت."
      }
    ]
  },
  {
    "family": "depart from",
    "color": 8,
    "members": [
      "depart from"
    ],
    "words": [
      {
        "term": "depart from",
        "meaning": "جدا شدن از، منحرف شدن از",
        "example": "The experimental treatment departs from the conventional approach in several key ways.",
        "translation": "درمان آزمایشی از رویکرد متعارف در چندین جنبه کلیدی منحرف می‌شود."
      }
    ]
  },
  {
    "family": "depress",
    "color": 1,
    "members": [
      "depression"
    ],
    "words": [
      {
        "term": "depression",
        "meaning": "افسردگی",
        "example": "The chronic illness can lead to depression if not properly managed.",
        "translation": "بیماری مزمن می‌تواند در صورت مدیریت نامناسب به افسردگی منجر شود."
      }
    ]
  },
  {
    "family": "derive from",
    "color": 2,
    "members": [
      "derive from"
    ],
    "words": [
      {
        "term": "derive from",
        "meaning": "مشتق شدن از",
        "example": "The active ingredient derives from a compound found in the bark of a tree.",
        "translation": "ماده مؤثر از ترکیبی مشتق می‌شود که در پوست درخت یافت می‌شود."
      }
    ]
  },
  {
    "family": "desire",
    "color": 3,
    "members": [
      "desire"
    ],
    "words": [
      {
        "term": "desire",
        "meaning": "میل، اشتیاق",
        "example": "The patient expressed a strong desire to return to his normal activities.",
        "translation": "بیمار میل شدیدی به بازگشت به فعالیت‌های عادی خود ابراز کرد."
      }
    ]
  },
  {
    "family": "destruct",
    "color": 4,
    "members": [
      "destruction"
    ],
    "words": [
      {
        "term": "destruction",
        "meaning": "تخریب",
        "example": "The destruction of the nerve cells led to permanent loss of function.",
        "translation": "تخریب سلول‌های عصبی به از دست دادن دائمی عملکرد منجر شد."
      }
    ]
  },
  {
    "family": "detach",
    "color": 5,
    "members": [
      "detached",
      "detachment"
    ],
    "words": [
      {
        "term": "detached",
        "meaning": "جدا‌شده",
        "example": "The detached retina required immediate surgical reattachment to prevent permanent blindness.",
        "translation": "شبکیه جدا‌شده نیازمند اتصال مجدد جراحی فوری برای جلوگیری از نابینایی دائمی بود."
      },
      {
        "term": "detachment",
        "meaning": "جدایی",
        "example": "The detachment of the placenta from the uterine wall is a medical emergency.",
        "translation": "جدایی جفت از دیواره رحم یک اورژانس پزشکی است."
      }
    ]
  },
  {
    "family": "detract",
    "color": 6,
    "members": [
      "detracted",
      "detraction"
    ],
    "words": [
      {
        "term": "detracted",
        "meaning": "کاسته‌شده",
        "example": "The patient's overall health was detracted by the side effects of the medication.",
        "translation": "سلامت کلی بیمار با عوارض جانبی دارو کاسته شد."
      },
      {
        "term": "detraction",
        "meaning": "کاستن",
        "example": "The detraction of the drug's benefits by its side effects made the decision difficult.",
        "translation": "کاستن مزایای دارو توسط عوارض جانبی آن تصمیم را دشوار کرد."
      }
    ]
  },
  {
    "family": "deviation",
    "color": 7,
    "members": [
      "deviating"
    ],
    "words": [
      {
        "term": "deviating",
        "meaning": "منحرف‌شونده",
        "example": "Any deviating from the standard procedure must be documented and justified.",
        "translation": "هرگونه انحراف از رویه استاندارد باید مستند و توجیه شود."
      }
    ]
  },
  {
    "family": "diagnose",
    "color": 8,
    "members": [
      "diagnose",
      "diagnostic"
    ],
    "words": [
      {
        "term": "diagnose",
        "meaning": "تشخیص دادن",
        "example": "The doctor diagnosed the condition after a series of laboratory tests.",
        "translation": "پزشک بیماری را پس از یک سری آزمایش‌های آزمایشگاهی تشخیص داد."
      },
      {
        "term": "diagnostic",
        "meaning": "تشخیصی",
        "example": "The diagnostic accuracy of the new imaging technique is significantly higher.",
        "translation": "دقت تشخیصی تکنیک تصویربرداری جدید به طور قابل‌توجهی بالاتر است."
      }
    ]
  },
  {
    "family": "differentiate",
    "color": 1,
    "members": [
      "differentiate"
    ],
    "words": [
      {
        "term": "differentiate",
        "meaning": "تمایز دادن",
        "example": "It is important to differentiate between benign and malignant tumors.",
        "translation": "تمایز دادن بین تومورهای خوش‌خیم و بدخیم مهم است."
      }
    ]
  },
  {
    "family": "discourage",
    "color": 2,
    "members": [
      "discouragement",
      "discouraged"
    ],
    "words": [
      {
        "term": "discouragement",
        "meaning": "دلسردی",
        "example": "The lack of improvement despite months of treatment caused the patient great discouragement.",
        "translation": "عدم بهبود با وجود ماه‌ها درمان باعث دلسردی شدید بیمار شد."
      },
      {
        "term": "discouraged",
        "meaning": "دلسرد",
        "example": "The patient was discouraged by the slow progress of his recovery.",
        "translation": "بیمار از پیشرفت کند بهبودی خود دلسرد شد."
      }
    ]
  },
  {
    "family": "discriminate",
    "color": 3,
    "members": [
      "discrimination"
    ],
    "words": [
      {
        "term": "discrimination",
        "meaning": "تبعیض، تمایز",
        "example": "Discrimination against patients with certain conditions is unethical and illegal.",
        "translation": "تبعیض علیه بیماران با شرایط خاص غیراخلاقی و غیرقانونی است."
      }
    ]
  },
  {
    "family": "disparate",
    "color": 4,
    "members": [
      "disparate"
    ],
    "words": [
      {
        "term": "disparate",
        "meaning": "متفاوت، نامتجانس",
        "example": "The study analyzed data from disparate sources to reach its conclusions.",
        "translation": "مطالعه داده‌های منابع متفاوت را برای رسیدن به نتایج خود تحلیل کرد."
      }
    ]
  },
  {
    "family": "dispatch",
    "color": 5,
    "members": [
      "dispatch"
    ],
    "words": [
      {
        "term": "dispatch",
        "meaning": "اعزام کردن",
        "example": "The ambulance was dispatched to the scene within minutes of the emergency call.",
        "translation": "آمبولانس ظرف چند دقیقه از تماس اورژانسی به محل اعزام شد."
      }
    ]
  },
  {
    "family": "displace",
    "color": 6,
    "members": [
      "displaced"
    ],
    "words": [
      {
        "term": "displaced",
        "meaning": "جابه‌جا‌شده",
        "example": "The displaced bone fragments were surgically realigned to allow proper healing.",
        "translation": "قطعات استخوانی جابه‌جاشده برای بهبود مناسب با جراحی دوباره تراز شدند."
      }
    ]
  },
  {
    "family": "dispute",
    "color": 7,
    "members": [
      "dispute"
    ],
    "words": [
      {
        "term": "dispute",
        "meaning": "اختلاف، مشاجره",
        "example": "The dispute over the patient's treatment plan was resolved through a second opinion.",
        "translation": "اختلاف درباره برنامه درمانی بیمار از طریق نظر دوم حل شد."
      }
    ]
  },
  {
    "family": "disregard",
    "color": 8,
    "members": [
      "disregard"
    ],
    "words": [
      {
        "term": "disregard",
        "meaning": "نادیده گرفتن",
        "example": "The doctor's disregard for the patient's concerns damaged the therapeutic relationship.",
        "translation": "نادیده گرفتن نگرانی‌های بیمار توسط پزشک رابطه درمانی را آسیب زد."
      }
    ]
  },
  {
    "family": "distill",
    "color": 1,
    "members": [
      "distillation",
      "distilling"
    ],
    "words": [
      {
        "term": "distillation",
        "meaning": "تقطیر",
        "example": "The distillation process is used to purify the active ingredient of the medication.",
        "translation": "فرآیند تقطیر برای خالص‌سازی ماده مؤثر دارو استفاده می‌شود."
      },
      {
        "term": "distilling",
        "meaning": "تقطیر کردن (در حال)",
        "example": "The laboratory is distilling the compound to obtain its pure form.",
        "translation": "آزمایشگاه در حال تقطیر ترکیب برای به دست آوردن فرم خالص آن است."
      }
    ]
  },
  {
    "family": "divert",
    "color": 2,
    "members": [
      "divert"
    ],
    "words": [
      {
        "term": "divert",
        "meaning": "منحرف کردن",
        "example": "The surgeon diverted the blood flow around the blocked artery using a bypass graft.",
        "translation": "جراح جریان خون را با پیوند بای‌پس از شریان مسدود منحرف کرد."
      }
    ]
  },
  {
    "family": "dizzy",
    "color": 3,
    "members": [
      "dizzy"
    ],
    "words": [
      {
        "term": "dizzy",
        "meaning": "سرگیجه‌آور",
        "example": "The patient felt dizzy when standing up due to the drop in blood pressure.",
        "translation": "بیمار هنگام بلند شدن به دلیل افت فشار خون احساس سرگیجه کرد."
      }
    ]
  },
  {
    "family": "document",
    "color": 4,
    "members": [
      "document"
    ],
    "words": [
      {
        "term": "document",
        "meaning": "مستند کردن",
        "example": "The doctor documented all the patient's symptoms in the medical record.",
        "translation": "پزشک همه علائم بیمار را در پرونده پزشکی مستند کرد."
      }
    ]
  },
  {
    "family": "dominate",
    "color": 5,
    "members": [
      "dominating",
      "domination"
    ],
    "words": [
      {
        "term": "dominating",
        "meaning": "غالب، حاکم",
        "example": "The dominating symptom of the patient's condition was severe abdominal pain.",
        "translation": "علامت غالب وضعیت بیمار درد شدید شکمی بود."
      },
      {
        "term": "domination",
        "meaning": "تسلط",
        "example": "The domination of one symptom over the others made diagnosis difficult.",
        "translation": "تسلط یک علامت بر سایرین تشخیص را دشوار کرد."
      }
    ]
  },
  {
    "family": "donate",
    "color": 6,
    "members": [
      "donate",
      "donation"
    ],
    "words": [
      {
        "term": "donate",
        "meaning": "اهدا کردن",
        "example": "The patient decided to donate his organs to help others after his death.",
        "translation": "بیمار تصمیم گرفت اعضای خود را برای کمک به دیگران پس از مرگ اهدا کند."
      },
      {
        "term": "donation",
        "meaning": "اهدا",
        "example": "Organ donation can save the lives of up to eight people.",
        "translation": "اهدای عضو می‌تواند جان تا هشت نفر را نجات دهد."
      }
    ]
  },
  {
    "family": "drain",
    "color": 7,
    "members": [
      "drain"
    ],
    "words": [
      {
        "term": "drain",
        "meaning": "تخلیه کردن",
        "example": "The surgeon drained the fluid from the patient's lungs to relieve the pressure.",
        "translation": "جراح مایع را از ریه‌های بیمار تخلیه کرد تا فشار را کاهش دهد."
      }
    ]
  },
  {
    "family": "durable",
    "color": 8,
    "members": [
      "durability"
    ],
    "words": [
      {
        "term": "durability",
        "meaning": "دوام",
        "example": "The durability of the orthopedic implant ensures long-term functioning.",
        "translation": "دوام ایمپلنت ارتوپدی عملکرد طولانی‌مدت را تضمین می‌کند."
      }
    ]
  },
  {
    "family": "eager",
    "color": 1,
    "members": [
      "eager",
      "eagerly"
    ],
    "words": [
      {
        "term": "eager",
        "meaning": "مشتاق",
        "example": "The patient was eager to return to his normal activities after the surgery.",
        "translation": "بیمار مشتاق بازگشت به فعالیت‌های عادی خود پس از جراحی بود."
      },
      {
        "term": "eagerly",
        "meaning": "مشتاقانه",
        "example": "The patient eagerly awaited the results of the biopsy.",
        "translation": "بیمار مشتاقانه منتظر نتایج بیوپسی بود."
      }
    ]
  },
  {
    "family": "embarrass",
    "color": 2,
    "members": [
      "embarrassment"
    ],
    "words": [
      {
        "term": "embarrassment",
        "meaning": "خجالت",
        "example": "The patient felt embarrassment when discussing his symptoms with the doctor.",
        "translation": "بیمار هنگام صحبت درباره علائمش با پزشک احساس خجالت کرد."
      }
    ]
  },
  {
    "family": "eminent",
    "color": 3,
    "members": [
      "eminent"
    ],
    "words": [
      {
        "term": "eminent",
        "meaning": "برجسته",
        "example": "The hospital is staffed by eminent specialists in the field of cardiology.",
        "translation": "بیمارستان توسط متخصصان برجسته در زمینه قلب‌شناسی تأمین می‌شود."
      }
    ]
  },
  {
    "family": "emission",
    "color": 4,
    "members": [
      "emiss"
    ],
    "words": [
      {
        "term": "emiss",
        "meaning": "انتشار",
        "example": "The emission of the hormone is regulated by the pituitary gland.",
        "translation": "انتشار هورمون توسط غده هیپوفیز تنظیم می‌شود."
      }
    ]
  },
  {
    "family": "enact",
    "color": 5,
    "members": [
      "enactment",
      "enacts"
    ],
    "words": [
      {
        "term": "enactment",
        "meaning": "تصویب",
        "example": "The enactment of the new health law will ensure universal coverage.",
        "translation": "تصویب قانون جدید بهداشت پوشش همگانی را تضمین خواهد کرد."
      },
      {
        "term": "enacts",
        "meaning": "تصویب می‌کند",
        "example": "The government enacts legislation to regulate the pharmaceutical industry.",
        "translation": "دولت قانون‌گذاری برای تنظیم صنعت داروسازی تصویب می‌کند."
      }
    ]
  },
  {
    "family": "encounter",
    "color": 6,
    "members": [
      "encounter"
    ],
    "words": [
      {
        "term": "encounter",
        "meaning": "مواجهه، برخورد",
        "example": "The patient encountered severe side effects after starting the medication.",
        "translation": "بیمار پس از شروع دارو با عوارض جانبی شدیدی مواجه شد."
      }
    ]
  },
  {
    "family": "encourage",
    "color": 7,
    "members": [
      "encouragement",
      "encouraged"
    ],
    "words": [
      {
        "term": "encouragement",
        "meaning": "تشویق",
        "example": "The doctor's encouragement motivated the patient to continue with the rehabilitation.",
        "translation": "تشویق پزشک بیمار را به ادامه توان‌بخشی انگیزه داد."
      },
      {
        "term": "encouraged",
        "meaning": "تشویق‌شده",
        "example": "The patient felt encouraged by the positive results of his blood tests.",
        "translation": "بیمار با نتایج مثبت آزمایش‌های خونش احساس تشویق کرد."
      }
    ]
  },
  {
    "family": "endorse",
    "color": 8,
    "members": [
      "endorse"
    ],
    "words": [
      {
        "term": "endorse",
        "meaning": "تأیید کردن، حمایت کردن",
        "example": "The medical association endorsed the new guidelines for hypertension management.",
        "translation": "انجمن پزشکی دستورالعمل‌های جدید مدیریت فشار خون را تأیید کرد."
      }
    ]
  },
  {
    "family": "enervate",
    "color": 1,
    "members": [
      "enervate",
      "enervation"
    ],
    "words": [
      {
        "term": "enervate",
        "meaning": "تضعیف کردن",
        "example": "The chronic disease enervated the patient, leaving him with little energy for daily activities.",
        "translation": "بیماری مزمن بیمار را تضعیف کرد و انرژی کمی برای فعالیت‌های روزانه باقی گذاشت."
      },
      {
        "term": "enervation",
        "meaning": "ضعف",
        "example": "The enervation caused by the illness made physical therapy challenging.",
        "translation": "ضعف ناشی از بیماری فیزیوتراپی را چالش‌برانگیز کرد."
      }
    ]
  },
  {
    "family": "enormous",
    "color": 2,
    "members": [
      "enormous"
    ],
    "words": [
      {
        "term": "enormous",
        "meaning": "عظیم",
        "example": "The enormous tumor required extensive surgery to remove completely.",
        "translation": "تومور عظیم نیازمند جراحی گسترده برای برداشتن کامل بود."
      }
    ]
  },
  {
    "family": "enrich",
    "color": 3,
    "members": [
      "enrich",
      "enrichment"
    ],
    "words": [
      {
        "term": "enrich",
        "meaning": "غنی کردن",
        "example": "The addition of vitamins enriches the nutritional value of the food.",
        "translation": "افزودن ویتامین‌ها ارزش غذایی غذا را غنی می‌کند."
      },
      {
        "term": "enrichment",
        "meaning": "غنی‌سازی",
        "example": "The enrichment of the soil with nutrients improved crop yields.",
        "translation": "غنی‌سازی خاک با مواد مغذی عملکرد محصول را بهبود بخشید."
      }
    ]
  },
  {
    "family": "enthusiasm",
    "color": 4,
    "members": [
      "enthusiasm"
    ],
    "words": [
      {
        "term": "enthusiasm",
        "meaning": "اشتیاق",
        "example": "The patient's enthusiasm for recovery motivated him to follow the treatment plan diligently.",
        "translation": "اشتیاق بیمار به بهبودی او را به پیروی دقیق از برنامه درمانی انگیزه داد."
      }
    ]
  },
  {
    "family": "enthusiastic about",
    "color": 5,
    "members": [
      "enthusiastic about"
    ],
    "words": [
      {
        "term": "enthusiastic about",
        "meaning": "مشتاق به",
        "example": "The medical team was enthusiastic about the positive results of the new treatment.",
        "translation": "تیم پزشکی مشتاق نتایج مثبت درمان جدید بود."
      }
    ]
  },
  {
    "family": "equal",
    "color": 6,
    "members": [
      "equal",
      "equality"
    ],
    "words": [
      {
        "term": "equal",
        "meaning": "برابر",
        "example": "All patients should receive equal access to healthcare regardless of their income.",
        "translation": "همه بیماران باید دسترسی برابر به مراقبت‌های بهداشتی داشته باشند صرف نظر از درآمدشان."
      },
      {
        "term": "equality",
        "meaning": "برابری",
        "example": "The hospital is committed to equality in patient care.",
        "translation": "بیمارستان متعهد به برابری در مراقبت از بیماران است."
      }
    ]
  },
  {
    "family": "essential",
    "color": 7,
    "members": [
      "essential"
    ],
    "words": [
      {
        "term": "essential",
        "meaning": "ضروری، اساسی",
        "example": "Regular handwashing is essential for preventing the spread of infection.",
        "translation": "شستن منظم دست‌ها برای جلوگیری از گسترش عفونت ضروری است."
      }
    ]
  },
  {
    "family": "esteem",
    "color": 8,
    "members": [
      "esteem"
    ],
    "words": [
      {
        "term": "esteem",
        "meaning": "احترام، عزت",
        "example": "The doctor is held in high esteem by both patients and colleagues.",
        "translation": "پزشک مورد احترام بالایی از سوی بیماران و همکاران است."
      }
    ]
  },
  {
    "family": "evaluate",
    "color": 1,
    "members": [
      "evaluate"
    ],
    "words": [
      {
        "term": "evaluate",
        "meaning": "ارزیابی کردن",
        "example": "The doctor needs to evaluate the patient's response to the initial treatment before adjusting the dose.",
        "translation": "پزشک باید پاسخ بیمار به درمان اولیه را قبل از تنظیم دوز ارزیابی کند."
      }
    ]
  },
  {
    "family": "evident",
    "color": 2,
    "members": [
      "evidence"
    ],
    "words": [
      {
        "term": "evidence",
        "meaning": "شواهد",
        "example": "The evidence supporting the efficacy of the drug is strong.",
        "translation": "شواهد حمایت‌کننده از اثربخشی دارو قوی است."
      }
    ]
  },
  {
    "family": "exclusion",
    "color": 3,
    "members": [
      "exclusive",
      "exclusion"
    ],
    "words": [
      {
        "term": "exclusive",
        "meaning": "انحصاری",
        "example": "The exclusive focus on physical symptoms ignored the patient's psychological well-being.",
        "translation": "تمرکز انحصاری بر علائم جسمی سلامت روان بیمار را نادیده گرفت."
      },
      {
        "term": "exclusion",
        "meaning": "محرومیت، حذف",
        "example": "The exclusion of the patient from the clinical trial was due to an underlying condition.",
        "translation": "محرومیت بیمار از کارآزمایی بالینی به دلیل یک بیماری زمینه‌ای بود."
      }
    ]
  },
  {
    "family": "exempt",
    "color": 4,
    "members": [
      "exempt",
      "exemption"
    ],
    "words": [
      {
        "term": "exempt",
        "meaning": "معاف",
        "example": "Patients with certain conditions are exempt from the vaccination requirement.",
        "translation": "بیماران با شرایط خاص از الزام واکسیناسیون معاف هستند."
      },
      {
        "term": "exemption",
        "meaning": "معافیت",
        "example": "The exemption from the tax applies to medical expenses.",
        "translation": "معافیت مالیاتی برای هزینه‌های پزشکی اعمال می‌شود."
      }
    ]
  },
  {
    "family": "expand",
    "color": 5,
    "members": [
      "expand"
    ],
    "words": [
      {
        "term": "expand",
        "meaning": "گسترش دادن",
        "example": "The blood vessels expand in response to heat to increase blood flow to the skin.",
        "translation": "رگ‌های خونی در پاسخ به گرما گسترش می‌یابند تا جریان خون به پوست افزایش یابد."
      }
    ]
  },
  {
    "family": "extravagant",
    "color": 6,
    "members": [
      "extravagance",
      "extravagant"
    ],
    "words": [
      {
        "term": "extravagance",
        "meaning": "اسراف",
        "example": "The extravagance of the hospital's spending on luxury items was criticized.",
        "translation": "اسراف بیمارستان در هزینه‌کرد برای اقلام لوکس مورد انتقاد قرار گرفت."
      },
      {
        "term": "extravagant",
        "meaning": "اسراف‌کار، افراطی",
        "example": "The extravagant claims about the drug's effectiveness were not supported by evidence.",
        "translation": "ادعاهای افراطی درباره اثربخشی دارو توسط شواهد حمایت نمی‌شد."
      }
    ]
  },
  {
    "family": "fabricate",
    "color": 7,
    "members": [
      "fabrication",
      "fabricate"
    ],
    "words": [
      {
        "term": "fabrication",
        "meaning": "جعل، ساختگی",
        "example": "The fabrication of the data was discovered during the peer review process.",
        "translation": "جعل داده‌ها در طول فرآیند داوری کشف شد."
      },
      {
        "term": "fabricate",
        "meaning": "جعل کردن، ساختن",
        "example": "The researchers were accused of fabricating the results of the study.",
        "translation": "محققان به جعل نتایج مطالعه متهم شدند."
      }
    ]
  },
  {
    "family": "fade",
    "color": 8,
    "members": [
      "fade"
    ],
    "words": [
      {
        "term": "fade",
        "meaning": "محو شدن",
        "example": "The patient's memory of the event faded over time.",
        "translation": "خاطره بیمار از رویداد با گذشت زمان محو شد."
      }
    ]
  },
  {
    "family": "failure",
    "color": 1,
    "members": [
      "failure"
    ],
    "words": [
      {
        "term": "failure",
        "meaning": "نارسایی، شکست",
        "example": "The failure of the kidneys required dialysis to sustain the patient's life.",
        "translation": "نارسایی کلیه‌ها نیازمند دیالیز برای حفظ زندگی بیمار بود."
      }
    ]
  },
  {
    "family": "falsify",
    "color": 2,
    "members": [
      "falsify"
    ],
    "words": [
      {
        "term": "falsify",
        "meaning": "جعل کردن",
        "example": "The doctor was accused of falsifying medical records to cover up the error.",
        "translation": "پزشک به جعل سوابق پزشکی برای پنهان کردن خطا متهم شد."
      }
    ]
  },
  {
    "family": "foster",
    "color": 3,
    "members": [
      "foster"
    ],
    "words": [
      {
        "term": "foster",
        "meaning": "پرورش دادن",
        "example": "The hospital fosters a culture of safety and transparency.",
        "translation": "بیمارستان فرهنگ ایمنی و شفافیت را پرورش می‌دهد."
      }
    ]
  },
  {
    "family": "frailty",
    "color": 4,
    "members": [
      "frailty"
    ],
    "words": [
      {
        "term": "frailty",
        "meaning": "ضعف، سستی",
        "example": "The frailty of the elderly patient made surgery too risky.",
        "translation": "ضعف بیمار سالمند جراحی را بیش از حد پرخطر کرد."
      }
    ]
  },
  {
    "family": "frank",
    "color": 5,
    "members": [
      "frank",
      "frankly",
      "frankness"
    ],
    "words": [
      {
        "term": "frank",
        "meaning": "صریح",
        "example": "The doctor was frank about the poor prognosis.",
        "translation": "پزشک درباره پیش‌آگهی بد صریح بود."
      },
      {
        "term": "frankly",
        "meaning": "صریحاً",
        "example": "The doctor spoke frankly about the limitations of the available treatments.",
        "translation": "پزشک صریحاً درباره محدودیت‌های درمان‌های موجود صحبت کرد."
      },
      {
        "term": "frankness",
        "meaning": "صراحت",
        "example": "The frankness of the doctor's explanation helped the patient understand the risks.",
        "translation": "صراحت توضیح پزشک به بیمار کمک کرد خطرات را درک کند."
      }
    ]
  },
  {
    "family": "furious",
    "color": 6,
    "members": [
      "furious"
    ],
    "words": [
      {
        "term": "furious",
        "meaning": "خشمگین",
        "example": "The patient was furious about the long wait for the test results.",
        "translation": "بیمار از انتظار طولانی برای نتایج آزمایش خشمگین بود."
      }
    ]
  },
  {
    "family": "gloomy",
    "color": 7,
    "members": [
      "gloomy"
    ],
    "words": [
      {
        "term": "gloomy",
        "meaning": "تاریک، غم‌انگیز",
        "example": "The doctor's gloomy assessment of the patient's condition worried the family.",
        "translation": "ارزیابی غم‌انگیز پزشک از وضعیت بیمار خانواده را نگران کرد."
      }
    ]
  },
  {
    "family": "gradual",
    "color": 8,
    "members": [
      "gradual"
    ],
    "words": [
      {
        "term": "gradual",
        "meaning": "تدریجی",
        "example": "The patient showed gradual improvement over the course of the treatment.",
        "translation": "بیمار در طول درمان بهبود تدریجی نشان داد."
      }
    ]
  },
  {
    "family": "halt",
    "color": 1,
    "members": [
      "halt"
    ],
    "words": [
      {
        "term": "halt",
        "meaning": "متوقف کردن",
        "example": "The clinical trial was halted due to unexpected severe side effects.",
        "translation": "کارآزمایی بالینی به دلیل عوارض جانبی شدید غیرمنتظره متوقف شد."
      }
    ]
  },
  {
    "family": "harmonious",
    "color": 2,
    "members": [
      "harmonious"
    ],
    "words": [
      {
        "term": "harmonious",
        "meaning": "هماهنگ",
        "example": "The harmonious functioning of the organ systems is essential for good health.",
        "translation": "عملکرد هماهنگ سیستم‌های اندامی برای سلامت خوب ضروری است."
      }
    ]
  },
  {
    "family": "heal",
    "color": 3,
    "members": [
      "heal"
    ],
    "words": [
      {
        "term": "heal",
        "meaning": "بهبود یافتن",
        "example": "The surgical wound healed completely within two weeks.",
        "translation": "زخم جراحی ظرف دو هفته به طور کامل بهبود یافت."
      }
    ]
  },
  {
    "family": "hectic",
    "color": 4,
    "members": [
      "hectic"
    ],
    "words": [
      {
        "term": "hectic",
        "meaning": "پرتنش، شلوغ",
        "example": "The hectic pace of the emergency room can lead to errors.",
        "translation": "سرعت پرتنش اورژانس می‌تواند به خطاها منجر شود."
      }
    ]
  },
  {
    "family": "hereditary",
    "color": 5,
    "members": [
      "hereditary"
    ],
    "words": [
      {
        "term": "hereditary",
        "meaning": "ارثی",
        "example": "The disease is hereditary and can be passed from parent to child.",
        "translation": "بیماری ارثی است و می‌تواند از والد به فرزند منتقل شود."
      }
    ]
  },
  {
    "family": "hesitate",
    "color": 6,
    "members": [
      "hesitate"
    ],
    "words": [
      {
        "term": "hesitate",
        "meaning": "تردید کردن",
        "example": "The patient hesitated before agreeing to the high-risk surgery.",
        "translation": "بیمار قبل از موافقت با جراحی پرخطر تردید کرد."
      }
    ]
  },
  {
    "family": "hindrance",
    "color": 7,
    "members": [
      "hindrance"
    ],
    "words": [
      {
        "term": "hindrance",
        "meaning": "مانع",
        "example": "The lack of medical insurance is a major hindrance to accessing care.",
        "translation": "کمبود بیمه درمانی مانع اصلی دسترسی به مراقبت است."
      }
    ]
  },
  {
    "family": "homogeneous",
    "color": 8,
    "members": [
      "homogeneous"
    ],
    "words": [
      {
        "term": "homogeneous",
        "meaning": "همگن",
        "example": "The homogeneous population of the study limits the generalizability of the findings.",
        "translation": "جمعیت همگن مطالعه تعمیم‌پذیری یافته‌ها را محدود می‌کند."
      }
    ]
  },
  {
    "family": "identical",
    "color": 1,
    "members": [
      "identical"
    ],
    "words": [
      {
        "term": "identical",
        "meaning": "یکسان",
        "example": "The identical symptoms in both patients suggested a common cause.",
        "translation": "علائم یکسان در هر دو بیمار علت مشترکی را پیشنهاد می‌کرد."
      }
    ]
  },
  {
    "family": "identify",
    "color": 2,
    "members": [
      "identify"
    ],
    "words": [
      {
        "term": "identify",
        "meaning": "شناسایی کردن",
        "example": "The doctor identified the cause of the infection after reviewing the lab results.",
        "translation": "پزشک پس از بررسی نتایج آزمایش علت عفونت را شناسایی کرد."
      }
    ]
  },
  {
    "family": "imminent",
    "color": 3,
    "members": [
      "imminent"
    ],
    "words": [
      {
        "term": "imminent",
        "meaning": "قریب‌الوقوع",
        "example": "The doctor warned that a heart attack was imminent and ordered immediate intervention.",
        "translation": "پزشک هشدار داد که حمله قلبی قریب‌الوقوع است و مداخله فوری را دستور داد."
      }
    ]
  },
  {
    "family": "impart",
    "color": 4,
    "members": [
      "impart"
    ],
    "words": [
      {
        "term": "impart",
        "meaning": "انتقال دادن",
        "example": "The doctor imparted the difficult news with compassion and clarity.",
        "translation": "پزشک خبر دشوار را با شفقت و وضوح منتقل کرد."
      }
    ]
  },
  {
    "family": "impediment",
    "color": 5,
    "members": [
      "impediment"
    ],
    "words": [
      {
        "term": "impediment",
        "meaning": "مانع",
        "example": "The lack of proper equipment was an impediment to timely treatment.",
        "translation": "کمبود تجهیزات مناسب مانعی برای درمان به موقع بود."
      }
    ]
  },
  {
    "family": "impetus",
    "color": 6,
    "members": [
      "impetus"
    ],
    "words": [
      {
        "term": "impetus",
        "meaning": "انگیزه، محرک",
        "example": "The new findings provided the impetus for further research into the disease.",
        "translation": "یافته‌های جدید انگیزه‌ای برای تحقیقات بیشتر درباره بیماری فراهم کرد."
      }
    ]
  },
  {
    "family": "implant",
    "color": 7,
    "members": [
      "implant",
      "implantation"
    ],
    "words": [
      {
        "term": "implant",
        "meaning": "کاشت، ایمپلنت",
        "example": "The surgeon implanted the artificial joint to restore the patient's mobility.",
        "translation": "جراح مفصل مصنوعی را کاشت تا تحرک بیمار را بازیابد."
      },
      {
        "term": "implantation",
        "meaning": "کاشت",
        "example": "The implantation of the device requires a minor surgical procedure.",
        "translation": "کاشت دستگاه نیازمند یک عمل جراحی جزئی است."
      }
    ]
  },
  {
    "family": "imprecise",
    "color": 8,
    "members": [
      "imprecise"
    ],
    "words": [
      {
        "term": "imprecise",
        "meaning": "نادقیق",
        "example": "The imprecise nature of the initial diagnosis required further testing.",
        "translation": "ماهیت نادقیق تشخیص اولیه نیازمند آزمایش‌های بیشتر بود."
      }
    ]
  },
  {
    "family": "improbable",
    "color": 1,
    "members": [
      "improbable"
    ],
    "words": [
      {
        "term": "improbable",
        "meaning": "بعید",
        "example": "The doctor said that a full recovery was improbable given the severity of the injury.",
        "translation": "پزشک گفت بهبود کامل با توجه به شدت آسیب بعید است."
      }
    ]
  },
  {
    "family": "impulsive",
    "color": 2,
    "members": [
      "impulse",
      "impulsive"
    ],
    "words": [
      {
        "term": "impulse",
        "meaning": "تکانه",
        "example": "The nerve impulses travel from the brain to the muscles to initiate movement.",
        "translation": "تکانه‌های عصبی از مغز به عضلات حرکت می‌کنند تا حرکت را آغاز کنند."
      },
      {
        "term": "impulsive",
        "meaning": "تکانشی",
        "example": "The patient's impulsive decision to stop taking the medication led to a relapse.",
        "translation": "تصمیم تکانشی بیمار به قطع دارو منجر به عود شد."
      }
    ]
  },
  {
    "family": "inadvertent",
    "color": 3,
    "members": [
      "inadvertent"
    ],
    "words": [
      {
        "term": "inadvertent",
        "meaning": "ناخواسته",
        "example": "The inadvertent administration of the wrong drug caused serious side effects.",
        "translation": "تجویز ناخواسته داروی اشتباه عوارض جانبی جدی ایجاد کرد."
      }
    ]
  },
  {
    "family": "incompetent",
    "color": 4,
    "members": [
      "incompetence",
      "incompetent"
    ],
    "words": [
      {
        "term": "incompetence",
        "meaning": "بی‌کفایتی",
        "example": "The incompetence of the medical staff resulted in a preventable medical error.",
        "translation": "بی‌کفایتی کارکنان پزشکی منجر به خطای پزشکی قابل پیشگیری شد."
      },
      {
        "term": "incompetent",
        "meaning": "بی‌کفایت",
        "example": "The patient was declared mentally incompetent to make decisions about his care.",
        "translation": "بیمار از نظر ذهنی بی‌کفایت برای تصمیم‌گیری درباره مراقبتش اعلام شد."
      }
    ]
  },
  {
    "family": "incubate",
    "color": 5,
    "members": [
      "incubate"
    ],
    "words": [
      {
        "term": "incubate",
        "meaning": "پرورش دادن (در انکوباتور)",
        "example": "The bacteria were incubated at body temperature to promote growth.",
        "translation": "باکتری‌ها در دمای بدن برای ترویج رشد پرورش داده شدند."
      }
    ]
  },
  {
    "family": "indifferent",
    "color": 6,
    "members": [
      "indifference",
      "indifferent"
    ],
    "words": [
      {
        "term": "indifference",
        "meaning": "بی‌تفاوتی",
        "example": "The patient's indifference to his treatment plan was a cause for concern.",
        "translation": "بی‌تفاوتی بیمار به برنامه درمانی‌اش نگران‌کننده بود."
      },
      {
        "term": "indifferent",
        "meaning": "بی‌تفاوت",
        "example": "The doctor was concerned by the patient's indifferent attitude toward his recovery.",
        "translation": "پزشک از نگرش بی‌تفاوت بیمار نسبت به بهبودی‌اش نگران بود."
      }
    ]
  },
  {
    "family": "infancy",
    "color": 7,
    "members": [
      "infancy"
    ],
    "words": [
      {
        "term": "infancy",
        "meaning": "نوزادی، اوایل",
        "example": "The disease is most common in infancy and early childhood.",
        "translation": "بیماری در نوزادی و اوایل کودکی شایع‌تر است."
      }
    ]
  },
  {
    "family": "infer",
    "color": 8,
    "members": [
      "inference",
      "inferred"
    ],
    "words": [
      {
        "term": "inference",
        "meaning": "استنتاج",
        "example": "The diagnosis was based on clinical inference from the patient's symptoms.",
        "translation": "تشخیص بر اساس استنتاج بالینی از علائم بیمار بود."
      },
      {
        "term": "inferred",
        "meaning": "استنتاج‌شده",
        "example": "The inferred cause of the infection was a contaminated water supply.",
        "translation": "علت استنتاج‌شده عفونت منبع آب آلوده بود."
      }
    ]
  },
  {
    "family": "inferior",
    "color": 1,
    "members": [
      "inferior"
    ],
    "words": [
      {
        "term": "inferior",
        "meaning": "پایین‌تر، فرودست",
        "example": "The inferior vena cava carries blood from the lower body to the heart.",
        "translation": "ورید اجوف تحتانی خون را از نیمه پایینی بدن به قلب می‌برد."
      }
    ]
  },
  {
    "family": "infest",
    "color": 2,
    "members": [
      "infest"
    ],
    "words": [
      {
        "term": "infest",
        "meaning": "آلوده کردن (انگل)",
        "example": "The parasites infested the patient's intestinal tract.",
        "translation": "انگل‌ها دستگاه روده بیمار را آلوده کردند."
      }
    ]
  },
  {
    "family": "infuse",
    "color": 3,
    "members": [
      "infuse"
    ],
    "words": [
      {
        "term": "infuse",
        "meaning": "تزریق کردن",
        "example": "The nurse infused the medication slowly into the patient's vein over two hours.",
        "translation": "پرستار دارو را به آرامی طی دو ساعت به ورید بیمار تزریق کرد."
      }
    ]
  },
  {
    "family": "inhalation",
    "color": 4,
    "members": [
      "inhalation"
    ],
    "words": [
      {
        "term": "inhalation",
        "meaning": "استنشاق",
        "example": "The medication is administered by inhalation to treat the respiratory condition.",
        "translation": "دارو با استنشاق برای درمان بیماری تنفسی تجویز می‌شود."
      }
    ]
  },
  {
    "family": "innocent",
    "color": 5,
    "members": [
      "innocent"
    ],
    "words": [
      {
        "term": "innocent",
        "meaning": "بی‌گناه، خوش‌خیم",
        "example": "The innocent murmur heard in the child's heart was not a sign of disease.",
        "translation": "سوفل خوش‌خیم شنیده‌شده در قلب کودک نشانه بیماری نبود."
      }
    ]
  },
  {
    "family": "inoculate",
    "color": 6,
    "members": [
      "inoculate"
    ],
    "words": [
      {
        "term": "inoculate",
        "meaning": "تلقیح کردن",
        "example": "The children were inoculated against the disease before starting school.",
        "translation": "کودکان قبل از شروع مدرسه در برابر بیماری تلقیح شدند."
      }
    ]
  },
  {
    "family": "insist on",
    "color": 7,
    "members": [
      "insist on"
    ],
    "words": [
      {
        "term": "insist on",
        "meaning": "اصرار کردن بر",
        "example": "The doctor insisted on a complete rest for at least two weeks.",
        "translation": "پزشک بر استراحت کامل حداقل دو هفته اصرار کرد."
      }
    ]
  },
  {
    "family": "insult",
    "color": 8,
    "members": [
      "insult"
    ],
    "words": [
      {
        "term": "insult",
        "meaning": "توهین",
        "example": "The patient perceived the doctor's bluntness as an insult.",
        "translation": "بیمار تندخویی پزشک را توهین تلقی کرد."
      }
    ]
  },
  {
    "family": "intelligence",
    "color": 1,
    "members": [
      "intelligence",
      "intelligible"
    ],
    "words": [
      {
        "term": "intelligence",
        "meaning": "هوش",
        "example": "The patient's intelligence was assessed before the surgery to establish a baseline.",
        "translation": "هوش بیمار قبل از جراحی برای تعیین خط پایه ارزیابی شد."
      },
      {
        "term": "intelligible",
        "meaning": "قابل فهم",
        "example": "The doctor's explanation was intelligible to the patient despite the complex medical terms.",
        "translation": "توضیح پزشک با وجود اصطلاحات پیچیده پزشکی برای بیمار قابل فهم بود."
      }
    ]
  },
  {
    "family": "intermittent",
    "color": 2,
    "members": [
      "intermittent",
      "intermittently"
    ],
    "words": [
      {
        "term": "intermittent",
        "meaning": "متناوب",
        "example": "The patient experienced intermittent chest pain throughout the day.",
        "translation": "بیمار درد قفسه سینه متناوب را در طول روز تجربه کرد."
      },
      {
        "term": "intermittently",
        "meaning": "به طور متناوب",
        "example": "The patient's fever spiked intermittently over the course of the illness.",
        "translation": "تب بیمار در طول بیماری به طور متناوب بالا می‌رفت."
      }
    ]
  },
  {
    "family": "intimate",
    "color": 3,
    "members": [
      "intimate"
    ],
    "words": [
      {
        "term": "intimate",
        "meaning": "نزدیک، صمیمی",
        "example": "The doctor should create an intimate and comfortable environment for the consultation.",
        "translation": "پزشک باید محیطی نزدیک و راحت برای مشاوره ایجاد کند."
      }
    ]
  },
  {
    "family": "intrigue",
    "color": 4,
    "members": [
      "intrigue"
    ],
    "words": [
      {
        "term": "intrigue",
        "meaning": "کنجکاو کردن",
        "example": "The unusual pattern of symptoms intrigued the doctors and prompted further investigation.",
        "translation": "الگوی غیرمعمول علائم پزشکان را کنجکاو کرد و بررسی بیشتر را برانگیخت."
      }
    ]
  },
  {
    "family": "invariable",
    "color": 5,
    "members": [
      "invariable",
      "invariably"
    ],
    "words": [
      {
        "term": "invariable",
        "meaning": "تغییرناپذیر",
        "example": "The invariable progression of the disease made early diagnosis critical.",
        "translation": "پیشرفت تغییرناپذیر بیماری تشخیص زودهنگام را حیاتی کرد."
      },
      {
        "term": "invariably",
        "meaning": "همیشه، به طور تغییرناپذیر",
        "example": "The patient invariably experienced the side effects within the first week of treatment.",
        "translation": "بیمار همیشه عوارض جانبی را در هفته اول درمان تجربه می‌کرد."
      }
    ]
  },
  {
    "family": "investigate",
    "color": 6,
    "members": [
      "investigate"
    ],
    "words": [
      {
        "term": "investigate",
        "meaning": "تحقیق کردن",
        "example": "The hospital decided to investigate the cause of the medical error.",
        "translation": "بیمارستان تصمیم گرفت علت خطای پزشکی را تحقیق کند."
      }
    ]
  },
  {
    "family": "involved in",
    "color": 7,
    "members": [
      "involved in",
      "involvement in"
    ],
    "words": [
      {
        "term": "involved in",
        "meaning": "درگیر در",
        "example": "The immune cells involved in the inflammatory response were identified.",
        "translation": "سلول‌های ایمنی درگیر در پاسخ التهابی شناسایی شدند."
      },
      {
        "term": "involvement in",
        "meaning": "درگیری در",
        "example": "The involvement of the liver in the disease process was confirmed by biopsy.",
        "translation": "درگیری کبد در فرآیند بیماری با بیوپسی تأیید شد."
      }
    ]
  },
  {
    "family": "irritate",
    "color": 8,
    "members": [
      "irritate"
    ],
    "words": [
      {
        "term": "irritate",
        "meaning": "تحریک کردن",
        "example": "The chemical irritates the skin and causes redness and itching.",
        "translation": "ماده شیمیایی پوست را تحریک می‌کند و قرمزی و خارش ایجاد می‌کند."
      }
    ]
  },
  {
    "family": "isolate",
    "color": 1,
    "members": [
      "isolate"
    ],
    "words": [
      {
        "term": "isolate",
        "meaning": "جدا کردن",
        "example": "The patient was isolated to prevent the spread of the infectious disease.",
        "translation": "بیمار برای جلوگیری از گسترش بیماری عفونی جدا شد."
      }
    ]
  },
  {
    "family": "labor",
    "color": 2,
    "members": [
      "labor"
    ],
    "words": [
      {
        "term": "labor",
        "meaning": "زایمان، کار",
        "example": "The patient was in labor for twelve hours before delivery.",
        "translation": "بیمار دوازده ساعت قبل از زایمان در حال زایمان بود."
      }
    ]
  },
  {
    "family": "legible",
    "color": 3,
    "members": [
      "legibility",
      "legible"
    ],
    "words": [
      {
        "term": "legibility",
        "meaning": "خوانایی",
        "example": "The legibility of the prescription is crucial for avoiding medication errors.",
        "translation": "خوانایی نسخه برای جلوگیری از خطاهای دارویی حیاتی است."
      },
      {
        "term": "legible",
        "meaning": "خوانا",
        "example": "The doctor's handwriting was barely legible on the prescription.",
        "translation": "دست‌خط پزشک روی نسخه به سختی خوانا بود."
      }
    ]
  },
  {
    "family": "life-saving",
    "color": 4,
    "members": [
      "life-saving"
    ],
    "words": [
      {
        "term": "life-saving",
        "meaning": "نجات‌بخش",
        "example": "The life-saving surgery was performed within minutes of the patient's arrival.",
        "translation": "جراحی نجات‌بخش ظرف چند دقیقه از ورود بیمار انجام شد."
      }
    ]
  },
  {
    "family": "line",
    "color": 5,
    "members": [
      "line"
    ],
    "words": [
      {
        "term": "line",
        "meaning": "خط، رگه",
        "example": "The surgeon made an incision along the line of the previous scar.",
        "translation": "جراح برشی در امتداد خط جای زخم قبلی ایجاد کرد."
      }
    ]
  },
  {
    "family": "longitudinal",
    "color": 6,
    "members": [
      "longitudinal",
      "longitudinally"
    ],
    "words": [
      {
        "term": "longitudinal",
        "meaning": "طولی",
        "example": "The longitudinal study followed the patients for over ten years.",
        "translation": "مطالعه طولی بیماران را بیش از ده سال دنبال کرد."
      },
      {
        "term": "longitudinally",
        "meaning": "به طور طولی",
        "example": "The artery was examined longitudinally to assess the extent of the blockage.",
        "translation": "شریان به طور طولی برای ارزیابی میزان انسداد بررسی شد."
      }
    ]
  },
  {
    "family": "look up",
    "color": 7,
    "members": [
      "look up"
    ],
    "words": [
      {
        "term": "look up",
        "meaning": "جستجو کردن",
        "example": "The doctor looked up the patient's medical history in the hospital database.",
        "translation": "پزشک سابقه پزشکی بیمار را در پایگاه داده بیمارستان جستجو کرد."
      }
    ]
  },
  {
    "family": "lubricate",
    "color": 8,
    "members": [
      "lubricant",
      "lubricated"
    ],
    "words": [
      {
        "term": "lubricant",
        "meaning": "روان‌کننده",
        "example": "The lubricant reduces friction at the joint and relieves pain.",
        "translation": "روان‌کننده اصطکاک در مفصل را کاهش می‌دهد و درد را تسکین می‌دهد."
      },
      {
        "term": "lubricated",
        "meaning": "روان‌شده",
        "example": "The medical instrument was lubricated before insertion to reduce discomfort.",
        "translation": "ابزار پزشکی قبل از وارد کردن برای کاهش ناراحتی روان شد."
      }
    ]
  },
  {
    "family": "magnify",
    "color": 1,
    "members": [
      "magnify"
    ],
    "words": [
      {
        "term": "magnify",
        "meaning": "بزرگ‌نمایی کردن",
        "example": "The microscope magnifies the cells to allow for detailed examination.",
        "translation": "میکروسکوپ سلول‌ها را بزرگ‌نمایی می‌کند تا معاینه دقیق ممکن شود."
      }
    ]
  },
  {
    "family": "malady",
    "color": 2,
    "members": [
      "malady"
    ],
    "words": [
      {
        "term": "malady",
        "meaning": "بیماری",
        "example": "The physician specializes in treating this chronic malady.",
        "translation": "پزشک در درمان این بیماری مزمن تخصص دارد."
      }
    ]
  },
  {
    "family": "mandate",
    "color": 3,
    "members": [
      "mandate"
    ],
    "words": [
      {
        "term": "mandate",
        "meaning": "الزام، دستور",
        "example": "The government mandate requires all healthcare workers to be vaccinated.",
        "translation": "الزام دولتی همه کارکنان بهداشتی را به واکسیناسیون موظف می‌کند."
      }
    ]
  },
  {
    "family": "manual",
    "color": 4,
    "members": [
      "manual"
    ],
    "words": [
      {
        "term": "manual",
        "meaning": "دستی",
        "example": "The manual adjustment of the wheelchair was necessary after the electrical system failed.",
        "translation": "تنظیم دستی ویلچر پس از خرابی سیستم برقی ضروری بود."
      }
    ]
  },
  {
    "family": "margin",
    "color": 5,
    "members": [
      "margin"
    ],
    "words": [
      {
        "term": "margin",
        "meaning": "حاشیه",
        "example": "The surgeon removed the tumor with a margin of healthy tissue to ensure complete excision.",
        "translation": "جراح تومور را با حاشیه‌ای از بافت سالم برداشت تا برداشتن کامل تضمین شود."
      }
    ]
  },
  {
    "family": "medicate",
    "color": 6,
    "members": [
      "medication"
    ],
    "words": [
      {
        "term": "medication",
        "meaning": "دارو",
        "example": "The patient is taking three different medications for his condition.",
        "translation": "بیمار سه داروی مختلف برای بیماری خود مصرف می‌کند."
      }
    ]
  },
  {
    "family": "merge",
    "color": 7,
    "members": [
      "merge"
    ],
    "words": [
      {
        "term": "merge",
        "meaning": "ادغام شدن",
        "example": "The two hospitals decided to merge to share resources and expertise.",
        "translation": "دو بیمارستان تصمیم گرفتند برای اشتراک منابع و تخصص ادغام شوند."
      }
    ]
  },
  {
    "family": "mislead",
    "color": 8,
    "members": [
      "mislead"
    ],
    "words": [
      {
        "term": "mislead",
        "meaning": "گمراه کردن",
        "example": "Incomplete information can mislead patients about the risks of the treatment.",
        "translation": "اطلاعات ناقص می‌تواند بیماران را درباره خطرات درمان گمراه کند."
      }
    ]
  },
  {
    "family": "modulate",
    "color": 1,
    "members": [
      "module"
    ],
    "words": [
      {
        "term": "module",
        "meaning": "واحد، ماژول",
        "example": "The hospital installed a new software module for managing patient records.",
        "translation": "بیمارستان ماژول نرم‌افزاری جدیدی برای مدیریت سوابق بیماران نصب کرد."
      }
    ]
  },
  {
    "family": "monotonous",
    "color": 2,
    "members": [
      "monotonous"
    ],
    "words": [
      {
        "term": "monotonous",
        "meaning": "یکنواخت",
        "example": "The monotonous routine of bed rest made the patient restless.",
        "translation": "روال یکنواخت استراحت در تخت بیمار را بی‌قرار کرد."
      }
    ]
  },
  {
    "family": "neglect of",
    "color": 3,
    "members": [
      "neglect of"
    ],
    "words": [
      {
        "term": "neglect of",
        "meaning": "غفلت از",
        "example": "The neglect of proper hygiene led to the spread of the infection.",
        "translation": "غفلت از بهداشت مناسب به گسترش عفونت منجر شد."
      }
    ]
  },
  {
    "family": "novice",
    "color": 4,
    "members": [
      "novice"
    ],
    "words": [
      {
        "term": "novice",
        "meaning": "مبتدی",
        "example": "The novice nurse was supervised closely during her first month on the job.",
        "translation": "پرستار مبتدی در ماه اول کارش تحت نظارت دقیق بود."
      }
    ]
  },
  {
    "family": "nutrient",
    "color": 5,
    "members": [
      "nutrient"
    ],
    "words": [
      {
        "term": "nutrient",
        "meaning": "ماده مغذی",
        "example": "The blood carries essential nutrients to all the cells of the body.",
        "translation": "خون مواد مغذی ضروری را به همه سلول‌های بدن می‌رساند."
      }
    ]
  },
  {
    "family": "obligate",
    "color": 6,
    "members": [
      "obligation",
      "obliged"
    ],
    "words": [
      {
        "term": "obligation",
        "meaning": "تعهد",
        "example": "The doctor has an obligation to inform the patient about the potential risks of the treatment.",
        "translation": "پزشک تعهد دارد که بیمار را از خطرات احتمالی درمان مطلع کند."
      },
      {
        "term": "obliged",
        "meaning": "موظف",
        "example": "The hospital is obliged to provide emergency care regardless of the patient's ability to pay.",
        "translation": "بیمارستان موظف است مراقبت اورژانسی را بدون توجه به توانایی پرداخت بیمار ارائه دهد."
      }
    ]
  },
  {
    "family": "obsess",
    "color": 7,
    "members": [
      "obsession",
      "obsessive"
    ],
    "words": [
      {
        "term": "obsession",
        "meaning": "وسواس",
        "example": "The patient's obsession with cleanliness interfered with his daily functioning.",
        "translation": "وسواس بیمار به نظافت با عملکرد روزانه‌اش تداخل داشت."
      },
      {
        "term": "obsessive",
        "meaning": "وسواسی",
        "example": "The obsessive thoughts about the illness consumed the patient's attention.",
        "translation": "افکار وسواسی درباره بیماری توجه بیمار را به خود مشغول کرد."
      }
    ]
  },
  {
    "family": "obsolete",
    "color": 8,
    "members": [
      "obsolete"
    ],
    "words": [
      {
        "term": "obsolete",
        "meaning": "منسوخ",
        "example": "The old diagnostic equipment became obsolete after the introduction of the new technology.",
        "translation": "تجهیزات تشخیصی قدیمی پس از معرفی فناوری جدید منسوخ شد."
      }
    ]
  },
  {
    "family": "obvious",
    "color": 1,
    "members": [
      "obvious"
    ],
    "words": [
      {
        "term": "obvious",
        "meaning": "آشکار",
        "example": "The obvious signs of dehydration required immediate fluid replacement.",
        "translation": "علائم آشکار کم‌آبی نیازمند جایگزینی فوری مایعات بود."
      }
    ]
  },
  {
    "family": "onset",
    "color": 2,
    "members": [
      "onset"
    ],
    "words": [
      {
        "term": "onset",
        "meaning": "شروع، آغاز",
        "example": "The onset of the symptoms was sudden and severe.",
        "translation": "شروع علائم ناگهانی و شدید بود."
      }
    ]
  },
  {
    "family": "opponent",
    "color": 3,
    "members": [
      "opponents"
    ],
    "words": [
      {
        "term": "opponents",
        "meaning": "مخالفان",
        "example": "The opponents of the new health policy argued that it would limit access to care.",
        "translation": "مخالفان سیاست جدید بهداشتی استدلال کردند که دسترسی به مراقبت را محدود می‌کند."
      }
    ]
  },
  {
    "family": "opportunity",
    "color": 4,
    "members": [
      "opportunity"
    ],
    "words": [
      {
        "term": "opportunity",
        "meaning": "فرصت",
        "example": "The early intervention provided an opportunity to prevent the progression of the disease.",
        "translation": "مداخله زودهنگام فرصتی برای جلوگیری از پیشرفت بیماری فراهم کرد."
      }
    ]
  },
  {
    "family": "opposite to",
    "color": 5,
    "members": [
      "opposite to"
    ],
    "words": [
      {
        "term": "opposite to",
        "meaning": "مخالف با",
        "example": "The treatment's effect was opposite to what the researchers had expected.",
        "translation": "اثر درمان مخالف با آنچه محققان انتظار داشتند بود."
      }
    ]
  },
  {
    "family": "oppress",
    "color": 6,
    "members": [
      "oppression"
    ],
    "words": [
      {
        "term": "oppression",
        "meaning": "ستم",
        "example": "The oppression of vulnerable populations in accessing healthcare is a violation of human rights.",
        "translation": "ستم بر جمعیت‌های آسیب‌پذیر در دسترسی به مراقبت‌های بهداشتی نقض حقوق بشر است."
      }
    ]
  },
  {
    "family": "organ",
    "color": 7,
    "members": [
      "organ"
    ],
    "words": [
      {
        "term": "organ",
        "meaning": "اندام",
        "example": "The liver is a vital organ that performs many essential functions.",
        "translation": "کبد یک اندام حیاتی است که عملکردهای ضروری بسیاری را انجام می‌دهد."
      }
    ]
  },
  {
    "family": "origin",
    "color": 8,
    "members": [
      "origin",
      "original",
      "originates"
    ],
    "words": [
      {
        "term": "origin",
        "meaning": "منشأ",
        "example": "The origin of the disease was traced to a genetic mutation.",
        "translation": "منشأ بیماری به یک جهش ژنتیکی ردیابی شد."
      },
      {
        "term": "original",
        "meaning": "اصلی",
        "example": "The original treatment plan was modified after the patient's condition changed.",
        "translation": "برنامه درمانی اصلی پس از تغییر وضعیت بیمار اصلاح شد."
      },
      {
        "term": "originates",
        "meaning": "منشأ می‌گیرد",
        "example": "The infection originates in the respiratory tract and spreads to other organs.",
        "translation": "عفونت از دستگاه تنفسی منشأ می‌گیرد و به اندام‌های دیگر گسترش می‌یابد."
      }
    ]
  },
  {
    "family": "outdated",
    "color": 1,
    "members": [
      "outdated"
    ],
    "words": [
      {
        "term": "outdated",
        "meaning": "قدیمی",
        "example": "The outdated medical equipment was replaced with modern technology.",
        "translation": "تجهیزات پزشکی قدیمی با فناوری مدرن جایگزین شد."
      }
    ]
  },
  {
    "family": "outweigh",
    "color": 2,
    "members": [
      "outweigh"
    ],
    "words": [
      {
        "term": "outweigh",
        "meaning": "برتری داشتن، سنگین‌تر بودن",
        "example": "The benefits of the vaccine far outweigh the risks of side effects.",
        "translation": "مزایای واکسن به مراتب بر خطرات عوارض جانبی برتری دارد."
      }
    ]
  },
  {
    "family": "oversee",
    "color": 3,
    "members": [
      "oversee"
    ],
    "words": [
      {
        "term": "oversee",
        "meaning": "نظارت کردن",
        "example": "The senior physician oversees the care provided by the resident doctors.",
        "translation": "پزشک ارشد بر مراقبت ارائه‌شده توسط پزشکان مقیم نظارت می‌کند."
      }
    ]
  },
  {
    "family": "palpitation",
    "color": 4,
    "members": [
      "palpitation"
    ],
    "words": [
      {
        "term": "palpitation",
        "meaning": "تپش قلب",
        "example": "The patient reported palpitations and chest discomfort during the examination.",
        "translation": "بیمار تپش قلب و ناراحتی قفسه سینه را در طول معاینه گزارش کرد."
      }
    ]
  },
  {
    "family": "participate",
    "color": 5,
    "members": [
      "participants",
      "participation"
    ],
    "words": [
      {
        "term": "participants",
        "meaning": "شرکت‌کنندگان",
        "example": "The participants in the study were monitored for six months after the treatment.",
        "translation": "شرکت‌کنندگان مطالعه شش ماه پس از درمان پایش شدند."
      },
      {
        "term": "participation",
        "meaning": "مشارکت",
        "example": "Active participation in the rehabilitation program is essential for recovery.",
        "translation": "مشارکت فعال در برنامه توان‌بخشی برای بهبودی ضروری است."
      }
    ]
  },
  {
    "family": "pass out",
    "color": 6,
    "members": [
      "pass out"
    ],
    "words": [
      {
        "term": "pass out",
        "meaning": "بیهوش شدن",
        "example": "The patient passed out due to the sudden drop in blood pressure.",
        "translation": "بیمار به دلیل افت ناگهانی فشار خون بیهوش شد."
      }
    ]
  },
  {
    "family": "peculiar",
    "color": 7,
    "members": [
      "peculiar",
      "peculiarity"
    ],
    "words": [
      {
        "term": "peculiar",
        "meaning": "عجیب، خاص",
        "example": "The patient's peculiar symptoms puzzled the medical team.",
        "translation": "علائم عجیب بیمار تیم پزشکی را متحیر کرد."
      },
      {
        "term": "peculiarity",
        "meaning": "ویژگی خاص",
        "example": "The peculiarity of the disease's presentation made diagnosis challenging.",
        "translation": "ویژگی خاص تظاهر بیماری تشخیص را چالش‌برانگیز کرد."
      }
    ]
  },
  {
    "family": "perish",
    "color": 8,
    "members": [
      "perish"
    ],
    "words": [
      {
        "term": "perish",
        "meaning": "هلاک شدن",
        "example": "Many of the cells perished during the prolonged period of oxygen deprivation.",
        "translation": "بسیاری از سلول‌ها در طول دوره طولانی محرومیت از اکسیژن هلاک شدند."
      }
    ]
  },
  {
    "family": "permeate",
    "color": 1,
    "members": [
      "permeate"
    ],
    "words": [
      {
        "term": "permeate",
        "meaning": "نفوذ کردن",
        "example": "The medication permeates the skin and enters the bloodstream gradually.",
        "translation": "دارو به پوست نفوذ می‌کند و به تدریج وارد جریان خون می‌شود."
      }
    ]
  },
  {
    "family": "permit",
    "color": 2,
    "members": [
      "permit"
    ],
    "words": [
      {
        "term": "permit",
        "meaning": "اجازه دادن",
        "example": "The doctor permitted the patient to resume light exercise after two weeks.",
        "translation": "پزشک به بیمار اجازه داد پس از دو هفته ورزش سبک را از سر بگیرد."
      }
    ]
  },
  {
    "family": "pervasive",
    "color": 3,
    "members": [
      "pervasive"
    ],
    "words": [
      {
        "term": "pervasive",
        "meaning": "فراگیر",
        "example": "The pervasive use of antibiotics has contributed to the rise of resistant bacteria.",
        "translation": "استفاده فراگیر از آنتی‌بیوتیک‌ها به افزایش باکتری‌های مقاوم کمک کرده است."
      }
    ]
  },
  {
    "family": "popular",
    "color": 4,
    "members": [
      "popularity",
      "popularize"
    ],
    "words": [
      {
        "term": "popularity",
        "meaning": "محبوبیت",
        "example": "The popularity of the new treatment has grown due to its minimal side effects.",
        "translation": "محبوبیت درمان جدید به دلیل عوارض جانبی حداقلی‌اش افزایش یافته است."
      },
      {
        "term": "popularize",
        "meaning": "رایج کردن",
        "example": "The doctor's articles helped popularize the importance of early screening.",
        "translation": "مقالات پزشک به رایج کردن اهمیت غربالگری زودهنگام کمک کرد."
      }
    ]
  },
  {
    "family": "possess",
    "color": 5,
    "members": [
      "possesses",
      "possession"
    ],
    "words": [
      {
        "term": "possesses",
        "meaning": "داراست",
        "example": "The patient possesses a rare genetic mutation that protects against the disease.",
        "translation": "بیمار یک جهش ژنتیکی نادر دارد که در برابر بیماری محافظت می‌کند."
      },
      {
        "term": "possession",
        "meaning": "مالکیت",
        "example": "The possession of medical records is restricted to authorized personnel.",
        "translation": "مالکیت سوابق پزشکی محدود به پرسنل مجاز است."
      }
    ]
  },
  {
    "family": "postulate",
    "color": 6,
    "members": [
      "postulated"
    ],
    "words": [
      {
        "term": "postulated",
        "meaning": "فرض‌شده",
        "example": "The postulated mechanism of action was confirmed by laboratory experiments.",
        "translation": "مکانیسم عمل فرض‌شده توسط آزمایشات آزمایشگاهی تأیید شد."
      }
    ]
  },
  {
    "family": "priority",
    "color": 7,
    "members": [
      "priority"
    ],
    "words": [
      {
        "term": "priority",
        "meaning": "اولویت",
        "example": "Patient safety is the highest priority in all hospital procedures.",
        "translation": "ایمنی بیمار بالاترین اولویت در همه رویه‌های بیمارستانی است."
      }
    ]
  },
  {
    "family": "proceed",
    "color": 8,
    "members": [
      "proceed"
    ],
    "words": [
      {
        "term": "proceed",
        "meaning": "ادامه دادن",
        "example": "The surgery proceeded without complications despite the patient's age.",
        "translation": "جراحی با وجود سن بیمار بدون عوارض ادامه یافت."
      }
    ]
  },
  {
    "family": "profit",
    "color": 1,
    "members": [
      "profit"
    ],
    "words": [
      {
        "term": "profit",
        "meaning": "سود",
        "example": "The pharmaceutical company's profit increased significantly after the launch of the new drug.",
        "translation": "سود شرکت داروسازی پس از عرضه داروی جدید به طور قابل‌توجهی افزایش یافت."
      }
    ]
  },
  {
    "family": "profound",
    "color": 2,
    "members": [
      "profound"
    ],
    "words": [
      {
        "term": "profound",
        "meaning": "عمیق",
        "example": "The patient experienced a profound sense of relief after the successful surgery.",
        "translation": "بیمار پس از جراحی موفق احساس آسودگی عمیقی را تجربه کرد."
      }
    ]
  },
  {
    "family": "prognosis",
    "color": 3,
    "members": [
      "prognosis"
    ],
    "words": [
      {
        "term": "prognosis",
        "meaning": "پیش‌آگهی",
        "example": "The patient's prognosis improved significantly with the new targeted therapy.",
        "translation": "پیش‌آگهی بیمار با درمان هدفمند جدید به طور قابل‌توجهی بهبود یافت."
      }
    ]
  },
  {
    "family": "prompt",
    "color": 4,
    "members": [
      "prompt"
    ],
    "words": [
      {
        "term": "prompt",
        "meaning": "سریع، فوری",
        "example": "Prompt treatment of the infection is crucial to prevent complications.",
        "translation": "درمان سریع عفونت برای جلوگیری از عوارض حیاتی است."
      }
    ]
  },
  {
    "family": "proper",
    "color": 5,
    "members": [
      "proper",
      "properly"
    ],
    "words": [
      {
        "term": "proper",
        "meaning": "مناسب",
        "example": "Proper wound care is essential to prevent infection.",
        "translation": "مراقبت مناسب از زخم برای جلوگیری از عفونت ضروری است."
      },
      {
        "term": "properly",
        "meaning": "به درستی",
        "example": "The medication must be properly stored to maintain its effectiveness.",
        "translation": "دارو باید به درستی نگهداری شود تا اثربخشی خود را حفظ کند."
      }
    ]
  },
  {
    "family": "provide",
    "color": 6,
    "members": [
      "provide"
    ],
    "words": [
      {
        "term": "provide",
        "meaning": "فراهم کردن",
        "example": "The hospital provides free screening services to the community.",
        "translation": "بیمارستان خدمات غربالگری رایگان به جامعه ارائه می‌دهد."
      }
    ]
  },
  {
    "family": "purify",
    "color": 7,
    "members": [
      "purification"
    ],
    "words": [
      {
        "term": "purification",
        "meaning": "خالص‌سازی",
        "example": "The purification of the water supply is essential to prevent waterborne diseases.",
        "translation": "خالص‌سازی منبع آب برای جلوگیری از بیماری‌های ناشی از آب ضروری است."
      }
    ]
  },
  {
    "family": "query",
    "color": 8,
    "members": [
      "query"
    ],
    "words": [
      {
        "term": "query",
        "meaning": "پرسش، سؤال",
        "example": "The patient's query about the side effects was answered by the pharmacist.",
        "translation": "پرسش بیمار درباره عوارض جانبی توسط داروساز پاسخ داده شد."
      }
    ]
  },
  {
    "family": "rapport",
    "color": 1,
    "members": [
      "rapport"
    ],
    "words": [
      {
        "term": "rapport",
        "meaning": "رابطه صمیمی",
        "example": "The doctor established a good rapport with the patient, which improved communication.",
        "translation": "پزشک رابطه صمیمی خوبی با بیمار برقرار کرد که ارتباط را بهبود بخشید."
      }
    ]
  },
  {
    "family": "reciprocal",
    "color": 2,
    "members": [
      "reciprocal"
    ],
    "words": [
      {
        "term": "reciprocal",
        "meaning": "متقابل",
        "example": "The reciprocal relationship between the doctor and patient is built on trust.",
        "translation": "رابطه متقابل بین پزشک و بیمار بر اعتماد بنا شده است."
      }
    ]
  },
  {
    "family": "recognize",
    "color": 3,
    "members": [
      "recognize"
    ],
    "words": [
      {
        "term": "recognize",
        "meaning": "تشخیص دادن، شناختن",
        "example": "The immune system recognizes and attacks foreign pathogens.",
        "translation": "سیستم ایمنی پاتوژن‌های خارجی را تشخیص می‌دهد و به آن‌ها حمله می‌کند."
      }
    ]
  },
  {
    "family": "recover from",
    "color": 4,
    "members": [
      "recover from"
    ],
    "words": [
      {
        "term": "recover from",
        "meaning": "بهبود یافتن از",
        "example": "The patient recovered from the surgery faster than expected.",
        "translation": "بیمار سریع‌تر از حد انتظار از جراحی بهبود یافت."
      }
    ]
  },
  {
    "family": "recovery",
    "color": 5,
    "members": [
      "recovery"
    ],
    "words": [
      {
        "term": "recovery",
        "meaning": "بهبودی",
        "example": "The patient's recovery was monitored closely during the first week after surgery.",
        "translation": "بهبودی بیمار در هفته اول پس از جراحی به دقت پایش شد."
      }
    ]
  },
  {
    "family": "recur",
    "color": 6,
    "members": [
      "recurrence",
      "recurrent"
    ],
    "words": [
      {
        "term": "recurrence",
        "meaning": "عود",
        "example": "The recurrence of the tumor required a second surgery.",
        "translation": "عود تومور نیازمند جراحی دوم بود."
      },
      {
        "term": "recurrent",
        "meaning": "عودکننده",
        "example": "The recurrent infections suggested an underlying immune deficiency.",
        "translation": "عفونت‌های عودکننده نقص ایمنی زمینه‌ای را پیشنهاد می‌کردند."
      }
    ]
  },
  {
    "family": "reduce",
    "color": 7,
    "members": [
      "reduce"
    ],
    "words": [
      {
        "term": "reduce",
        "meaning": "کاهش دادن",
        "example": "The new drug reduces the frequency of migraines by half.",
        "translation": "داروی جدید فراوانی میگرن را به نصف کاهش می‌دهد."
      }
    ]
  },
  {
    "family": "refine",
    "color": 8,
    "members": [
      "refined"
    ],
    "words": [
      {
        "term": "refined",
        "meaning": "تصفیه‌شده",
        "example": "The refined drug has fewer side effects than the original formulation.",
        "translation": "داروی تصفیه‌شده عوارض جانبی کمتری از فرمول اصلی دارد."
      }
    ]
  },
  {
    "family": "reform",
    "color": 1,
    "members": [
      "reformed",
      "reformers"
    ],
    "words": [
      {
        "term": "reformed",
        "meaning": "اصلاح‌شده",
        "example": "The reformed healthcare system aims to provide universal coverage.",
        "translation": "سیستم بهداشتی اصلاح‌شده هدفش ارائه پوشش همگانی است."
      },
      {
        "term": "reformers",
        "meaning": "اصلاح‌طلبان",
        "example": "The healthcare reformers advocated for greater transparency in hospital pricing.",
        "translation": "اصلاح‌طلبان بهداشتی به دنبال شفافیت بیشتر در قیمت‌گذاری بیمارستان‌ها بودند."
      }
    ]
  },
  {
    "family": "refrain",
    "color": 2,
    "members": [
      "refrain"
    ],
    "words": [
      {
        "term": "refrain",
        "meaning": "خودداری کردن",
        "example": "The patient must refrain from strenuous activity for a month after the surgery.",
        "translation": "بیمار باید یک ماه پس از جراحی از فعالیت شدید خودداری کند."
      }
    ]
  },
  {
    "family": "refuse",
    "color": 3,
    "members": [
      "refuse"
    ],
    "words": [
      {
        "term": "refuse",
        "meaning": "امتناع کردن",
        "example": "The patient refused to take the medication due to the side effects.",
        "translation": "بیمار به دلیل عوارض جانبی از مصرف دارو امتناع کرد."
      }
    ]
  },
  {
    "family": "refute",
    "color": 4,
    "members": [
      "refute"
    ],
    "words": [
      {
        "term": "refute",
        "meaning": "رد کردن",
        "example": "The new evidence refutes the previously accepted theory about the disease's origin.",
        "translation": "شواهد جدید نظریه قبلاً پذیرفته‌شده درباره منشأ بیماری را رد می‌کند."
      }
    ]
  },
  {
    "family": "register",
    "color": 5,
    "members": [
      "registration"
    ],
    "words": [
      {
        "term": "registration",
        "meaning": "ثبت‌نام",
        "example": "The registration of clinical trials is required to ensure transparency.",
        "translation": "ثبت‌نام کارآزمایی‌های بالینی برای اطمینان از شفافیت لازم است."
      }
    ]
  },
  {
    "family": "regular",
    "color": 6,
    "members": [
      "regular"
    ],
    "words": [
      {
        "term": "regular",
        "meaning": "منظم",
        "example": "Regular exercise is important for maintaining cardiovascular health.",
        "translation": "ورزش منظم برای حفظ سلامت قلبی‌عروقی مهم است."
      }
    ]
  },
  {
    "family": "reluctant toward",
    "color": 7,
    "members": [
      "reluctant toward"
    ],
    "words": [
      {
        "term": "reluctant toward",
        "meaning": "بی‌میل نسبت به",
        "example": "The patient was reluctant toward the idea of surgery and sought alternative options.",
        "translation": "بیمار نسبت به ایده جراحی بی‌میل بود و گزینه‌های جایگزین را جستجو کرد."
      }
    ]
  },
  {
    "family": "remit",
    "color": 8,
    "members": [
      "remittent"
    ],
    "words": [
      {
        "term": "remittent",
        "meaning": "فروکش‌کننده",
        "example": "The remittent nature of the fever suggested a specific type of infection.",
        "translation": "ماهیت فروکش‌کننده تب نوع خاصی از عفونت را پیشنهاد می‌کرد."
      }
    ]
  },
  {
    "family": "repulsive",
    "color": 1,
    "members": [
      "repulsive"
    ],
    "words": [
      {
        "term": "repulsive",
        "meaning": "چندش‌آور",
        "example": "The repulsive sight of the wound made the patient nauseous.",
        "translation": "منظره چندش‌آور زخم بیمار را تهوع‌آور کرد."
      }
    ]
  },
  {
    "family": "resent",
    "color": 2,
    "members": [
      "resentful",
      "resents"
    ],
    "words": [
      {
        "term": "resentful",
        "meaning": "خشمگین، دلخور",
        "example": "The patient was resentful toward the doctor who had dismissed his symptoms as trivial.",
        "translation": "بیمار نسبت به پزشکی که علائمش را بی‌اهمیت رد کرده بود دلخور بود."
      },
      {
        "term": "resents",
        "meaning": "دلخور است",
        "example": "The patient resents having to wait for hours to see the specialist.",
        "translation": "بیمار از اینکه ساعاتی برای دیدن متخصص منتظر بماند دلخور است."
      }
    ]
  },
  {
    "family": "reside",
    "color": 3,
    "members": [
      "reside"
    ],
    "words": [
      {
        "term": "reside",
        "meaning": "ساکن بودن",
        "example": "The bacteria reside in the intestinal tract and are part of the normal flora.",
        "translation": "باکتری‌ها در دستگاه روده ساکن هستند و بخشی از فلور طبیعی می‌باشند."
      }
    ]
  },
  {
    "family": "resign",
    "color": 4,
    "members": [
      "resign"
    ],
    "words": [
      {
        "term": "resign",
        "meaning": "استعفا دادن",
        "example": "The hospital director resigned after the scandal over patient safety.",
        "translation": "مدیر بیمارستان پس از رسوایی ایمنی بیماران استعفا داد."
      }
    ]
  },
  {
    "family": "resonance",
    "color": 5,
    "members": [
      "resonance",
      "resonated"
    ],
    "words": [
      {
        "term": "resonance",
        "meaning": "رزونانس",
        "example": "The MRI uses magnetic resonance to produce detailed images of the internal organs.",
        "translation": "MRI از رزونانس مغناطیسی برای تولید تصاویر دقیق از اندام‌های داخلی استفاده می‌کند."
      },
      {
        "term": "resonated",
        "meaning": "طنین‌انداز شده",
        "example": "The doctor's message about the importance of vaccination resonated with the community.",
        "translation": "پیام پزشک درباره اهمیت واکسیناسیون در جامعه طنین‌انداز شد."
      }
    ]
  },
  {
    "family": "resort to",
    "color": 6,
    "members": [
      "resort to"
    ],
    "words": [
      {
        "term": "resort to",
        "meaning": "متوسل شدن به",
        "example": "The doctor had to resort to surgery after all other treatments failed.",
        "translation": "پزشک مجبور شد پس از شکست همه درمان‌های دیگر به جراحی متوسل شود."
      }
    ]
  },
  {
    "family": "respect",
    "color": 7,
    "members": [
      "respect",
      "respectable"
    ],
    "words": [
      {
        "term": "respect",
        "meaning": "احترام",
        "example": "The patient's autonomy and dignity must be respected at all times.",
        "translation": "خودمختاری و کرامت بیمار باید در همه زمان‌ها محترم شمرده شود."
      },
      {
        "term": "respectable",
        "meaning": "محترم",
        "example": "The respectable medical journal published the study's findings.",
        "translation": "مجله پزشکی محترم یافته‌های مطالعه را منتشر کرد."
      }
    ]
  },
  {
    "family": "response",
    "color": 8,
    "members": [
      "response"
    ],
    "words": [
      {
        "term": "response",
        "meaning": "پاسخ",
        "example": "The patient's positive response to the treatment encouraged the medical team.",
        "translation": "پاسخ مثبت بیمار به درمان تیم پزشکی را تشویق کرد."
      }
    ]
  },
  {
    "family": "restrain",
    "color": 1,
    "members": [
      "restrain"
    ],
    "words": [
      {
        "term": "restrain",
        "meaning": "مهار کردن",
        "example": "The nurse had to restrain the agitated patient to prevent injury.",
        "translation": "پرستار مجبور شد بیمار آشفته را برای جلوگیری از آسیب مهار کند."
      }
    ]
  },
  {
    "family": "result from",
    "color": 2,
    "members": [
      "result from"
    ],
    "words": [
      {
        "term": "result from",
        "meaning": "ناشی شدن از",
        "example": "The patient's symptoms result from an autoimmune reaction.",
        "translation": "علائم بیمار از یک واکنش خودایمنی ناشی می‌شوند."
      }
    ]
  },
  {
    "family": "revitalize",
    "color": 3,
    "members": [
      "revitalize"
    ],
    "words": [
      {
        "term": "revitalize",
        "meaning": "احیا کردن",
        "example": "The rehabilitation program aims to revitalize the patient's muscle strength.",
        "translation": "برنامه توان‌بخشی هدفش احیای قدرت عضلانی بیمار است."
      }
    ]
  },
  {
    "family": "ridiculous",
    "color": 4,
    "members": [
      "ridiculous"
    ],
    "words": [
      {
        "term": "ridiculous",
        "meaning": "مسخره",
        "example": "The patient's complaint was dismissed as ridiculous by the hospital staff.",
        "translation": "شکایت بیمار توسط کارکنان بیمارستان مسخره رد شد."
      }
    ]
  },
  {
    "family": "rise",
    "color": 5,
    "members": [
      "rise"
    ],
    "words": [
      {
        "term": "rise",
        "meaning": "افزایش یافتن",
        "example": "The patient's temperature rose to 39 degrees Celsius.",
        "translation": "دمای بیمار به ۳۹ درجه سانتی‌گراد افزایش یافت."
      }
    ]
  },
  {
    "family": "rule out",
    "color": 6,
    "members": [
      "rule out"
    ],
    "words": [
      {
        "term": "rule out",
        "meaning": "رد کردن",
        "example": "The doctor ordered a blood test to rule out infection.",
        "translation": "پزشک آزمایش خون را برای رد عفونت دستور داد."
      }
    ]
  },
  {
    "family": "safeguard",
    "color": 7,
    "members": [
      "safeguard"
    ],
    "words": [
      {
        "term": "safeguard",
        "meaning": "محافظت کردن",
        "example": "The hospital implemented new measures to safeguard patient privacy.",
        "translation": "بیمارستان اقدامات جدیدی برای محافظت از حریم خصوصی بیماران اجرا کرد."
      }
    ]
  },
  {
    "family": "scatter",
    "color": 8,
    "members": [
      "scatter"
    ],
    "words": [
      {
        "term": "scatter",
        "meaning": "پراکنده کردن",
        "example": "The nurse scattered the powder on the wound to promote healing.",
        "translation": "پرستار پودر را روی زخم پراکنده کرد تا بهبود را تسریع کند."
      }
    ]
  },
  {
    "family": "secure",
    "color": 1,
    "members": [
      "secure",
      "securities"
    ],
    "words": [
      {
        "term": "secure",
        "meaning": "ایمن کردن",
        "example": "The patient was secured to the operating table before the surgery began.",
        "translation": "بیمار قبل از شروع جراحی به میز عمل ایمن شد."
      },
      {
        "term": "securities",
        "meaning": "اوراق بهادار",
        "example": "The hospital invested its surplus funds in low-risk securities.",
        "translation": "بیمارستان وجوه مازاد خود را در اوراق بهادار کم‌ریسک سرمایه‌گذاری کرد."
      }
    ]
  },
  {
    "family": "sedate",
    "color": 2,
    "members": [
      "sedative"
    ],
    "words": [
      {
        "term": "sedative",
        "meaning": "آرام‌بخش",
        "example": "The sedative was administered to calm the anxious patient before the procedure.",
        "translation": "آرام‌بخش برای آرام کردن بیمار مضطرب قبل از عمل تجویز شد."
      }
    ]
  },
  {
    "family": "sensible",
    "color": 3,
    "members": [
      "sensible"
    ],
    "words": [
      {
        "term": "sensible",
        "meaning": "منطقی",
        "example": "The sensible approach was to monitor the patient's condition before deciding on surgery.",
        "translation": "رویکرد منطقی پایش وضعیت بیمار قبل از تصمیم‌گیری درباره جراحی بود."
      }
    ]
  },
  {
    "family": "serene",
    "color": 4,
    "members": [
      "serene"
    ],
    "words": [
      {
        "term": "serene",
        "meaning": "آرام",
        "example": "The serene environment of the hospice helped the patient feel at peace.",
        "translation": "محیط آرام آسایشگاه به بیمار کمک کرد احساس آرامش کند."
      }
    ]
  },
  {
    "family": "setback",
    "color": 5,
    "members": [
      "setback"
    ],
    "words": [
      {
        "term": "setback",
        "meaning": "عقب‌گرد",
        "example": "The patient experienced a setback in his recovery after the infection.",
        "translation": "بیمار پس از عفونت عقب‌گردی در بهبودی خود تجربه کرد."
      }
    ]
  },
  {
    "family": "severe",
    "color": 6,
    "members": [
      "severe"
    ],
    "words": [
      {
        "term": "severe",
        "meaning": "شدید",
        "example": "The patient suffered severe abdominal pain after the surgery.",
        "translation": "بیمار پس از جراحی درد شدید شکمی متحمل شد."
      }
    ]
  },
  {
    "family": "shortage",
    "color": 7,
    "members": [
      "shortage"
    ],
    "words": [
      {
        "term": "shortage",
        "meaning": "کمبود",
        "example": "The shortage of donor organs remains a major challenge in transplantation.",
        "translation": "کمبود اعضای اهدایی یک چالش عمده در پیوند اعضا باقی مانده است."
      }
    ]
  },
  {
    "family": "soak",
    "color": 8,
    "members": [
      "soak"
    ],
    "words": [
      {
        "term": "soak",
        "meaning": "خیساندن",
        "example": "The wound should be soaked in warm salt water to promote healing.",
        "translation": "زخم باید در آب نمک گرم خیسانده شود تا بهبود تسریع گردد."
      }
    ]
  },
  {
    "family": "soil",
    "color": 1,
    "members": [
      "soil"
    ],
    "words": [
      {
        "term": "soil",
        "meaning": "خاک",
        "example": "The soil around the hospital was tested for contamination.",
        "translation": "خاک اطراف بیمارستان از نظر آلودگی آزمایش شد."
      }
    ]
  },
  {
    "family": "solidify",
    "color": 2,
    "members": [
      "solidify"
    ],
    "words": [
      {
        "term": "solidify",
        "meaning": "جامد کردن",
        "example": "The bone graft solidified over several months to strengthen the spine.",
        "translation": "پیوند استخوان طی چندین ماه جامد شد تا ستون فقرات را تقویت کند."
      }
    ]
  },
  {
    "family": "spacious",
    "color": 3,
    "members": [
      "spacious"
    ],
    "words": [
      {
        "term": "spacious",
        "meaning": "جادار",
        "example": "The spacious waiting room was designed to accommodate many patients comfortably.",
        "translation": "اتاق انتظار جادار برای پذیرایی راحت از بیماران متعدد طراحی شده بود."
      }
    ]
  },
  {
    "family": "spectrum",
    "color": 4,
    "members": [
      "spectrum"
    ],
    "words": [
      {
        "term": "spectrum",
        "meaning": "طیف",
        "example": "The disease presents a wide spectrum of symptoms ranging from mild to severe.",
        "translation": "بیماری طیف گسترده‌ای از علائم از خفیف تا شدید ارائه می‌دهد."
      }
    ]
  },
  {
    "family": "speed",
    "color": 5,
    "members": [
      "speed"
    ],
    "words": [
      {
        "term": "speed",
        "meaning": "سرعت",
        "example": "The speed of the patient's recovery surprised the medical team.",
        "translation": "سرعت بهبودی بیمار تیم پزشکی را شگفت‌زده کرد."
      }
    ]
  },
  {
    "family": "spoil",
    "color": 6,
    "members": [
      "spoil"
    ],
    "words": [
      {
        "term": "spoil",
        "meaning": "فاسد شدن",
        "example": "The vaccine spoils rapidly if not kept at the correct temperature.",
        "translation": "واکسن در صورت عدم نگهداری در دمای صحیح به سرعت فاسد می‌شود."
      }
    ]
  },
  {
    "family": "stability",
    "color": 7,
    "members": [
      "stability"
    ],
    "words": [
      {
        "term": "stability",
        "meaning": "پایداری",
        "example": "The stability of the patient's condition allowed for transfer to a regular room.",
        "translation": "پایداری وضعیت بیمار اجازه انتقال به اتاق عادی را داد."
      }
    ]
  },
  {
    "family": "standard",
    "color": 8,
    "members": [
      "standardization",
      "standardizes"
    ],
    "words": [
      {
        "term": "standardization",
        "meaning": "استانداردسازی",
        "example": "The standardization of medical protocols improves patient outcomes.",
        "translation": "استانداردسازی پروتکل‌های پزشکی پیامدهای بیماران را بهبود می‌بخشد."
      },
      {
        "term": "standardizes",
        "meaning": "استاندارد می‌کند",
        "example": "The hospital standardizes its safety procedures across all departments.",
        "translation": "بیمارستان رویه‌های ایمنی خود را در همه بخش‌ها استاندارد می‌کند."
      }
    ]
  },
  {
    "family": "strain",
    "color": 1,
    "members": [
      "strain"
    ],
    "words": [
      {
        "term": "strain",
        "meaning": "سویه، فشار",
        "example": "The new strain of the virus is more resistant to existing vaccines.",
        "translation": "سویه جدید ویروس به واکسن‌های موجود مقاوم‌تر است."
      }
    ]
  },
  {
    "family": "structure",
    "color": 2,
    "members": [
      "structure"
    ],
    "words": [
      {
        "term": "structure",
        "meaning": "ساختار",
        "example": "The structure of the bone was examined using a CT scan.",
        "translation": "ساختار استخوان با استفاده از CT اسکن بررسی شد."
      }
    ]
  },
  {
    "family": "submit",
    "color": 3,
    "members": [
      "submit"
    ],
    "words": [
      {
        "term": "submit",
        "meaning": "ارائه دادن",
        "example": "The patient must submit the insurance forms before the treatment begins.",
        "translation": "بیمار باید فرم‌های بیمه را قبل از شروع درمان ارائه دهد."
      }
    ]
  },
  {
    "family": "substitute",
    "color": 4,
    "members": [
      "substitute"
    ],
    "words": [
      {
        "term": "substitute",
        "meaning": "جایگزین کردن",
        "example": "The doctor suggested substituting the brand-name drug with a generic equivalent.",
        "translation": "پزشک پیشنهاد کرد داروی اصلی با معادل ژنریک جایگزین شود."
      }
    ]
  },
  {
    "family": "supremacy",
    "color": 5,
    "members": [
      "supremacy"
    ],
    "words": [
      {
        "term": "supremacy",
        "meaning": "برتری",
        "example": "The supremacy of patient safety over cost considerations is a fundamental principle.",
        "translation": "برتری ایمنی بیمار بر ملاحظات هزینه یک اصل بنیادی است."
      }
    ]
  },
  {
    "family": "susceptible to",
    "color": 6,
    "members": [
      "susceptibility to",
      "susceptible to"
    ],
    "words": [
      {
        "term": "susceptibility to",
        "meaning": "استعداد به",
        "example": "The patient's susceptibility to infections is due to his weakened immune system.",
        "translation": "استعداد بیمار به عفونت‌ها به دلیل سیستم ایمنی ضعیفش است."
      },
      {
        "term": "susceptible to",
        "meaning": "مستعد به",
        "example": "The elderly population is susceptible to severe complications from the flu.",
        "translation": "جمعیت سالمندان مستعد عوارض شدید آنفولانزا هستند."
      }
    ]
  },
  {
    "family": "suspicion",
    "color": 7,
    "members": [
      "suspicion",
      "suspicion about"
    ],
    "words": [
      {
        "term": "suspicion",
        "meaning": "شک",
        "example": "The doctor's suspicion of a hidden infection led to further testing.",
        "translation": "شک پزشک به عفونت پنهان به آزمایش‌های بیشتر منجر شد."
      },
      {
        "term": "suspicion about",
        "meaning": "شک درباره",
        "example": "The patient expressed suspicion about the safety of the new medication.",
        "translation": "بیمار شک درباره ایمنی داروی جدید ابراز کرد."
      }
    ]
  },
  {
    "family": "swallow",
    "color": 8,
    "members": [
      "swallow"
    ],
    "words": [
      {
        "term": "swallow",
        "meaning": "بلعیدن",
        "example": "The patient had difficulty swallowing the medication due to throat swelling.",
        "translation": "بیمار به دلیل تورم گلو در بلعیدن دارو مشکل داشت."
      }
    ]
  },
  {
    "family": "tabulate",
    "color": 1,
    "members": [
      "tabulated",
      "tabulation"
    ],
    "words": [
      {
        "term": "tabulated",
        "meaning": "جدول‌بندی‌شده",
        "example": "The tabulated data allowed the researchers to identify patterns in the results.",
        "translation": "داده‌های جدول‌بندی‌شده به محققان اجازه داد الگوهای نتایج را شناسایی کنند."
      },
      {
        "term": "tabulation",
        "meaning": "جدول‌بندی",
        "example": "The tabulation of the patient's vital signs helped track changes over time.",
        "translation": "جدول‌بندی علائم حیاتی بیمار به پیگیری تغییرات در طول زمان کمک کرد."
      }
    ]
  },
  {
    "family": "tangible",
    "color": 2,
    "members": [
      "tangible"
    ],
    "words": [
      {
        "term": "tangible",
        "meaning": "ملموس",
        "example": "There was a tangible improvement in the patient's mobility after the surgery.",
        "translation": "بهبود ملموسی در تحرک بیمار پس از جراحی مشاهده شد."
      }
    ]
  },
  {
    "family": "trace",
    "color": 3,
    "members": [
      "trace"
    ],
    "words": [
      {
        "term": "trace",
        "meaning": "ردیابی کردن",
        "example": "The researchers traced the source of the outbreak to a contaminated water supply.",
        "translation": "محققان منبع شیوع را به منبع آب آلوده ردیابی کردند."
      }
    ]
  },
  {
    "family": "transfusion",
    "color": 4,
    "members": [
      "transfusion"
    ],
    "words": [
      {
        "term": "transfusion",
        "meaning": "تزریق خون",
        "example": "The patient required a blood transfusion after the surgery due to excessive bleeding.",
        "translation": "بیمار پس از جراحی به دلیل خونریزی بیش از حد نیازمند تزریق خون بود."
      }
    ]
  },
  {
    "family": "transient",
    "color": 5,
    "members": [
      "transient"
    ],
    "words": [
      {
        "term": "transient",
        "meaning": "موقت",
        "example": "The patient experienced transient dizziness after standing up quickly.",
        "translation": "بیمار پس از بلند شدن سریع سرگیجه موقت را تجربه کرد."
      }
    ]
  },
  {
    "family": "tremendous",
    "color": 6,
    "members": [
      "tremendous"
    ],
    "words": [
      {
        "term": "tremendous",
        "meaning": "عظیم",
        "example": "The patient showed tremendous courage during the difficult recovery process.",
        "translation": "بیمار شجاعت عظیمی در طول فرآیند بهبودی دشوار نشان داد."
      }
    ]
  },
  {
    "family": "underline",
    "color": 7,
    "members": [
      "underline"
    ],
    "words": [
      {
        "term": "underline",
        "meaning": "زیر خط کشیدن، تأکید کردن",
        "example": "The findings underline the importance of early detection and treatment.",
        "translation": "یافته‌ها بر اهمیت تشخیص و درمان زودهنگام تأکید می‌کنند."
      }
    ]
  },
  {
    "family": "vacant",
    "color": 8,
    "members": [
      "vacant"
    ],
    "words": [
      {
        "term": "vacant",
        "meaning": "خالی",
        "example": "The vacant hospital beds were reassigned to the emergency department.",
        "translation": "تخت‌های خالی بیمارستان به بخش اورژانس اختصاص داده شدند."
      }
    ]
  },
  {
    "family": "vague",
    "color": 1,
    "members": [
      "vague"
    ],
    "words": [
      {
        "term": "vague",
        "meaning": "مبهم",
        "example": "The patient's description of his symptoms was vague, requiring further questioning.",
        "translation": "توصیف بیمار از علائمش مبهم بود و نیازمند پرسش‌های بیشتر بود."
      }
    ]
  },
  {
    "family": "vibrant",
    "color": 2,
    "members": [
      "vibrant"
    ],
    "words": [
      {
        "term": "vibrant",
        "meaning": "پرطراوت، سرزنده",
        "example": "The patient appeared vibrant and energetic after the successful treatment.",
        "translation": "بیمار پس از درمان موفق سرزنده و پرانرژی به نظر می‌رسید."
      }
    ]
  },
  {
    "family": "vigilant",
    "color": 3,
    "members": [
      "vigilant"
    ],
    "words": [
      {
        "term": "vigilant",
        "meaning": "هوشیار",
        "example": "The nurses must remain vigilant for any signs of deterioration in the patient's condition.",
        "translation": "پرستاران باید در برابر هر نشانه وخامت وضعیت بیمار هوشیار بمانند."
      }
    ]
  },
  {
    "family": "violate",
    "color": 4,
    "members": [
      "violate"
    ],
    "words": [
      {
        "term": "violate",
        "meaning": "نقض کردن",
        "example": "The hospital was fined for violating patient privacy regulations.",
        "translation": "بیمارستان به دلیل نقض مقررات حریم خصوصی بیماران جریمه شد."
      }
    ]
  },
  {
    "family": "virulent",
    "color": 5,
    "members": [
      "virulent"
    ],
    "words": [
      {
        "term": "virulent",
        "meaning": "بسیار مسری، خطرناک",
        "example": "The virulent strain of the bacteria caused a severe outbreak.",
        "translation": "سویه بسیار مسری باکتری باعث شیوع شدیدی شد."
      }
    ]
  },
  {
    "family": "voluntarily",
    "color": 6,
    "members": [
      "voluntarily"
    ],
    "words": [
      {
        "term": "voluntarily",
        "meaning": "به طور داوطلبانه",
        "example": "The patient voluntarily participated in the clinical trial despite the risks.",
        "translation": "بیمار به طور داوطلبانه با وجود خطرات در کارآزمایی بالینی شرکت کرد."
      }
    ]
  },
  {
    "family": "wholesome",
    "color": 7,
    "members": [
      "wholesome"
    ],
    "words": [
      {
        "term": "wholesome",
        "meaning": "سالم، مفید",
        "example": "The hospital provides wholesome meals tailored to the patients' dietary needs.",
        "translation": "بیمارستان وعده‌های غذایی سالم و متناسب با نیازهای غذایی بیماران فراهم می‌کند."
      }
    ]
  },
  {
    "family": "withstand",
    "color": 8,
    "members": [
      "withstand"
    ],
    "words": [
      {
        "term": "withstand",
        "meaning": "تحمل کردن، مقاومت کردن",
        "example": "The new material can withstand extreme temperatures without deforming.",
        "translation": "ماده جدید می‌تواند دماهای شدید را بدون تغییر شکل تحمل کند."
      }
    ]
  }
];
