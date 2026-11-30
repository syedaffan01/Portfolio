import type { Locale } from '../types/portfolio';

interface UIStrings {
  skipToContent: string;
  nav: {
    overview: string;
    skills: string;
    projects: string;
    research: string;
    terminal: string;
    contact: string;
    resume: string;
  };
  hero: {
    downloadResume: string;
    exploreProjects: string;
    iqamaLabel: string;
    locationLabel: string;
    portraitCaption: string;
    portraitFallbackNote: string;
  };
  recruiter: {
    badge: string;
    heading: string;
    whoTitle: string;
    eduTitle: string;
    rolesTitle: string;
    eligibilityTitle: string;
    quickContactTitle: string;
  };
  skills: {
    eyebrow: string;
    heading: string;
    subheading: string;
    allCategories: string;
    tiers: {
      practical: string;
      foundational: string;
      learning: string;
    };
  };
  projects: {
    eyebrow: string;
    heading: string;
    subheading: string;
    filters: {
      all: string;
      cybersecurity: string;
      ai: string;
      software: string;
    };
    status: {
      completed: string;
      'in-progress': string;
    };
    inspectCaseStudy: string;
    problem: string;
    implementation: string;
    architecture: string;
    features: string;
    stack: string;
    close: string;
    githubProfile: string;
  };
  research: {
    eyebrow: string;
    heading: string;
    subheading: string;
    disclaimer: string;
    stageLabel: string;
    toolsLabel: string;
  };
  terminal: {
    eyebrow: string;
    heading: string;
    subheading: string;
    placeholder: string;
    suggestionsLabel: string;
    shellBadge: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    copy: string;
    copied: string;
    formTitle: string;
    formNote: string;
    nameLabel: string;
    emailLabel: string;
    subjectLabel: string;
    messageLabel: string;
    sendEmail: string;
    sendWhatsApp: string;
    copyMessage: string;
    errors: {
      name: string;
      email: string;
      subject: string;
      message: string;
    };
    preparedNotice: string;
  };
  footer: {
    builtWith: string;
    rights: string;
  };
}

