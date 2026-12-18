// Canned answers used ONLY by the landing-page demo (visitors aren't logged in, so they
// can't call the real API). The signed-in chat uses services/chatService.js.
// Every topic has an English (`en`) and an Urdu (`ur`) answer; the reply follows the language of the question.
const KNOWLEDGE = [
  {
    topic: "Criminal law and FIRs",
    match: ["fir", "police", "complaint", "bail", "arrest", "ایف آئی آر", "ایف آئی", "پولیس", "تھانہ", "تھانے", "ضمانت", "گرفتار"],
    en: "To file an FIR, go to the police station with jurisdiction over the incident and give an oral or written complaint. Under Section 154 of the CrPC, the officer must record information about a cognizable offence. If they refuse, you can approach the Superintendent of Police or apply to the Justice of Peace under Section 22-A.",
    ur: "ایف آئی آر درج کرانے کے لیے اس تھانے میں جائیں جس کی حدود میں واقعہ پیش آیا، اور زبانی یا تحریری درخواست دیں۔ ضابطۂ فوجداری کی دفعہ 154 کے تحت پولیس افسر قابلِ دست اندازی جرم کی اطلاع درج کرنے کا پابند ہے۔ اگر پولیس انکار کرے تو آپ سپرنٹنڈنٹ آف پولیس سے رجوع کر سکتے ہیں یا دفعہ 22-A کے تحت جسٹس آف پیس کو درخواست دے سکتے ہیں۔",
  },
  {
    topic: "Inheritance",
    match: ["inherit", "will", "wirasat", "succession", "heir", "وراثت", "وارث", "ورثا", "وصیت", "ترکہ"],
    en: "Inheritance among Muslims follows Islamic law of succession as applied in Pakistan, with fixed shares for heirs such as the spouse, children and parents. After a death, heirs usually apply to the civil court for a succession certificate and have the property mutated (inteqal) in the revenue records. A will can generally cover up to one third of the estate.",
    ur: "مسلمانوں میں وراثت اسلامی قانونِ وراثت کے مطابق تقسیم ہوتی ہے، جس میں شریکِ حیات، اولاد اور والدین جیسے ورثا کے حصے مقرر ہیں۔ وفات کے بعد ورثا عموماً دیوانی عدالت سے وراثتی سرٹیفکیٹ حاصل کرتے ہیں اور محکمۂ مال کے ریکارڈ میں جائیداد کا انتقال کرواتے ہیں۔ وصیت عموماً کل جائیداد کے ایک تہائی تک ہو سکتی ہے۔",
  },
  {
    topic: "Property and tenancy",
    match: ["tenant", "rent", "landlord", "evict", "property", "کرایہ", "مالک مکان", "بے دخل", "جائیداد", "مکان"],
    en: "Rent matters are governed by provincial rent laws (for example, the Punjab Rented Premises Act 2009). A written agreement, rent receipts and proper notice before eviction protect you. Disputes go to the Rent Tribunal or Rent Controller. Tell me your province for more specific guidance.",
    ur: "کرایہ داری کے معاملات صوبائی قوانین کے تحت آتے ہیں (مثلاً پنجاب رینٹڈ پریمائسز ایکٹ 2009)۔ تحریری کرایہ نامہ، کرائے کی رسیدیں اور بے دخلی سے پہلے قانونی نوٹس آپ کے حقوق کا تحفظ کرتے ہیں۔ تنازع کی صورت میں رینٹ ٹربیونل یا رینٹ کنٹرولر سے رجوع کیا جاتا ہے۔ مزید رہنمائی کے لیے اپنا صوبہ بتائیں۔",
  },
  {
    topic: "Family law",
    match: ["talaq", "divorce", "طلاق"],
    en: "Under Section 7 of the Muslim Family Laws Ordinance 1961, a husband who pronounces talaq must give written notice to the Chairman of the Union Council and send a copy to his wife. The Council then tries reconciliation, and unless the talaq is revoked it generally takes effect after 90 days (or after the end of a pregnancy, if the wife is expecting).",
    ur: "مسلم عائلی قوانین آرڈیننس 1961 کی دفعہ 7 کے تحت طلاق دینے والے شوہر کو یونین کونسل کے چیئرمین کو تحریری نوٹس دینا اور اس کی نقل بیوی کو بھیجنا لازم ہے۔ کونسل صلح کی کوشش کرتی ہے، اور اگر طلاق واپس نہ لی جائے تو عموماً 90 دن بعد مؤثر ہو جاتی ہے (بیوی حاملہ ہو تو حمل مکمل ہونے کے بعد)۔",
  },
  {
    topic: "Family law",
    match: ["khula", "خلع"],
    en: "A wife can seek khula by filing a suit in the Family Court under the West Pakistan Family Courts Act 1964. The court attempts reconciliation first and, if that fails, can dissolve the marriage, usually with the wife returning her dower or other agreed benefit.",
    ur: "بیوی خلع کے لیے مغربی پاکستان فیملی کورٹس ایکٹ 1964 کے تحت فیملی کورٹ میں دعویٰ دائر کر سکتی ہے۔ عدالت پہلے صلح کی کوشش کرتی ہے، اور ناکامی کی صورت میں نکاح ختم کر سکتی ہے، عموماً حقِ مہر یا طے شدہ فائدہ واپس کرنے کی شرط پر۔",
  },
  {
    topic: "Family law",
    match: ["marriage", "nikah", "custody", "نکاح", "شادی", "حق مہر", "تحویل", "شوہر", "بیوی"],
    en: "Marriage, dower, maintenance and child custody are handled by the Family Court under the West Pakistan Family Courts Act 1964. A registered nikahnama is your key document. Tell me what you need, such as custody or maintenance, and I can explain the steps.",
    ur: "نکاح، حقِ مہر، نان نفقہ اور بچوں کی تحویل کے معاملات مغربی پاکستان فیملی کورٹس ایکٹ 1964 کے تحت فیملی کورٹ دیکھتی ہے۔ رجسٹرڈ نکاح نامہ آپ کی بنیادی دستاویز ہے۔ بتائیں کہ آپ کو کیا چاہیے، مثلاً تحویل یا نان نفقہ، تو میں اگلے مراحل بتا دوں گا۔",
  },
  {
    topic: "Business and contracts",
    match: ["company", "register", "secp", "business", "contract", "کمپنی", "رجسٹر", "ایس ای سی پی", "کاروبار", "معاہدہ"],
    en: "Companies are registered with the SECP under the Companies Act 2017. You will need a name reservation, memorandum and articles of association, director details and the registration fee. After registration, register with FBR for NTN and sales tax as applicable.",
    ur: "کمپنیاں کمپنیز ایکٹ 2017 کے تحت ایس ای سی پی میں رجسٹر ہوتی ہیں۔ اس کے لیے نام کی منظوری، میمورنڈم اور آرٹیکلز آف ایسوسی ایشن، ڈائریکٹرز کی تفصیلات اور رجسٹریشن فیس درکار ہوتی ہے۔ رجسٹریشن کے بعد ایف بی آر میں این ٹی این اور ضرورت کے مطابق سیلز ٹیکس رجسٹریشن کروائیں۔",
  },
  {
    topic: "Employment law",
    match: ["employ", "salary", "fired", "terminat", "job", "labour", "labor", "worker", "ملازم", "تنخواہ", "نوکری", "برطرف", "مزدور", "لیبر"],
    en: "Employment rights come from a mix of federal and provincial laws, such as the Industrial Relations Act 2012 and provincial standing orders. In general you are entitled to a written appointment letter, your agreed wages on time and a fair process on termination. Disputes can be raised before the Labour Court or the NIRC, depending on the employer. Tell me your province and sector for more specific guidance.",
    ur: "ملازمت کے حقوق وفاقی اور صوبائی قوانین سے ملتے ہیں، مثلاً انڈسٹریل ریلیشنز ایکٹ 2012 اور صوبائی قائمہ احکامات۔ عموماً آپ کو تحریری تقررنامہ، بروقت طے شدہ اجرت اور برطرفی کے وقت منصفانہ کارروائی کا حق حاصل ہے۔ تنازع لیبر کورٹ یا این آئی آر سی میں اٹھایا جا سکتا ہے، جو آجر پر منحصر ہے۔ مزید رہنمائی کے لیے اپنا صوبہ اور شعبہ بتائیں۔",
  },
  {
    topic: "Cyber law",
    match: ["cyber", "peca", "online", "hack", "blackmail", "harass", "سائبر", "ہیک", "بلیک میل", "آن لائن", "ہراس"],
    en: "Online harassment, hacking, blackmail and fraud are covered by the Prevention of Electronic Crimes Act 2016 (PECA). Keep screenshots, links, dates and any payment records as evidence, then file a complaint with the national cybercrime authority. Avoid deleting messages or accounts until the evidence has been preserved.",
    ur: "آن لائن ہراسانی، ہیکنگ، بلیک میلنگ اور فراڈ پریوینشن آف الیکٹرانک کرائمز ایکٹ 2016 (پیکا) کے تحت آتے ہیں۔ اسکرین شاٹس، لنکس، تاریخیں اور ادائیگی کا ریکارڈ بطور ثبوت محفوظ رکھیں، پھر قومی سائبر کرائم اتھارٹی میں شکایت درج کریں۔ ثبوت محفوظ کرنے سے پہلے پیغامات یا اکاؤنٹس حذف نہ کریں۔",
  },
];

