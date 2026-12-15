import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Copy } from "lucide-react";
import { localizedPath, useI18n } from "@/lib/i18n";
import { ACCIO_REFERRAL_URL, startAccioCopy } from "@/lib/start-accio";
import type { Lang } from "@/lib/translations";

type CopyText = { title: string; note: string; prompt: string; guide: string; copy: string; copied: string; error: string };
const COPY: Record<Lang, CopyText> = {
  ru: { title: "Начните с одной задачи: сравните 3 предложения поставщиков", note: "Это шаблон задания, не результат работы Accio. Загрузите фото товара и реальные предложения в Accio; перед заказом проверьте данные у поставщиков.", prompt: "По фото и трём загруженным предложениям сравни поставщиков: соответствие товара, цена и валюта, минимальная партия, сроки, условия оплаты и доставки. Для каждого значения укажи источник. Отсутствующие данные пометь «не указано», не выдумывай цены и сертификаты. Составь таблицу и вопросы поставщикам. Не отправляй сообщения и не оформляй заказ без моего подтверждения.", guide: "Пошаговое руководство: поиск по фото", copy: "Скопировать задание", copied: "Задание скопировано", error: "Не удалось скопировать. Выделите текст вручную." },
  en: { title: "Start with one task: compare 3 supplier quotes", note: "This is a task template, not an Accio result. Upload a product photo and real quotes to Accio; confirm the details with suppliers before ordering.", prompt: "Using the photo and three uploaded quotes, compare suppliers: product match, price and currency, minimum order, lead time, payment and shipping terms. Cite the source for each value. Mark missing data as ‘not provided’; do not invent prices or certificates. Produce a table and questions for suppliers. Do not send messages or place orders without my approval.", guide: "Step-by-step guide: search by photo", copy: "Copy task", copied: "Task copied", error: "Could not copy. Select the text manually." },
  zh: { title: "从一个任务开始：对比3份供应商报价", note: "这是任务模板，不是 Accio 的实际结果。请在 Accio 上传商品图片和真实报价，下单前向供应商核实信息。", prompt: "根据图片和上传的三份报价，对比供应商：商品匹配度、价格与币种、起订量、交期、付款及运输条款。每个数据注明来源。缺失信息标为“未提供”，不要编造价格或证书。输出对比表及需要向供应商确认的问题。未经我确认，不要发送消息或下单。", guide: "分步指南：以图找货", copy: "复制任务", copied: "任务已复制", error: "复制失败，请手动选择文字。" },
  de: { title: "Starten Sie mit einer Aufgabe: 3 Lieferantenangebote vergleichen", note: "Dies ist eine Aufgabenvorlage, kein Accio-Ergebnis. Laden Sie ein Produktfoto und echte Angebote in Accio hoch; bestätigen Sie die Angaben vor einer Bestellung.", prompt: "Vergleiche anhand des Fotos und der drei hochgeladenen Angebote: Produktübereinstimmung, Preis und Währung, Mindestbestellmenge, Lieferzeit, Zahlungs- und Versandbedingungen. Nenne für jeden Wert die Quelle. Markiere fehlende Daten als ‘nicht angegeben’; erfinde keine Preise oder Zertifikate. Erstelle eine Tabelle und Rückfragen. Sende keine Nachrichten und bestelle nichts ohne meine Zustimmung.", guide: "Schritt-für-Schritt: Suche per Foto", copy: "Aufgabe kopieren", copied: "Aufgabe kopiert", error: "Kopieren fehlgeschlagen. Text bitte manuell auswählen." },
  it: { title: "Inizia con un compito: confronta 3 preventivi", note: "È un modello di richiesta, non un risultato di Accio. Carica una foto del prodotto e preventivi reali in Accio; verifica i dati prima di ordinare.", prompt: "Usando la foto e i tre preventivi caricati, confronta i fornitori: corrispondenza del prodotto, prezzo e valuta, ordine minimo, tempi, condizioni di pagamento e spedizione. Cita la fonte di ogni dato. Segna i dati mancanti come ‘non fornito’; non inventare prezzi o certificati. Crea una tabella e domande per i fornitori. Non inviare messaggi né effettuare ordini senza la mia conferma.", guide: "Guida passo passo: ricerca per foto", copy: "Copia richiesta", copied: "Richiesta copiata", error: "Copia non riuscita. Seleziona il testo manualmente." },
  es: { title: "Empieza con una tarea: compara 3 presupuestos", note: "Es una plantilla de tarea, no un resultado de Accio. Sube una foto del producto y presupuestos reales a Accio; verifica los datos antes de comprar.", prompt: "Con la foto y los tres presupuestos subidos, compara proveedores: coincidencia del producto, precio y moneda, pedido mínimo, plazos, condiciones de pago y envío. Cita la fuente de cada dato. Marca lo que falte como ‘no indicado’; no inventes precios ni certificados. Prepara una tabla y preguntas para los proveedores. No envíes mensajes ni hagas pedidos sin mi confirmación.", guide: "Guía paso a paso: búsqueda por foto", copy: "Copiar tarea", copied: "Tarea copiada", error: "No se pudo copiar. Selecciona el texto manualmente." },
  pt: { title: "Comece com uma tarefa: compare 3 cotações", note: "É um modelo de tarefa, não um resultado do Accio. Envie uma foto do produto e cotações reais ao Accio; confirme os dados antes de comprar.", prompt: "Com a foto e as três cotações enviadas, compare fornecedores: correspondência do produto, preço e moeda, pedido mínimo, prazos, condições de pagamento e envio. Cite a fonte de cada dado. Marque dados ausentes como ‘não informado’; não invente preços ou certificados. Gere uma tabela e perguntas aos fornecedores. Não envie mensagens nem faça pedidos sem minha confirmação.", guide: "Guia passo a passo: busca por foto", copy: "Copiar tarefa", copied: "Tarefa copiada", error: "Não foi possível copiar. Selecione o texto manualmente." },
  fr: { title: "Commencez par une tâche : comparer 3 devis fournisseurs", note: "Il s’agit d’un modèle de tâche, pas d’un résultat Accio. Importez une photo du produit et de vrais devis dans Accio ; vérifiez les données avant de commander.", prompt: "À partir de la photo et des trois devis importés, compare les fournisseurs : correspondance du produit, prix et devise, commande minimale, délais, conditions de paiement et de livraison. Cite la source de chaque donnée. Indique ‘non fourni’ si elle manque ; n’invente ni prix ni certificats. Prépare un tableau et des questions aux fournisseurs. N’envoie aucun message et ne commande rien sans mon accord.", guide: "Guide pas à pas : recherche par photo", copy: "Copier la tâche", copied: "Tâche copiée", error: "Copie impossible. Sélectionnez le texte manuellement." },
  hi: { title: "एक काम से शुरू करें: 3 सप्लायर के प्रस्तावों की तुलना", note: "यह काम का नमूना है, Accio का वास्तविक परिणाम नहीं। Accio में उत्पाद की तस्वीर और वास्तविक प्रस्ताव अपलोड करें; ऑर्डर से पहले जानकारी की पुष्टि करें।", prompt: "तस्वीर और अपलोड किए गए तीन प्रस्तावों से सप्लायर की तुलना करो: उत्पाद का मिलान, कीमत और मुद्रा, न्यूनतम ऑर्डर, समय, भुगतान और शिपिंग की शर्तें। हर जानकारी का स्रोत बताओ। गायब डेटा को ‘नहीं दिया गया’ लिखो; कीमतें या प्रमाणपत्र मत गढ़ो। तालिका और सप्लायर से पूछने के सवाल बनाओ। मेरी पुष्टि के बिना संदेश मत भेजो और ऑर्डर मत करो।", guide: "चरण-दर-चरण गाइड: तस्वीर से खोज", copy: "काम कॉपी करें", copied: "काम कॉपी हो गया", error: "कॉपी नहीं हुआ। टेक्स्ट खुद चुनें।" },
  ar: { title: "ابدأ بمهمة واحدة: قارن 3 عروض من الموردين", note: "هذا نموذج مهمة وليس نتيجة فعلية من Accio. ارفع صورة المنتج وعروضًا حقيقية في Accio؛ تحقق من البيانات مع الموردين قبل الطلب.", prompt: "باستخدام الصورة والعروض الثلاثة المرفوعة، قارن الموردين: مطابقة المنتج والسعر والعملة والحد الأدنى للطلب والمدة وشروط الدفع والشحن. اذكر مصدر كل معلومة. ضع ‘غير مذكور’ للبيانات الناقصة ولا تختلق أسعارًا أو شهادات. أنشئ جدولًا وأسئلة للموردين. لا ترسل رسائل ولا تقدم طلبات دون موافقتي.", guide: "دليل خطوة بخطوة: البحث بالصورة", copy: "انسخ المهمة", copied: "تم نسخ المهمة", error: "تعذر النسخ. حدد النص يدويًا." },
};

