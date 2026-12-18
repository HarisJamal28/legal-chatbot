// All site copy lives here so it's easy to edit.
// Portraits are imported (not hard-coded paths) so Vite rewrites them for the GitHub Pages base path.
import jinnahImg from "../assets/founders/jinnah.jpg";
import iqbalImg from "../assets/founders/iqbal.jpg";
import fatimaImg from "../assets/founders/fatima.jpg";
import syedImg from "../assets/founders/syed.jpg";

export const BRAND = "AILegalChatbot";

export const NAV_LINKS = [
  { label: "Expertise", href: "#expertise" },
  { label: "Ask", href: "#chat" },
  { label: "Pricing", href: "#pricing" },
  { label: "Insights", href: "#insights" },
];

// `id` must match a scene in components/Landmark.jsx
export const CITIES = [
  { id: "islamabad", name: "Islamabad", landmark: "Faisal Mosque", note: "Federal law, the Supreme Court and the Islamabad High Court" },
  { id: "lahore", name: "Lahore", landmark: "Badshahi Mosque", note: "The Lahore High Court and the laws of Punjab" },
  { id: "karachi", name: "Karachi", landmark: "Mazar-e-Quaid", note: "The Sindh High Court, commercial and maritime law" },
  { id: "peshawar", name: "Peshawar", landmark: "Bala Hisar Fort", note: "The Peshawar High Court and the laws of Khyber Pakhtunkhwa" },
];

export const STATUTES = [
  "Constitution of Pakistan 1973", "Pakistan Penal Code 1860", "Code of Criminal Procedure 1898",
  "Code of Civil Procedure 1908", "Contract Act 1872", "Qanun-e-Shahadat Order 1984",
  "Muslim Family Laws Ordinance 1961", "Companies Act 2017", "Transfer of Property Act 1882",
];

export const EXPERTISE = [
  { title: "Criminal law and FIRs", text: "Understand charges, bail and how to register a complaint.", question: "How do I file an FIR?", detail: "Learn what the CrPC requires of the police, what to do if they refuse, and how bail works." },
  { title: "Family law", text: "Nikah, khula, custody and inheritance explained clearly.", question: "How is a khula granted?", detail: "Get the steps in the Family Court, the documents you need and what to expect at each hearing." },
  { title: "Property and tenancy", text: "Rent agreements, sale deeds, mutation and disputes.", question: "What are my rights as a tenant?", detail: "Check notice periods, eviction rules and which tribunal handles your province." },
  { title: "Business and contracts", text: "SECP registration, contracts and compliance for founders.", question: "How do I register a company?", detail: "Walk through name reservation, incorporation documents and tax registration with the FBR." },
];

export const PRINCIPLES = [
  { title: "Legal precision", text: "Every answer points to the section or ruling behind it, so you can verify it." },
  { title: "Plain language", text: "Clear explanations in English and Urdu, without unnecessary jargon." },
  { title: "Local context", text: "Provincial laws and court procedures are treated separately from federal law." },
  { title: "Privacy first", text: "Your conversations stay yours and are never used to train models." },
];

// Placeholder prices. Change CURRENCY in Pricing.jsx to switch symbol.
export const CURRENCY = "Rs. "; // change to "$" etc.

export const PLANS = [
  { id: "starter", name: "Starter", monthly: 2500, yearly: 25000, features: ["Suitable for solo practice", "Enhanced AI legal answers", "Limited conversation history", "Basic document analysis"] },
  { id: "business", name: "Business", monthly: 6500, yearly: 65000, featured: true, features: ["Perfect for small law firms", "Advanced AI legal analysis", "Unlimited document search", "Standard contract drafting"] },
  { id: "pro", name: "Pro", monthly: 12000, yearly: 120000, features: ["Comprehensive firm solutions", "Priority AI assistance", "Advanced case collaboration", "Dedicated account manager"] },
];

// A user's plan comes from the backend ("free" unless they have a paid plan).
export const PLAN_RANK = { free: 0, starter: 1, business: 2, pro: 3 };
export const normalizePlan = (value) => { const id = String(value ?? "").trim().toLowerCase(); return id in PLAN_RANK ? id : "free"; };
export const planLabel = (id) => (id === "free" ? "Free" : PLANS.find((p) => p.id === id)?.name ?? "Free");

export const POSTS = [
  { city: "lahore", tag: "Tenancy", read: "6 min read", title: "Key points to check before signing a rent agreement" },
  { city: "karachi", tag: "Business", read: "8 min read", title: "What founders should know before registering with the SECP" },
  { city: "islamabad", tag: "Procedure", read: "5 min read", title: "Filing an FIR: your rights and the steps that follow" },
];

// Founding Perspectives. The quotes are theme paraphrases, not verbatim quotations (`note` is shown under each one).
export const FOUNDERS = [
  { name: "Quaid-e-Azam Muhammad Ali Jinnah", role: "Founder of Pakistan · Rule of Law & Equal Protection", image: jinnahImg,
    quote: "Constitutional order only protects the public when citizens know their rights, duties, and the courts meant to uphold them." },
  { name: "Allama Muhammad Iqbal", role: "Poet-Philosopher · Civic Agency & Justice", image: iqbalImg,
    quote: "Law gains real meaning when people cultivate moral agency and civic courage—not blind obedience or helplessness before authority." },
  { name: "Mohtarma Fatima Jinnah", role: "Madar-e-Millat · Accountability & Everyday Rights", image: fatimaImg,
    quote: "Public institutions stay honest when everyday citizens—and especially women and families—can question power and claim what is theirs." },
  { name: "Sir Syed Ahmad Khan", role: "Educationist & Reformer · Legal Literacy & Institutions", image: syedImg,
    quote: "Modern institutions reward the informed; practical education and literacy are what let a community navigate them on its own terms." },
];
export const FOUNDERS_NOTE = "Theme paraphrase";

// Demo prompts: four English, four Urdu.
export const SUGGESTIONS = [
  "How do I file an FIR?",
  "What are my rights as a tenant?",
  "How is a khula granted?",
  "How do I register a company?",
  "ایف آئی آر کیسے درج کروائیں؟",
  "کرایہ دار کے کیا حقوق ہیں؟",
  "طلاق کا طریقہ کار کیا ہے؟",
  "کمپنی کیسے رجسٹر کروائیں؟",
];

export const DISCLAIMER =
  "AILegalChatbot is an AI assistant that supports legal research. It does not provide formal legal advice or replace a qualified advocate.";
