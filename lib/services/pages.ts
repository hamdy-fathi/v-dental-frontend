import type { Language } from "@/lib/unified-data";
import type { ServiceSlug } from "./types";

export type ServicePageContent = {
  /** <title> and meta description. Title ≤ 60 characters, description 120–155 characters. */
  seo: Record<Language, { title: string; description: string }>;
  /** Page H1, ≤ 70 characters, names the treatment and the areas (New Cairo / Fifth Settlement, Nasr City). */
  h1: Record<Language, string>;
  /** Hero intro under the H1: 1–2 sentences, ≤ 230 characters. */
  lead: Record<Language, string>;
  /** How the treatment works: 4–5 steps in order. */
  steps: Record<Language, { title: string; text: string }[]>;
  /** 3 extra FAQs (the one in details.ts is shown too, so don't repeat it). */
  faqs: Record<Language, { question: string; answer: string }[]>;
};

/**
 * Extra text for each treatment's own page (/services/<slug>): SEO, hero, steps and FAQs. It
 * complements ./catalog.ts and ./details.ts. Medical copy: general and conservative, no prices,
 * statistics or guarantees.
 */
export const SERVICE_PAGES: Record<ServiceSlug, ServicePageContent> = {
  "dental-implants": {
    seo: {
      en: {
        title: "Dental Implants in New Cairo & Nasr City – V Dental",
        description:
          "Dental implants and All-on-4 fixed teeth in New Cairo and Nasr City, planned with CBCT 3D scans. Book your implant consultation at V Dental on WhatsApp.",
      },
      ar: {
        title: "زراعة الأسنان في التجمع الخامس ومدينة نصر – V Dental",
        description:
          "زراعة الأسنان وتقنية All-on-4 لأسنان ثابتة في التجمع الخامس ومدينة نصر، بتخطيط دقيق بأشعة CBCT ثلاثية الأبعاد. احجز استشارة الزراعة في V Dental عبر واتساب.",
      },
    },
    h1: {
      en: "Dental Implants & All-on-4 in New Cairo & Nasr City",
      ar: "زراعة الأسنان و All-on-4 في التجمع الخامس ومدينة نصر",
    },
    lead: {
      en: "Replace missing teeth with fixed teeth on implants, from a single tooth to a full arch with All-on-4 or All-on-6. Treatment starts with an examination and a CBCT 3D scan at our New Cairo or Nasr City branch.",
      ar: "عوّض أسنانك المفقودة بأسنان ثابتة على زراعات، من سن واحدة حتى فك كامل بتقنية All-on-4 أو All-on-6. ويبدأ العلاج بكشف وأشعة CBCT ثلاثية الأبعاد في فرعنا بالتجمع الخامس أو مدينة نصر.",
    },
    steps: {
      en: [
        {
          title: "Consultation and examination",
          text: "Your dentist examines your mouth, listens to what you would like to achieve and asks about your general health and any medicines you take.",
        },
        {
          title: "CBCT 3D scan and treatment plan",
          text: "A CBCT 3D scan shows the bone where the teeth are missing. Your dentist then explains the plan, the number of implants and the expected timeline.",
        },
        {
          title: "Implant placement",
          text: "The implants are placed under local anaesthesia, using guided surgery where your plan calls for it. In some All-on-4 and All-on-6 cases, temporary fixed teeth can be fitted shortly afterwards.",
        },
        {
          title: "Healing and bonding with the bone",
          text: "Over the following months the implants usually bond with the jawbone. You may wear a temporary tooth or bridge during this time.",
        },
        {
          title: "Final teeth and follow-up",
          text: "Once healing is complete, your final crown, bridge or full-arch teeth are fitted. Regular check-ups and cleaning help keep the implants and gums healthy.",
        },
      ],
      ar: [
        {
          title: "الاستشارة والكشف",
          text: "يفحص الطبيب فمك ويستمع إلى ما تريد تحقيقه، ويسألك عن حالتك الصحية العامة والأدوية التي تتناولها.",
        },
        {
          title: "أشعة CBCT وخطة العلاج",
          text: "توضح أشعة CBCT ثلاثية الأبعاد حالة العظم في مكان الأسنان المفقودة، ثم يشرح لك الطبيب الخطة وعدد الزراعات والمدة المتوقعة.",
        },
        {
          title: "تثبيت الزراعات",
          text: "تُثبَّت الزراعات تحت تخدير موضعي، وبالجراحة الموجهة عندما تتطلبها الخطة. وفي بعض حالات All-on-4 وAll-on-6 يمكن تركيب أسنان ثابتة مؤقتة خلال فترة قصيرة من الجراحة.",
        },
        {
          title: "فترة الالتحام بالعظم",
          text: "خلال الأشهر التالية تلتحم الزراعات عادةً بعظم الفك، وقد تستخدم سنًا أو جسرًا مؤقتًا خلال هذه الفترة.",
        },
        {
          title: "الأسنان النهائية والمتابعة",
          text: "بعد اكتمال الالتحام تُركَّب التيجان أو الجسور أو أسنان الفك الكامل النهائية، وتساعد زيارات الكشف والتنظيف الدورية على الحفاظ على الزراعات واللثة.",
        },
      ],
    },
    faqs: {
      en: [
        {
          question: "Does getting a dental implant hurt?",
          answer:
            "Implants are placed under local anaesthesia, and most patients describe a feeling of pressure rather than pain during the procedure. Swelling and soreness are common in the first few days after surgery and are usually managed with the medicines your dentist recommends. Your dentist will explain what to expect at your consultation.",
        },
        {
          question: "Am I a suitable candidate for dental implants?",
          answer:
            "Most healthy adults who have lost one or more teeth can be considered for implants. Before recommending treatment, your dentist checks your gums, the bone on your CBCT scan and factors such as smoking or uncontrolled diabetes. Book a consultation to find out what suits your case.",
        },
        {
          question: "How long do dental implants last?",
          answer:
            "With good oral hygiene and regular check-ups, implants can last for many years. The crown or bridge on top may need maintenance or replacement over time. Smoking and gum disease can shorten an implant's life, so aftercare matters.",
        },
      ],
      ar: [
        {
          question: "هل زراعة الأسنان مؤلمة؟",
          answer:
            "تُجرى الزراعة تحت تخدير موضعي، لذلك يشعر أغلب المرضى بضغط وليس بألم أثناء الجراحة. ومن الطبيعي حدوث تورم وألم خفيف لبضعة أيام بعدها، ويُخفَّف عادةً بالأدوية التي يصفها الطبيب. وسيشرح لك الطبيب ما تتوقعه في الاستشارة.",
        },
        {
          question: "هل أنا مناسب لزراعة الأسنان؟",
          answer:
            "يمكن لأغلب البالغين الأصحاء الذين فقدوا سنًا أو أكثر التفكير في الزراعة. وقبل التوصية بالعلاج يفحص الطبيب اللثة والعظم في أشعة CBCT، ويراجع عوامل مثل التدخين أو مرض السكري غير المنضبط. احجز استشارة لتعرف الأنسب لحالتك.",
        },
        {
          question: "كم تدوم زراعة الأسنان؟",
          answer:
            "مع العناية الجيدة بنظافة الفم والكشف الدوري، يمكن أن تدوم الزراعة سنوات طويلة. وقد يحتاج التاج أو الجسر المركب عليها إلى صيانة أو تغيير مع الوقت. والتدخين وأمراض اللثة قد يقصّران عمر الزراعة، لذلك تُعد العناية بعد العلاج مهمة.",
        },
      ],
    },
  },
  "veneers-hollywood-smile": {
    seo: {
      en: {
        title: "Hollywood Smile Veneers in New Cairo & Nasr City – V Dental",
        description:
          "Custom E-max veneers and Hollywood smile makeovers in New Cairo and Nasr City, planned around your face. Book a veneers consultation on WhatsApp.",
      },
      ar: {
        title: "فينير وابتسامة هوليود في التجمع الخامس ومدينة نصر – V Dental",
        description:
          "فينير E-max مصمم خصيصًا لك وابتسامة هوليود تناسب ملامح وجهك في التجمع الخامس ومدينة نصر. احجز استشارة الفينير في V Dental عبر واتساب.",
      },
    },
    h1: {
      en: "Veneers & Hollywood Smile in New Cairo & Nasr City",
      ar: "الفينير وابتسامة هوليود في التجمع الخامس ومدينة نصر",
    },
    lead: {
      en: "Custom E-max veneers to refine the colour, shape and balance of your smile. Your dentist plans the result digitally around your face and agrees it with you before the veneers are made.",
      ar: "قشور فينير E-max مصممة خصيصًا لك لتحسين لون ابتسامتك وشكلها وتناسقها. ويخطط الطبيب النتيجة رقميًا حول ملامح وجهك ويتفق معك عليها قبل تصنيع الفينير.",
    },
    steps: {
      en: [
        {
          title: "Smile consultation",
          text: "Your dentist examines your teeth and gums, listens to what you would like to change and checks whether veneers suit you or another option would be better.",
        },
        {
          title: "Digital smile planning",
          text: "Your new smile is planned digitally around your face. You agree on the shape, length and shade with your dentist before any work begins.",
        },
        {
          title: "Preparing the teeth",
          text: "In most cases a thin layer of enamel is reshaped so the veneers sit naturally, and an impression is taken for the lab. Temporary veneers may be fitted while yours are made.",
        },
        {
          title: "Bonding the veneers",
          text: "At the next visit your dentist checks the fit and shade, bonds each veneer to its tooth and adjusts your bite.",
        },
        {
          title: "Aftercare and check-ups",
          text: "Brush and floss as usual, attend regular check-ups and avoid biting very hard objects. Tell your dentist if you grind your teeth.",
        },
      ],
      ar: [
        {
          title: "استشارة الابتسامة",
          text: "يفحص الطبيب أسنانك ولثتك ويستمع إلى ما تريد تغييره، ويحدد إن كان الفينير مناسبًا لك أم أن هناك خيارًا أفضل.",
        },
        {
          title: "تخطيط الابتسامة رقميًا",
          text: "تُخطَّط ابتسامتك الجديدة رقميًا لتناسب ملامح وجهك، وتتفق مع الطبيب على الشكل والطول واللون قبل بدء العمل.",
        },
        {
          title: "تجهيز الأسنان",
          text: "في أغلب الحالات تُحف طبقة رقيقة من المينا ليجلس الفينير بشكل طبيعي، ثم يُؤخذ مقاس الأسنان للمعمل. وقد يُركَّب فينير مؤقت لحين تجهيز الفينير النهائي.",
        },
        {
          title: "تثبيت الفينير",
          text: "في الزيارة التالية يتأكد الطبيب من المقاس واللون، ثم يلصق كل قشرة على سنها ويضبط العضة.",
        },
        {
          title: "العناية والمتابعة",
          text: "نظّف أسنانك بالفرشاة والخيط كالمعتاد، والتزم بالكشف الدوري، وتجنب العض على الأشياء الصلبة. وأخبر طبيبك إذا كنت تعاني من صرير الأسنان.",
        },
      ],
    },
    faqs: {
      en: [
        {
          question: "How long do E-max veneers last?",
          answer:
            "With good care, ceramic veneers such as E-max usually last many years. Like natural teeth, they can chip or wear over time and may eventually need replacing. Regular check-ups and avoiding biting hard objects help them last longer.",
        },
        {
          question: "Do veneers damage your natural teeth?",
          answer:
            "Veneers usually require removing a thin layer of enamel so they fit naturally, and this step cannot be reversed. Your dentist keeps the preparation as conservative as your case allows and explains it before you decide. Book a consultation to discuss whether veneers are right for you.",
        },
        {
          question: "Can veneers be whitened later?",
          answer:
            "No. Veneers keep their colour and do not respond to whitening gel. If you would like your natural teeth lighter too, whitening is usually done before the veneer shade is chosen.",
        },
      ],
      ar: [
        {
          question: "كم يدوم فينير E-max؟",
          answer:
            "مع العناية الجيدة يدوم الفينير الخزفي مثل E-max عادةً سنوات عديدة. ومثل الأسنان الطبيعية قد يتعرض للكسر أو التآكل مع الوقت ويحتاج إلى تغيير في النهاية. ويساعد الكشف الدوري وتجنب العض على الأشياء الصلبة على إطالة عمره.",
        },
        {
          question: "هل يضر الفينير بالأسنان الطبيعية؟",
          answer:
            "يتطلب تركيب الفينير عادةً إزالة طبقة رقيقة من المينا ليجلس بشكل طبيعي، وهذه الخطوة لا يمكن التراجع عنها. ويحافظ الطبيب على أكبر قدر ممكن من السن حسب حالتك ويشرح لك ذلك قبل أن تقرر. احجز استشارة لتعرف إن كان الفينير مناسبًا لك.",
        },
        {
          question: "هل يمكن تبييض الفينير لاحقًا؟",
          answer:
            "لا، فالفينير يحتفظ بلونه ولا يتأثر بجل التبييض. لذلك إذا أردت تفتيح أسنانك الطبيعية أيضًا، يُجرى التبييض عادةً قبل اختيار لون الفينير.",
        },
      ],
    },
  },
  "teeth-whitening": {
    seo: {
      en: {
        title: "Teeth Whitening in New Cairo & Nasr City – V Dental",
        description:
          "Professional teeth whitening in New Cairo and Nasr City, in the clinic or at home with custom trays, supervised by a dentist. Book on WhatsApp at V Dental.",
      },
      ar: {
        title: "تبييض الأسنان في التجمع الخامس ومدينة نصر – V Dental",
        description:
          "تبييض الأسنان الاحترافي في التجمع الخامس ومدينة نصر بالعيادة أو بالمنزل بقوالب مخصصة وتحت إشراف الطبيب. احجز جلسة التبييض في V Dental عبر واتساب.",
      },
    },
    h1: {
      en: "Teeth Whitening in New Cairo & Nasr City",
      ar: "تبييض الأسنان في التجمع الخامس ومدينة نصر",
    },
    lead: {
      en: "Lift coffee, tea and smoking stains with professional whitening in the clinic or at home with custom trays. A dentist checks your teeth first and adjusts the treatment to help limit sensitivity.",
      ar: "تخلّص من تصبغات القهوة والشاي والتدخين بتبييض احترافي في العيادة أو في المنزل بقوالب مخصصة. ويفحص الطبيب أسنانك أولًا ويضبط العلاج للحد من الحساسية.",
    },
    steps: {
      en: [
        {
          title: "Check-up and cleaning",
          text: "Your dentist checks for decay, gum problems and old fillings, and a cleaning removes tartar and surface stains so the gel can work evenly.",
        },
        {
          title: "Shade check and choosing a method",
          text: "Your current shade is recorded, and your dentist explains the result you can expect and whether in-clinic whitening, take-home whitening or both suit you.",
        },
        {
          title: "In-clinic session or custom trays",
          text: "In the clinic the gel is applied with your gums protected, often in a single visit. For home whitening, custom trays are made for you to wear as instructed.",
        },
        {
          title: "Aftercare",
          text: "For the first day or two, cut down on coffee, tea, dark soft drinks and smoking. Mild sensitivity is common and usually settles within a few days.",
        },
        {
          title: "Keeping your result",
          text: "Regular cleaning and fewer staining drinks help the shade last. Your dentist can advise on occasional top-up whitening when needed.",
        },
      ],
      ar: [
        {
          title: "الكشف والتنظيف",
          text: "يفحص الطبيب أسنانك بحثًا عن التسوس ومشكلات اللثة والحشوات القديمة، ثم يُزال الجير والتصبغات السطحية ليعمل الجل بشكل متساوٍ.",
        },
        {
          title: "تحديد اللون واختيار الطريقة",
          text: "يُسجَّل لون أسنانك الحالي، ويشرح لك الطبيب النتيجة المتوقعة وهل يناسبك التبييض بالعيادة أو بالمنزل أو كلاهما.",
        },
        {
          title: "جلسة العيادة أو القوالب المنزلية",
          text: "في العيادة يوضع الجل مع حماية اللثة، وغالبًا في زيارة واحدة. وللتبييض المنزلي تُصنع قوالب مخصصة لأسنانك تستخدمها حسب تعليمات الطبيب.",
        },
        {
          title: "العناية بعد التبييض",
          text: "في أول يوم أو يومين قلّل القهوة والشاي والمشروبات الغازية الداكنة والتدخين. والحساسية الخفيفة شائعة وتزول عادةً خلال أيام قليلة.",
        },
        {
          title: "الحفاظ على النتيجة",
          text: "يساعد التنظيف الدوري وتقليل المشروبات الملونة على ثبات اللون، ويمكن أن ينصحك الطبيب بجلسات تنشيط عند الحاجة.",
        },
      ],
    },
    faqs: {
      en: [
        {
          question: "How long do teeth whitening results last?",
          answer:
            "Results often last from several months to a few years, depending on your habits. Coffee, tea and smoking bring stains back sooner, while regular cleaning helps. Your dentist can advise on occasional top-up treatments.",
        },
        {
          question:
            "Will whitening change the colour of my crowns, fillings or veneers?",
          answer:
            "No. Whitening gel lightens natural teeth only, so crowns, veneers and tooth-coloured fillings keep their shade. If they show at the front, your dentist will discuss whether to replace them after whitening so they match.",
        },
        {
          question: "In-clinic or take-home whitening: which should I choose?",
          answer:
            "In-clinic whitening gives a faster result, often in one visit. Take-home trays usually work gradually over one to two weeks and are also useful for top-ups later. Your dentist will recommend the option, or a combination, that suits your teeth and sensitivity.",
        },
      ],
      ar: [
        {
          question: "كم تدوم نتيجة تبييض الأسنان؟",
          answer:
            "تدوم النتيجة غالبًا من عدة أشهر إلى بضع سنوات حسب عاداتك؛ فالقهوة والشاي والتدخين تعيد التصبغات أسرع، بينما يساعد التنظيف الدوري على الحفاظ عليها. ويمكن أن ينصحك الطبيب بجلسات تنشيط عند الحاجة.",
        },
        {
          question: "هل يغيّر التبييض لون التركيبات أو الحشوات أو الفينير؟",
          answer:
            "لا، فجل التبييض يفتّح الأسنان الطبيعية فقط، وتحتفظ التيجان والفينير والحشوات بلون الأسنان بلونها كما هو. وإذا كانت ظاهرة في الأسنان الأمامية، سيناقش معك الطبيب إمكانية تغييرها بعد التبييض لتتناسق مع اللون الجديد.",
        },
        {
          question: "التبييض بالعيادة أم بالمنزل: أيهما أختار؟",
          answer:
            "التبييض بالعيادة يعطي نتيجة أسرع، غالبًا في زيارة واحدة، أما القوالب المنزلية فتعمل تدريجيًا خلال أسبوع إلى أسبوعين عادةً، وتفيد أيضًا في جلسات التنشيط لاحقًا. وسيرشح لك الطبيب الطريقة أو الجمع بينهما حسب أسنانك ودرجة الحساسية.",
        },
      ],
    },
  },
  orthodontics: {
    seo: {
      en: {
        title: "Braces & Clear Aligners in New Cairo & Nasr City – V Dental",
        description:
          "Fixed braces and clear aligners in New Cairo and Nasr City, planned by an orthodontist for your bite. Book your consultation at V Dental on WhatsApp.",
      },
      ar: {
        title: "تقويم الأسنان في التجمع الخامس ومدينة نصر – V Dental",
        description:
          "تقويم الأسنان الثابت والتقويم الشفاف في التجمع الخامس ومدينة نصر بخطة يضعها أخصائي تقويم لأسنانك وعضتك. احجز استشارة التقويم في V Dental عبر واتساب.",
      },
    },
    h1: {
      en: "Orthodontics & Clear Aligners in New Cairo & Nasr City",
      ar: "تقويم الأسنان والتقويم الشفاف في التجمع الخامس ومدينة نصر",
    },
    lead: {
      en: "Straighten crowded teeth, close gaps and improve your bite with braces or clear aligners. An orthodontist examines your teeth and jaws and plans the option that suits your case and lifestyle.",
      ar: "رتّب أسنانك المزدحمة وأغلق الفراغات وحسّن عضتك بالتقويم الثابت أو التقويم الشفاف. ويفحص أخصائي التقويم أسنانك وفكيك ويضع الخطة التي تناسب حالتك وأسلوب حياتك.",
    },
    steps: {
      en: [
        {
          title: "Orthodontic consultation",
          text: "The orthodontist examines your teeth, bite and jaws, talks through your goals and explains whether braces, clear aligners or both could work for you.",
        },
        {
          title: "X-rays, records and plan",
          text: "X-rays, photos and records of your teeth are taken. Your orthodontist uses them to plan the tooth movements and estimate how long treatment may take.",
        },
        {
          title: "Fitting braces or aligners",
          text: "Braces are bonded to the teeth in one visit, or you receive your first clear aligners with instructions to wear them for most of the day and night.",
        },
        {
          title: "Regular progress visits",
          text: "You visit every few weeks so the orthodontist can adjust your braces, or check your progress and give you your next aligners.",
        },
        {
          title: "Retainers to keep the result",
          text: "Once the teeth reach their new positions, retainers are fitted to stop them moving back. Wearing them as advised protects your result.",
        },
      ],
      ar: [
        {
          title: "استشارة التقويم",
          text: "يفحص أخصائي التقويم أسنانك وعضتك وفكيك، ويناقش معك أهدافك، ويوضح إن كان التقويم الثابت أو الشفاف أو كلاهما مناسبًا لك.",
        },
        {
          title: "الأشعة والسجلات والخطة",
          text: "تُؤخذ أشعة وصور وسجلات لأسنانك، ويستخدمها الأخصائي لتخطيط حركة الأسنان وتقدير المدة المتوقعة للعلاج.",
        },
        {
          title: "تركيب التقويم أو استلام القوالب",
          text: "يُثبَّت التقويم الثابت على الأسنان في زيارة واحدة، أو تستلم أول مجموعة من قوالب التقويم الشفاف مع تعليمات ارتدائها معظم اليوم والليل.",
        },
        {
          title: "زيارات المتابعة المنتظمة",
          text: "تزور العيادة كل بضعة أسابيع ليضبط الأخصائي التقويم الثابت، أو ليتابع تقدمك ويسلمك القوالب الشفافة التالية.",
        },
        {
          title: "المثبت للحفاظ على النتيجة",
          text: "عندما تصل الأسنان إلى أماكنها الجديدة يُركَّب مثبت (ريتينر) يمنع عودتها، والالتزام بارتدائه كما ينصح الطبيب يحمي النتيجة.",
        },
      ],
    },
    faqs: {
      en: [
        {
          question: "How long does orthodontic treatment take?",
          answer:
            "It depends on how far the teeth need to move. Many cases take around one to two years, while mild cases can be shorter and complex ones longer. Your orthodontist will give you an estimate after examining you.",
        },
        {
          question: "Am I too old for braces or aligners?",
          answer:
            "There is no upper age limit as long as your teeth and gums are healthy, and many adults straighten their teeth with clear aligners or braces. Your gums are checked first, and any gum problems are treated before orthodontic treatment starts.",
        },
        {
          question: "Do braces or aligners hurt?",
          answer:
            "Most people feel pressure or soreness for a few days after braces are fitted or adjusted, or when starting a new set of aligners, and this usually eases quickly. Braces can also rub the cheeks at first until you get used to them. Your orthodontist will show you how to manage any discomfort.",
        },
      ],
      ar: [
        {
          question: "كم تستغرق مدة تقويم الأسنان؟",
          answer:
            "تعتمد المدة على مقدار الحركة التي تحتاجها الأسنان. تستغرق كثير من الحالات من سنة إلى سنتين تقريبًا، وقد تكون الحالات البسيطة أقصر والمعقدة أطول. وسيعطيك أخصائي التقويم مدة تقديرية بعد الكشف.",
        },
        {
          question: "هل يمكن تقويم الأسنان للكبار؟",
          answer:
            "نعم، لا يوجد حد أعلى للعمر ما دامت الأسنان واللثة سليمة، ويقوّم كثير من البالغين أسنانهم بالتقويم الشفاف أو الثابت. وتُفحص اللثة أولًا، وتُعالج أي مشكلة فيها قبل بدء التقويم.",
        },
        {
          question: "هل التقويم مؤلم؟",
          answer:
            "يشعر أغلب المرضى بضغط أو ألم خفيف لبضعة أيام بعد تركيب التقويم أو ضبطه أو عند بدء مجموعة جديدة من القوالب، ويخف ذلك عادةً بسرعة. وقد يحتك التقويم الثابت بالخدين في البداية حتى تعتاد عليه، وسيشرح لك الأخصائي كيف تتعامل مع أي انزعاج.",
        },
      ],
    },
  },
  "pediatric-dentistry": {
    seo: {
      en: {
        title: "Pediatric Dentistry in New Cairo & Nasr City – V Dental",
        description:
          "Gentle dental care for children and teens in New Cairo and Nasr City: check-ups, fluoride, sealants and fillings. Book your child's visit on WhatsApp.",
      },
      ar: {
        title: "طب أسنان الأطفال في التجمع الخامس ومدينة نصر – V Dental",
        description:
          "رعاية لطيفة لأسنان الرضع والأطفال والمراهقين في التجمع الخامس ومدينة نصر: كشف وفلورايد وسيلانت وحشوات. احجز كشف طفلك في V Dental عبر واتساب.",
      },
    },
    h1: {
      en: "Pediatric Dentistry in New Cairo & Nasr City",
      ar: "طب أسنان الأطفال في التجمع الخامس ومدينة نصر",
    },
    lead: {
      en: "Calm, child-friendly dental visits from the first tooth to the teenage years. We focus on prevention and on helping your child feel at ease, so small problems are found early and treated gently.",
      ar: "زيارات هادئة ومريحة لطفلك من أول سن حتى سن المراهقة. نركز على الوقاية وعلى أن يشعر طفلك بالأمان، لاكتشاف المشكلات الصغيرة مبكرًا وعلاجها بلطف.",
    },
    steps: {
      en: [
        {
          title: "A friendly first visit",
          text: "Your child meets the dentist, sits in the chair and sees the instruments at their own pace. Short, positive first visits help build trust.",
        },
        {
          title: "Check-up and gentle cleaning",
          text: "The dentist checks the teeth, gums and bite as they develop, cleans the teeth if needed and shows you how to brush at home. X-rays are taken only when needed.",
        },
        {
          title: "Prevention: fluoride and sealants",
          text: "Where appropriate, fluoride varnish helps strengthen the enamel, and fissure sealants protect the grooves of the back teeth from decay.",
        },
        {
          title: "Treatment if needed",
          text: "If a tooth has decay, it is treated with a filling or another suitable treatment, which is explained to you and your child in simple words first.",
        },
        {
          title: "Regular recall visits",
          text: "Check-ups, usually every six months, let the dentist follow your child's growing teeth and spot problems early.",
        },
      ],
      ar: [
        {
          title: "زيارة أولى ودودة",
          text: "يتعرف طفلك على الطبيب ويجلس على الكرسي ويرى الأدوات بالسرعة التي تناسبه، فالزيارات الأولى القصيرة والإيجابية تساعد على بناء الثقة.",
        },
        {
          title: "الكشف والتنظيف اللطيف",
          text: "يفحص الطبيب الأسنان واللثة والعضة أثناء نموها، وينظف الأسنان عند الحاجة، ويريك طريقة التفريش الصحيحة في المنزل. ولا تُؤخذ الأشعة إلا عند الحاجة.",
        },
        {
          title: "الوقاية: الفلورايد والسيلانت",
          text: "عند الحاجة يساعد طلاء الفلورايد على تقوية مينا الأسنان، ويحمي السيلانت شقوق الأضراس الخلفية من التسوس.",
        },
        {
          title: "العلاج عند الحاجة",
          text: "إذا وُجد تسوس يُعالج بحشوة أو بالعلاج المناسب، بعد شرحه لك ولطفلك بكلمات بسيطة.",
        },
        {
          title: "زيارات المتابعة الدورية",
          text: "يتيح الكشف الدوري، عادةً كل ستة أشهر، متابعة نمو أسنان طفلك واكتشاف أي مشكلة مبكرًا.",
        },
      ],
    },
    faqs: {
      en: [
        {
          question: "Do baby teeth need fillings if they will fall out anyway?",
          answer:
            "Often, yes. Baby teeth hold space for the permanent teeth, and untreated decay can cause pain, infection and early tooth loss. Your dentist will advise whether a filling or another treatment is best for each tooth.",
        },
        {
          question: "How can I prepare my child for a dental visit?",
          answer:
            "Talk about the visit in a calm, positive way and avoid words like 'hurt' or 'injection'. Bringing a favourite toy and booking a time when your child is usually rested can help. Our team takes things at your child's pace.",
        },
        {
          question:
            "Are fluoride varnish and fissure sealants safe for children?",
          answer:
            "Yes, both are widely used preventive treatments. Fluoride varnish is applied in a small amount to strengthen the enamel, and sealants are a thin protective coating on the chewing surfaces of the back teeth. Your dentist will advise whether your child would benefit.",
        },
      ],
      ar: [
        {
          question: "هل تحتاج أسنان اللبن إلى حشو رغم أنها ستسقط؟",
          answer:
            "في أغلب الأحيان نعم، فأسنان اللبن تحافظ على مكان الأسنان الدائمة، والتسوس غير المعالج قد يسبب ألمًا والتهابًا وفقدان السن مبكرًا. وسينصحك الطبيب بالحشو أو العلاج الأنسب لكل سن.",
        },
        {
          question: "كيف أجهّز طفلي لزيارة طبيب الأسنان؟",
          answer:
            "تحدث عن الزيارة بهدوء وبطريقة إيجابية، وتجنب كلمات مثل «ألم» أو «حقنة». ويساعد إحضار لعبته المفضلة واختيار موعد يكون فيه طفلك مرتاحًا عادةً، ويتعامل فريقنا مع طفلك بالسرعة التي تناسبه.",
        },
        {
          question: "هل الفلورايد والسيلانت آمنان للأطفال؟",
          answer:
            "نعم، كلاهما من وسائل الوقاية الشائعة الاستخدام. يُوضع الفلورايد بكمية صغيرة لتقوية المينا، والسيلانت طبقة رقيقة تحمي أسطح المضغ في الأضراس الخلفية. وسينصحك الطبيب إن كان طفلك سيستفيد منهما.",
        },
      ],
    },
  },
  "root-canal-treatment": {
    seo: {
      en: {
        title: "Root Canal Treatment in New Cairo & Nasr City – V Dental",
        description:
          "Root canal treatment in New Cairo and Nasr City to relieve toothache and save an infected tooth, under local anaesthesia. Book at V Dental on WhatsApp.",
      },
      ar: {
        title: "علاج وحشو العصب في التجمع الخامس ومدينة نصر – V Dental",
        description:
          "علاج وحشو العصب في التجمع الخامس ومدينة نصر لتخفيف ألم الأسنان وإنقاذ السن الملتهبة بدلًا من خلعها. احجز موعدك في V Dental عبر واتساب أو اتصل بنا.",
      },
    },
    h1: {
      en: "Root Canal Treatment in New Cairo & Nasr City",
      ar: "علاج وحشو العصب في التجمع الخامس ومدينة نصر",
    },
    lead: {
      en: "Root canal treatment usually relieves the pain of an inflamed or infected nerve and lets you keep your natural tooth. It is done under local anaesthesia, often in one or two visits.",
      ar: "يخفف علاج العصب عادةً ألم السن الملتهبة أو المصابة ويتيح لك الاحتفاظ بسنك الطبيعية. ويتم العلاج تحت تخدير موضعي، وغالبًا في زيارة أو زيارتين.",
    },
    steps: {
      en: [
        {
          title: "Examination and X-ray",
          text: "Your dentist asks about your symptoms, tests the tooth and takes an X-ray to see the root canals and the area around the root.",
        },
        {
          title: "Numbing the tooth",
          text: "The tooth and the area around it are numbed with local anaesthesia, and the tooth is kept clean and dry during treatment.",
        },
        {
          title: "Cleaning the root canals",
          text: "The inflamed or infected pulp is removed through a small opening, and the canals are cleaned, shaped and disinfected. Some teeth need a medicated dressing and a second visit.",
        },
        {
          title: "Filling and sealing the canals",
          text: "The clean canals are filled and sealed, and the opening is closed with a filling to keep bacteria out.",
        },
        {
          title: "Crown and follow-up",
          text: "Back teeth often need a crown afterwards to protect them from cracking. Your dentist may check the tooth with an X-ray at a later visit.",
        },
      ],
      ar: [
        {
          title: "الكشف والأشعة",
          text: "يسألك الطبيب عن الأعراض ويفحص السن، ثم يأخذ أشعة لرؤية قنوات العصب والمنطقة المحيطة بالجذر.",
        },
        {
          title: "التخدير الموضعي",
          text: "تُخدَّر السن والمنطقة المحيطة بها تخديرًا موضعيًا، وتُحفظ السن نظيفة وجافة أثناء العلاج.",
        },
        {
          title: "تنظيف قنوات العصب",
          text: "يُزال العصب الملتهب أو المصاب من خلال فتحة صغيرة، وتُنظَّف القنوات وتُشكَّل وتُطهَّر. وقد تحتاج بعض الحالات إلى حشوة دوائية وزيارة ثانية.",
        },
        {
          title: "حشو القنوات وغلقها",
          text: "تُحشى القنوات بعد تنظيفها وتُغلق بإحكام، ثم تُغلق الفتحة بحشوة تمنع دخول البكتيريا.",
        },
        {
          title: "التاج والمتابعة",
          text: "تحتاج الأضراس الخلفية غالبًا إلى تاج بعد العلاج لحمايتها من الكسر، وقد يتابع الطبيب السن بأشعة في زيارة لاحقة.",
        },
      ],
    },
    faqs: {
      en: [
        {
          question: "How many visits does a root canal take?",
          answer:
            "Many root canals are completed in one or two visits. Teeth with several canals, a severe infection or a previous root canal may need more. Your dentist will tell you what to expect after examining the tooth.",
        },
        {
          question: "What should I do after root canal treatment?",
          answer:
            "Wait until the numbness wears off before eating, and avoid biting hard on the tooth until it has its final filling or crown. Keep brushing and flossing as usual, and contact us if you notice increasing pain, swelling or a lost temporary filling.",
        },
        {
          question: "Is it better to extract the tooth instead?",
          answer:
            "Keeping your natural tooth is usually the preferred option when it can be saved, because it helps maintain your bite and protects the neighbouring teeth from shifting. If a tooth cannot be restored, your dentist will discuss extraction and replacement options such as an implant or a bridge. Book an examination to find out which applies to you.",
        },
      ],
      ar: [
        {
          question: "كم جلسة يحتاج علاج العصب؟",
          answer:
            "تنتهي كثير من حالات علاج العصب في زيارة أو زيارتين. وقد تحتاج الأسنان ذات القنوات المتعددة أو الالتهاب الشديد أو التي سبق علاج عصبها إلى زيارات أكثر. وسيخبرك الطبيب بما تتوقعه بعد فحص السن.",
        },
        {
          question: "ماذا أفعل بعد علاج العصب؟",
          answer:
            "انتظر حتى يزول أثر التخدير قبل الأكل، وتجنب المضغ بقوة على السن حتى تُركَّب الحشوة النهائية أو التاج. واستمر في التفريش واستخدام الخيط كالمعتاد، وتواصل معنا إذا زاد الألم أو ظهر تورم أو سقطت الحشوة المؤقتة.",
        },
        {
          question: "هل خلع السن أفضل من علاج العصب؟",
          answer:
            "الاحتفاظ بالسن الطبيعية هو الخيار المفضل عادةً متى أمكن إنقاذها، لأنها تحافظ على العضة وتمنع تحرك الأسنان المجاورة. وإذا تعذّر ترميم السن سيناقش معك الطبيب الخلع وخيارات التعويض مثل الزراعة أو الجسر. احجز كشفًا لتعرف الأنسب لحالتك.",
        },
      ],
    },
  },
  "dental-cleaning-checkup": {
    seo: {
      en: {
        title: "Dental Cleaning in New Cairo & Nasr City – V Dental",
        description:
          "Professional teeth cleaning, scaling and polishing with a dental check-up in New Cairo and Nasr City. Book your visit at V Dental on WhatsApp.",
      },
      ar: {
        title: "تنظيف الأسنان والكشف في التجمع الخامس ومدينة نصر – V Dental",
        description:
          "تنظيف الجير وتلميع الأسنان وكشف شامل في التجمع الخامس ومدينة نصر لأسنان ولثة صحية. احجز موعد الكشف والتنظيف في V Dental عبر واتساب.",
      },
    },
    h1: {
      en: "Dental Cleaning & Check-up in New Cairo & Nasr City",
      ar: "تنظيف الأسنان والكشف الدوري في التجمع الخامس ومدينة نصر",
    },
    lead: {
      en: "A professional cleaning removes the tartar that brushing leaves behind, and a full check-up finds problems while they are still small. Both are usually done in one visit at our New Cairo or Nasr City branch.",
      ar: "يزيل التنظيف الاحترافي الجير الذي تتركه الفرشاة، ويكتشف الكشف الشامل المشكلات وهي ما زالت صغيرة. ويتم الاثنان عادةً في زيارة واحدة بفرعنا في التجمع الخامس أو مدينة نصر.",
    },
    steps: {
      en: [
        {
          title: "Check-up and medical history",
          text: "Your dentist asks about any symptoms and your health, then checks each tooth, your gums, your bite and the soft tissues of your mouth.",
        },
        {
          title: "X-rays if needed",
          text: "X-rays are taken when needed to look for decay between the teeth or under fillings and to check the bone around the teeth.",
        },
        {
          title: "Scaling",
          text: "Tartar is removed from above and just below the gum line. You may feel some scraping or vibration, but most patients tolerate it well.",
        },
        {
          title: "Polishing",
          text: "The teeth are polished to remove surface stains and leave them smooth, which makes it harder for plaque to stick.",
        },
        {
          title: "Advice and your next visit",
          text: "Your dentist explains the findings, shows you where to brush more carefully and plans any treatment needed. The next check-up is usually in six months.",
        },
      ],
      ar: [
        {
          title: "الكشف والتاريخ الطبي",
          text: "يسألك الطبيب عن أي أعراض وعن حالتك الصحية، ثم يفحص كل سن واللثة والعضة والأنسجة الرخوة في الفم.",
        },
        {
          title: "الأشعة عند الحاجة",
          text: "تُؤخذ الأشعة عند الحاجة للبحث عن التسوس بين الأسنان أو تحت الحشوات، ولفحص العظم المحيط بالأسنان.",
        },
        {
          title: "تنظيف الجير",
          text: "يُزال الجير من فوق خط اللثة وتحته مباشرة، وقد تشعر ببعض الكحت أو الاهتزاز، لكن أغلب المرضى يتحملونه جيدًا.",
        },
        {
          title: "تلميع الأسنان",
          text: "تُلمَّع الأسنان لإزالة التصبغات السطحية وجعل سطحها أملس، فيصعب التصاق البلاك بها.",
        },
        {
          title: "النصائح والموعد التالي",
          text: "يشرح لك الطبيب نتيجة الكشف والأماكن التي تحتاج إلى عناية أكبر في التفريش، ويحدد أي علاج مطلوب. ويكون الكشف التالي عادةً بعد ستة أشهر.",
        },
      ],
    },
    faqs: {
      en: [
        {
          question: "Does scaling damage tooth enamel?",
          answer:
            "No. When done properly, scaling removes tartar without harming healthy enamel. Your teeth may feel slightly sensitive or different afterwards because the tartar that covered them is gone, and this usually settles within a few days.",
        },
        {
          question: "Why do my gums bleed during or after a cleaning?",
          answer:
            "Bleeding usually means the gums are inflamed by plaque and tartar. It often improves within a week or two after a cleaning once you brush and floss regularly. If it continues, your dentist will check you for gum disease.",
        },
        {
          question: "How long does a cleaning and check-up take?",
          answer:
            "A routine visit usually takes around 30 to 60 minutes. If there is a lot of tartar or signs of gum disease, your dentist may recommend more than one visit. Book a check-up and we will tell you what your teeth need.",
        },
      ],
      ar: [
        {
          question: "هل يضر تنظيف الجير بمينا الأسنان؟",
          answer:
            "لا، فعند إجرائه بشكل صحيح يزيل التنظيف الجير دون الإضرار بالمينا السليمة. وقد تشعر بحساسية خفيفة أو بإحساس مختلف في أسنانك بعده لأن الجير الذي كان يغطيها أُزيل، ويزول ذلك عادةً خلال أيام قليلة.",
        },
        {
          question: "لماذا تنزف اللثة أثناء التنظيف أو بعده؟",
          answer:
            "يعني النزيف غالبًا أن اللثة ملتهبة بسبب البلاك والجير، وعادةً يتحسن خلال أسبوع أو أسبوعين بعد التنظيف مع الانتظام في التفريش واستخدام الخيط. وإذا استمر سيفحصك الطبيب للتأكد من عدم وجود أمراض اللثة.",
        },
        {
          question: "كم يستغرق التنظيف والكشف؟",
          answer:
            "تستغرق الزيارة الروتينية عادةً من 30 إلى 60 دقيقة. وإذا كان الجير كثيرًا أو ظهرت علامات أمراض اللثة فقد ينصح الطبيب بأكثر من زيارة. احجز كشفك وسنخبرك بما تحتاجه أسنانك.",
        },
      ],
    },
  },
  "crowns-bridges": {
    seo: {
      en: {
        title: "Dental Crowns & Bridges in New Cairo & Nasr City – V Dental",
        description:
          "Zirconia and E-max crowns and bridges in New Cairo and Nasr City to restore damaged teeth and replace missing ones. Book a consultation on WhatsApp.",
      },
      ar: {
        title: "تركيبات الأسنان في التجمع الخامس ومدينة نصر – V Dental",
        description:
          "تيجان وجسور الزيركون وE-max في التجمع الخامس ومدينة نصر لترميم الأسنان التالفة وتعويض الأسنان المفقودة. احجز استشارة التركيبات في V Dental عبر واتساب.",
      },
    },
    h1: {
      en: "Dental Crowns & Bridges in New Cairo & Nasr City",
      ar: "تركيبات الأسنان: التيجان والجسور في التجمع الخامس ومدينة نصر",
    },
    lead: {
      en: "Restore a broken, worn or heavily filled tooth with a crown, or replace missing teeth with a bridge. Your dentist helps you choose between zirconia and E-max for strength and a natural look.",
      ar: "رمّم السن المكسورة أو المتآكلة أو التي بها حشوة كبيرة بتاج، أو عوّض الأسنان المفقودة بجسر. ويساعدك الطبيب في الاختيار بين الزيركون وE-max للجمع بين القوة والمظهر الطبيعي.",
    },
    steps: {
      en: [
        {
          title: "Examination and X-ray",
          text: "Your dentist checks the tooth or gap, your gums and your bite, and takes an X-ray to make sure the roots and supporting bone are healthy.",
        },
        {
          title: "Planning and choosing a material",
          text: "You discuss whether a crown or bridge suits you, which material fits the position of the tooth, and the shade that blends with your other teeth.",
        },
        {
          title: "Preparing the teeth",
          text: "Under local anaesthesia, the tooth is shaped to make room for the crown and an impression is taken. A temporary crown or bridge protects it in the meantime.",
        },
        {
          title: "Fitting the final crown or bridge",
          text: "At the next visit your dentist checks the fit, shade and bite, then fixes the crown or bridge in place.",
        },
        {
          title: "Aftercare and check-ups",
          text: "Clean around the crown and under the bridge as your dentist shows you. Regular check-ups help protect the teeth that support it.",
        },
      ],
      ar: [
        {
          title: "الكشف والأشعة",
          text: "يفحص الطبيب السن أو مكان السن المفقودة واللثة والعضة، ويأخذ أشعة للتأكد من سلامة الجذور والعظم الداعم.",
        },
        {
          title: "التخطيط واختيار الخامة",
          text: "تناقش مع الطبيب هل يناسبك تاج أم جسر، والخامة المناسبة لمكان السن، واللون الذي يتناسق مع باقي أسنانك.",
        },
        {
          title: "تجهيز الأسنان",
          text: "تحت تخدير موضعي تُشكَّل السن لإفساح مكان للتاج ويُؤخذ مقاس الأسنان، ويُركَّب تاج أو جسر مؤقت لحمايتها لحين تجهيز التركيبة النهائية.",
        },
        {
          title: "تركيب التاج أو الجسر النهائي",
          text: "في الزيارة التالية يتأكد الطبيب من المقاس واللون والعضة، ثم يثبّت التاج أو الجسر في مكانه.",
        },
        {
          title: "العناية والمتابعة",
          text: "نظّف حول التاج وأسفل الجسر كما يوضح لك الطبيب، وتساعد زيارات الكشف الدوري على حماية الأسنان الداعمة.",
        },
      ],
    },
    faqs: {
      en: [
        {
          question: "How long do crowns and bridges last?",
          answer:
            "With good oral hygiene and regular check-ups, crowns and bridges usually last many years. How long depends on your bite, habits such as grinding, and the health of the teeth and gums that support them. Your dentist checks them at each visit.",
        },
        {
          question: "How many visits does a crown need?",
          answer:
            "A crown or bridge usually needs at least two visits: one to prepare the tooth and take an impression, and one to fit the final restoration once the lab has made it. You wear a temporary in between, and your dentist gives you a timeline after the examination.",
        },
        {
          question: "Bridge or implant: which is better for a missing tooth?",
          answer:
            "Both can replace a missing tooth with a fixed tooth. A bridge relies on the neighbouring teeth, which are shaped to support it, while an implant replaces the root without involving them. Your dentist will compare both options for your case at a consultation.",
        },
      ],
      ar: [
        {
          question: "كم تدوم التيجان والجسور؟",
          answer:
            "مع العناية الجيدة بنظافة الفم والكشف الدوري تدوم التيجان والجسور عادةً سنوات عديدة. ويعتمد عمرها على طبيعة العضة والعادات مثل صرير الأسنان، وعلى صحة الأسنان واللثة الداعمة لها. ويفحصها الطبيب في كل زيارة.",
        },
        {
          question: "كم زيارة يحتاج تركيب التاج؟",
          answer:
            "يحتاج التاج أو الجسر عادةً إلى زيارتين على الأقل: الأولى لتجهيز السن وأخذ المقاس، والثانية لتركيب التركيبة النهائية بعد تصنيعها في المعمل، مع تركيبة مؤقتة بينهما. ويحدد لك الطبيب المدة المتوقعة بعد الكشف.",
        },
        {
          question: "الجسر أم الزراعة: أيهما أفضل لتعويض سن مفقودة؟",
          answer:
            "كلاهما يعوّض السن المفقودة بسن ثابتة. يعتمد الجسر على الأسنان المجاورة التي تُشكَّل لتحمله، بينما تعوّض الزراعة جذر السن دون المساس بها. وسيقارن لك الطبيب بين الخيارين حسب حالتك في الاستشارة.",
        },
      ],
    },
  },
};