const SETUP: Record<Lang, string> = {
  ru: "Для поиска через Alibaba.com официальная справка предлагает подключить Accio Sourcing Toolkit и активировать его для задачи. Доступность зависит от вашего аккаунта и версии Accio.",
  en: "For Alibaba.com sourcing, the official guide recommends connecting Accio Sourcing Toolkit and enabling it for the task. Availability depends on your account and Accio version.",
  zh: "通过 Alibaba.com 寻源时，官方指南建议连接 Accio Sourcing Toolkit，并在任务中启用。可用性取决于账号及 Accio 版本。",
  de: "Für die Suche über Alibaba.com empfiehlt die offizielle Anleitung, Accio Sourcing Toolkit zu verbinden und für die Aufgabe zu aktivieren. Die Verfügbarkeit hängt von Konto und Accio-Version ab.",
  it: "Per cercare su Alibaba.com, la guida ufficiale consiglia di collegare Accio Sourcing Toolkit e attivarlo per il compito. La disponibilità dipende dall’account e dalla versione di Accio.",
  es: "Para buscar en Alibaba.com, la guía oficial recomienda conectar Accio Sourcing Toolkit y activarlo para la tarea. La disponibilidad depende de tu cuenta y versión de Accio.",
  pt: "Para buscar no Alibaba.com, o guia oficial recomenda conectar o Accio Sourcing Toolkit e ativá-lo para a tarefa. A disponibilidade depende da conta e da versão do Accio.",
  fr: "Pour rechercher sur Alibaba.com, le guide officiel recommande de connecter Accio Sourcing Toolkit et de l’activer pour la tâche. La disponibilité dépend du compte et de la version d’Accio.",
  hi: "Alibaba.com पर सोर्सिंग के लिए आधिकारिक गाइड Accio Sourcing Toolkit को जोड़ने और काम के लिए सक्रिय करने की सलाह देती है। उपलब्धता आपके खाते और Accio के संस्करण पर निर्भर है।",
  ar: "للبحث عبر Alibaba.com، يوصي الدليل الرسمي بربط Accio Sourcing Toolkit وتفعيله للمهمة. يعتمد توفره على حسابك وإصدار Accio.",
};

