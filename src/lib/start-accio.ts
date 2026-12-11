import type { Lang } from "./translations";

export const ACCIO_REFERRAL_URL =
  "https://www.accio.com/login?sId=KECtp1GttZ42%2FwpJUH5IxQ%3D%3D&ic=IC506004212009&tenant=accio&src=p_referral_IC506004212009&source=invite_center&return_url=https%3A%2F%2Fwww.accio.com%2Fwork%2F";

export const startAccioCopy: Record<Lang, { label: string; note: string }> = {
  en: { label: "Try free in your browser", note: "Opens Accio sign-in. Free access is subject to the service’s current limits." },
  ru: { label: "Попробовать бесплатно в браузере", note: "Откроется вход в Accio. Бесплатный доступ действует в рамках текущих лимитов сервиса." },
  de: { label: "Kostenlos im Browser testen", note: "Öffnet die Accio-Anmeldung. Für den kostenlosen Zugang gelten die aktuellen Limits des Dienstes." },
  it: { label: "Prova gratis nel browser", note: "Si apre l’accesso ad Accio. L’accesso gratuito è soggetto ai limiti attuali del servizio." },
  es: { label: "Probar gratis en el navegador", note: "Se abrirá el acceso a Accio. El acceso gratuito está sujeto a los límites actuales del servicio." },
  zh: { label: "在浏览器中免费体验", note: "将打开 Accio 登录页面。免费使用受服务当前额度限制。" },
  pt: { label: "Experimente grátis no navegador", note: "Abre o login do Accio. O acesso gratuito está sujeito aos limites atuais do serviço." },
  hi: { label: "ब्राउज़र में मुफ़्त आज़माएँ", note: "Accio का लॉगिन खुलेगा। मुफ़्त उपयोग पर सेवा की मौजूदा सीमाएँ लागू होती हैं।" },
  fr: { label: "Essayer gratuitement en ligne", note: "Ouvre la connexion à Accio. L’accès gratuit est soumis aux limites actuelles du service." },
  ar: { label: "جرّب مجانًا في المتصفح", note: "تُفتح صفحة تسجيل الدخول إلى Accio. يخضع الاستخدام المجاني للحدود الحالية للخدمة." },
};