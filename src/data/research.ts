import type { ResearchStage } from '../types/portfolio';

export const RESEARCH_PIPELINE: ResearchStage[] = [
  {
    id: 'dataset',
    stepNumber: '01',
    title: {
      en: 'Framingham Dataset',
      ar: 'مجموعة بيانات فرامنغهام'
    },
    shortLabel: {
      en: 'Framingham Dataset',
      ar: 'مجموعة البيانات'
    },
    summary: {
      en: 'Structured cardiovascular cohort records capturing demographic, behavioral, and physiological risk attributes.',
      ar: 'سجلات صحية مهيكلة للقلب والأوعية الدموية تشمل الخصائص الديموغرافية والسلوكية والفسيولوجية.'
    },
    details: {
      en: [
        'Audited raw tabular attributes including age, blood pressure, cholesterol, glucose, smoking status, and clinical history indicators.',
        'Assessed class distribution and missing-value sparsity prior to splitting.',
        'Established a leakage-free train/test separation strategy before any statistical transformation.'
      ],
      ar: [
        'تدقيق الخصائص الجدولية الأولية مثل العمر وضغط الدم والكوليسترول والجلوكوز والتدخين.',
        'تقييم توزيع الفئات ونسبة القيم المفقودة قبل تقسيم البيانات.',
        'تحديد استراتيجية فصل بيانات التدريب والاختبار لمنع تسرب البيانات.'
      ]
    },
    tools: ['Pandas', 'NumPy']
  },
  {
    id: 'preprocessing',
    stepNumber: '02',
    title: {
      en: 'Data Preprocessing',
      ar: 'المعالجة المسبقة للبيانات'
    },
    shortLabel: {
      en: 'Data Preprocessing',
      ar: 'المعالجة المسبقة'
    },
    summary: {
      en: 'Reproducible cleaning, missing-value imputation, outlier handling, and feature scaling fitted strictly on training folds.',
      ar: 'تنظيف قابل للتكرار، تعويض القيم المفقودة، معالجة القيم الشاذة، وتقييس الميزات على بيانات التدريب فقط.'
    },
    details: {
      en: [
        'Applied structured imputation strategies fitted exclusively on training partitions.',
        'Normalized continuous physiological variables for distance-sensitive and linear baselines.',
        'Addressed target class imbalance thoughtfully during training workflow design.'
      ],
      ar: [
        'تطبيق استراتيجيات تعويض منظمة مضبوطة حصرياً على مجموعات التدريب.',
        'تطبيع المتغيرات الفسيولوجية المستمرة للنماذج الحساسة للمقياس.',
        'مراعاة عدم توازن الفئات أثناء تصميم تدفق التدريب.'
      ]
    },
    tools: ['Scikit-learn', 'Pandas', 'NumPy']
  },
  {
    id: 'engineering',
    stepNumber: '03',
    title: {
      en: 'Feature Engineering',
      ar: 'هندسة الميزات'
    },
    shortLabel: {
      en: 'Feature Engineering',
      ar: 'هندسة الميزات'
    },
    summary: {
      en: 'Domain-aligned variable transformations and Principal Component Analysis (PCA) for collinearity inspection.',
      ar: 'تحويلات الميزات المتوافقة مع المجال واستخدام تحليل المكونات الرئيسية (PCA) لفحص الارتباط الخطي.'
    },
    details: {
      en: [
        'Examined correlation structures across systolic/diastolic pressure and metabolic markers.',
        'Evaluated PCA projections to inspect variance concentration and redundant dimensions.',
        'Preserved human-readable clinical feature names for downstream explainability.'
      ],
      ar: [
        'فحص هياكل الارتباط بين ضغط الدم الانقباضي والانبساطي والمؤشرات الأيضية.',
        'تقييم إسقاطات PCA لفحص تركز التباين والأبعاد المتكررة.',
        'الحفاظ على أسماء الميزات القابلة للقراءة البشرية لتسهيل التفسير اللاحق.'
      ]
    },
    tools: ['PCA', 'Scikit-learn', 'Pandas']
  },
  {
    id: 'training',
    stepNumber: '04',
    title: {
      en: 'Model Training',
      ar: 'تدريب النماذج'
    },
    shortLabel: {
      en: 'Model Training',
      ar: 'تدريب النماذج'
    },
    summary: {
      en: 'Comparative training across Scikit-learn baselines and gradient-boosted decision tree architectures.',
      ar: 'تدريب مقارن عبر النماذج الأساسية في Scikit-learn وبنى أشجار القرار المعززة بالتدرج.'
    },
    details: {
      en: [
        'Trained baseline classifiers in Scikit-learn alongside LightGBM and XGBoost gradient-boosted ensembles.',
        'Used cross-validation to tune regularization and tree depth consistently.',
        'Evaluated trade-offs between model complexity, calibration, and interpretability.'
      ],
      ar: [
        'تدريب المصنفات الأساسية في Scikit-learn إلى جانب نماذج LightGBM و XGBoost.',
        'استخدام التحقق المتقاطع لضبط معاملات الانتظام وعمق الأشجار.',
        'موازنة التعقيد والمعايرة وقابلية التفسير بين النماذج.'
      ]
    },
    tools: ['LightGBM', 'XGBoost', 'Scikit-learn', 'Python']
  },
  {
    id: 'evaluation',
    stepNumber: '05',
    title: {
      en: 'Evaluation',
      ar: 'التقييم'
    },
    shortLabel: {
      en: 'Evaluation',
      ar: 'التقييم'
    },
    summary: {
      en: 'Multi-metric validation methodology designed around imbalanced binary risk classification.',
      ar: 'منهجية تحقق متعددة المقاييس مصممة لتصنيف المخاطر الثنائي غير المتوازن.'
    },
    details: {
      en: [
        'Structured evaluation around sensitivity/recall, precision, F1 balance, and ROC-AUC behavior rather than raw accuracy alone.',
        'Inspected confusion matrix error patterns to understand false-negative implications in screening contexts.',
        'Documented results strictly within the research sandbox without claiming clinical deployment readiness.'
      ],
      ar: [
        'بناء التقييم حول الحساسية والدقة و F1 وسلوك ROC-AUC بدلاً من الاعتماد على الدقة المجردة وحدها.',
        'فحص أنماط مصفوفة الارتباك لفهم أثر السلبيات الكاذبة.',
        'توثيق المنهجية ضمن نطاق البحث الهندسي دون ادعاء اعتماد سريري.'
      ]
    },
    tools: ['Scikit-learn', 'Python']
  },
  {
    id: 'shap',
    stepNumber: '06',
    title: {
      en: 'SHAP Explainability',
      ar: 'قابلية التفسير عبر SHAP'
    },
    shortLabel: {
      en: 'SHAP Explainability',
      ar: 'تفسير SHAP'
    },
    summary: {
      en: 'Game-theoretic Shapley values decomposing each model prediction into transparent feature contributions.',
      ar: 'قيم شابلي لتفكيك كل تنبؤ إلى مساهمات واضحة وقابلة للتفسير لكل ميزة.'
    },
    details: {
      en: [
        'Generated global SHAP summary attributions to rank overall risk drivers across the cohort.',
        'Produced local per-patient force/waterfall explanations showing how individual attributes push risk up or down.',
        'Bridged the gap between ensemble predictive strength and human-reviewable reasoning.'
      ],
      ar: [
        'توليد تفسيرات SHAP العالمية لترتيب العوامل الأكثر تأثيراً عبر العينة.',
        'إنتاج تفسيرات محلية لكل حالة توضح أثر كل مؤشر في رفع أو خفض الخطر المتوقع.',
        'سد الفجوة بين قوة التنبؤ المجمعة والتبرير القابل للمراجعة البشرية.'
      ]
    },
    tools: ['SHAP', 'LightGBM', 'XGBoost']
  }
];