const FALLBACK = {
  en: "I can help with questions about Pakistani law, such as criminal procedure, tenancy, family law and company registration. Could you share a few more details, like the province and the situation?",
  ur: "میں پاکستانی قانون سے متعلق سوالات میں مدد کر سکتا ہوں، مثلاً فوجداری طریقۂ کار، کرایہ داری، خاندانی قانون اور کمپنی رجسٹریشن۔ براہِ کرم مزید تفصیل بتائیں، جیسے آپ کا صوبہ اور صورتِ حال۔",
};

export const DEMO_ERROR = {
  en: "Something went wrong. Please try again.",
  ur: "کچھ غلط ہو گیا۔ براہِ کرم دوبارہ کوشش کریں۔",
};

// True when the text contains Urdu / Arabic-script letters.
export const isUrdu = (text) => /[\u0600-\u06FF\u0750-\u077F]/.test(text || "");

function getBotAnswer(message) {
  const text = message.toLowerCase();
  const lang = isUrdu(message) ? "ur" : "en";
  const hit = KNOWLEDGE.find((k) => k.match.some((word) => text.includes(word)));
  const result = { text: hit ? hit[lang] : FALLBACK[lang], topic: hit ? hit.topic : "General questions" };
  return new Promise((resolve) => setTimeout(() => resolve(result), 900 + Math.random() * 500));
}

// Used by the landing page demo.
export async function getBotReply(message) {
  return (await getBotAnswer(message)).text;
}

// Rough topic label for the profile stats (the real API doesn't return one).
export function guessTopic(message) {
  const text = message.toLowerCase();
  return KNOWLEDGE.find((k) => k.match.some((word) => text.includes(word)))?.topic ?? "General questions";
}
