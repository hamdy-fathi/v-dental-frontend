import type { Language } from "@/lib/unified-data";
import type { ServiceSlug } from "./types";

type Faq = { question: string; answer: string };

export type ServiceDetails = {
  /** Case-insensitive matches against the CMS doctors' English titles ("Consultant in Orthodontics"). */
  doctorKeywords: string[];
  /** Words in a before & after case description (admin → Before & After) that point to this treatment. */
  caseKeywords: string[];
  /** Related blog posts (clean slugs). */
  blogSlugs: string[];
  /** Short label for the "Jump to" links. */
  short: Record<Language, string>;
  /** Label of the treatment's booking button. */
  book: Record<Language, string>;
  /** Photo in /public/images/services. */
  image: string;
  /** Who the treatment is for: three short points. */
  goodFor: Record<Language, string[]>;
  /** Paragraph shown on the treatment's card on the services page. */
  description: Record<Language, string>;
  /** The treatment's question in the services page FAQ. */
  faq: Record<Language, Faq>;
};

/**
 * Section text, photo and FAQ for each treatment on the services page (server only; the footer
 * uses ./catalog.ts). Medical copy: general and conservative, no prices or guarantees.
 */
export const SERVICE_DETAILS: Record<ServiceSlug, ServiceDetails> = {
  "dental-implants": {
    doctorKeywords: ["implant", "oral surgery"],
    caseKeywords: ["implant", "all-on", "زراعة"],
    blogSlugs: ["dental-implants-cairo", "all-on-4-dental-implants-cairo"],
    short: { en: "Implants", ar: "زراعة الأسنان" },
    book: { en: "Book implants", ar: "احجز الزراعة" },
    image: "/images/services/dental-implants-all-on-4-new-cairo.webp",
    goodFor: {
      en: [
        "One missing tooth or several",
        "Loose or uncomfortable dentures",
        "A full arch with All-on-4 / All-on-6",
      ],
      ar: [
        "سن مفقودة أو أكثر",
        "طقم متحرك غير مريح",
        "فك كامل بتقنية All-on-4 أو All-on-6",
      ],
    },
    description: {
      en: "A dental implant is a small titanium post placed in the jawbone to replace the root of a missing tooth. Once it bonds with the bone, it supports a crown, bridge or full set of teeth that stays fixed in place, so you can chew, speak and smile without a removable denture moving around. For patients missing a full arch, All-on-4 and All-on-6 hold a complete fixed bridge on four or six implants.",
      ar: "زراعة الأسنان هي الحل الثابت لتعويض الأسنان المفقودة؛ حيث يُثبَّت جذر صناعي صغير من التيتانيوم داخل عظم الفك، وبعد التحامه بالعظم يحمل تاجًا أو جسرًا أو فكًا كاملًا من الأسنان الثابتة. والنتيجة أسنان تمضغ وتتكلم وتبتسم بها بثقة دون طقم متحرك يزعجك. ولمن فقد أسنان الفك بالكامل، تثبّت تقنية All-on-4 أو All-on-6 فكًا كاملًا من الأسنان الثابتة على أربع أو ست زراعات.",
    },
    faq: {
      en: {
        question: "How long does dental implant treatment take?",
        answer:
          "It depends on your case. Bone healing usually takes a few months before the final teeth are fitted. In some cases, especially All-on-4 / All-on-6, a temporary fixed bridge can be placed soon after surgery. You get a timeline at your consultation.",
      },
      ar: {
        question: "كم تستغرق زراعة الأسنان؟",
        answer:
          "تختلف المدة حسب الحالة؛ فالتحام العظم بالزراعة يستغرق عادةً عدة أشهر قبل تركيب الأسنان النهائية. وفي بعض حالات All-on-4 وAll-on-6 يمكن تركيب أسنان مؤقتة ثابتة بعد الجراحة بوقت قصير. وستعرف الجدول الزمني لحالتك في الاستشارة.",
      },
    },
  },
  "veneers-hollywood-smile": {
    doctorKeywords: ["cosmetic", "esthetic", "aesthetic"],
    caseKeywords: ["veneer", "hollywood", "فينير"],
    blogSlugs: ["snap-on-smile"],
    short: { en: "Veneers", ar: "الفينير" },
    book: { en: "Book veneers", ar: "احجز الفينير" },
    image: "/images/services/emax-veneers-hollywood-smile.webp",
    goodFor: {
      en: [
        "Stains that whitening can’t remove",
        "Chipped, worn or uneven teeth",
        "Small gaps between front teeth",
      ],
      ar: [
        "تصبغات لا يزيلها التبييض",
        "أسنان مكسورة أو متآكلة أو غير متساوية",
        "فراغات بسيطة بين الأسنان الأمامية",
      ],
    },
    description: {
      en: "Veneers are thin, custom-made shells bonded to the front of your teeth to improve their colour, shape, size and alignment. They are a common way to correct stains that whitening can't remove, chipped or worn edges, small gaps and teeth that look uneven. A Hollywood smile is a full smile makeover with veneers on the teeth that show when you smile.",
      ar: "الفينير قشور رفيعة مصممة خصيصًا لك تُلصق على السطح الأمامي للأسنان لتحسين لونها وشكلها وحجمها وتناسقها. وهو حل شائع للتصبغات التي لا يزيلها التبييض، والأسنان المكسورة أو المتآكلة، والفراغات البسيطة، والأسنان غير المتساوية. أما ابتسامة هوليود فهي تجميل شامل للابتسامة بتركيب الفينير على الأسنان التي تظهر عند الابتسام.",
    },
    faq: {
      en: {
        question:
          "What is the difference between veneers and a Hollywood smile?",
        answer:
          "Veneers are the individual shells. A Hollywood smile is a full makeover in which veneers, and sometimes crowns, are placed on the teeth that show when you smile, to create an even, bright result designed around your face.",
      },
      ar: {
        question: "ما الفرق بين الفينير وابتسامة هوليود؟",
        answer:
          "الفينير هو القشور نفسها، أما ابتسامة هوليود فهي خطة تجميل كاملة يُركَّب فيها الفينير (وأحيانًا التيجان) على الأسنان الظاهرة عند الابتسام، للحصول على نتيجة متناسقة ومشرقة تناسب ملامح وجهك.",
      },
    },
  },
  "teeth-whitening": {
    doctorKeywords: ["cosmetic", "esthetic", "aesthetic"],
    caseKeywords: ["whiten", "bleach", "تبييض"],
    blogSlugs: ["professional-teeth-whitening"],
    short: { en: "Whitening", ar: "التبييض" },
    book: { en: "Book whitening", ar: "احجز التبييض" },
    image: "/images/services/teeth-whitening-bright-smile.webp",
    goodFor: {
      en: [
        "Coffee, tea and smoking stains",
        "Teeth that darkened with age",
        "A brighter smile before an event",
      ],
      ar: [
        "تصبغات القهوة والشاي والتدخين",
        "أسنان تغيّر لونها مع العمر",
        "ابتسامة أفتح قبل مناسبة",
      ],
    },
    description: {
      en: "Teeth whitening is a cosmetic treatment that lightens the natural colour of your teeth with a peroxide-based gel. It works on many stains caused by coffee, tea, smoking and ageing, and is one of the simplest ways to refresh your smile without changing the shape of your teeth.",
      ar: "تبييض الأسنان علاج تجميلي يفتّح اللون الطبيعي للأسنان باستخدام جل يحتوي على مادة البيروكسيد. وهو فعال مع كثير من التصبغات الناتجة عن القهوة والشاي والتدخين والتقدم في العمر، ومن أبسط الطرق لتجديد الابتسامة دون تغيير شكل الأسنان.",
    },
    faq: {
      en: {
        question: "Is professional teeth whitening safe?",
        answer:
          "When it follows a dental check-up and is supervised by a dentist, whitening is considered a safe cosmetic treatment. Temporary sensitivity or gum irritation can happen, which is why the gel strength and timing are adjusted for each patient.",
      },
      ar: {
        question: "هل تبييض الأسنان آمن؟",
        answer:
          "عندما يتم بعد الكشف وتحت إشراف طبيب الأسنان، يُعد التبييض علاجًا تجميليًا آمنًا. وقد تحدث حساسية مؤقتة أو تهيج بسيط في اللثة، لذلك يُضبط تركيز الجل ومدة الجلسة لكل مريض.",
      },
    },
  },
  orthodontics: {
    doctorKeywords: ["orthodont"],
    caseKeywords: ["orthodont", "aligner", "braces", "تقويم"],
    blogSlugs: [],
    short: { en: "Orthodontics", ar: "التقويم" },
    book: { en: "Book orthodontics", ar: "احجز التقويم" },
    image: "/images/services/clear-aligners-orthodontics.webp",
    goodFor: {
      en: [
        "Crowded or crooked teeth",
        "Gaps and bite problems",
        "Adults who want discreet aligners",
      ],
      ar: [
        "أسنان مزدحمة أو معوجة",
        "فراغات ومشكلات في العضة",
        "البالغون الراغبون في تقويم شفاف",
      ],
    },
    description: {
      en: "Orthodontic treatment moves teeth gradually into better positions to straighten crooked teeth, close gaps and correct how the upper and lower teeth meet. A healthy bite is easier to keep clean, spreads chewing forces more evenly and can improve the look of your smile. Depending on your case, treatment uses fixed braces or clear aligners.",
      ar: "تقويم الأسنان علاج يحرك الأسنان تدريجيًا إلى أماكن أفضل لترتيب الأسنان المزدحمة أو المعوجة، وغلق الفراغات، وتصحيح طريقة إطباق الفكين العلوي والسفلي. والعضة السليمة أسهل في التنظيف وتوزع ضغط المضغ بشكل أفضل، إلى جانب تحسين شكل الابتسامة. وحسب حالتك يكون العلاج بالتقويم الثابت أو بالتقويم الشفاف.",
    },
    faq: {
      en: {
        question: "Braces or clear aligners: which is better?",
        answer:
          "Both can be effective. Fixed braces work for a wide range of cases, while clear aligners are nearly invisible and removable but need to be worn consistently. Your orthodontist will recommend the option that can achieve your result.",
      },
      ar: {
        question: "أيهما أفضل: التقويم الثابت أم التقويم الشفاف؟",
        answer:
          "كلاهما فعال. التقويم الثابت يناسب مجموعة واسعة من الحالات، بينما التقويم الشفاف شبه غير مرئي ويمكن نزعه لكنه يحتاج إلى التزام بارتدائه. ويرشح لك أخصائي التقويم الخيار الذي يحقق النتيجة المطلوبة.",
      },
    },
  },
  "pediatric-dentistry": {
    doctorKeywords: ["paedodont", "pedodont", "pediatric", "paediatric"],
    caseKeywords: ["child", "kid", "pediatric", "paediatric", "أطفال"],
    blogSlugs: ["paediatric-dentist-cairo"],
    short: { en: "Kids dentistry", ar: "أسنان الأطفال" },
    book: { en: "Book a kids visit", ar: "احجز كشف طفلك" },
    image: "/images/services/pediatric-dentistry-treatment-room.webp",
    goodFor: {
      en: [
        "A first dental visit",
        "Fluoride varnish and fissure sealants",
        "Fillings for baby teeth",
      ],
      ar: [
        "أول زيارة لطبيب الأسنان",
        "الفلورايد والسيلانت للوقاية",
        "حشو أسنان اللبن",
      ],
    },
    description: {
      en: "Pediatric dentistry looks after the teeth, gums and oral habits of children from their first tooth through the teenage years. Baby teeth matter: they help children chew, speak clearly and hold space for the permanent teeth, so early decay or tooth loss can affect the whole smile later on.",
      ar: "يهتم طب أسنان الأطفال بصحة أسنان الطفل ولثته وعاداته منذ ظهور أول سن وحتى سن المراهقة. أسنان اللبن ليست مؤقتة كما يظن البعض، فهي تساعد الطفل على المضغ والنطق السليم، وتحافظ على المسافة اللازمة لظهور الأسنان الدائمة في مكانها الصحيح.",
    },
    faq: {
      en: {
        question: "When should my child first see a dentist?",
        answer:
          "Most dental associations recommend a first visit by the first birthday, or within six months of the first tooth appearing. Early visits are short and help your child get used to the dentist.",
      },
      ar: {
        question: "متى تكون أول زيارة لطفلي عند طبيب الأسنان؟",
        answer:
          "توصي معظم الجمعيات المتخصصة بأن تكون أول زيارة قبل إتمام العام الأول أو خلال ستة أشهر من ظهور أول سن. الزيارات الأولى قصيرة وتساعد الطفل على التعود على طبيب الأسنان.",
      },
    },
  },
  "root-canal-treatment": {
    doctorKeywords: ["endodont"],
    caseKeywords: ["root canal", "endodont", "عصب"],
    blogSlugs: [],
    short: { en: "Root canal", ar: "علاج العصب" },
    book: { en: "Book root canal treatment", ar: "احجز علاج العصب" },
    image: "/images/services/root-canal-treatment-result.webp",
    goodFor: {
      en: [
        "Severe or lingering toothache",
        "Deep decay or a cracked tooth",
        "Swelling around a tooth",
      ],
      ar: [
        "ألم شديد أو مستمر في السن",
        "تسوس عميق أو شرخ في السن",
        "تورم حول السن",
      ],
    },
    description: {
      en: "Root canal treatment, also called endodontic treatment, is needed when the soft tissue inside a tooth (the pulp, or nerve) becomes inflamed or infected, usually because of deep decay, a crack or a large old filling. Left untreated, the infection can cause severe pain and swelling and may eventually lead to losing the tooth.",
      ar: "نحتاج إلى علاج العصب (علاج الجذور) عندما يلتهب لب السن أو يصاب بعدوى، وغالباً يكون السبب تسوساً عميقاً أو شرخاً في السن أو حشوة قديمة كبيرة. إذا تُرك الالتهاب دون علاج فقد يسبب ألماً شديداً وتورماً، وقد ينتهي الأمر بخلع السن.",
    },
    faq: {
      en: {
        question: "Is root canal treatment painful?",
        answer:
          "The procedure is done under local anaesthesia, so most patients feel little more than during a normal filling, and it relieves the pain caused by the infection. Some tenderness for a few days afterwards is common.",
      },
      ar: {
        question: "هل حشو العصب مؤلم؟",
        answer:
          "يتم العلاج تحت تخدير موضعي، لذلك لا يشعر أغلب المرضى بأكثر مما يشعرون به أثناء الحشو العادي، بل إن العلاج يخفف الألم الناتج عن الالتهاب. ومن الطبيعي وجود بعض الألم الخفيف لعدة أيام بعده.",
      },
    },
  },
  "dental-cleaning-checkup": {
    doctorKeywords: [],
    caseKeywords: ["cleaning", "scaling", "polish", "تنظيف"],
    blogSlugs: ["best-dentist-in-cairo-guide"],
    short: { en: "Cleaning", ar: "التنظيف" },
    book: { en: "Book a check-up", ar: "احجز كشف وتنظيف" },
    image: "/images/services/dental-cleaning-checkup.webp",
    goodFor: {
      en: [
        "Bleeding gums or bad breath",
        "Tartar build-up",
        "A routine check-up every 6 months",
      ],
      ar: ["نزيف اللثة أو رائحة الفم", "تراكم الجير", "كشف دوري كل 6 أشهر"],
    },
    description: {
      en: "Even with good brushing, plaque builds up where a toothbrush cannot reach and hardens into tartar (calculus). Tartar irritates the gums and can lead to bleeding, bad breath and gum disease. A professional cleaning removes it, and a regular check-up finds problems such as cavities early, while they are still small and simple to treat.",
      ar: "حتى مع التفريش الجيد، تتراكم طبقة البلاك في أماكن لا تصل إليها الفرشاة ثم تتحول إلى جير. يسبب الجير التهاب اللثة ونزيفها ورائحة الفم الكريهة، وقد يؤدي مع الوقت إلى أمراض اللثة. تنظيف الجير عند طبيب الأسنان يزيله، والكشف الدوري يكتشف المشكلات مثل التسوس مبكراً وهي ما زالت بسيطة وسهلة العلاج.",
    },
    faq: {
      en: {
        question: "How often should I have my teeth professionally cleaned?",
        answer:
          "Most people benefit from a professional cleaning and check-up every six months. Patients with gum disease, braces or implants may be advised to come more often.",
      },
      ar: {
        question: "كل كم شهر يجب تنظيف الأسنان عند الطبيب؟",
        answer:
          "يستفيد أغلب الناس من التنظيف والكشف كل ستة أشهر، وقد ينصح الطبيب مرضى اللثة أو التقويم أو الزراعة بزيارات أقرب.",
      },
    },
  },
  "crowns-bridges": {
    doctorKeywords: ["prosthet", "restorative"],
    caseKeywords: ["crown", "bridge", "تاج", "تيجان", "جسر"],
    blogSlugs: [],
    short: { en: "Crowns", ar: "التركيبات" },
    book: { en: "Book crowns", ar: "احجز التركيبات" },
    image: "/images/services/zirconia-emax-crowns-bridges.webp",
    goodFor: {
      en: [
        "A tooth weakened after root canal treatment",
        "Broken or heavily filled teeth",
        "One or more missing teeth",
      ],
      ar: [
        "سن ضعفت بعد علاج العصب",
        "أسنان مكسورة أو بها حشوات كبيرة",
        "سن مفقودة أو أكثر",
      ],
    },
    description: {
      en: "A crown, often called a cap, covers a damaged tooth completely and restores its shape, strength and appearance. Crowns are used for teeth that are badly decayed, cracked, heavily filled or weakened after root canal treatment, and to improve the look of discoloured or misshapen teeth. A bridge replaces missing teeth by joining an artificial tooth to crowns on the neighbouring teeth or implants. We offer zirconia and E-max.",
      ar: "الطربوش أو التاج يغطي السن التالفة بالكامل ليعيد لها شكلها وقوتها ومظهرها. ويُستخدم للأسنان المتآكلة بالتسوس أو المكسورة أو التي تحتوي على حشوات كبيرة، أو التي أصبحت ضعيفة بعد علاج العصب، كما يحسن شكل الأسنان المتغيرة اللون أو غير المتناسقة. أما الكوبري فيعوّض الأسنان المفقودة بسن صناعية مثبتة على الأسنان المجاورة أو على زراعات، ونوفر تركيبات الزيركون والإي ماكس.",
    },
    faq: {
      en: {
        question: "What is the difference between zirconia and E-max crowns?",
        answer:
          "Zirconia is extremely strong and is often chosen for back teeth and bridges. E-max is a glass-ceramic with very natural translucency, which makes it popular for front teeth. Your dentist will recommend the material that suits the position of the tooth and your bite.",
      },
      ar: {
        question: "ما الفرق بين طربوش الزيركون والإي ماكس؟",
        answer:
          "الزيركون خامة قوية جداً وغالباً ما تُختار للأسنان الخلفية والكباري، أما الإي ماكس فهو خزف زجاجي بشفافية طبيعية تجعله مناسباً للأسنان الأمامية. سيرشح لك الطبيب الخامة المناسبة حسب مكان السن وطبيعة إطباقك.",
      },
    },
  },
};
