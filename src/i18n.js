import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import Backend from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(Backend)
  .use(LanguageDetector) // يُفضل وضع كاشف اللغة قبل التهيئة لتحديد لغة المستخدم أولاً
  .use(initReactI18next)
  .init({
    fallbackLng: "en", // 💡 تم تصحيح الكلمة هنا
    debug: true,

    interpolation: { // 💡 تم تصحيح الكلمة هنا وحذف الـ i الزائدة
      escapeValue: false // لعدم عمل escape لنصوص الـ HTML لأن React تحمينا منها تلقائياً
    }
  });

 // 💡 تأكد من إضافة هذا السطر في نهاية الملف لكي تتمكن من استدعائه في App.jsx أو main.jsx