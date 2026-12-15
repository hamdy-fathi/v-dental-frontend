import type { ServiceRecord } from "./types";

/**
 * The treatments as they were before they moved to the admin (Services). The site shows these only
 * when the CMS can't be reached, so the service pages never go blank. The backend loaded the same
 * list into its database once (vdental-back: src/clinic-services/clinic-services.defaults.ts).
 */
export const DEFAULT_SERVICES: ServiceRecord[] = [
  {
    slug: "dental-implants",
    image: "/images/services/dental-implants-all-on-4-new-cairo.webp",
    doctor_keywords: ["implant", "oral surgery"],
    case_keywords: ["implant", "all-on", "زراعة"],
    blog_slugs: [
      "dental-implants-cairo",
      "all-on-4-dental-implants-cairo",
      "all-on-4-vs-all-on-6",
      "dental-implants-vs-bridges-dentures",
    ],
    content: {
      en: {
        name: "Dental Implants & All-on-4",
        summary:
          "Replace one tooth or a full arch with fixed implants, planned with CBCT 3D scans and guided surgery.",
        short: "Implants",
        book: "Book implants",
        description:
          "A dental implant is a small titanium post placed in the jawbone to replace the root of a missing tooth. Once it bonds with the bone, it supports a crown, bridge or full set of teeth that stays fixed in place, so you can chew, speak and smile without a removable denture moving around. For patients missing a full arch, All-on-4 and All-on-6 hold a complete fixed bridge on four or six implants.",
        good_for: [
          "One missing tooth or several",
          "Loose or uncomfortable dentures",
          "A full arch with All-on-4 / All-on-6",
        ],
        h1: "Dental Implants & All-on-4 in New Cairo & Nasr City",
        lead: "Replace missing teeth with fixed teeth on implants, from a single tooth to a full arch with All-on-4 or All-on-6. Treatment starts with an examination and a CBCT 3D scan at our New Cairo or Nasr City branch.",
        steps: [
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
        faqs: [
          {
            question: "How long does dental implant treatment take?",
            answer:
              "It depends on your case. Bone healing usually takes a few months before the final teeth are fitted. In some cases, especially All-on-4 / All-on-6, a temporary fixed bridge can be placed soon after surgery. You get a timeline at your consultation.",
          },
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
        seo_title: "Dental Implants in New Cairo & Nasr City – V Dental",
        seo_description:
          "Dental implants and All-on-4 fixed teeth in New Cairo and Nasr City, planned with CBCT 3D scans. Book your implant consultation at V Dental on WhatsApp.",
      },
      ar: {
        name: "زراعة الأسنان و All-on-4",
        summary:
          "تعويض سن واحد أو فك كامل بأسنان ثابتة على زراعات، بتخطيط دقيق بأشعة CBCT ثلاثية الأبعاد.",
        short: "زراعة الأسنان",
        book: "احجز الزراعة",
        description:
          "زراعة الأسنان هي الحل الثابت لتعويض الأسنان المفقودة؛ حيث يُثبَّت جذر صناعي صغير من التيتانيوم داخل عظم الفك، وبعد التحامه بالعظم يحمل تاجًا أو جسرًا أو فكًا كاملًا من الأسنان الثابتة. والنتيجة أسنان تمضغ وتتكلم وتبتسم بها بثقة دون طقم متحرك يزعجك. ولمن فقد أسنان الفك بالكامل، تثبّت تقنية All-on-4 أو All-on-6 فكًا كاملًا من الأسنان الثابتة على أربع أو ست زراعات.",
        good_for: [
          "سن مفقودة أو أكثر",
          "طقم متحرك غير مريح",
          "فك كامل بتقنية All-on-4 أو All-on-6",
        ],
        h1: "زراعة الأسنان و All-on-4 في التجمع الخامس ومدينة نصر",
        lead: "عوّض أسنانك المفقودة بأسنان ثابتة على زراعات، من سن واحدة حتى فك كامل بتقنية All-on-4 أو All-on-6. ويبدأ العلاج بكشف وأشعة CBCT ثلاثية الأبعاد في فرعنا بالتجمع الخامس أو مدينة نصر.",
        steps: [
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
        faqs: [
          {
            question: "كم تستغرق زراعة الأسنان؟",
            answer:
              "تختلف المدة حسب الحالة؛ فالتحام العظم بالزراعة يستغرق عادةً عدة أشهر قبل تركيب الأسنان النهائية. وفي بعض حالات All-on-4 وAll-on-6 يمكن تركيب أسنان مؤقتة ثابتة بعد الجراحة بوقت قصير. وستعرف الجدول الزمني لحالتك في الاستشارة.",
          },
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
        seo_title: "زراعة الأسنان في التجمع الخامس ومدينة نصر – V Dental",
        seo_description:
          "زراعة الأسنان وتقنية All-on-4 لأسنان ثابتة في التجمع الخامس ومدينة نصر، بتخطيط دقيق بأشعة CBCT ثلاثية الأبعاد. احجز استشارة الزراعة في V Dental عبر واتساب.",
      },
    },
  },
  {
    slug: "veneers-hollywood-smile",
    image: "/images/services/emax-veneers-hollywood-smile.webp",
    doctor_keywords: ["cosmetic", "esthetic", "aesthetic"],
    case_keywords: ["veneer", "hollywood", "فينير"],
    blog_slugs: ["snap-on-smile"],
    content: {
      en: {
        name: "Veneers & Hollywood Smile",
        summary:
          "Reshape and brighten your smile with custom E-max veneers, planned digitally around your face.",
        short: "Veneers",
        book: "Book veneers",
        description:
          "Veneers are thin, custom-made shells bonded to the front of your teeth to improve their colour, shape, size and alignment. They are a common way to correct stains that whitening can't remove, chipped or worn edges, small gaps and teeth that look uneven. A Hollywood smile is a full smile makeover with veneers on the teeth that show when you smile.",
        good_for: [
          "Stains that whitening can’t remove",
          "Chipped, worn or uneven teeth",
          "Small gaps between front teeth",
        ],
        h1: "Veneers & Hollywood Smile in New Cairo & Nasr City",
        lead: "Custom E-max veneers to refine the colour, shape and balance of your smile. Your dentist plans the result digitally around your face and agrees it with you before the veneers are made.",
        steps: [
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
        faqs: [
          {
            question:
              "What is the difference between veneers and a Hollywood smile?",
            answer:
              "Veneers are the individual shells. A Hollywood smile is a full makeover in which veneers, and sometimes crowns, are placed on the teeth that show when you smile, to create an even, bright result designed around your face.",
          },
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
        seo_title:
          "Hollywood Smile Veneers in New Cairo & Nasr City – V Dental",
        seo_description:
          "Custom E-max veneers and Hollywood smile makeovers in New Cairo and Nasr City, planned around your face. Book a veneers consultation on WhatsApp.",
      },
      ar: {
        name: "الفينير وابتسامة هوليود",
        summary:
          "ابتسامة أجمل وأكثر إشراقًا بقشور فينير E-max مصممة رقميًا لتناسب ملامح وجهك.",
        short: "الفينير",
        book: "احجز الفينير",
        description:
          "الفينير قشور رفيعة مصممة خصيصًا لك تُلصق على السطح الأمامي للأسنان لتحسين لونها وشكلها وحجمها وتناسقها. وهو حل شائع للتصبغات التي لا يزيلها التبييض، والأسنان المكسورة أو المتآكلة، والفراغات البسيطة، والأسنان غير المتساوية. أما ابتسامة هوليود فهي تجميل شامل للابتسامة بتركيب الفينير على الأسنان التي تظهر عند الابتسام.",
        good_for: [
          "تصبغات لا يزيلها التبييض",
          "أسنان مكسورة أو متآكلة أو غير متساوية",
          "فراغات بسيطة بين الأسنان الأمامية",
        ],
        h1: "الفينير وابتسامة هوليود في التجمع الخامس ومدينة نصر",
        lead: "قشور فينير E-max مصممة خصيصًا لك لتحسين لون ابتسامتك وشكلها وتناسقها. ويخطط الطبيب النتيجة رقميًا حول ملامح وجهك ويتفق معك عليها قبل تصنيع الفينير.",
        steps: [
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
        faqs: [
          {
            question: "ما الفرق بين الفينير وابتسامة هوليود؟",
            answer:
              "الفينير هو القشور نفسها، أما ابتسامة هوليود فهي خطة تجميل كاملة يُركَّب فيها الفينير (وأحيانًا التيجان) على الأسنان الظاهرة عند الابتسام، للحصول على نتيجة متناسقة ومشرقة تناسب ملامح وجهك.",
          },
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
        seo_title:
          "فينير وابتسامة هوليود في التجمع الخامس ومدينة نصر – V Dental",
        seo_description:
          "فينير E-max مصمم خصيصًا لك وابتسامة هوليود تناسب ملامح وجهك في التجمع الخامس ومدينة نصر. احجز استشارة الفينير في V Dental عبر واتساب.",
      },
    },
  },
  {
    slug: "teeth-whitening",
    image: "/images/services/teeth-whitening-bright-smile.webp",
    doctor_keywords: ["cosmetic", "esthetic", "aesthetic"],
    case_keywords: ["whiten", "bleach", "تبييض"],
    blog_slugs: ["professional-teeth-whitening"],
    content: {
      en: {
        name: "Teeth Whitening",
        summary:
          "Professional in-clinic and take-home whitening to lift stains safely, supervised by a dentist.",
        short: "Whitening",
        book: "Book whitening",
        description:
          "Teeth whitening is a cosmetic treatment that lightens the natural colour of your teeth with a peroxide-based gel. It works on many stains caused by coffee, tea, smoking and ageing, and is one of the simplest ways to refresh your smile without changing the shape of your teeth.",
        good_for: [
          "Coffee, tea and smoking stains",
          "Teeth that darkened with age",
          "A brighter smile before an event",
        ],
        h1: "Teeth Whitening in New Cairo & Nasr City",
        lead: "Lift coffee, tea and smoking stains with professional whitening in the clinic or at home with custom trays. A dentist checks your teeth first and adjusts the treatment to help limit sensitivity.",
        steps: [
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
        faqs: [
          {
            question: "Is professional teeth whitening safe?",
            answer:
              "When it follows a dental check-up and is supervised by a dentist, whitening is considered a safe cosmetic treatment. Temporary sensitivity or gum irritation can happen, which is why the gel strength and timing are adjusted for each patient.",
          },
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
            question:
              "In-clinic or take-home whitening: which should I choose?",
            answer:
              "In-clinic whitening gives a faster result, often in one visit. Take-home trays usually work gradually over one to two weeks and are also useful for top-ups later. Your dentist will recommend the option, or a combination, that suits your teeth and sensitivity.",
          },
        ],
        seo_title: "Teeth Whitening in New Cairo & Nasr City – V Dental",
        seo_description:
          "Professional teeth whitening in New Cairo and Nasr City, in the clinic or at home with custom trays, supervised by a dentist. Book on WhatsApp at V Dental.",
      },
      ar: {
        name: "تبييض الأسنان",
        summary:
          "تبييض احترافي بالعيادة أو بالمنزل تحت إشراف الطبيب لإزالة التصبغات بأمان.",
        short: "التبييض",
        book: "احجز التبييض",
        description:
          "تبييض الأسنان علاج تجميلي يفتّح اللون الطبيعي للأسنان باستخدام جل يحتوي على مادة البيروكسيد. وهو فعال مع كثير من التصبغات الناتجة عن القهوة والشاي والتدخين والتقدم في العمر، ومن أبسط الطرق لتجديد الابتسامة دون تغيير شكل الأسنان.",
        good_for: [
          "تصبغات القهوة والشاي والتدخين",
          "أسنان تغيّر لونها مع العمر",
          "ابتسامة أفتح قبل مناسبة",
        ],
        h1: "تبييض الأسنان في التجمع الخامس ومدينة نصر",
        lead: "تخلّص من تصبغات القهوة والشاي والتدخين بتبييض احترافي في العيادة أو في المنزل بقوالب مخصصة. ويفحص الطبيب أسنانك أولًا ويضبط العلاج للحد من الحساسية.",
        steps: [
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
        faqs: [
          {
            question: "هل تبييض الأسنان آمن؟",
            answer:
              "عندما يتم بعد الكشف وتحت إشراف طبيب الأسنان، يُعد التبييض علاجًا تجميليًا آمنًا. وقد تحدث حساسية مؤقتة أو تهيج بسيط في اللثة، لذلك يُضبط تركيز الجل ومدة الجلسة لكل مريض.",
          },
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
        seo_title: "تبييض الأسنان في التجمع الخامس ومدينة نصر – V Dental",
        seo_description:
          "تبييض الأسنان الاحترافي في التجمع الخامس ومدينة نصر بالعيادة أو بالمنزل بقوالب مخصصة وتحت إشراف الطبيب. احجز جلسة التبييض في V Dental عبر واتساب.",
      },
    },
  },
  {
    slug: "orthodontics",
    image: "/images/services/clear-aligners-orthodontics.webp",
    doctor_keywords: ["orthodont"],
    case_keywords: ["orthodont", "aligner", "braces", "تقويم"],
    blog_slugs: ["braces-vs-clear-aligners-cairo"],
    content: {
      en: {
        name: "Orthodontics & Clear Aligners",
        summary:
          "Straighten teeth and correct your bite with fixed braces or clear aligners, planned by an orthodontist.",
        short: "Orthodontics",
        book: "Book orthodontics",
        description:
          "Orthodontic treatment moves teeth gradually into better positions to straighten crooked teeth, close gaps and correct how the upper and lower teeth meet. A healthy bite is easier to keep clean, spreads chewing forces more evenly and can improve the look of your smile. Depending on your case, treatment uses fixed braces or clear aligners.",
        good_for: [
          "Crowded or crooked teeth",
          "Gaps and bite problems",
          "Adults who want discreet aligners",
        ],
        h1: "Orthodontics & Clear Aligners in New Cairo & Nasr City",
        lead: "Straighten crowded teeth, close gaps and improve your bite with braces or clear aligners. An orthodontist examines your teeth and jaws and plans the option that suits your case and lifestyle.",
        steps: [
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
        faqs: [
          {
            question: "Braces or clear aligners: which is better?",
            answer:
              "Both can be effective. Fixed braces work for a wide range of cases, while clear aligners are nearly invisible and removable but need to be worn consistently. Your orthodontist will recommend the option that can achieve your result.",
          },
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
        seo_title:
          "Braces & Clear Aligners in New Cairo & Nasr City – V Dental",
        seo_description:
          "Fixed braces and clear aligners in New Cairo and Nasr City, planned by an orthodontist for your bite. Book your consultation at V Dental on WhatsApp.",
      },
      ar: {
        name: "تقويم الأسنان والتقويم الشفاف",
        summary:
          "ترتيب الأسنان وتصحيح العضة بالتقويم الثابت أو التقويم الشفاف بخطة يضعها أخصائي تقويم.",
        short: "التقويم",
        book: "احجز التقويم",
        description:
          "تقويم الأسنان علاج يحرك الأسنان تدريجيًا إلى أماكن أفضل لترتيب الأسنان المزدحمة أو المعوجة، وغلق الفراغات، وتصحيح طريقة إطباق الفكين العلوي والسفلي. والعضة السليمة أسهل في التنظيف وتوزع ضغط المضغ بشكل أفضل، إلى جانب تحسين شكل الابتسامة. وحسب حالتك يكون العلاج بالتقويم الثابت أو بالتقويم الشفاف.",
        good_for: [
          "أسنان مزدحمة أو معوجة",
          "فراغات ومشكلات في العضة",
          "البالغون الراغبون في تقويم شفاف",
        ],
        h1: "تقويم الأسنان والتقويم الشفاف في التجمع الخامس ومدينة نصر",
        lead: "رتّب أسنانك المزدحمة وأغلق الفراغات وحسّن عضتك بالتقويم الثابت أو التقويم الشفاف. ويفحص أخصائي التقويم أسنانك وفكيك ويضع الخطة التي تناسب حالتك وأسلوب حياتك.",
        steps: [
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
        faqs: [
          {
            question: "أيهما أفضل: التقويم الثابت أم التقويم الشفاف؟",
            answer:
              "كلاهما فعال. التقويم الثابت يناسب مجموعة واسعة من الحالات، بينما التقويم الشفاف شبه غير مرئي ويمكن نزعه لكنه يحتاج إلى التزام بارتدائه. ويرشح لك أخصائي التقويم الخيار الذي يحقق النتيجة المطلوبة.",
          },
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
        seo_title: "تقويم الأسنان في التجمع الخامس ومدينة نصر – V Dental",
        seo_description:
          "تقويم الأسنان الثابت والتقويم الشفاف في التجمع الخامس ومدينة نصر بخطة يضعها أخصائي تقويم لأسنانك وعضتك. احجز استشارة التقويم في V Dental عبر واتساب.",
      },
    },
  },
  {
    slug: "pediatric-dentistry",
    image: "/images/services/pediatric-dentistry-treatment-room.webp",
    doctor_keywords: ["paedodont", "pedodont", "pediatric", "paediatric"],
    case_keywords: ["child", "kid", "pediatric", "paediatric", "أطفال"],
    blog_slugs: ["paediatric-dentist-cairo"],
    content: {
      en: {
        name: "Pediatric Dentistry",
        summary:
          "Gentle check-ups, fillings and preventive care for babies, children and teenagers.",
        short: "Kids dentistry",
        book: "Book a kids visit",
        description:
          "Pediatric dentistry looks after the teeth, gums and oral habits of children from their first tooth through the teenage years. Baby teeth matter: they help children chew, speak clearly and hold space for the permanent teeth, so early decay or tooth loss can affect the whole smile later on.",
        good_for: [
          "A first dental visit",
          "Fluoride varnish and fissure sealants",
          "Fillings for baby teeth",
        ],
        h1: "Pediatric Dentistry in New Cairo & Nasr City",
        lead: "Calm, child-friendly dental visits from the first tooth to the teenage years. We focus on prevention and on helping your child feel at ease, so small problems are found early and treated gently.",
        steps: [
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
        faqs: [
          {
            question: "When should my child first see a dentist?",
            answer:
              "Most dental associations recommend a first visit by the first birthday, or within six months of the first tooth appearing. Early visits are short and help your child get used to the dentist.",
          },
          {
            question:
              "Do baby teeth need fillings if they will fall out anyway?",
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
        seo_title: "Pediatric Dentistry in New Cairo & Nasr City – V Dental",
        seo_description:
          "Gentle dental care for children and teens in New Cairo and Nasr City: check-ups, fluoride, sealants and fillings. Book your child's visit on WhatsApp.",
      },
      ar: {
        name: "طب أسنان الأطفال",
        summary:
          "كشف دوري وحشوات ووقاية لطيفة لأسنان الرضع والأطفال والمراهقين.",
        short: "أسنان الأطفال",
        book: "احجز كشف طفلك",
        description:
          "يهتم طب أسنان الأطفال بصحة أسنان الطفل ولثته وعاداته منذ ظهور أول سن وحتى سن المراهقة. أسنان اللبن ليست مؤقتة كما يظن البعض، فهي تساعد الطفل على المضغ والنطق السليم، وتحافظ على المسافة اللازمة لظهور الأسنان الدائمة في مكانها الصحيح.",
        good_for: [
          "أول زيارة لطبيب الأسنان",
          "الفلورايد والسيلانت للوقاية",
          "حشو أسنان اللبن",
        ],
        h1: "طب أسنان الأطفال في التجمع الخامس ومدينة نصر",
        lead: "زيارات هادئة ومريحة لطفلك من أول سن حتى سن المراهقة. نركز على الوقاية وعلى أن يشعر طفلك بالأمان، لاكتشاف المشكلات الصغيرة مبكرًا وعلاجها بلطف.",
        steps: [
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
        faqs: [
          {
            question: "متى تكون أول زيارة لطفلي عند طبيب الأسنان؟",
            answer:
              "توصي معظم الجمعيات المتخصصة بأن تكون أول زيارة قبل إتمام العام الأول أو خلال ستة أشهر من ظهور أول سن. الزيارات الأولى قصيرة وتساعد الطفل على التعود على طبيب الأسنان.",
          },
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
        seo_title: "طب أسنان الأطفال في التجمع الخامس ومدينة نصر – V Dental",
        seo_description:
          "رعاية لطيفة لأسنان الرضع والأطفال والمراهقين في التجمع الخامس ومدينة نصر: كشف وفلورايد وسيلانت وحشوات. احجز كشف طفلك في V Dental عبر واتساب.",
      },
    },
  },
  {
    slug: "root-canal-treatment",
    image: "/images/services/root-canal-treatment-result.webp",
    doctor_keywords: ["endodont"],
    case_keywords: ["root canal", "endodont", "عصب"],
    blog_slugs: ["root-canal-treatment-cairo"],
    content: {
      en: {
        name: "Root Canal Treatment",
        summary:
          "Save an inflamed or infected tooth by cleaning and sealing its root canals instead of extracting it.",
        short: "Root canal",
        book: "Book root canal treatment",
        description:
          "Root canal treatment, also called endodontic treatment, is needed when the soft tissue inside a tooth (the pulp, or nerve) becomes inflamed or infected, usually because of deep decay, a crack or a large old filling. Left untreated, the infection can cause severe pain and swelling and may eventually lead to losing the tooth.",
        good_for: [
          "Severe or lingering toothache",
          "Deep decay or a cracked tooth",
          "Swelling around a tooth",
        ],
        h1: "Root Canal Treatment in New Cairo & Nasr City",
        lead: "Root canal treatment usually relieves the pain of an inflamed or infected nerve and lets you keep your natural tooth. It is done under local anaesthesia, often in one or two visits.",
        steps: [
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
        faqs: [
          {
            question: "Is root canal treatment painful?",
            answer:
              "The procedure is done under local anaesthesia, so most patients feel little more than during a normal filling, and it relieves the pain caused by the infection. Some tenderness for a few days afterwards is common.",
          },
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
        seo_title: "Root Canal Treatment in New Cairo & Nasr City – V Dental",
        seo_description:
          "Root canal treatment in New Cairo and Nasr City to relieve toothache and save an infected tooth, under local anaesthesia. Book at V Dental on WhatsApp.",
      },
      ar: {
        name: "علاج وحشو العصب",
        summary:
          "إنقاذ السن الملتهبة أو المصابة بتنظيف قنوات العصب وحشوها بدلاً من خلعها.",
        short: "علاج العصب",
        book: "احجز علاج العصب",
        description:
          "نحتاج إلى علاج العصب (علاج الجذور) عندما يلتهب لب السن أو يصاب بعدوى، وغالباً يكون السبب تسوساً عميقاً أو شرخاً في السن أو حشوة قديمة كبيرة. إذا تُرك الالتهاب دون علاج فقد يسبب ألماً شديداً وتورماً، وقد ينتهي الأمر بخلع السن.",
        good_for: [
          "ألم شديد أو مستمر في السن",
          "تسوس عميق أو شرخ في السن",
          "تورم حول السن",
        ],
        h1: "علاج وحشو العصب في التجمع الخامس ومدينة نصر",
        lead: "يخفف علاج العصب عادةً ألم السن الملتهبة أو المصابة ويتيح لك الاحتفاظ بسنك الطبيعية. ويتم العلاج تحت تخدير موضعي، وغالبًا في زيارة أو زيارتين.",
        steps: [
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
        faqs: [
          {
            question: "هل حشو العصب مؤلم؟",
            answer:
              "يتم العلاج تحت تخدير موضعي، لذلك لا يشعر أغلب المرضى بأكثر مما يشعرون به أثناء الحشو العادي، بل إن العلاج يخفف الألم الناتج عن الالتهاب. ومن الطبيعي وجود بعض الألم الخفيف لعدة أيام بعده.",
          },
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
        seo_title: "علاج وحشو العصب في التجمع الخامس ومدينة نصر – V Dental",
        seo_description:
          "علاج وحشو العصب في التجمع الخامس ومدينة نصر لتخفيف ألم الأسنان وإنقاذ السن الملتهبة بدلًا من خلعها. احجز موعدك في V Dental عبر واتساب أو اتصل بنا.",
      },
    },
  },
  {
    slug: "dental-cleaning-checkup",
    image: "/images/services/dental-cleaning-checkup.webp",
    doctor_keywords: [],
    case_keywords: ["cleaning", "scaling", "polish", "تنظيف"],
    blog_slugs: ["best-dentist-in-cairo-guide"],
    content: {
      en: {
        name: "Dental Cleaning & Check-up",
        summary:
          "Professional scaling, polishing and a full dental check-up to keep your teeth and gums healthy.",
        short: "Cleaning",
        book: "Book a check-up",
        description:
          "Even with good brushing, plaque builds up where a toothbrush cannot reach and hardens into tartar (calculus). Tartar irritates the gums and can lead to bleeding, bad breath and gum disease. A professional cleaning removes it, and a regular check-up finds problems such as cavities early, while they are still small and simple to treat.",
        good_for: [
          "Bleeding gums or bad breath",
          "Tartar build-up",
          "A routine check-up every 6 months",
        ],
        h1: "Dental Cleaning & Check-up in New Cairo & Nasr City",
        lead: "A professional cleaning removes the tartar that brushing leaves behind, and a full check-up finds problems while they are still small. Both are usually done in one visit at our New Cairo or Nasr City branch.",
        steps: [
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
        faqs: [
          {
            question:
              "How often should I have my teeth professionally cleaned?",
            answer:
              "Most people benefit from a professional cleaning and check-up every six months. Patients with gum disease, braces or implants may be advised to come more often.",
          },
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
        seo_title: "Dental Cleaning in New Cairo & Nasr City – V Dental",
        seo_description:
          "Professional teeth cleaning, scaling and polishing with a dental check-up in New Cairo and Nasr City. Book your visit at V Dental on WhatsApp.",
      },
      ar: {
        name: "تنظيف الأسنان والكشف الدوري",
        summary:
          "تنظيف الجير وتلميع الأسنان مع كشف شامل للحفاظ على صحة الأسنان واللثة.",
        short: "التنظيف",
        book: "احجز كشف وتنظيف",
        description:
          "حتى مع التفريش الجيد، تتراكم طبقة البلاك في أماكن لا تصل إليها الفرشاة ثم تتحول إلى جير. يسبب الجير التهاب اللثة ونزيفها ورائحة الفم الكريهة، وقد يؤدي مع الوقت إلى أمراض اللثة. تنظيف الجير عند طبيب الأسنان يزيله، والكشف الدوري يكتشف المشكلات مثل التسوس مبكراً وهي ما زالت بسيطة وسهلة العلاج.",
        good_for: [
          "نزيف اللثة أو رائحة الفم",
          "تراكم الجير",
          "كشف دوري كل 6 أشهر",
        ],
        h1: "تنظيف الأسنان والكشف الدوري في التجمع الخامس ومدينة نصر",
        lead: "يزيل التنظيف الاحترافي الجير الذي تتركه الفرشاة، ويكتشف الكشف الشامل المشكلات وهي ما زالت صغيرة. ويتم الاثنان عادةً في زيارة واحدة بفرعنا في التجمع الخامس أو مدينة نصر.",
        steps: [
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
        faqs: [
          {
            question: "كل كم شهر يجب تنظيف الأسنان عند الطبيب؟",
            answer:
              "يستفيد أغلب الناس من التنظيف والكشف كل ستة أشهر، وقد ينصح الطبيب مرضى اللثة أو التقويم أو الزراعة بزيارات أقرب.",
          },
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
        seo_title:
          "تنظيف الأسنان والكشف في التجمع الخامس ومدينة نصر – V Dental",
        seo_description:
          "تنظيف الجير وتلميع الأسنان وكشف شامل في التجمع الخامس ومدينة نصر لأسنان ولثة صحية. احجز موعد الكشف والتنظيف في V Dental عبر واتساب.",
      },
    },
  },
  {
    slug: "crowns-bridges",
    image: "/images/services/zirconia-emax-crowns-bridges.webp",
    doctor_keywords: ["prosthet", "restorative"],
    case_keywords: ["crown", "bridge", "تاج", "تيجان", "جسر"],
    blog_slugs: [
      "dental-crowns-cairo",
      "tooth-coloured-fillings-inlays-crowns-cairo",
    ],
    content: {
      en: {
        name: "Crowns & Bridges",
        summary:
          "Zirconia and E-max crowns and bridges to restore damaged teeth and replace missing ones.",
        short: "Crowns",
        book: "Book crowns",
        description:
          "A crown, often called a cap, covers a damaged tooth completely and restores its shape, strength and appearance. Crowns are used for teeth that are badly decayed, cracked, heavily filled or weakened after root canal treatment, and to improve the look of discoloured or misshapen teeth. A bridge replaces missing teeth by joining an artificial tooth to crowns on the neighbouring teeth or implants. We offer zirconia and E-max.",
        good_for: [
          "A tooth weakened after root canal treatment",
          "Broken or heavily filled teeth",
          "One or more missing teeth",
        ],
        h1: "Dental Crowns & Bridges in New Cairo & Nasr City",
        lead: "Restore a broken, worn or heavily filled tooth with a crown, or replace missing teeth with a bridge. Your dentist helps you choose between zirconia and E-max for strength and a natural look.",
        steps: [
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
        faqs: [
          {
            question:
              "What is the difference between zirconia and E-max crowns?",
            answer:
              "Zirconia is extremely strong and is often chosen for back teeth and bridges. E-max is a glass-ceramic with very natural translucency, which makes it popular for front teeth. Your dentist will recommend the material that suits the position of the tooth and your bite.",
          },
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
        seo_title:
          "Dental Crowns & Bridges in New Cairo & Nasr City – V Dental",
        seo_description:
          "Zirconia and E-max crowns and bridges in New Cairo and Nasr City to restore damaged teeth and replace missing ones. Book a consultation on WhatsApp.",
      },
      ar: {
        name: "تركيبات الأسنان: التيجان والجسور",
        summary:
          "طرابيش وكباري الزيركون والإي ماكس لترميم الأسنان التالفة وتعويض الأسنان المفقودة.",
        short: "التركيبات",
        book: "احجز التركيبات",
        description:
          "الطربوش أو التاج يغطي السن التالفة بالكامل ليعيد لها شكلها وقوتها ومظهرها. ويُستخدم للأسنان المتآكلة بالتسوس أو المكسورة أو التي تحتوي على حشوات كبيرة، أو التي أصبحت ضعيفة بعد علاج العصب، كما يحسن شكل الأسنان المتغيرة اللون أو غير المتناسقة. أما الكوبري فيعوّض الأسنان المفقودة بسن صناعية مثبتة على الأسنان المجاورة أو على زراعات، ونوفر تركيبات الزيركون والإي ماكس.",
        good_for: [
          "سن ضعفت بعد علاج العصب",
          "أسنان مكسورة أو بها حشوات كبيرة",
          "سن مفقودة أو أكثر",
        ],
        h1: "تركيبات الأسنان: التيجان والجسور في التجمع الخامس ومدينة نصر",
        lead: "رمّم السن المكسورة أو المتآكلة أو التي بها حشوة كبيرة بتاج، أو عوّض الأسنان المفقودة بجسر. ويساعدك الطبيب في الاختيار بين الزيركون وE-max للجمع بين القوة والمظهر الطبيعي.",
        steps: [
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
        faqs: [
          {
            question: "ما الفرق بين طربوش الزيركون والإي ماكس؟",
            answer:
              "الزيركون خامة قوية جداً وغالباً ما تُختار للأسنان الخلفية والكباري، أما الإي ماكس فهو خزف زجاجي بشفافية طبيعية تجعله مناسباً للأسنان الأمامية. سيرشح لك الطبيب الخامة المناسبة حسب مكان السن وطبيعة إطباقك.",
          },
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
        seo_title: "تركيبات الأسنان في التجمع الخامس ومدينة نصر – V Dental",
        seo_description:
          "تيجان وجسور الزيركون وE-max في التجمع الخامس ومدينة نصر لترميم الأسنان التالفة وتعويض الأسنان المفقودة. احجز استشارة التركيبات في V Dental عبر واتساب.",
      },
    },
  },
];
