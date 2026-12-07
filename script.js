/* ============================================================
   Eslam Halim Elsharapasey - AI Engineer Portfolio Script
   Bilingual (EN/AR + RTL), Theme/Accent Settings, Modals, Typewriter
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Full Bilingual Dictionary (English / Arabic)
  const translations = {
    en: {
      nav: {
        home: 'Home',
        about: 'About',
        education: 'Education',
        skills: 'Skills',
        experience: 'Experience',
        services: 'Services',
        projects: 'Projects',
        achievements: 'Achievements',
        contact: 'Contact'
      },
      settings: {
        title: 'Appearance',
        theme: 'Theme Mode',
        dark: 'Dark',
        light: 'Light',
        accent: 'Accent Color'
      },
      hero: {
        greeting: "HELLO, I'M",
        firstName: 'Eslam',
        lastName: 'Halim',
        iam: "I'm ",
        quote: "I don't just train models — I engineer end-to-end intelligent systems where data science meets production AI, deep learning, and embedded IoT.",
        btnContact: 'Get In Touch',
        btnWork: 'View My Work',
        available: 'Available for work',
        scrollDown: 'SCROLL DOWN',
        typewriter: [
          'an AI & Machine Learning Engineer',
          'a Deep Learning & NLP Specialist',
          'a Computer Vision Forensics Developer',
          'an IoT & Embedded C++ Innovator'
        ]
      },
      about: {
        badge: 'GET TO KNOW ME',
        title: 'Story Behind Me',
        gradYear: 'Graduation Year',
        role: 'AI Engineer & Machine Learning Specialist',
        p1: 'Final-year Artificial Intelligence student at <strong>Delta University for Science and Technology (Faculty of Artificial Intelligence)</strong>. I possess deep, hands-on experience building end-to-end ML and deep learning systems in Python — from raw data cleansing and complex feature engineering to model training, rigorous evaluation, and web deployment.',
        p2: 'Comfortable with both classical ML (XGBoost, Random Forest, SMOTE) and modern deep learning (CNNs, LSTMs, Transformers, EfficientNet, ConvNeXt). What sets my work apart is combining this with embedded systems & IoT (ESP32, C++), bringing a practical, systems-level engineering perspective to real-world AI solutions.',
        chipLoc: 'Damietta, Egypt',
        chipUni: 'Faculty of AI, Delta Univ',
        downloadCv: 'View / Print CV',
        hireMe: "Let's Connect"
      },
      education: {
        badge: 'ACADEMIC BACKGROUND',
        title: 'Education',
        highlightsLabel: 'Key Highlights',
        u1Title: 'Faculty of Artificial Intelligence',
        u1Inst: 'Delta University for Science and Technology',
        u1Dept: 'B.Sc. in Artificial Intelligence',
        u1H1: 'Core Focus: Machine Learning, Deep Neural Networks, Computer Vision, NLP & Robotics.',
        u1H2: 'Advanced Linear Algebra, Probability, Statistics, Data Structures, and Optimization.',
        u1B1: 'Expected Graduation: 2027',
        u1B2: 'Top Tier Performer',
        u2Title: 'General Secondary Education',
        u2Inst: 'Damietta High School (Math & Science)',
        u2Dept: 'Mathematical & Scientific Track',
        u2H1: 'Intensive focus on Advanced Mathematics, Physics, Calculus, and Logic.',
        u2B1: 'Excellent Grade'
      },
      skills: {
        badge: 'MY TECH STACK',
        title: 'Skills & Technologies',
        c1: 'Programming & Core Languages',
        c2: 'Machine Learning & Deep Learning',
        c3: 'Computer Vision & NLP',
        c4: 'Data Analysis & Visualization',
        c5: 'Embedded Systems & Hardware'
      },
      experience: {
        badge: "WHERE I'VE WORKED & TRAINED",
        title: 'Work Experience & Training',
        viewDetails: 'View Details',
        e1Role: 'Artificial Intelligence Trainee',
        e1Comp: 'National Telecommunication Institute (NTI)',
        e1Dur: 'Professional AI Track',
        e1Desc: 'Comprehensive practical training in Python for AI, mathematical foundations (calculus, linear algebra), machine learning workflows, and practical deep learning model development on real-world datasets.',
        e2Role: 'Data Analysis Specialist',
        e2Comp: 'CREATIVA | National Telecommunication Institute',
        e2Dur: 'Data Analytics Track',
        e2Desc: 'Extensive training in relational SQL querying, data cleaning, automated ETL pipelines, Exploratory Data Analysis (EDA), and interactive dashboard design to extract actionable business intelligence.',
        e3Role: 'Embedded Systems & IoT Engineer',
        e3Comp: 'Smart Hardware & Automation Lab',
        e3Dur: 'Practical Projects',
        e3Desc: 'Designed and programmed asynchronous, non-blocking C++ microcontrollers (ESP32/Arduino) interfacing flame, thermal, ultrasonic, and infrared sensors with automated servo gates and emergency overrides.'
      },
      services: {
        badge: 'WHAT I CAN DO FOR YOU',
        title: 'Offered Services',
        request: 'Request',
        s1Name: 'ML & Fraud Detection Systems',
        s1Desc: 'Custom predictive machine learning models for fraud prevention, credit risk scoring, and customer classification with SMOTE imbalance handling.',
        s2Name: 'Computer Vision & Forensics',
        s2Desc: 'Deep learning architectures for image forgery verification, manipulation localization, and face/object classification with ConvNeXt and ResNet.',
        s3Name: 'NLP & AI-Generated Text Detection',
        s3Desc: 'Linguistic perplexity pipelines, transformer fine-tuning (DistilBERT), and chatbot systems to analyze text and detect synthetic content.',
        s4Name: 'Data Analytics & Dashboards',
        s4Desc: 'End-to-end data processing pipelines using SQL, Pandas, and interactive visual decision dashboards in Power BI and SQL Server.',
        s5Name: 'Model Deployment & Flask APIs',
        s5Desc: 'Packaging models out of Jupyter notebooks into high-performance, lightweight Flask REST APIs ready for production web/mobile apps.',
        s6Name: 'Smart IoT & Hardware Automation',
        s6Desc: 'ESP32 and Arduino firmware in Embedded C++ with real-time multi-sensor telemetry, servo motor control, and automated emergency safety loops.'
      },
      projects: {
        badge: 'PORTFOLIO',
        title: 'Projects',
        demoInfo: 'Project Details',
        p1Title: 'AI-Powered Forgery & Synthetic Content Detection',
        p1Cat: 'AI [CV & NLP & Audio]',
        p1H1: 'Unified platform detecting manipulated images, synthetic audio, and AI-generated text.',
        p1H2: 'Benchmarked EfficientNet-B0, ResNet50, and ConvNeXt-Tiny architectures.',
        p1H3: 'Fine-tuned DistilBERT and LSTM with Attention for NLP verification.',
        p2Title: 'Financial Fraud Detection & Risk Scoring System',
        p2Cat: 'FinTech [ML & Big Data]',
        p2H1: 'Trained and validated models on 50,000+ transactions with ~90% accuracy.',
        p2H2: 'Solved extreme class imbalance using SMOTE over-sampling.',
        p2H3: 'Built loan default forecast module with engineered financial ratios.',
        p3Title: 'Smart Parking System (IoT prototype)',
        p3Cat: 'Embedded [IoT & Automation]',
        p3H1: 'Real-time slot occupancy tracking with automatic gate barrier actuation.',
        p3H2: 'Emergency mode opens the exit gates on a flame or heat reading, as demonstrated on the prototype.',
        p3H3: 'Strictly non-blocking asynchronous C++ state machine architecture.',
        p4Title: 'Smart Academic Advisor',
        p4Cat: 'Machine Learning [EdTech]',
        p4H1: 'Random Forest classifier that recommends the best-fit track: AI, Cybersecurity, or Bioinformatics.',
        p4H2: 'Course information and study plans organized across eight semesters.',
        p4H3: 'Chatbot-style guidance that answers student questions about tracks and courses.',
      },
      achievements: {
        badge: 'MILESTONES & HONORS',
        title: 'Achievements',
        a1Title: 'NTI AI Excellence Award',
        a1Desc: 'Successfully completed rigorous National Telecommunication Institute (NTI) Artificial Intelligence program with distinction in model building.',
        a2Title: 'CREATIVA Data Certification',
        a2Desc: 'Accredited by CREATIVA & NTI for advanced SQL data warehousing, business intelligence, and dynamic analytical dashboards.',
        a3Title: 'Smart Hardware Innovation',
        a3Desc: 'Engineered and presented an emergency-safe ESP32 IoT system incorporating non-blocking real-time safety automation loops.',
        a4Title: 'Faculty of AI Academic Honors',
        a4Desc: 'Consistent top academic performance across foundational and advanced artificial intelligence coursework.',
        a4Date: 'Expected 2027'
      },
      contact: {
        badge: 'GET IN TOUCH',
        title: "Let's Work Together",
        headline: "Let's talk about your project",
        subtext: "Feel free to reach out. I'm always open to discussing new machine learning projects, deep learning systems, creative engineering ideas, or opportunities to be part of your vision.",
        emailLabel: 'Email',
        waLabel: 'WhatsApp',
        phName: 'Your Name',
        phEmail: 'Your Email',
        phSubject: 'Subject',
        phMsg: 'Your Message',
        sendBtn: 'Send Message',
        sending: 'Sending...',
        sentBtn: 'Message Ready',
        sentMsg: '<strong>Thank you, {name}!</strong> Your message has been prepared. Opening your email app now.'
      },
      cv: {
        previewBadge: 'CURRICULUM VITAE',
        printBtn: 'Print / Save PDF',
        downloadBtn: 'Download PDF'
      },
      footer: {
        copy: '© 2026 Eslam Halim Elsharapasey. All rights reserved.'
      }
    },
    ar: {
      nav: {
        home: 'الرئيسية',
        about: 'عني',
        education: 'التعليم',
        skills: 'المهارات',
        experience: 'الخبرات',
        services: 'الخدمات',
        projects: 'المشاريع',
        achievements: 'الإنجازات',
        contact: 'تواصل معي'
      },
      settings: {
        title: 'المظهر',
        theme: 'الوضع',
        dark: 'داكن',
        light: 'فاتح',
        accent: 'اللون الرئيسي'
      },
      hero: {
        greeting: 'أهلاً بك، أنا',
        firstName: 'إسلام',
        lastName: 'حليم',
        iam: 'أنا ',
        quote: 'لا أكتفي بتدريب النماذج فحسب — بل أهندس أنظمة ذكاء اصطناعي متكاملة تدمج علم البيانات مع نماذج التعلم العميق والأنظمة المدمجة وإنترنت الأشياء.',
        btnContact: 'تواصل معي',
        btnWork: 'استعرض أعمالي',
        available: 'متاح للعمل والمشاريع',
        scrollDown: 'تصفح للأسفل',
        typewriter: [
          'مهندس ذكاء اصطناعي وتعلّم الآلة',
          'متخصص التعلم العميق ومعالجة اللغات',
          'مطور أنظمة الرؤية الحاسوبية وكشف التزييف',
          'مبتكر أنظمة IoT والبرمجة المدمجة ++C'
        ]
      },
      about: {
        badge: 'تعرّف عليّ أكثر',
        title: 'قصتي ومسيرتي',
        gradYear: 'سنة التخرج',
        role: 'مهندس ذكاء اصطناعي ومتخصص تعلّم الآلة',
        p1: 'طالب في السنة النهائية بـ <strong>كلية الذكاء الاصطناعي — جامعة الدلتا للعلوم والتكنولوجيا</strong>. أمتلك خبرة عملية مكثفة في بناء أنظمة تعلّم الآلة والتعلم العميق بلغة بايثون — بدءاً من تنظيف البيانات وهندسة الخصائص وحتى تدريب النماذج وتقييمها ونشرها على الويب.',
        p2: 'متمكن من خوارزميات التعلّم الكلاسيكية (XGBoost, Random Forest, SMOTE) ونماذج التعلم العميق الحديثة (CNNs, LSTMs, Transformers, EfficientNet, ConvNeXt)، مع دمجها بالأنظمة المدمجة وإنترنت الأشياء (ESP32, C++) لتقديم حلول هندسية عملية.',
        chipLoc: 'دمياط، مصر',
        chipUni: 'كلية الذكاء الاصطناعي، جامعة الدلتا',
        downloadCv: 'عرض / طباعة السيرة الذاتية',
        hireMe: 'تواصل معي'
      },
      education: {
        badge: 'المسار الأكاديمي',
        title: 'التعليم والدراسة',
        highlightsLabel: 'أبرز النقاط',
        u1Title: 'كلية الذكاء الاصطناعي',
        u1Inst: 'جامعة الدلتا للعلوم والتكنولوجيا',
        u1Dept: 'بكالوريوس في الذكاء الاصطناعي',
        u1H1: 'التركيز الأساسي: تعلّم الآلة، الشبكات العصبية العميقة، الرؤية الحاسوبية، معالجة اللغات والروبوتات.',
        u1H2: 'الجبر الخطي المتقدم، الاحتمالات، الإحصاء، هياكل البيانات، وخوارزميات التحسين.',
        u1B1: 'التخرج المتوقع: 2027',
        u1B2: 'أداء أكاديمي متميز',
        u2Title: 'الثانوية العامة',
        u2Inst: 'مدرسة دمياط الثانوية (علمي رياضة)',
        u2Dept: 'الشعبة العلمية والرياضية',
        u2H1: 'دراسة مكثفة في الرياضيات المتقدمة، الفيزياء، التفاضل والتكامل، والمنطق.',
        u2B1: 'تقدير ممتاز'
      },
      skills: {
        badge: 'الأدوات والتقنيات',
        title: 'المهارات والتقنيات',
        c1: 'لغات البرمجة والأساسيات',
        c2: 'تعلّم الآلة والتعلم العميق',
        c3: 'الرؤية الحاسوبية ومعالجة اللغات',
        c4: 'تحليل البيانات ولوحات المؤشرات',
        c5: 'الأنظمة المدمجة والعتاد'
      },
      experience: {
        badge: 'مسيرتي المهنية والتدريبية',
        title: 'الخبرات والتدريب',
        viewDetails: 'عرض التفاصيل',
        e1Role: 'متدرب ذكاء اصطناعي',
        e1Comp: 'المعهد القومي للاتصالات (NTI)',
        e1Dur: 'المسار الاحترافي للذكاء الاصطناعي',
        e1Desc: 'تدريب عملي شامل في بايثون للذكاء الاصطناعي، الأسس الرياضية، مسارات عمل تعلّم الآلة، وبناء نماذج التعلم العميق على بيانات حقيقية.',
        e2Role: 'متخصص تحليل بيانات',
        e2Comp: 'كرياتيفا | المعهد القومي للاتصالات',
        e2Dur: 'مسار تحليل البيانات',
        e2Desc: 'تدريب متكامل في قواعد البيانات SQL، تنظيف البيانات، أتمتة مسارات ETL، التحليل الاستكشافي EDA، وتصميم لوحات بيانات تفاعلية لدعم القرار.',
        e3Role: 'مهندس أنظمة مدمجة وإنترنت الأشياء',
        e3Comp: 'معمل الأنظمة الذكية والأتمتة',
        e3Dur: 'مشاريع تطبيقية',
        e3Desc: 'تصميم وبرمجة متحكمات ESP32 و Arduino بلغة ++C غير الحاجبة (Non-blocking) وربطها بحساسات اللهب والحرارة والموجات فوق الصوتية ومحركات السيرفو.'
      },
      services: {
        badge: 'ما يمكنني تقديمه لك',
        title: 'الخدمات المقدمة',
        request: 'اطلب الخدمة',
        s1Name: 'أنظمة تعلّم الآلة وكشف الاحتيال',
        s1Desc: 'نماذج تنبؤية مخصصة لمنع الاحتيال المالي وتقييم مخاطر الائتمان وتصنيف العملاء مع معالجة عدم توازن البيانات بـ SMOTE.',
        s2Name: 'الرؤية الحاسوبية والتحليل الجنائي للصور',
        s2Desc: 'نماذج تعلم عميق للتحقق من تزييف الصور وتحديد مواضع التلاعب وتصنيف الوجوه والكائنات باستخدام ConvNeXt و ResNet.',
        s3Name: 'معالجة اللغات وكشف النصوص المولدة',
        s3Desc: 'مسارات قياس الحيرة اللغوية وضبط نماذج المحولات (DistilBERT) وبناء أنظمة المحادثة لتحليل النصوص وكشف المحتوى الاصطناعي.',
        s4Name: 'تحليل البيانات ولوحات Power BI',
        s4Desc: 'بناء مسارات معالجة البيانات من البداية للنهاية باستخدام SQL و Pandas وتصميم لوحات قرار تفاعلية.',
        s5Name: 'نشر النماذج وبناء واجهات Flask API',
        s5Desc: 'تحويل النماذج من دفاتر Jupyter إلى واجهات برمجية سريعة وخفيفة عبر Flask جاهزة للتكامل مع تطبيقات الويب والموبايل.',
        s6Name: 'حلول إنترنت الأشياء والأتمتة الذكية',
        s6Desc: 'برمجة أنظمة ESP32 و Arduino بلغة ++C مع قراءة الحساسات لحظياً والتحكم في المحركات وأنظمة الطوارئ الآلية.'
      },
      projects: {
        badge: 'معرض الأعمال',
        title: 'أبرز المشاريع',
        demoInfo: 'تفاصيل المشروع',
        p1Title: 'منصة كشف التزييف والمحتوى الاصطناعي بالذكاء الاصطناعي',
        p1Cat: 'ذكاء اصطناعي [رؤية حاسوبية، نصوص، صوت]',
        p1H1: 'منصة موحدة لكشف الصور المفبركة والصوت المقلد والنصوص المولدة بالذكاء الاصطناعي.',
        p1H2: 'مقارنة وتقييم معماريات EfficientNet-B0 و ResNet50 و ConvNeXt-Tiny.',
        p1H3: 'ضبط نموذج DistilBERT وشبكات LSTM مع آلية الانتباه للتحقق من النصوص.',
        p2Title: 'نظام كشف الاحتيال المالي وتقييم المخاطر',
        p2Cat: 'تكنولوجيا مالية [تعلّم الآلة والبيانات الضخمة]',
        p2H1: 'تدريب واختبار النماذج على أكثر من 50,000 معاملة بدقة تقارب 90%.',
        p2H2: 'معالجة عدم توازن الفئات الحاد باستخدام تقنية SMOTE.',
        p2H3: 'بناء وحدة التنبؤ بتعثر القروض اعتماداً على نسب مالية مُهندَسة.',
        p3Title: 'نظام مواقف ذكي (نموذج أولي)',
        p3Cat: 'أنظمة مدمجة [IoT وأتمتة]',
        p3H1: 'تتبع لحظي لإشغال أماكن الركن مع فتح وإغلاق البوابات آلياً.',
        p3H2: 'وضع طوارئ يفتح بوابات الخروج عند رصد لهب أو ارتفاع حرارة، كما يظهره النموذج الأولي.',
        p3H3: 'بنية آلة حالات غير حاجبة (Non-blocking) متزامنة بلغة ++C.',
        p4Title: 'المستشار الأكاديمي الذكي',
        p4Cat: 'تعلم الآلة [تقنيات تعليمية]',
        p4H1: 'نموذج Random Forest يرشح المسار الأنسب: الذكاء الاصطناعي أو الأمن السيبراني أو المعلوماتية الحيوية.',
        p4H2: 'معلومات المقررات والخطط الدراسية موزعة على ثمانية فصول دراسية.',
        p4H3: 'مساعد محادثة يجيب على أسئلة الطلاب عن المسارات والمقررات.',
      },
      achievements: {
        badge: 'الشهادات والجوائز',
        title: 'الإنجازات',
        a1Title: 'تميز برنامج الذكاء الاصطناعي من NTI',
        a1Desc: 'إتمام برنامج الذكاء الاصطناعي المكثف بالمعهد القومي للاتصالات (NTI) بتفوق في بناء النماذج وتطبيقاتها.',
        a2Title: 'شهادة تحليل البيانات من CREATIVA',
        a2Desc: 'اعتماد مشترك من كرياتيفا و NTI في قواعد بيانات SQL وذكاء الأعمال وتصميم لوحات المتابعة التحليلية.',
        a3Title: 'ابتكار الأنظمة المدمجة الذكية',
        a3Desc: 'تصميم وتقديم نظام ESP32 ذكي لإدارة الطوارئ والسلامة يعتمد على حلقات أتمتة لحظية غير متوقفة.',
        a4Title: 'تفوق أكاديمي بكلية الذكاء الاصطناعي',
        a4Desc: 'أداء أكاديمي متميز ومستمر عبر مقررات الذكاء الاصطناعي التأسيسية والمتقدمة.',
        a4Date: 'متوقع 2027'
      },
      contact: {
        badge: 'ابقَ على تواصل',
        title: 'لنعمل سوياً',
        headline: 'دعنا نتحدث حول مشروعك القادم',
        subtext: 'يسعدني دائماً التواصل ومناقشة مشاريع الذكاء الاصطناعي، التعلم العميق، أو الأنظمة المدمجة والفرص التعاونية الجديدة.',
        emailLabel: 'البريد الإلكتروني',
        waLabel: 'واتساب',
        phName: 'الاسم الكامل',
        phEmail: 'البريد الإلكتروني',
        phSubject: 'الموضوع',
        phMsg: 'رسالتك',
        sendBtn: 'إرسال الرسالة',
        sending: 'جارٍ التجهيز...',
        sentBtn: 'الرسالة جاهزة',
        sentMsg: '<strong>شكراً لك يا {name}!</strong> تم تجهيز رسالتك، ويتم الآن فتح تطبيق البريد الإلكتروني.'
      },
      cv: {
        previewBadge: 'السيرة الذاتية',
        printBtn: 'طباعة / حفظ PDF',
        downloadBtn: 'تحميل PDF'
      },
      footer: {
        copy: '© 2026 إسلام حليم الشرباصي. جميع الحقوق محفوظة.'
      }
    }
  };

  // Detailed modal data (bilingual)
  const modalDetails = {
    'proj-forgery': {
      image: 'assets/project-deepfake.jpg',
      en: {
        badge: 'AI FORENSICS PLATFORM',
        title: 'AI-Powered Forgery & Synthetic Content Detection',
        subtitle: 'Tri-Modal Verification (Computer Vision + NLP + Audio)',
        tags: ['Python', 'PyTorch', 'EfficientNet-B0', 'ConvNeXt-Tiny', 'DistilBERT', 'Flask'],
        body: `
          <p>An end-to-end multimodal forensics system designed to distinguish authentic media from manipulated or AI-generated content across images, audio clips, and text.</p>
          <ul>
            <li><strong>Image Branch:</strong> Benchmarked EfficientNet-B0, ResNet50, and ConvNeXt-Tiny for deepfake &amp; splicing artifact detection.</li>
            <li><strong>Text Branch:</strong> Fine-tuned DistilBERT alongside an Attention-augmented LSTM to capture synthetic phrasing patterns.</li>
            <li><strong>Deployment:</strong> Served through a unified Flask REST API for fast inference and clean web integration.</li>
          </ul>`,
        github: null
      },
      ar: {
        badge: 'منصة التحقق الذكي',
        title: 'منصة كشف التزييف والمحتوى الاصطناعي',
        subtitle: 'تحقق ثلاثي الوسائط (صور + نصوص + صوت)',
        tags: ['Python', 'PyTorch', 'EfficientNet-B0', 'ConvNeXt-Tiny', 'DistilBERT', 'Flask'],
        body: `
          <p>نظام متكامل متعدد الوسائط يهدف للتمييز بين المحتوى الحقيقي والمحتوى المزيف أو المولد بالذكاء الاصطناعي عبر الصور والملفات الصوتية والنصوص.</p>
          <ul>
            <li><strong>مسار الصور:</strong> مقارنة وتقييم نماذج EfficientNet-B0 و ResNet50 و ConvNeXt-Tiny لكشف آثار التعديل والتزييف العميق.</li>
            <li><strong>مسار النصوص:</strong> ضبط نموذج DistilBERT مع شبكة LSTM مدعومة بآلية الانتباه لالتقاط الأنماط اللغوية المولدة.</li>
            <li><strong>النشر:</strong> تغليف النماذج عبر واجهة Flask REST API سريعة وجاهزة للتطبيقات العملية.</li>
          </ul>`,
        github: null
      }
    },
    'proj-fraud': {
      image: 'assets/project-fraud.jpg',
      en: {
        badge: 'FINTECH ML SYSTEM',
        title: 'Financial Fraud Detection & Risk Scoring System',
        subtitle: 'Large-Scale Imbalanced Tabular Classification (~90% Accuracy)',
        tags: ['Python', 'XGBoost', 'Scikit-learn', 'SMOTE', 'Pandas'],
        body: `
          <p>A dual-module financial risk &amp; transaction monitoring pipeline combining Credit Risk Scoring (Loan Default Prediction) with Fraud Detection.</p>
          <ul>
            <li><strong>Imbalance Handling:</strong> Applied SMOTE over-sampling to tackle extreme class imbalance.</li>
            <li><strong>Fraud Performance:</strong> Achieved 99.2% Recall and 0.995 ROC-AUC after threshold tuning for maximum fraud capture.</li>
            <li><strong>Model Comparison:</strong> Evaluated Decision Tree, Random Forest, and tuned XGBoost classifiers using Scikit-learn &amp; Joblib.</li>
          </ul>`,
        github: null
      },
      ar: {
        badge: 'نظام ذكاء مالي',
        title: 'نظام كشف الاحتيال المالي وتقييم المخاطر',
        subtitle: 'تصنيف بيانات مالية ضخمة غير متوازنة (دقة ~90%)',
        tags: ['Python', 'XGBoost', 'Scikit-learn', 'SMOTE', 'Pandas'],
        body: `
          <p>منظومة مالية ثنائية الوحدات تجمع بين تقييم مخاطر الائتمان (توقع تعثر القروض) وكشف المعاملات الاحتيالية.</p>
          <ul>
            <li><strong>معالجة عدم التوازن:</strong> استخدام تقنية SMOTE لمعالجة ندرة حالات الاحتيال.</li>
            <li><strong>أداء كشف الاحتيال:</strong> تحقيق معدل استدعاء (Recall) بنسبة 99.2% و ROC-AUC بقيمة 0.995 بعد ضبط عتبة القرار.</li>
            <li><strong>تقييم النماذج:</strong> مقارنة Decision Tree و Random Forest و XGBoost وحفظ النماذج عبر Joblib.</li>
          </ul>`,
        github: null
      }
    },
    'proj-parking': {
      image: 'assets/project-parking.jpg',
      en: {
        badge: 'EMBEDDED & IOT',
        title: 'Smart Parking System (IoT prototype)',
        subtitle: 'Non-Blocking Asynchronous ESP32 C++ Architecture',
        tags: ['ESP32', 'Embedded C++', 'IR Sensors', 'Flame Sensor', 'Web Dashboard'],
        body: `
          <p>A real-time smart facility controller pairing a physical hardware parking model with a live Web Dashboard and an emergency mode that opens the exit gates.</p>
          <ul>
            <li><strong>Zero-Delay Architecture:</strong> Built with <code>millis()</code> state machines instead of blocking delays so safety checks run continuously.</li>
            <li><strong>Live Web Dashboard:</strong> Tracks available, occupied, and reserved slots in real time with online booking support.</li>
            <li><strong>Emergency Override:</strong> A flame or heat reading opens the exit gates and triggers the alarm indicators, as demonstrated on the prototype.</li>
          </ul>`,
        github: null
      },
      ar: {
        badge: 'الأنظمة المدمجة و IoT',
        title: 'نظام مواقف ذكي (نموذج أولي)',
        subtitle: 'نموذج فيزيائي + لوحة تحكم ويب + بنية ESP32 ++C',
        tags: ['ESP32', 'Embedded C++', 'IR Sensors', 'Flame Sensor', 'Web Dashboard'],
        body: `
          <p>نظام مواقف ذكي يربط النموذج الفيزيائي الفعلي بلوحة تحكم ويب لحظية، مع وضع طوارئ يفتح بوابات الخروج.</p>
          <ul>
            <li><strong>استجابة لحظية:</strong> يعتمد على آلة حالات باستخدام <code>millis()</code> دون أي تأخيرات توقف المعالج، مما يضمن مراقبة الأمان باستمرار.</li>
            <li><strong>لوحة تحكم الويب:</strong> عرض فوري للمواقف المتاحة والمشغولة والمحجوزة مع إمكانية الحجز المباشر.</li>
            <li><strong>وضع الطوارئ:</strong> عند رصد لهب أو ارتفاع حرارة يفتح النظام بوابات الخروج مع تنبيه ضوئي، كما يظهره النموذج الأولي.</li>
          </ul>`,
        github: null
      }
    },
    'proj-advisor': {
      image: 'assets/project-advisor.jpg',
      en: {
        badge: 'MACHINE LEARNING',
        title: 'Smart Academic Advisor',
        subtitle: 'Random Forest Track Recommendation & 8-Semester Course Planning',
        tags: ['Python', 'Random Forest', 'scikit-learn', 'Flask'],
        body: `
          <p>A student guidance platform that recommends the best-fit academic track from questionnaire data and lays out the full study plan.</p>
          <ul>
            <li><strong>Track Recommendation:</strong> A Random Forest classifier maps questionnaire answers to Artificial Intelligence, Cybersecurity, or Bioinformatics.</li>
            <li><strong>Academic Plan:</strong> Course information and study plans organized across eight semesters.</li>
            <li><strong>Guidance Chatbot:</strong> Answers student questions about tracks, courses, and planning.</li>
          </ul>`,
        github: null
      },
      ar: {
        badge: 'تعلم الآلة',
        title: 'المستشار الأكاديمي الذكي',
        subtitle: 'ترشيح المسار بنموذج Random Forest مع خطة دراسية لثمانية فصول',
        tags: ['Python', 'Random Forest', 'scikit-learn', 'Flask'],
        body: `
          <p>منصة إرشاد أكاديمي ترشح المسار الأنسب للطالب من بيانات الاستبيان وتعرض الخطة الدراسية الكاملة.</p>
          <ul>
            <li><strong>ترشيح المسار:</strong> نموذج Random Forest يربط إجابات الاستبيان بمسار الذكاء الاصطناعي أو الأمن السيبراني أو المعلوماتية الحيوية.</li>
            <li><strong>الخطة الأكاديمية:</strong> معلومات المقررات والخطط الدراسية موزعة على ثمانية فصول.</li>
            <li><strong>مساعد المحادثة:</strong> يجيب على أسئلة الطلاب حول المسارات والمقررات والتخطيط.</li>
          </ul>`,
        github: null
      }
    },
    'exp-nti': {
      en: {
        badge: 'TRAINING TRACK',
        title: 'Artificial Intelligence Trainee — NTI',
        subtitle: 'National Telecommunication Institute',
        tags: ['Python', 'Linear Algebra', 'Scikit-learn', 'PyTorch', 'Deep Learning'],
        body: `
          <p>Intensive career-focused AI scholarship covering both mathematical theory and applied model engineering.</p>
          <ul>
            <li>Data preprocessing, feature scaling, dimensionality reduction, and supervised/unsupervised ML pipelines.</li>
            <li>Neural network architectures, backpropagation, CNNs, and sequence modeling on real datasets.</li>
          </ul>`
      },
      ar: {
        badge: 'مسار تدريبي',
        title: 'متدرب ذكاء اصطناعي — NTI',
        subtitle: 'المعهد القومي للاتصالات',
        tags: ['Python', 'Linear Algebra', 'Scikit-learn', 'PyTorch', 'Deep Learning'],
        body: `
          <p>منحة تدريبية مكثفة في الذكاء الاصطناعي تجمع بين الأساس الرياضي وبناء النماذج التطبيقية.</p>
          <ul>
            <li>تنظيف البيانات وهندسة الخصائص وبناء مسارات تعلّم الآلة الخاضعة وغير الخاضعة للإشراف.</li>
            <li>تصميم الشبكات العصبية العميقة والالتفافية وتقييم أدائها على مجموعات بيانات واقعية.</li>
          </ul>`
      }
    },
    'exp-creativa': {
      en: {
        badge: 'DATA ANALYTICS TRACK',
        title: 'Data Analysis Specialist — CREATIVA & NTI',
        subtitle: 'Business Intelligence & SQL Warehousing',
        tags: ['SQL Server', 'Pandas', 'EDA', 'Power BI', 'ETL'],
        body: `
          <p>Hands-on analytics training focused on transforming raw operational data into clear executive KPIs.</p>
          <ul>
            <li>Complex SQL joins, CTEs, window functions, and automated data validation scripts.</li>
            <li>Designed interactive Power BI dashboards tracking revenue, retention, and operational bottlenecks.</li>
          </ul>`
      },
      ar: {
        badge: 'مسار تحليل البيانات',
        title: 'متخصص تحليل بيانات — CREATIVA & NTI',
        subtitle: 'ذكاء الأعمال وقواعد البيانات',
        tags: ['SQL Server', 'Pandas', 'EDA', 'Power BI', 'ETL'],
        body: `
          <p>تدريب عملي متخصص في تحويل البيانات الخام إلى مؤشرات أداء واضحة تدعم اتخاذ القرار.</p>
          <ul>
            <li>كتابة استعلامات SQL متقدمة وتجهيز مسارات تنظيف وتحويل البيانات (ETL).</li>
            <li>تصميم لوحات معلومات تفاعلية عبر Power BI لتحليل الاتجاهات والأداء.</li>
          </ul>`
      }
    },
    'exp-iot': {
      en: {
        badge: 'HARDWARE & EMBEDDED',
        title: 'Embedded Systems & IoT Engineer',
        subtitle: 'Smart Hardware & Automation Lab',
        tags: ['ESP32', 'Arduino', 'Embedded C++', 'Sensors', 'Actuators'],
        body: `
          <p>Practical hardware-software integration bridging AI decision logic with physical real-time actuators.</p>
          <ul>
            <li>Interfaced flame, ultrasonic, IR, and temperature sensors with deterministic hardware interrupts and servo actuation.</li>
            <li>Built fail-safe automation routines designed for continuous operation under emergency conditions.</li>
          </ul>`
      },
      ar: {
        badge: 'الأنظمة المدمجة',
        title: 'مهندس أنظمة مدمجة وإنترنت الأشياء',
        subtitle: 'معمل الأنظمة الذكية والأتمتة',
        tags: ['ESP32', 'Arduino', 'Embedded C++', 'Sensors', 'Actuators'],
        body: `
          <p>دمج البرمجيات مع العتاد الفيزيائي لربط القرارات الذكية بالتحكم اللحظي في الأجهزة.</p>
          <ul>
            <li>برمجة وربط حساسات اللهب والحرارة والموجات فوق الصوتية مع محركات السيرفو.</li>
            <li>تصميم أنظمة تشغيل آمنة ومستقرة للتعامل مع حالات الطوارئ دون انقطاع.</li>
          </ul>`
      }
    }
  };

  let currentLang = localStorage.getItem('eh_lang') || 'en';
  let currentTheme = localStorage.getItem('eh_theme') || 'dark';
  let currentAccent = localStorage.getItem('eh_accent') || 'violet';

  const langToggleBtn = document.getElementById('lang-toggle');
  const langText = document.getElementById('lang-text');

  // Helper to resolve nested keys
  function getTranslation(lang, dotPath) {
    return dotPath.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), translations[lang]);
  }

  // Typewriter state
  const typewriterEl = document.getElementById('typewriter');
  let wordIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typewriterTimer = null;

  function runTypewriter() {
    if (!typewriterEl) return;
    const words = translations[currentLang].hero.typewriter;
    const word = words[wordIdx % words.length];

    if (isDeleting) {
      charIdx = Math.max(0, charIdx - 1);
      typewriterEl.textContent = word.substring(0, charIdx);
    } else {
      charIdx = Math.min(word.length, charIdx + 1);
      typewriterEl.textContent = word.substring(0, charIdx);
    }

    let speed = isDeleting ? 35 : 70;
    if (!isDeleting && charIdx === word.length) {
      speed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      wordIdx = (wordIdx + 1) % words.length;
      speed = 350;
    }

    typewriterTimer = setTimeout(runTypewriter, speed);
  }

  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('eh_lang', lang);
    if (langText) langText.textContent = lang === 'en' ? 'AR' : 'EN';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = getTranslation(lang, el.getAttribute('data-i18n'));
      if (typeof val === 'string') {
        if (val.includes('<strong>')) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const val = getTranslation(lang, el.getAttribute('data-i18n-placeholder'));
      if (typeof val === 'string') {
        el.setAttribute('placeholder', val);
      }
    });

    // Restart typewriter cleanly in the new language
    clearTimeout(typewriterTimer);
    wordIdx = 0;
    charIdx = 0;
    isDeleting = false;
    if (typewriterEl) typewriterEl.textContent = '';
    runTypewriter();
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      setLanguage(currentLang === 'en' ? 'ar' : 'en');
    });
  }

  // 2. Theme & Accent Settings Panel
  const settingsBtn = document.getElementById('settings-btn');
  const settingsPanel = document.getElementById('settings-panel');
  const settingsClose = document.getElementById('settings-close');

  function applyTheme(theme) {
    currentTheme = theme;
    localStorage.setItem('eh_theme', theme);
    document.body.setAttribute('data-theme', theme);
    document.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-set-theme') === theme);
    });
  }

  function applyAccent(accent) {
    currentAccent = accent;
    localStorage.setItem('eh_accent', accent);
    if (accent === 'violet') {
      document.body.removeAttribute('data-accent');
    } else {
      document.body.setAttribute('data-accent', accent);
    }
    document.querySelectorAll('[data-accent]').forEach((dot) => {
      dot.classList.toggle('active', dot.getAttribute('data-accent') === accent);
    });
  }

  function toggleSettings(forceOpen) {
    if (!settingsPanel || !settingsBtn) return;
    const isOpen = typeof forceOpen === 'boolean' ? forceOpen : !settingsPanel.classList.contains('open');
    settingsPanel.classList.toggle('open', isOpen);
    settingsBtn.setAttribute('aria-expanded', String(isOpen));
  }

  if (settingsBtn) {
    settingsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSettings();
    });
  }

  if (settingsClose) {
    settingsClose.addEventListener('click', () => toggleSettings(false));
  }

  document.querySelectorAll('[data-set-theme]').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.getAttribute('data-set-theme')));
  });

  document.querySelectorAll('[data-accent]').forEach((dot) => {
    dot.addEventListener('click', () => applyAccent(dot.getAttribute('data-accent')));
  });

  document.addEventListener('click', (e) => {
    if (settingsPanel && settingsPanel.classList.contains('open')) {
      if (!settingsPanel.contains(e.target) && !settingsBtn.contains(e.target)) {
        toggleSettings(false);
      }
    }
  });

  // 3. Mobile Navigation Menu
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  function closeMobileMenu() {
    if (!navMenu || !mobileToggle) return;
    navMenu.classList.remove('active');
    mobileToggle.setAttribute('aria-expanded', 'false');
    const icon = mobileToggle.querySelector('i');
    if (icon) {
      icon.classList.add('fa-bars');
      icon.classList.remove('fa-xmark');
    }
  }

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const opened = navMenu.classList.toggle('active');
      mobileToggle.setAttribute('aria-expanded', String(opened));
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars', !opened);
        icon.classList.toggle('fa-xmark', opened);
      }
    });

    navMenu.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  // 4. Scroll Tracking (Active Pill Link, Navbar Shadow, Scroll-To-Top)
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const scrollTopBtn = document.getElementById('scroll-top-btn');

  function updateScrollUI() {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', y > 24);

    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('active', y > 400);
    }

    // Determine active section (and force last section at bottom of page)
    let activeId = 'home';
    const scrollPos = y + 180;
    const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 40;

    if (atBottom && sections.length > 0) {
      activeId = sections[sections.length - 1].getAttribute('id');
    } else {
      sections.forEach((sec) => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          activeId = sec.getAttribute('id');
        }
      });
    }

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // 5. Scroll Reveal Animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 6. Reusable Info Modal (Projects & Experience)
  const infoModal = document.getElementById('info-modal');
  const modalClose = document.getElementById('modal-close');
  const modalBadge = document.getElementById('modal-badge');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalTags = document.getElementById('modal-tags');
  const modalBody = document.getElementById('modal-body');
  const modalFooter = document.getElementById('modal-footer');

  function openInfoModal(id) {
    const group = modalDetails[id];
    const entry = group?.[currentLang];
    if (!entry || !infoModal) return;

    modalBadge.textContent = entry.badge;
    modalTitle.textContent = entry.title;
    modalSubtitle.textContent = entry.subtitle;
    modalTags.innerHTML = entry.tags.map((t) => `<span>${t}</span>`).join('');
    const previewImg = group.image
      ? `<img src="${group.image}" alt="${entry.title}" class="modal-preview-img" />`
      : '';
    modalBody.innerHTML = previewImg + entry.body;

    const ghBtn = entry.github
      ? `<a href="${entry.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-purple btn-sm"><i class="fa-brands fa-github"></i> GitHub</a>`
      : '';
    const contactLabel = currentLang === 'ar' ? 'تواصل لمناقشة المشروع' : 'Discuss This';
    modalFooter.innerHTML = `${ghBtn}<a href="#contact" class="btn btn-purple btn-sm modal-contact-link"><i class="fa-solid fa-paper-plane"></i> ${contactLabel}</a>`;

    modalFooter.querySelector('.modal-contact-link')?.addEventListener('click', () => {
      closeModal(infoModal);
      const subjectInput = document.getElementById('subject');
      if (subjectInput) subjectInput.value = entry.title;
    });

    infoModal.classList.add('open');
    infoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.modal-trigger').forEach((btn) => {
    btn.addEventListener('click', () => openInfoModal(btn.getAttribute('data-modal-id')));
    if (btn.tagName !== 'BUTTON') {
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openInfoModal(btn.getAttribute('data-modal-id'));
        }
      });
    }
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => closeModal(infoModal));
  }

  if (infoModal) {
    infoModal.addEventListener('click', (e) => {
      if (e.target === infoModal) closeModal(infoModal);
    });
  }

  // 7. Interactive Printable CV Modal
  const cvModal = document.getElementById('cv-modal');
  const openCvBtn = document.getElementById('open-cv-btn');
  const cvCloseBtn = document.getElementById('cv-close');
  const printCvBtn = document.getElementById('print-cv-btn');

  if (openCvBtn && cvModal) {
    openCvBtn.addEventListener('click', () => {
      cvModal.classList.add('open');
      cvModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  }

  if (cvCloseBtn) {
    cvCloseBtn.addEventListener('click', () => closeModal(cvModal));
  }

  if (cvModal) {
    cvModal.addEventListener('click', (e) => {
      if (e.target === cvModal) closeModal(cvModal);
    });
  }

  if (printCvBtn) {
    printCvBtn.addEventListener('click', () => window.print());
  }

  // Global Escape handler
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleSettings(false);
      closeMobileMenu();
      closeModal(infoModal);
      closeModal(cvModal);
    }
  });

  // 8. Service Request CTA pre-fills Contact Subject
  document.querySelectorAll('.service-cta').forEach((link) => {
    link.addEventListener('click', () => {
      const serviceName = link.getAttribute('data-service');
      const subjectInput = document.getElementById('subject');
      if (subjectInput && serviceName) {
        subjectInput.value = `${currentLang === 'ar' ? 'طلب خدمة: ' : 'Service Inquiry: '}${serviceName}`;
      }
    });
  });

  // 9. Contact Form Handler
  const contactForm = document.getElementById('contact-form');
  const formMsg = document.getElementById('form-msg');
  const submitBtn = document.getElementById('submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) return;

      const t = translations[currentLang].contact;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>${t.sending}</span> <i class="fa-solid fa-spinner fa-spin"></i>`;

      const mailtoSub = encodeURIComponent(`[Portfolio Inquiry] ${subject} - From ${name}`);
      const mailtoBody = encodeURIComponent(`Hello Eslam,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      const mailtoUrl = `mailto:eslamelsharapasey1@gmail.com?subject=${mailtoSub}&body=${mailtoBody}`;

      setTimeout(() => {
        formMsg.className = 'form-msg success';
        formMsg.innerHTML = t.sentMsg.replace('{name}', name);
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<span>${t.sentBtn}</span> <i class="fa-solid fa-check"></i>`;

        window.location.href = mailtoUrl;

        setTimeout(() => {
          contactForm.reset();
          submitBtn.innerHTML = `<span data-i18n="contact.sendBtn">${translations[currentLang].contact.sendBtn}</span> <i class="fa-solid fa-paper-plane"></i>`;
        }, 4000);
      }, 600);
    });
  }

  // Initialize saved state
  applyTheme(currentTheme);
  applyAccent(currentAccent);
  setLanguage(currentLang);
});