export const UI_TEXT: Record<Locale, UIStrings> = {
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      overview: 'Overview',
      skills: 'Expertise',
      projects: 'Projects',
      research: 'Research',
      terminal: 'Terminal',
      contact: 'Contact',
      resume: 'Resume'
    },
    hero: {
      downloadResume: 'Download Resume',
      exploreProjects: 'Explore My Projects',
      iqamaLabel: 'Work Authorization',
      locationLabel: 'Base Location',
      portraitCaption: '24.7136° N, 46.6753° E · RIYADH, KSA',
      portraitFallbackNote: 'Computer Science Engineer'
    },
    recruiter: {
      badge: 'Profile Summary',
      heading: 'Engineering Across Security, Software & Applied ML',
      whoTitle: 'Profile & Positioning',
      eduTitle: 'Academic Foundation',
      rolesTitle: 'Target Engineering Roles',
      eligibilityTitle: 'Location & Work Status',
      quickContactTitle: 'Direct Channels'
    },
    skills: {
      eyebrow: '02 / Technical Expertise',
      heading: 'Core Capabilities & Tooling',
      subheading:
        'Organized by hands-on project usage, engineering foundations, and active specialization areas.',
      allCategories: 'All Domains',
      tiers: {
        practical: 'Practical Project Experience',
        foundational: 'Foundational Knowledge',
        learning: 'Currently Developing'
      }
    },
    projects: {
      eyebrow: '03 / Engineering Portfolio',
      heading: 'Selected Projects & Security Labs',
      subheading:
        'Completed software and machine learning work alongside active cybersecurity lab environments.',
      filters: {
        all: 'All (6)',
        cybersecurity: 'Cybersecurity Labs',
        ai: 'AI / ML Research',
        software: 'Software & Mobile'
      },
      status: {
        completed: 'Completed Project',
        'in-progress': 'Ongoing Lab · In Progress'
      },
      inspectCaseStudy: 'Open Case Study',
      problem: 'Problem Statement',
      implementation: 'Technical Implementation',
      architecture: 'System Architecture',
      features: 'Key Features',
      stack: 'Technology Stack',
      close: 'Close',
      githubProfile: 'View GitHub Profile'
    },
    research: {
      eyebrow: '04 / Research Highlight',
      heading: 'Explainable AI for Coronary Heart Disease Risk Prediction',
      subheading:
        'Interactive 6-stage pipeline showing how Framingham cohort data moves from preprocessing to SHAP feature attribution.',
      disclaimer:
        'Scope Note: Academic machine learning project focused on model interpretability with SHAP; not intended as a clinical diagnostic tool.',
      stageLabel: 'Pipeline Stage',
      toolsLabel: 'Libraries & Techniques'
    },
    terminal: {
      eyebrow: '05 / Interactive CLI',
      heading: 'Portfolio Terminal',
      subheading:
        'Browse profile, skills, projects, research, and contact links via commands. Supports Up/Down history and Tab completion.',
      placeholder: 'Type a command (e.g. help, whoami, skills, projects)...',
      suggestionsLabel: 'Commands:',
      shellBadge: 'INTERACTIVE BROWSER SHELL'
    },
    contact: {
      eyebrow: '06 / Direct Contact',
      heading: 'Ready to Contribute in Riyadh or Remotely',
      subheading:
        'Open to entry-level and junior roles across Cybersecurity (IAM/PAM), Software Engineering, AI/ML, and Cloud/Linux Infrastructure.',
      copy: 'Copy',
      copied: 'Copied',
      formTitle: 'Send a Message',
      formNote:
        'Submitting validates all fields and opens your selected client (Email or WhatsApp) with the message pre-filled.',
      nameLabel: 'Your Name',
      emailLabel: 'Your Email',
      subjectLabel: 'Role / Inquiry Topic',
      messageLabel: 'Message',
      sendEmail: 'Send via Email App',
      sendWhatsApp: 'Send via WhatsApp',
      copyMessage: 'Copy Message',
      errors: {
        name: 'Please enter your name (at least 2 characters).',
        email: 'Please enter a valid email address.',
        subject: 'Please enter a subject or role title.',
        message: 'Please enter a message (at least 15 characters).'
      },
      preparedNotice: 'Message validated and prepared in your selected channel.'
    },
    footer: {
      builtWith: 'Built with React, TypeScript, and Tailwind CSS.',
      rights: 'Syed Shah Rafi Uddin Hussaini · Riyadh, Saudi Arabia'
    }
  },
  ar: {
    skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    nav: {
      overview: 'نظرة عامة',
      skills: 'المهارات',
      projects: 'المشاريع',
      research: 'البحث',
      terminal: 'الطرفية',
      contact: 'التواصل',
      resume: 'السيرة الذاتية'
    },
    hero: {
      downloadResume: 'تحميل السيرة الذاتية',
      exploreProjects: 'استكشاف المشاريع',
      iqamaLabel: 'الوضع النظامي للعمل',
      locationLabel: 'الموقع الحالي',
      portraitCaption: '24.7136° N, 46.6753° E · الرياض، السعودية',
      portraitFallbackNote: 'مهندس علوم حاسب'
    },
    recruiter: {
      badge: 'ملخص الملف الشخصي',
      heading: 'خبرة هندسية تجمع بين الأمن السيبراني والبرمجيات والذكاء الاصطناعي',
      whoTitle: 'الملف الشخصي والتخصص',
      eduTitle: 'الخلفية الأكاديمية',
      rolesTitle: 'الأدوار الهندسية المستهدفة',
      eligibilityTitle: 'الموقع وحالة العمل',
      quickContactTitle: 'قنوات التواصل المباشر'
    },
    skills: {
      eyebrow: '02 / الخبرات التقنية',
      heading: 'المهارات والأدوات الأساسية',
      subheading:
        'مصنفة حسب الخبرة العملية في المشاريع، والمعرفة الهندسية التأسيسية، والتخصصات قيد التطوير.',
      allCategories: 'جميع المجالات',
      tiers: {
        practical: 'خبرة عملية في المشاريع',
        foundational: 'معرفة تأسيسية',
        learning: 'قيد التطوير حالياً'
      }
    },
    projects: {
      eyebrow: '03 / معرض المشاريع',
      heading: 'المشاريع المختارة ومختبرات الأمن',
      subheading:
        'مشاريع البرمجيات وتعلم الآلة المكتملة إلى جانب مختبرات الأمن السيبراني النشطة.',
      filters: {
        all: 'الكل (6)',
        cybersecurity: 'مختبرات الأمن',
        ai: 'أبحاث الذكاء الاصطناعي',
        software: 'البرمجيات والجوال'
      },
      status: {
        completed: 'مشروع مكتمل',
        'in-progress': 'مختبر مستمر · قيد التطوير'
      },
      inspectCaseStudy: 'عرض دراسة الحالة',
      problem: 'وصف المشكلة',
      implementation: 'التنفيذ التقني',
      architecture: 'بنية النظام',
      features: 'الميزات الرئيسية',
      stack: 'التقنيات المستخدمة',
      close: 'إغلاق',
      githubProfile: 'زيارة حساب GitHub'
    },
    research: {
      eyebrow: '04 / البحث العلمي التطبيقي',
      heading: 'الذكاء الاصطناعي القابل للتفسير للتنبؤ بمخاطر أمراض القلب التاجية',
      subheading:
        'خط أنابيب تفاعلي من 6 مراحل يوضح كيفية انتقال بيانات فرامنغهام من المعالجة المسبقة إلى تفسيرات SHAP.',
      disclaimer:
        'ملاحظة النطاق: مشروع بحثي أكاديمي في تعلم الآلة يركز على قابلية التفسير باستخدام SHAP وليس أداة تشخيص سريرية.',
      stageLabel: 'مرحلة خط الأنابيب',
      toolsLabel: 'الأدوات والتقنيات'
    },
    terminal: {
      eyebrow: '05 / الطرفية التفاعلية',
      heading: 'واجهة أوامر الملف الشخصي',
      subheading:
        'استعرض الملف الشخصي والمهارات والمشاريع والبحث وبيانات التواصل عبر الأوامر مع دعم سجل الأوامر والإكمال التلقائي.',
      placeholder: 'اكتب أمراً (مثل help, whoami, skills, projects)...',
      suggestionsLabel: 'الأوامر:',
      shellBadge: 'طرفية تفاعلية داخل المتصفح'
    },
    contact: {
      eyebrow: '06 / التواصل المباشر',
      heading: 'جاهز للمساهمة في الرياض أو عن بُعد',
      subheading:
        'متاح للفرص الوظيفية في الأمن السيبراني (IAM/PAM)، وهندسة البرمجيات، والذكاء الاصطناعي، والبنية التحتية السحابية.',
      copy: 'نسخ',
      copied: 'تم النسخ',
      formTitle: 'إرسال رسالة',
      formNote:
        'يتم التحقق من الحقول ثم فتح تطبيق البريد الإلكتروني أو واتساب بالرسالة جاهزة للإرسال.',
      nameLabel: 'الاسم',
      emailLabel: 'البريد الإلكتروني',
      subjectLabel: 'الموضوع / الوظيفة',
      messageLabel: 'الرسالة',
      sendEmail: 'إرسال عبر البريد',
      sendWhatsApp: 'إرسال عبر واتساب',
      copyMessage: 'نسخ نص الرسالة',
      errors: {
        name: 'يرجى إدخال الاسم (حرفان على الأقل).',
        email: 'يرجى إدخال بريد إلكتروني صحيح.',
        subject: 'يرجى إدخال موضوع الرسالة.',
        message: 'يرجى كتابة رسالة واضحة (15 حرفاً على الأقل).'
      },
      preparedNotice: 'تم التحقق من الرسالة وتجهيزها عبر القناة المختارة.'
    },
    footer: {
      builtWith: 'تم التطوير باستخدام React و TypeScript و Tailwind CSS.',
      rights: 'سيد شاه رفيع الدين حسيني · الرياض، المملكة العربية السعودية'
    }
  }
};