type Task2 = { tab1: string; tab2: string; prompt: string };
const TASK2: Record<Lang, Task2> = {
  ru: { tab1: "Сравнить предложения", tab2: "Вопросы поставщику", prompt: "Я выбираю поставщика для товара на фото. Составь список вопросов перед заказом: точные характеристики и материалы, минимальная партия, цена за единицу при разных объёмах, сроки производства, образцы и их стоимость, упаковка, сертификаты, условия оплаты и доставки, гарантии при браке. Подготовь вежливое сообщение поставщику на английском. Не отправляй его без моего подтверждения." },
  en: { tab1: "Compare quotes", tab2: "Questions for a supplier", prompt: "I am choosing a supplier for the product in the photo. List the questions to ask before ordering: exact specs and materials, minimum order, unit price at different volumes, production time, samples and their cost, packaging, certificates, payment and shipping terms, and what happens with defects. Draft a polite message to the supplier. Do not send it without my approval." },
  zh: { tab1: "对比报价", tab2: "询问供应商", prompt: "我正在为图片中的商品选择供应商。请列出下单前要问的问题：具体规格和材质、起订量、不同数量的单价、生产周期、样品及费用、包装、认证、付款和运输条款、次品如何处理。起草一条礼貌的询盘消息。未经我确认不要发送。" },
  de: { tab1: "Angebote vergleichen", tab2: "Fragen an Lieferanten", prompt: "Ich wähle einen Lieferanten für das Produkt auf dem Foto. Liste die Fragen vor einer Bestellung auf: genaue Spezifikationen und Materialien, Mindestmenge, Stückpreis je Menge, Produktionszeit, Muster und Kosten, Verpackung, Zertifikate, Zahlungs- und Versandbedingungen, Umgang mit Mängeln. Entwirf eine höfliche Nachricht an den Lieferanten. Sende sie nicht ohne meine Zustimmung." },
  it: { tab1: "Confronta preventivi", tab2: "Domande al fornitore", prompt: "Sto scegliendo un fornitore per il prodotto in foto. Elenca le domande da fare prima dell’ordine: specifiche e materiali, ordine minimo, prezzo unitario per quantità, tempi di produzione, campioni e costi, imballaggio, certificati, pagamento e spedizione, gestione dei difetti. Scrivi un messaggio cortese al fornitore. Non inviarlo senza la mia conferma." },
  es: { tab1: "Comparar presupuestos", tab2: "Preguntas al proveedor", prompt: "Estoy eligiendo proveedor para el producto de la foto. Enumera las preguntas antes de pedir: especificaciones y materiales, pedido mínimo, precio unitario por volumen, plazo de producción, muestras y su coste, embalaje, certificados, pago y envío, y qué pasa con defectos. Redacta un mensaje cordial al proveedor. No lo envíes sin mi confirmación." },
  pt: { tab1: "Comparar cotações", tab2: "Perguntas ao fornecedor", prompt: "Estou escolhendo um fornecedor para o produto da foto. Liste as perguntas antes do pedido: especificações e materiais, pedido mínimo, preço unitário por volume, prazo de produção, amostras e custo, embalagem, certificados, pagamento e envio, e tratamento de defeitos. Redija uma mensagem educada ao fornecedor. Não envie sem minha confirmação." },
  fr: { tab1: "Comparer les devis", tab2: "Questions au fournisseur", prompt: "Je choisis un fournisseur pour le produit de la photo. Liste les questions à poser avant de commander : spécifications et matériaux, commande minimale, prix unitaire selon le volume, délai de production, échantillons et coût, emballage, certificats, paiement et livraison, gestion des défauts. Rédige un message courtois au fournisseur. Ne l’envoie pas sans mon accord." },
  hi: { tab1: "प्रस्तावों की तुलना", tab2: "सप्लायर से सवाल", prompt: "मैं तस्वीर वाले उत्पाद के लिए सप्लायर चुन रहा हूँ। ऑर्डर से पहले पूछने वाले सवालों की सूची बनाओ: सटीक विवरण और सामग्री, न्यूनतम ऑर्डर, मात्रा के अनुसार कीमत, उत्पादन समय, सैंपल और उनकी कीमत, पैकेजिंग, प्रमाणपत्र, भुगतान और शिपिंग, खराब माल पर क्या होगा। सप्लायर के लिए विनम्र संदेश लिखो। मेरी पुष्टि के बिना मत भेजो।" },
  ar: { tab1: "مقارنة العروض", tab2: "أسئلة للمورد", prompt: "أختار موردًا للمنتج في الصورة. اكتب الأسئلة قبل الطلب: المواصفات والمواد، الحد الأدنى للطلب، سعر الوحدة حسب الكمية، مدة الإنتاج، العينات وتكلفتها، التغليف، الشهادات، شروط الدفع والشحن، والتعامل مع العيوب. صغ رسالة مهذبة للمورد. لا ترسلها دون موافقتي." },
};

