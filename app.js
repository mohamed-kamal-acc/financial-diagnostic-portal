(function () {
  const I18N = {
    en: {
      dir: "ltr",
      toggleLabel: "العربية",
      brandName: "Mohamed Kamal, FMAA",
      brandCredential: "Senior Financial & Revenue Accountant · IFRS & ERP Systems",
      portfolioLink: "25-Sheet IFRS ERP Sample ↗",
      eyebrow: "Fixed-Scope Accounting Architecture & Historical Cleanup",
      headline: "Turn messy ledgers and spreadsheets into audit-ready financials.",
      lead:
        "Structured, zero-meeting financial diagnostics for QuickBooks Online historical cleanups, Odoo Online accounting implementations (VAT / ZATCA / IFRS), and high-volume multi-currency reconciliations.",
      metric1Fig: "415,000+",
      metric1Cap: "Historical journal lines cleaned & reconciled to audited statements",
      metric2Fig: "9+ Years",
      metric2Cap: "Multi-currency GL, revenue, VAT & complex bank/POS reconciliation",
      metric3Fig: "24 Hours",
      metric3Cap: "Written diagnostic turnaround before locking fixed fee & timeline",
      protocolTitle: "How the Zero-Meeting Async Engagement Works",
      step1Title: "1. Submit Your Scope Snapshot (60 Seconds)",
      step1Desc:
        "Share your current accounting platform, approximate transaction volume, and main bottleneck below — no calendar tag or long discovery calls required.",
      step2Title: "2. Receive Your Written Diagnostic Within 24 Hours",
      step2Desc:
        "I evaluate your actual ledger complexity and reply with a structured Written Diagnostic Plan locking in a realistic Delivery Timeline and Fixed-Scope Fee.",
      step3Title: "3. Clean Execution & Reconciled Handover",
      step3Desc:
        "Full execution using QuickBooks, Odoo, Power Query, and Python verification — delivered with a balanced Trial Balance and clear audit trail.",
      confidentialityNote:
        "Strict Confidentiality: All shared figures and ledger snapshots are treated under professional accounting ethics (IMA) and used solely to scope your engagement.",
      formTitle: "Request Your 24-Hour Written Diagnostic",
      formSubtitle: "Fixed-scope projects only · Clear written deliverables",
      labelName: "Full Name *",
      phName: "e.g., Sarah Jenkins",
      labelCompany: "Company / Industry *",
      phCompany: "e.g., Horizon E-Commerce LLC",
      labelEmail: "Work Email *",
      phEmail: "name@company.com",
      labelWhatsapp: "WhatsApp / Phone",
      optionalText: "(Optional — Async email is default)",
      phWhatsapp: "+1 / +971 / +966 / +20 ...",
      labelTrack: "Primary System or Service Needed *",
      trackOptions: {
        qbo_cleanup: "QuickBooks Online — Historical Cleanup & Catch-Up Reconciliation",
        odoo_golive: "Odoo Online — Accounting Setup, Migration & Localization (ZATCA / VAT / IFRS)",
        data_recon: "Complex Bank / POS / Multi-Currency Data Reconciliation (Excel & Python)",
        excel_erp: "Custom 25-Sheet IFRS/EAS Excel ERP Financial Model"
      },
      labelVolume: "Approximate Transaction Volume / Backlog *",
      volumeOptions: {
        tier_small: "Under 1,500 transactions (1–2 bank/card accounts)",
        tier_mid: "1,500 – 15,000 transactions (Multi-account or Multi-currency)",
        tier_large: "15,000 – 100,000+ transactions (Multi-year historical cleanup)",
        tier_greenfield: "New Odoo / Accounting System Setup from Scratch (Go-Live)"
      },
      labelEngagement: "Preferred Engagement Structure & Indicative Budget *",
      engagementOptions: {
        fixed_diagnostic: "Fixed-Scope Sprint — Written Diagnostic + Targeted Cleanup ($250 – $750)",
        fixed_comprehensive: "Comprehensive Historical Cleanup / Full Odoo Finance Go-Live ($750 – $2,500+)",
        template_only: "Ready-to-Use 25-Sheet Excel ERP Template / Self-Service Model",
        ongoing_clerical: "Ongoing Daily Clerical Data Entry (Hourly Clerk)"
      },
      labelSummary: "Current Challenge & Scope Details *",
      phSummary:
        "Briefly describe how many months are behind, number of bank/payment gateways, or which Odoo/QuickBooks modules need structuring...",
      submitBtn: "Submit Scope for 24-Hour Written Assessment",
      submittingBtn: "Submitting Diagnostic Request...",
      footnote: "Realistic delivery schedule & final fixed quote are confirmed after reviewing your actual scope.",
      receiptBadge: "Diagnostic Request Logged",
      receiptTitle: "Thank you — your scope is now under review.",
      receiptBodyHigh:
        "Your project parameters have been logged. Within 24 hours, you will receive a Written Diagnostic Assessment via email outlining the recommended action plan, realistic delivery schedule, and exact fixed fee.",
      receiptBodyTemplate:
        "Thank you for your interest in the structured Excel ERP framework. You can explore the public 25-sheet IFRS/EAS architecture immediately below while I follow up by email.",
      receiptBodyClerical:
        "Thank you for reaching out. My practice focuses strictly on fixed-scope cleanups, ERP implementations, and automated reconciliations rather than ongoing daily data entry — however, you can explore my automated Excel ERP framework below.",
      resetBtn: "Submit Another Project Scope",
      footerLeft: "© Mohamed Kamal, FMAA · Senior Financial & Revenue Accountant",
      footerLinkedin: "LinkedIn Profile",
      footerGithub: "GitHub Financial Models"
    },
    ar: {
      dir: "rtl",
      toggleLabel: "English",
      brandName: "محمد كمال (FMAA)",
      brandCredential: "محاسب مالي وإيرادات أول · خبير أنظمة Odoo و QuickBooks ومعايير IFRS",
      portfolioLink: "نموذج نظام ERP (25 شيت) ↗",
      eyebrow: "مشاريع مالية ومحاسبية محددة النطاق والتكلفة (Fixed-Scope)",
      headline: "حوّل فوضى الإكسيل والدفاتر المتراكمة إلى نظام مالي متزن ومطابق للميزانية.",
      lead:
        "تشخيص مالي وهندسي دقيق لتأسيس وهيكلة الحسابات على Odoo Online (متوافق مع الضرائب والفوترة ZATCA / VAT / IFRS)، وتنظيف الدفاتر التاريخية على QuickBooks، والمطابقات البنكية الضخمة.",
      metric1Fig: "+415,000",
      metric1Cap: "قيد محاسبي تاريخي تمت هيكلته ومطابقته للقوائم المالية المدققة",
      metric2Fig: "+9 سنوات",
      metric2Cap: "خبرة في الإيرادات متعددة العملات، مراكز التكلفة، والضرائب والمطابقات",
      metric3Fig: "24 ساعة",
      metric3Cap: "لتسليمك التقييم التشخيصي وتحديد التكلفة ومدة التسليم الواقعية",
      protocolTitle: "كيف تسير خطوات العمل الاحترافية؟",
      step1Title: "1. سجّل ملخص نطاق المشروع (في دقيقة واحدة)",
      step1Desc:
        "حدد النظام المطلوب، الحجم التقريبي للعمليات، وأهم التحديات الحالية بدون إضاعة وقتك في اجتماعات تمهيدية مطولة.",
      step2Title: "2. استلم التقييم التشخيصي المكتوب خلال 24 ساعة",
      step2Desc:
        "أقوم بدراسة حجم الشغل الفعلي وتعقيد الحسابات، وأرسل لك خطة عمل واضحة تحدد التكلفة المقطوعة (Fixed-Scope) والجدول الزمني الواقعي للتسليم.",
      step3Title: "3. التنفيذ الدقيق وتسليم ميزان مراجعة متزن",
      step3Desc:
        "تنفيذ منهجي مدعوم بأدوات التحقق البرمجي (Excel / Power Query / Python) حتى الإطلاق الكامل (Go-Live) وتسليم تقارير مطابقة.",
      confidentialityNote:
        "التزام كامل بالسرية المهنية: تُعامل جميع البيانات والمعلومات المرسلة بسرية تامة وفق ميثاق معهد المحاسبين الإداريين (IMA) وبغرض تقييم نطاق المشروع فقط.",
      formTitle: "اطلب التقييم التشخيصي لمشروعك المالي",
      formSubtitle: "مشاريع محددة النطاق والتسليم · تسعير وجدول زمني واقعي بعد الفحص",
      labelName: "الاسم الكامل *",
      phName: "مثال: أ. عبد الله المنصور",
      labelCompany: "اسم الشركة / قطاع النشاط *",
      phCompany: "مثال: شركة آفاق للتجارة / السياحة",
      labelEmail: "البريد الإلكتروني الرسمي *",
      phEmail: "name@company.com",
      labelWhatsapp: "رقم الواتساب للتواصل السريع",
      optionalText: "(مفضل لعملاء مصر والخليج)",
      phWhatsapp: "+966 / +971 / +20 ...",
      labelTrack: "النظام أو الخدمة المطلوبة *",
      trackOptions: {
        odoo_golive: "تأسيس وهيكلة الحسابات على Odoo Online حتى الإطلاق (ZATCA / VAT / IFRS)",
        qbo_cleanup: "تنظيف وتسوية الدفاتر التاريخية المتراكمة على QuickBooks Online",
        data_recon: "مطابقات بنكية وبوابات دفع وعمليات ضخمة متعددة العملات (Excel & Python)",
        excel_erp: "تصميم نظام ERP مالي ومحاسبي مخصص على الإكسيل (25 شيت)"
      },
      labelVolume: "الحجم التقريبي للعمليات / الملفات *",
      volumeOptions: {
        tier_greenfield: "تأسيس نظام محاسبي جديد من الصفر ونقل الأرصدة الافتتاحية (Go-Live)",
        tier_mid: "متوسط: من 1,500 إلى 15,000 حركة / تعدد عملات أو حسابات بنكية",
        tier_large: "ضخم: أكثر من 15,000 حركة / تراكمات عدة أشهر أو سنوات مالية",
        tier_small: "محدود: أقل من 1,500 حركة (حساب بنكي واحد / مراجعة وتقفيل)"
      },
      labelEngagement: "طبيعة التعاقد والميزانية التقديرية *",
      engagementOptions: {
        fixed_diagnostic: "مشروع محدد النطاق — تشخيص وهيكلة/تنظيف مستهدف ($250 – $750)",
        fixed_comprehensive: "مشروع متكامل — تأسيس Odoo شامل أو تنظيف تاريخي كامل ($750 – $2,500+)",
        template_only: "الحصول على نموذج نظام Excel ERP الجاهز (قالب رقمي)",
        ongoing_clerical: "إدخال فواتير يومي روتيني مستمر (مدخل بيانات)"
      },
      labelSummary: "ملخص المشكلة الحالية أو المطلوب إنجازه *",
      phSummary:
        "اكتب باختصار الوضع الحالي (مثلاً: نعمل حالياً على شيتات متفرقة ونرغب بالانتقال إلى Odoo، أو لدينا فروقات في تسويات البنوك والضرائب لآخر 8 أشهر)...",
      submitBtn: "إرسال الطلب للحصول على التقييم التشخيصي خلال 24 ساعة",
      submittingBtn: "جاري تسجيل الطلب وإشعار النظام...",
      footnote: "يتم اعتماد مدة التسليم النهائية والتكلفة المقطوعة بدقة بعد فحص حجم البيانات الفعلي.",
      receiptBadge: "تم استلام طلب التشخيص بنجاح",
      receiptTitle: "شكراً لك — تم تسجيل تفاصيل مشروعك للمراجعة الفنية.",
      receiptBodyHigh:
        "تم استلام بيانات النطاق بنجاح. خلال 24 ساعة سيصلك التقييم التشخيصي المكتوب عبر البريد الإلكتروني (أو واتساب) متضمناً خطة المعالجة المقترحة، المدة الواقعية للتنفيذ، والتكلفة النهائية المقطوعة.",
      receiptBodyTemplate:
        "شكراً لاهتمامك بنموذج نظام الـ ERP المحاسبي على الإكسيل. يمكنك استعراض الهيكل العام للنموذج (25 شيت وفق معايير IFRS) مباشرةً أدناه، وسأتواصل معك عبر البريد بالتفاصيل.",
      receiptBodyClerical:
        "شكراً لتواصلك. نظراً لتخصصي الحصري في المشاريع محددة النطاق (تأسيس الأنظمة، التنظيف التاريخي، وأتمتة المطابقات) وعدم تقديم خدمات إدخال البيانات اليومي الروتيني، يمكنك الاستفادة من نموذج الـ Excel ERP المؤتمت أدناه لتسهيل عمل فريقك.",
      resetBtn: "إرسال طلب لمشروع آخر",
      footerLeft: "© محمد كمال (FMAA) · محاسب مالي وإيرادات أول وخبير أنظمة مالية",
      footerLinkedin: "حساب LinkedIn",
      footerGithub: "نماذج الأعمال على GitHub"
    }
  };

  let currentLang = (navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en";

  const els = {
    langToggle: document.getElementById("lang-toggle-btn"),
    brandName: document.getElementById("brand-name"),
    brandCredential: document.getElementById("brand-credential"),
    portfolioLink: document.getElementById("header-portfolio-link"),
    eyebrow: document.getElementById("hero-eyebrow"),
    headline: document.getElementById("hero-headline"),
    lead: document.getElementById("hero-lead"),
    m1Fig: document.getElementById("metric-1-fig"),
    m1Cap: document.getElementById("metric-1-cap"),
    m2Fig: document.getElementById("metric-2-fig"),
    m2Cap: document.getElementById("metric-2-cap"),
    m3Fig: document.getElementById("metric-3-fig"),
    m3Cap: document.getElementById("metric-3-cap"),
    protocolTitle: document.getElementById("protocol-title"),
    s1Title: document.getElementById("step-1-title"),
    s1Desc: document.getElementById("step-1-desc"),
    s2Title: document.getElementById("step-2-title"),
    s2Desc: document.getElementById("step-2-desc"),
    s3Title: document.getElementById("step-3-title"),
    s3Desc: document.getElementById("step-3-desc"),
    confNote: document.getElementById("confidentiality-note"),
    formWrapper: document.getElementById("form-wrapper"),
    formTitle: document.getElementById("form-title"),
    formSubtitle: document.getElementById("form-subtitle"),
    form: document.getElementById("diagnostic-form"),
    labelName: document.getElementById("label-name"),
    inputName: document.getElementById("client-name"),
    labelCompany: document.getElementById("label-company"),
    inputCompany: document.getElementById("client-company"),
    labelEmail: document.getElementById("label-email"),
    inputEmail: document.getElementById("client-email"),
    labelWhatsapp: document.getElementById("label-whatsapp"),
    optionalWhatsapp: document.getElementById("optional-whatsapp"),
    inputWhatsapp: document.getElementById("client-whatsapp"),
    labelTrack: document.getElementById("label-track"),
    selectTrack: document.getElementById("service-track"),
    labelVolume: document.getElementById("label-volume"),
    selectVolume: document.getElementById("volume-tier"),
    labelEngagement: document.getElementById("label-engagement"),
    selectEngagement: document.getElementById("engagement-type"),
    labelSummary: document.getElementById("label-summary"),
    inputSummary: document.getElementById("pain-summary"),
    errorBanner: document.getElementById("form-error-banner"),
    submitBtn: document.getElementById("submit-scope-btn"),
    footnote: document.getElementById("form-footnote"),
    receiptPanel: document.getElementById("receipt-panel"),
    receiptBadge: document.getElementById("receipt-badge"),
    receiptTitle: document.getElementById("receipt-title"),
    receiptBody: document.getElementById("receipt-body"),
    receiptSummary: document.getElementById("receipt-summary-box"),
    resetBtn: document.getElementById("reset-form-btn"),
    footerLeft: document.getElementById("footer-left"),
    footerLinkedin: document.getElementById("footer-linkedin"),
    footerGithub: document.getElementById("footer-github")
  };

  function populateSelect(selectEl, optionsMap) {
    const prev = selectEl.value;
    selectEl.innerHTML = "";
    Object.entries(optionsMap).forEach(([val, text]) => {
      const opt = document.createElement("option");
      opt.value = val;
      opt.textContent = text;
      selectEl.appendChild(opt);
    });
    if (prev && optionsMap[prev]) {
      selectEl.value = prev;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const t = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;

    els.langToggle.textContent = t.toggleLabel;
    els.brandName.textContent = t.brandName;
    els.brandCredential.textContent = t.brandCredential;
    els.portfolioLink.textContent = t.portfolioLink;
    els.eyebrow.textContent = t.eyebrow;
    els.headline.textContent = t.headline;
    els.lead.textContent = t.lead;

    els.m1Fig.textContent = t.metric1Fig;
    els.m1Cap.textContent = t.metric1Cap;
    els.m2Fig.textContent = t.metric2Fig;
    els.m2Cap.textContent = t.metric2Cap;
    els.m3Fig.textContent = t.metric3Fig;
    els.m3Cap.textContent = t.metric3Cap;

    els.protocolTitle.textContent = t.protocolTitle;
    els.s1Title.textContent = t.step1Title;
    els.s1Desc.textContent = t.step1Desc;
    els.s2Title.textContent = t.step2Title;
    els.s2Desc.textContent = t.step2Desc;
    els.s3Title.textContent = t.step3Title;
    els.s3Desc.textContent = t.step3Desc;
    els.confNote.textContent = t.confidentialityNote;

    els.formTitle.textContent = t.formTitle;
    els.formSubtitle.textContent = t.formSubtitle;

    els.labelName.textContent = t.labelName;
    els.inputName.placeholder = t.phName;
    els.labelCompany.textContent = t.labelCompany;
    els.inputCompany.placeholder = t.phCompany;
    els.labelEmail.textContent = t.labelEmail;
    els.inputEmail.placeholder = t.phEmail;
    els.labelWhatsapp.textContent = t.labelWhatsapp + " ";
    els.optionalWhatsapp.textContent = t.optionalText;
    els.inputWhatsapp.placeholder = t.phWhatsapp;

    els.labelTrack.textContent = t.labelTrack;
    populateSelect(els.selectTrack, t.trackOptions);

    els.labelVolume.textContent = t.labelVolume;
    populateSelect(els.selectVolume, t.volumeOptions);

    els.labelEngagement.textContent = t.labelEngagement;
    populateSelect(els.selectEngagement, t.engagementOptions);

    els.labelSummary.textContent = t.labelSummary;
    els.inputSummary.placeholder = t.phSummary;

    els.submitBtn.textContent = t.submitBtn;
    els.footnote.textContent = t.footnote;
    els.resetBtn.textContent = t.resetBtn;

    els.footerLeft.textContent = t.footerLeft;
    els.footerLinkedin.textContent = t.footerLinkedin;
    els.footerGithub.textContent = t.footerGithub;
  }

  els.langToggle.addEventListener("click", function () {
    applyLanguage(currentLang === "en" ? "ar" : "en");
  });

  els.resetBtn.addEventListener("click", function () {
    els.form.reset();
    els.receiptPanel.hidden = true;
    els.formWrapper.hidden = false;
  });

  function showReceipt(payload) {
    const t = I18N[currentLang];
    els.receiptBadge.textContent = t.receiptBadge;
    els.receiptTitle.textContent = t.receiptTitle;

    if (payload.engagement_code === "ongoing_clerical") {
      els.receiptBody.textContent = t.receiptBodyClerical;
    } else if (payload.engagement_code === "template_only") {
      els.receiptBody.textContent = t.receiptBodyTemplate;
    } else {
      els.receiptBody.textContent = t.receiptBodyHigh;
    }

    els.receiptSummary.innerHTML = "";
    const summaryPairs = [
      [currentLang === "ar" ? "العميل / الشركة" : "Client / Company", `${payload.name} — ${payload.company}`],
      [currentLang === "ar" ? "المسار المختار" : "Selected Track", payload.service_track],
      [currentLang === "ar" ? "حجم العمليات" : "Volume Tier", payload.volume_tier]
    ];

    summaryPairs.forEach(([k, v]) => {
      const row = document.createElement("div");
      row.className = "receipt-summary-row";
      const sp1 = document.createElement("strong");
      sp1.textContent = k;
      const sp2 = document.createElement("span");
      sp2.textContent = v;
      row.appendChild(sp1);
      row.appendChild(sp2);
      els.receiptSummary.appendChild(row);
    });

    els.formWrapper.hidden = true;
    els.receiptPanel.hidden = false;
  }

  els.form.addEventListener("submit", async function (e) {
    e.preventDefault();
    els.errorBanner.hidden = true;
    const t = I18N[currentLang];

    const payload = {
      source: "diagnostic_portal",
      submitted_utc: new Date().toISOString(),
      lang: currentLang,
      name: els.inputName.value.trim(),
      company: els.inputCompany.value.trim(),
      email: els.inputEmail.value.trim(),
      whatsapp: els.inputWhatsapp.value.trim(),
      service_code: els.selectTrack.value,
      service_track: els.selectTrack.options[els.selectTrack.selectedIndex].text,
      volume_code: els.selectVolume.value,
      volume_tier: els.selectVolume.options[els.selectVolume.selectedIndex].text,
      engagement_code: els.selectEngagement.value,
      engagement_type: els.selectEngagement.options[els.selectEngagement.selectedIndex].text,
      pain_summary: els.inputSummary.value.trim()
    };

    els.submitBtn.disabled = true;
    els.submitBtn.textContent = t.submittingBtn;

    const webhookUrl = (window.PORTAL_CONFIG && window.PORTAL_CONFIG.WEBHOOK_URL) || "";

    try {
      if (webhookUrl) {
        // Use text/plain CORS simple request so Google Apps Script executes doPost cleanly without OPTIONS preflight block
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
          redirect: "follow"
        });
      } else {
        // Failsafe if webhook is not yet linked: prepare pre-filled structured diagnostic email
        const subject = encodeURIComponent(`[Diagnostic Scope] ${payload.company} — ${payload.service_track}`);
        const body = encodeURIComponent(
          `Name: ${payload.name}\nCompany: ${payload.company}\nEmail: ${payload.email}\nWhatsApp: ${payload.whatsapp || "N/A"}\nTrack: ${payload.service_track}\nVolume: ${payload.volume_tier}\nStructure: ${payload.engagement_type}\n\nSummary:\n${payload.pain_summary}`
        );
        window.location.href = `mailto:${window.PORTAL_CONFIG.FALLBACK_EMAIL}?subject=${subject}&body=${body}`;
      }
      showReceipt(payload);
    } catch (err) {
      els.errorBanner.textContent =
        currentLang === "ar"
          ? "تعذر الاتصال اللحظي، يرجى المحاولة مرة أخرى أو الإرسال مباشرة عبر البريد."
          : "Connection interrupted. Please retry or email mohamedk5051@gmail.com directly.";
      els.errorBanner.hidden = false;
    } finally {
      els.submitBtn.disabled = false;
      els.submitBtn.textContent = t.submitBtn;
    }
  });

  // Initialize links and language
  if (window.PORTAL_CONFIG) {
    els.portfolioLink.href = window.PORTAL_CONFIG.PORTFOLIO_GITHUB_URL;
    els.footerGithub.href = window.PORTAL_CONFIG.PORTFOLIO_GITHUB_URL;
    els.footerLinkedin.href = window.PORTAL_CONFIG.LINKEDIN_URL;
  }
  applyLanguage(currentLang);
})();
