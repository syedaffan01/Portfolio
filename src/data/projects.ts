import type { ProjectItem } from '../types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'coronary-heart-disease-xai',
    category: 'ai',
    status: 'completed',
    featured: true,
    title: {
      en: 'Explainable AI for Coronary Heart Disease Risk Prediction',
      ar: 'الذكاء الاصطناعي القابل للتفسير للتنبؤ بمخاطر أمراض القلب التاجية'
    },
    subtitle: {
      en: 'Interpretable tabular ML pipeline built on the Framingham dataset using gradient boosting and SHAP.',
      ar: 'خط تعلم آلة قابل للتفسير مبني على مجموعة بيانات فرامنغهام باستخدام التعزيز التدرجي و SHAP.'
    },
    overview: {
      en: 'An academic machine learning project focused on transparent 10-year coronary heart disease risk modeling, pairing ensemble classifiers with Shapley additive explanations.',
      ar: 'مشروع تعلم آلة أكاديمي يركز على النمذجة الشفافة لمخاطر أمراض القلب التاجية، مع دمج المصنفات المجمعة وتفسيرات SHAP.'
    },
    problemStatement: {
      en: 'High-performing tree ensemble models often operate as opaque black boxes, limiting interpretability when reviewing risk factors on structured health records.',
      ar: 'غالباً ما تعمل نماذج الأشجار المجمعة عالية الأداء كصناديق سوداء، مما يحد من القدرة على تفسير عوامل الخطر في السجلات الصحية.'
    },
    implementation: {
      en: 'Designed a structured Python workflow from missing-value imputation and feature scaling through comparative training with Scikit-learn, LightGBM, and XGBoost, followed by global and local SHAP attribution analysis.',
      ar: 'تصميم سير عمل منظم بلغة بايثون بدءاً من معالجة القيم المفقودة وتقييس الميزات وصولاً إلى التدريب المقارن عبر Scikit-learn و LightGBM و XGBoost ثم تحليل SHAP.'
    },
    keyFeatures: {
      en: [
        'Reproducible preprocessing and feature engineering pipeline on Framingham data',
        'Comparative modeling with Scikit-learn baselines, LightGBM, and XGBoost',
        'PCA exploratory variance analysis across correlated risk indicators',
        'Global feature importance and per-instance SHAP explainability plots'
      ],
      ar: [
        'خط معالجة مسبقة وهندسة ميزات قابل للتكرار على بيانات فرامنغهام',
        'نمذجة مقارنة بين نماذج Scikit-learn و LightGBM و XGBoost',
        'تحليل التباين الاستكشافي باستخدام PCA عبر المؤشرات المترابطة',
        'مخططات الأهمية العالمية وتفسيرات SHAP لكل حالة فردية'
      ]
    },
    stack: ['Python', 'Scikit-learn', 'LightGBM', 'XGBoost', 'SHAP', 'Pandas', 'NumPy', 'PCA'],
    architectureNodes: [
      { id: 'ds', label: 'Framingham Data', role: 'Raw Cohort' },
      { id: 'prep', label: 'Preprocessing', role: 'Clean & Scale' },
      { id: 'model', label: 'GBDT Models', role: 'LightGBM / XGBoost' },
      { id: 'shap', label: 'SHAP Layer', role: 'Local & Global' }
    ],
    visualType: 'chd-ai',
    visualLabel: {
      en: 'Architecture & SHAP Attribution Diagram',
      ar: 'مخطط البنية وتفسيرات SHAP'
    },
    repoNote: {
      en: 'Research methodology and notebook details available on request.',
      ar: 'تفاصيل المنهجية والشيفرة البحثية متاحة عند الطلب.'
    }
  },
  {
    id: 'iam-pam-lab',
    category: 'cybersecurity',
    status: 'in-progress',
    featured: true,
    title: {
      en: 'Identity and Privileged Access Management Lab',
      ar: 'مختبر إدارة الهوية والوصول المميز (IAM / PAM)'
    },
    subtitle: {
      en: 'Hands-on security engineering lab exploring identity boundaries, credential vaulting, and least-privilege workflows.',
      ar: 'مختبر هندسة أمنية عملي لاستكشاف حدود الهوية، خزائن بيانات الاعتماد، وتدفقات أقل صلاحية.'
    },
    overview: {
      en: 'An ongoing self-directed cybersecurity lab dedicated to understanding enterprise IAM and PAM patterns across directory governance, privileged session isolation, and role-based access control.',
      ar: 'مختبر أمن سيبراني مستمر مخصص لفهم أنماط IAM و PAM المؤسسية عبر حوكمة الدليل وعزل الجلسات المميزة والتحكم بالوصول.'
    },
    problemStatement: {
      en: 'Standing administrative privileges and shared credentials expand blast radius during credential compromise. Organizations require structured vaulting, conditional policies, and auditable access elevation.',
      ar: 'توسع الامتيازات الإدارية الدائمة وبيانات الاعتماد المشتركة نطاق الضرر عند الاختراق، مما يتطلب خزائن منظمة وسياسات مشروطة ورفع صلاحيات قابل للتدقيق.'
    },
    implementation: {
      en: 'Building structured lab scenarios studying Microsoft Entra ID RBAC concepts alongside CyberArk and BeyondTrust PAM architectures, Linux sudoers restriction, and access policy documentation.',
      ar: 'بناء سيناريوهات مختبر منظمة لدراسة مفاهيم RBAC في Microsoft Entra ID مع بنى CyberArk و BeyondTrust وتقييد sudoers في لينكس.'
    },
    keyFeatures: {
      en: [
        'Role-based access control (RBAC) boundary modeling and privilege tiering',
        'Credential vaulting and just-in-time access workflow study',
        'Linux host privilege restriction and SSH access control baselines',
        'Active lab documentation tracking controls and verification checklists'
      ],
      ar: [
        'نمذجة حدود التحكم القائم على الأدوار وتصنيف مستويات الامتياز',
        'دراسة تدفقات خزائن الاعتماد والوصول عند الحاجة فقط',
        'تقييد امتيازات مضيف لينكس وضوابط الوصول عبر SSH',
        'توثيق نشط للمختبر لتتبع الضوابط وقوائم التحقق'
      ]
    },
    stack: ['IAM', 'PAM', 'BeyondTrust', 'CyberArk', 'Microsoft Entra ID', 'Access Control', 'Linux Security'],
    architectureNodes: [
      { id: 'id', label: 'Entra ID / Dir', role: 'Auth & RBAC' },
      { id: 'pam', label: 'PAM Broker', role: 'Vault & JIT' },
      { id: 'audit', label: 'Session Audit', role: 'Policy Gate' },
      { id: 'target', label: 'Linux Target', role: 'Least Privilege' }
    ],
    visualType: 'iam-pam',
    visualLabel: {
      en: 'PAM Architecture Diagram (Ongoing Lab)',
      ar: 'مخطط بنية PAM (مختبر مستمر)'
    },
    repoNote: {
      en: 'Ongoing hands-on lab — notes and architecture exercises in active development.',
      ar: 'مختبر عملي مستمر — الملاحظات والتمارين قيد التطوير النشط.'
    }
  },
  {
    id: 'security-monitoring-lab',
    category: 'cybersecurity',
    status: 'in-progress',
    featured: true,
    title: {
      en: 'Security Monitoring and Threat Detection Lab',
      ar: 'مختبر المراقبة الأمنية واكتشاف التهديدات'
    },
    subtitle: {
      en: 'Ongoing Ubuntu & Docker lab practicing log inspection, authentication telemetry, and host anomaly triage.',
      ar: 'مختبر مستمر على Ubuntu و Docker للتدرب على فحص السجلات وبيانات المصادقة وفرز التنبيهات.'
    },
    overview: {
      en: 'An active foundational security operations lab focused on Linux host telemetry, authentication event tracking, containerized service isolation, and structured alert investigation.',
      ar: 'مختبر عمليات أمنية أساسي نشط يركز على قياسات مضيف لينكس وتتبع أحداث المصادقة وعزل الخدمات والتحقيق المنظم.'
    },
    problemStatement: {
      en: 'Without centralized visibility into authentication failures, privilege escalation attempts, and service logs, suspicious behavior on Linux hosts goes undetected.',
      ar: 'بدون رؤية واضحة لإخفاقات المصادقة ومحاولات تصعيد الامتيازات وسجلات الخدمات، قد يمر السلوك المشبوه دون اكتشاف.'
    },
    implementation: {
      en: 'Configuring isolated Ubuntu and Docker testbeds to generate benign and anomalous authentication events, inspect system journals, and document repeatable triage playbooks.',
      ar: 'تهيئة بيئات اختبار معزولة على Ubuntu و Docker لتوليد أحداث مصادقة وفحص سجلات النظام وتوثيق خطوات الفرز القابلة للتكرار.'
    },
    keyFeatures: {
      en: [
        'Linux authentication and sudo event log inspection workflows',
        'Containerized lab isolation using Docker on Ubuntu',
        'Baseline hardening verification and port/service auditing',
        'Structured incident triage notes aligned with security fundamentals'
      ],
      ar: [
        'تدفقات فحص سجلات المصادقة وأحداث sudo في لينكس',
        'عزل بيئة المختبر باستخدام حاويات Docker على Ubuntu',
        'التحقق من التحصين الأساسي وتدقيق المنافذ والخدمات',
        'ملاحظات فرز منظمة متوافقة مع أساسيات الأمن السيبراني'
      ]
    },
    stack: ['Linux Security', 'Ubuntu', 'Docker', 'Access Control', 'Security Fundamentals'],
    architectureNodes: [
      { id: 'host', label: 'Ubuntu Host', role: 'Auth & Syslog' },
      { id: 'ctr', label: 'Docker Nodes', role: 'Isolated Lab' },
      { id: 'parse', label: 'Log Triage', role: 'Event Review' },
      { id: 'play', label: 'Checklist', role: 'Hardening' }
    ],
    visualType: 'siem-lab',
    visualLabel: {
      en: 'Telemetry & Log Triage Diagram (Ongoing Lab)',
      ar: 'مخطط قياسات السجلات والفرز (مختبر مستمر)'
    },
    repoNote: {
      en: 'Ongoing security lab — telemetry exercises and hardening baselines in progress.',
      ar: 'مختبر أمني مستمر — تمارين القياسات وضوابط التحصين قيد التنفيذ.'
    }
  },
  {
    id: 'movie-discovery-app',
    category: 'software',
    status: 'completed',
    title: {
      en: 'Movie Discovery Mobile Application',
      ar: 'تطبيق جوال لاكتشاف الأفلام'
    },
    subtitle: {
      en: 'Cross-platform React Native & Expo app with REST API search, curated browsing, and Appwrite persistence.',
      ar: 'تطبيق جوال متعدد المنصات بـ React Native و Expo مع بحث REST API وحفظ البيانات عبر Appwrite.'
    },
    overview: {
      en: 'A mobile movie discovery experience built with React Native, Expo, and TypeScript, connecting external film metadata APIs with Appwrite-backed user data and search tracking.',
      ar: 'تجربة جوال لاكتشاف الأفلام مبنية بـ React Native و Expo و TypeScript، تربط واجهات بيانات الأفلام مع Appwrite.'
    },
    problemStatement: {
      en: 'Mobile users browsing large film catalogs need responsive debounced search, clean visual hierarchy on small screens, and persistent trending/saved data without sluggish navigation.',
      ar: 'يحتاج مستخدمو الجوال عند تصفح كتالوجات الأفلام الكبيرة إلى بحث سريع واستجابة بصرية نظيفة وحفظ مستمر دون بطء في التنقل.'
    },
    implementation: {
      en: 'Implemented typed REST API hooks, responsive grid layouts using Tailwind CSS styling conventions, and Appwrite integration for storing search trends and user-facing collections.',
      ar: 'تنفيذ خطافات REST API بأنواع TypeScript وتخطيطات شبكية متجاوبة وتكامل Appwrite لتخزين اتجاهات البحث والمجموعات.'
    },
    keyFeatures: {
      en: [
        'Debounced search and genre/discovery browsing via REST APIs',
        'Appwrite backend integration for persistent app collections',
        'TypeScript-safe navigation and detail screen data models',
        'Mobile-first dark interface optimized for touch ergonomics'
      ],
      ar: [
        'بحث مؤجل وتصفح الفئات عبر واجهات REST APIs',
        'تكامل خلفي عبر Appwrite لحفظ مجموعات التطبيق',
        'تنقل ونماذج بيانات آمنة الأنواع باستخدام TypeScript',
        'واجهة داكنة مصممة أولاً للهواتف وسهولة اللمس'
      ]
    },
    stack: ['React Native', 'Expo', 'TypeScript', 'Tailwind CSS', 'Appwrite', 'REST APIs'],
    architectureNodes: [
      { id: 'rn', label: 'Expo Client', role: 'RN + TypeScript' },
      { id: 'api', label: 'Movie REST API', role: 'Catalog Search' },
      { id: 'aw', label: 'Appwrite BaaS', role: 'Saved & Trends' }
    ],
    visualType: 'movie-app',
    visualLabel: {
      en: 'Mobile Interface Preview',
      ar: 'معاينة واجهة الجوال'
    },
    repoNote: {
      en: 'Mobile engineering project; repositories available on my GitHub profile.',
      ar: 'مشروع هندسة تطبيقات جوال؛ المستودعات متاحة عبر ملف GitHub.'
    }
  },
  {
    id: 'food-delivery-app',
    category: 'software',
    status: 'completed',
    title: {
      en: 'Food Delivery Mobile Application',
      ar: 'تطبيق جوال لتوصيل الطعام'
    },
    subtitle: {
      en: 'End-to-end mobile ordering interface with Zustand cart state, customization flows, and Appwrite backend.',
      ar: 'واجهة طلب جوال متكاملة مع إدارة سلة عبر Zustand وتخصيص الطلبات وربط Appwrite.'
    },
    overview: {
      en: 'A React Native and Expo food ordering mobile application featuring category filtering, item customization, synchronized cart state via Zustand, and Appwrite authentication/data services.',
      ar: 'تطبيق جوال لطلب الطعام بـ React Native و Expo يتضمن تصفية الفئات وتخصيص الأصناف ومزامنة السلة بـ Zustand وخدمات Appwrite.'
    },
    problemStatement: {
      en: 'Food ordering flows involve frequent state mutations—variants, add-ons, quantities, and cart totals—that easily desynchronize without a centralized, predictable store.',
      ar: 'تتضمن تدفقات طلب الطعام تغييرات متكررة في الحالة مثل الإضافات والكميات والإجماليات مما قد يسبب تضارباً بدون مخزن حالة مركزي.'
    },
    implementation: {
      en: 'Structured a modular Zustand store for cart item deduplication, variant pricing, and quantity updates, paired with Appwrite user sessions and clean mobile checkout screens.',
      ar: 'هيكلة مخزن Zustand معياري لإدارة الأصناف والإضافات والكميات مع جلسات المستخدم في Appwrite وشاشات دفع واضحة.'
    },
    keyFeatures: {
      en: [
        'Predictable cart and customization state powered by Zustand',
        'Appwrite authentication and menu/order data modeling',
        'Category filtering and smooth mobile list rendering in Expo',
        'Strict TypeScript interfaces across menu items and cart actions'
      ],
      ar: [
        'إدارة حالة السلة والتخصيصات بدقة عبر Zustand',
        'مصادقة Appwrite ونمذجة بيانات القوائم والطلبات',
        'تصفية الفئات وعرض قوائم سلس في Expo',
        'واجهات TypeScript صارمة عبر العناصر وإجراءات السلة'
      ]
    },
    stack: ['React Native', 'Expo', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Appwrite'],
    architectureNodes: [
      { id: 'ui', label: 'Menu & Cart UI', role: 'Expo Views' },
      { id: 'zs', label: 'Zustand Store', role: 'Cart & Variants' },
      { id: 'aw', label: 'Appwrite', role: 'Auth & Records' }
    ],
    visualType: 'food-app',
    visualLabel: {
      en: 'Mobile Ordering Flow Preview',
      ar: 'معاينة تدفق طلب الطعام'
    },
    repoNote: {
      en: 'Mobile engineering project; visit GitHub profile for public repositories.',
      ar: 'مشروع هندسة جوال؛ تفضل بزيارة ملف GitHub للاطلاع على المستودعات.'
    }
  },
  {
    id: 'cafe-ordering-website',
    category: 'software',
    status: 'completed',
    title: {
      en: 'Cafe Ordering Website',
      ar: 'موقع ويب لطلب منتجات المقهى'
    },
    subtitle: {
      en: 'Responsive web storefront featuring interactive menu browsing, order customization, and cart state.',
      ar: 'متجر ويب متجاوب يتضمن تصفح القائمة التفاعلي وتخصيص الطلبات وإدارة السلة.'
    },
    overview: {
      en: 'A modern web application for specialty cafe browsing and ordering, engineered with React, TypeScript, and Tailwind CSS with responsive desktop and mobile checkout ergonomics.',
      ar: 'تطبيق ويب حديث لتصفح وطلب منتجات المقهى، مطوّر بـ React و TypeScript و Tailwind CSS بتجربة متجاوبة على سطح المكتب والجوال.'
    },
    problemStatement: {
      en: 'Hospitality storefronts often suffer from cluttered menus and slow mobile ordering flows. Customers need clear visual categorization, instant cart feedback, and zero layout shifts.',
      ar: 'غالباً ما تعاني مواقع المقاهي من قوائم مزدحمة وتدفقات طلب بطيئة، مما يتطلب تصنيفاً واضحاً وتحديثاً فورياً للسلة دون اهتزاز في التخطيط.'
    },
    implementation: {
      en: 'Built reusable menu cards, category filters, and a slide-over order summary drawer using React, TypeScript, Tailwind CSS, and centralized client state management.',
      ar: 'بناء بطاقات قائمة قابلة لإعادة الاستخدام وفلاتر فئات ودرج ملخص طلب جانبي باستخدام React و TypeScript و Tailwind CSS.'
    },
    keyFeatures: {
      en: [
        'Category-filtered specialty menu with instant item selection',
        'Slide-over interactive order bag with quantity and modifier controls',
        'Responsive grid layout tuned for mobile and desktop viewports',
        'Clean typography and accessible keyboard-navigable controls'
      ],
      ar: [
        'قائمة مصنفة حسب الفئات مع اختيار فوري للعناصر',
        'سلة طلبات تفاعلية جانبية للتحكم بالكميات والتعديلات',
        'تخطيط شبكي متجاوب مضبوط لشاشات الجوال وسطح المكتب',
        'خطوط واضحة وعناصر تحكم تدعم التنقل بلوحة المفاتيح'
      ]
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'Zustand'],
    architectureNodes: [
      { id: 'web', label: 'React Storefront', role: 'Responsive UI' },
      { id: 'state', label: 'Order State', role: 'Bag & Modifiers' },
      { id: 'view', label: 'Checkout View', role: 'Order Summary' }
    ],
    visualType: 'cafe-web',
    visualLabel: {
      en: 'Storefront UI Preview',
      ar: 'معاينة واجهة المتجر'
    },
    repoNote: {
      en: 'Web engineering project; GitHub profile linked for published repositories.',
      ar: 'مشروع تطوير ويب؛ رابط GitHub متاح للمستودعات المنشورة.'
    }
  }
];