export function SourcingStarter() {
  const { lang } = useI18n();
  const c = COPY[lang];
  const t2 = TASK2[lang];
  const [task, setTask] = useState<1 | 2>(1);
  const prompt = task === 1 ? c.prompt : t2.prompt;
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  async function copyTask() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }
  return (
    <section data-testid="sourcing-starter" className="mx-auto max-w-5xl px-6 py-12" aria-labelledby="sourcing-starter-title">
      <div className="rounded-3xl border border-primary/25 bg-card p-6 shadow-sm sm:p-10">
        <h2 id="sourcing-starter-title" className="text-2xl font-bold tracking-tight sm:text-3xl">{c.title}</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.note}</p>
        <div role="tablist" className="mt-6 flex flex-wrap gap-2">
          {([1, 2] as const).map((n) => (
            <button key={n} type="button" role="tab" aria-selected={task === n} onClick={() => { setTask(n); setStatus("idle"); }} className={`rounded-full px-4 py-2 text-sm font-medium ${task === n ? "bg-primary text-primary-foreground" : "border border-border"}`}>{n === 1 ? t2.tab1 : t2.tab2}</button>
          ))}
        </div>
        <p className="mt-4 whitespace-pre-wrap rounded-2xl bg-muted/50 p-5 text-sm leading-relaxed" data-testid="sourcing-task">{prompt}</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button type="button" onClick={copyTask} className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold"><Copy className="h-4 w-4 shrink-0" />{c.copy}</button>
          <a href={ACCIO_REFERRAL_URL} target="_blank" rel="noopener noreferrer" data-start-accio className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground">{startAccioCopy[lang].label}<ArrowRight className="h-4 w-4 shrink-0" /></a>
        </div>
        <p role="status" className="mt-2 text-sm text-muted-foreground">{status === "copied" ? c.copied : status === "error" ? c.error : ""}</p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{SETUP[lang]} <a href="https://www.accio.com/work/documents/en/help-accio-sourcing-toolkit.html" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Accio Sourcing Toolkit ↗</a></p>
        <Link to={localizedPath("/blog/find-products-by-photo-china-compare-suppliers-accio", lang)} className="mt-4 inline-block text-sm font-semibold text-primary underline underline-offset-4">{c.guide}</Link>
      </div>
    </section>
  );
}
