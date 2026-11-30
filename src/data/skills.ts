import type { SkillCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'cybersecurity',
    title: {
      en: 'Cybersecurity',
      ar: 'الأمن السيبراني'
    },
    subtitle: {
      en: 'Identity security, privileged access control, and Linux hardening',
      ar: 'أمن الهوية، التحكم في الوصول المميز، وتحصين أنظمة لينكس'
    },
    skills: [
      {
        name: 'IAM',
        tier: 'learning',
        context: {
          en: 'Identity lifecycle, authentication flows, and least-privilege role design in lab environments',
          ar: 'دورة حياة الهوية وتدفقات المصادقة وتصميم الأدوار بأقل صلاحية في بيئات المختبر'
        }
      },
      {
        name: 'PAM',
        tier: 'learning',
        context: {
          en: 'Privileged session isolation, vaulting workflows, and just-in-time elevation concepts',
          ar: 'عزل الجلسات المميزة وإدارة الخزائن ومفاهيم رفع الصلاحيات عند الحاجة'
        }
      },
      {
        name: 'BeyondTrust',
        tier: 'learning',
        context: {
          en: 'Studying endpoint privilege management and secure remote access architectures',
          ar: 'دراسة إدارة امتيازات نقاط النهاية وبنى الوصول عن بُعد الآمن'
        }
      },
      {
        name: 'CyberArk',
        tier: 'learning',
        context: {
          en: 'Studying credential vaulting, safe hierarchies, and privileged session monitoring',
          ar: 'دراسة خزائن بيانات الاعتماد وهياكل الأمان ومراقبة الجلسات المميزة'
        }
      },
      {
        name: 'Microsoft Entra ID',
        tier: 'learning',
        context: {
          en: 'Exploring cloud directory governance, conditional access policies, and RBAC',
          ar: 'استكشاف حوكمة الدليل السحابي وسياسات الوصول المشروط والتحكم القائم على الأدوار'
        }
      },
      {
        name: 'Access Control',
        tier: 'foundational',
        context: {
          en: 'RBAC, principle of least privilege, separation of duties, and permission auditing',
          ar: 'التحكم القائم على الأدوار، مبدأ أقل صلاحية، وفصل المهام وتدقيق الأذونات'
        }
      },
      {
        name: 'Linux Security',
        tier: 'foundational',
        context: {
          en: 'File permissions, sudoers hardening, SSH key hygiene, and host firewall basics',
          ar: 'أذونات الملفات، تحصين sudoers، أمان مفاتيح SSH، وأساسيات جدار الحماية'
        }
      },
      {
        name: 'Security Fundamentals',
        tier: 'foundational',
        context: {
          en: 'CIA triad, threat modeling basics, log analysis, and defense-in-depth principles',
          ar: 'ثالوث CIA، أساسيات نمذجة التهديدات، تحليل السجلات، ومبادئ الدفاع المتعمق'
        }
      }
    ]
  },
  {
    id: 'software',
    title: {
      en: 'Software Development',
      ar: 'تطوير البرمجيات'
    },
    subtitle: {
      en: 'Responsive web interfaces, cross-platform mobile apps, and state architecture',
      ar: 'واجهات ويب متجاوبة، تطبيقات جوال متعددة المنصات، وإدارة الحالة'
    },
    skills: [
      {
        name: 'React',
        tier: 'practical',
        context: {
          en: 'Built component-driven web applications with accessible state and responsive layouts',
          ar: 'بناء تطبيقات ويب قائمة على المكونات مع إدارة حالة وتخطيطات متجاوبة'
        }
      },
      {
        name: 'React Native',
        tier: 'practical',
        context: {
          en: 'Developed cross-platform mobile experiences for movie discovery and food ordering',
          ar: 'تطوير تطبيقات جوال متعددة المنصات لاكتشاف الأفلام وطلب الطعام'
        }
      },
      {
        name: 'Next.js',
        tier: 'foundational',
        context: {
          en: 'App routing, server-rendered patterns, and production frontend structure',
          ar: 'توجيه التطبيقات وأنماط العرض من الخادم وهيكلة الواجهات الإنتاجية'
        }
      },
      {
        name: 'JavaScript',
        tier: 'practical',
        context: {
          en: 'Asynchronous workflows, ES6+ modules, DOM interactions, and API integration',
          ar: 'التدفقات غير المتزامنة، وحدات ES6+، تفاعلات DOM، وتكامل واجهات البرمجة'
        }
      },
      {
        name: 'TypeScript',
        tier: 'practical',
        context: {
          en: 'Strict type contracts across UI components, API payloads, and client state stores',
          ar: 'عقود أنواع صارمة عبر مكونات الواجهة وبيانات واجهات البرمجة ومخازن الحالة'
        }
      },
      {
        name: 'Expo',
        tier: 'practical',
        context: {
          en: 'Managed mobile workflows, navigation stacks, and rapid device iteration',
          ar: 'إدارة تدفقات الجوال ومكدسات التنقل والاختبار السريع على الأجهزة'
        }
      },
      {
        name: 'Tailwind CSS',
        tier: 'practical',
        context: {
          en: 'Design-system token styling, responsive grids, dark/light theming, and RTL support',
          ar: 'تنسيق أنظمة التصميم والشبكات المتجاوبة والوضع الداكن/الفاتح ودعم RTL'
        }
      },
      {
        name: 'Appwrite',
        tier: 'practical',
        context: {
          en: 'Backend-as-a-service authentication, document collections, and client SDK integration',
          ar: 'المصادقة ومجموعات البيانات وتكامل حزمة SDK للعميل'
        }
      },
      {
        name: 'REST APIs',
        tier: 'practical',
        context: {
          en: 'Typed HTTP consumption, error handling, pagination, and state synchronization',
          ar: 'استهلاك طلبات HTTP ومعالجة الأخطاء والترقيم ومزامنة الحالة'
        }
      },
      {
        name: 'Zustand',
        tier: 'practical',
        context: {
          en: 'Lightweight predictable client state for shopping carts and mobile user flows',
          ar: 'إدارة حالة خفيفة ومتوقعة لسلال التسوق وتدفقات تطبيقات الجوال'
        }
      }
    ]
  },
  {
    id: 'ai',
    title: {
      en: 'Artificial Intelligence',
      ar: 'الذكاء الاصطناعي'
    },
    subtitle: {
      en: 'Tabular predictive modeling, ensemble learning, and SHAP interpretability',
      ar: 'النمذجة التنبؤية للبيانات الجدولية، التعلم المجمع، وقابلية التفسير عبر SHAP'
    },
    skills: [
      {
        name: 'Python',
        tier: 'practical',
        context: {
          en: 'End-to-end data pipelines, preprocessing scripts, and ML experimentation notebooks',
          ar: 'خطوط معالجة البيانات الشاملة وبرامج المعالجة المسبقة وتجارب تعلم الآلة'
        }
      },
      {
        name: 'Scikit-learn',
        tier: 'practical',
        context: {
          en: 'Pipelines, cross-validation, preprocessing transformers, and baseline classifiers',
          ar: 'خطوط الأنابيب، التحقق المتقاطع، محولات المعالجة المسبقة، والمصنفات الأساسية'
        }
      },
      {
        name: 'LightGBM',
        tier: 'practical',
        context: {
          en: 'Gradient-boosted decision tree modeling on structured clinical risk features',
          ar: 'نمذجة أشجار القرار المعززة بالتدرج على ميزات المخاطر المهيكلة'
        }
      },
      {
        name: 'XGBoost',
        tier: 'practical',
        context: {
          en: 'Regularized boosting architectures for comparative binary classification experiments',
          ar: 'بنى التعزيز المنتظمة لتجارب التصنيف الثنائي المقارنة'
        }
      },
      {
        name: 'SHAP',
        tier: 'practical',
        context: {
          en: 'Global and local Shapley value attributions to explain individual risk predictions',
          ar: 'تفسيرات القيم العالمية والمحلية لتوضيح تنبؤات المخاطر الفردية'
        }
      },
      {
        name: 'Pandas',
        tier: 'practical',
        context: {
          en: 'Tabular data cleaning, missing-value auditing, and exploratory feature analysis',
          ar: 'تنظيف البيانات الجدولية وتدقيق القيم المفقودة وتحليل الميزات الاستكشافي'
        }
      },
      {
        name: 'NumPy',
        tier: 'practical',
        context: {
          en: 'Vectorized numerical transformations and matrix operations for ML workflows',
          ar: 'التحويلات العددية المتجهة وعمليات المصفوفات لتدفقات تعلم الآلة'
        }
      },
      {
        name: 'PCA',
        tier: 'foundational',
        context: {
          en: 'Dimensionality reduction and variance inspection across correlated features',
          ar: 'تقليل الأبعاد وفحص التباين عبر الميزات المترابطة'
        }
      },
      {
        name: 'Machine Learning',
        tier: 'practical',
        context: {
          en: 'Supervised classification, class-imbalance handling, and reproducible evaluation',
          ar: 'التصنيف الموجه، معالجة عدم توازن الفئات، والتقييم القابل للتكرار'
        }
      }
    ]
  },
  {
    id: 'cloud',
    title: {
      en: 'Cloud and Infrastructure',
      ar: 'السحابة والبنية التحتية'
    },
    subtitle: {
      en: 'Operating systems, container workflows, and version-controlled delivery',
      ar: 'أنظمة التشغيل، تدفقات الحاويات، وإدارة الإصدارات'
    },
    skills: [
      {
        name: 'Linux',
        tier: 'foundational',
        context: {
          en: 'CLI administration, process inspection, permissions, and shell workflows',
          ar: 'إدارة سطر الأوامر، فحص العمليات، الأذونات، وتدفقات الصدفة'
        }
      },
      {
        name: 'Ubuntu',
        tier: 'foundational',
        context: {
          en: 'Primary Linux environment for security labs, system tooling, and local services',
          ar: 'بيئة لينكس الأساسية لمختبرات الأمن وأدوات النظام والخدمات المحلية'
        }
      },
      {
        name: 'Docker',
        tier: 'foundational',
        context: {
          en: 'Containerizing isolated lab workloads and reproducible service environments',
          ar: 'حزم أعباء المختبر المعزولة وبيئات الخدمات القابلة للتكرار'
        }
      },
      {
        name: 'Git',
        tier: 'practical',
        context: {
          en: 'Branching, clean commit history, conflict resolution, and source control hygiene',
          ar: 'التفريع، سجل التعديلات المنظم، حل التعارضات، وإدارة الشيفرة المصدرية'
        }
      },
      {
        name: 'GitHub',
        tier: 'practical',
        context: {
          en: 'Repository organization, documentation, issue tracking, and deployment workflows',
          ar: 'تنظيم المستودعات، التوثيق، تتبع المهام، وتدفقات النشر'
        }
      },
      {
        name: 'Cloud Fundamentals',
        tier: 'learning',
        context: {
          en: 'Shared responsibility model, identity boundaries, networking basics, and cloud IAM',
          ar: 'نموذج المسؤولية المشتركة، حدود الهوية، أساسيات الشبكات، وإدارة الهوية السحابية'
        }
      }
    ]
  }
];
