/**
 * Design reminder: "دليل الجلسة العملية" — each product has a distinct job,
 * but every journey retains the AL BARAKAH navy, ivory, brass, and WhatsApp trust system.
 */
export type Product = {
  slug: "fox" | "kia" | "mawasir" | "harley";
  name: string;
  price: number;
  category: string;
  role: string;
  heroLine: string;
  introduction: string;
  image: string;
  imageAlt: string;
  accent: "fox" | "kia" | "mawasir" | "harley";
  features: string[];
  specs: { label: string; value: string }[];
  proof: string;
};

export const whatsappNumber = "201113555993";
const assetBase = "https://raw.githubusercontent.com/omarzx015-byte/albarakah-office-store-assets/main";

export const showroomAddress = "المندرة قبلي، شارع قاعة نورهان، متفرع من النبوي المهندس، الإسكندرية";
export const mapsUrl = "https://www.google.com/maps/search/?api=1&query=%D8%B4%D8%A7%D8%B1%D8%B9+%D9%82%D8%A7%D8%B9%D8%A9+%D9%86%D9%88%D8%B1%D9%87%D8%A7%D9%86+%D8%A7%D9%84%D9%85%D9%86%D8%AF%D8%B1%D8%A9+%D9%82%D8%A8%D9%84%D9%8A+%D8%A7%D9%84%D8%A5%D8%B3%D9%83%D9%86%D8%AF%D8%B1%D9%8A%D8%A9";
export const facebookUrl = "https://www.facebook.com/A1BARAKAH/";

export const products: Product[] = [
  {
    slug: "fox",
    name: "فوكس",
    price: 1450,
    category: "الفئة الاقتصادية",
    role: "بداية عملية للشغل اليومي",
    heroLine: "راحتك في الشغل مش لازم تبدأ بسعر كبير.",
    introduction: "فوكس معمول للي محتاج كرسي عملي، مريح، ومجهز لدوام الشغل أو المذاكرة من غير تعقيد.",
    image: `${assetBase}/fox-chair.jpeg`,
    imageAlt: "كرسي فوكس المكتبي الأسود",
    accent: "fox",
    features: ["مقعد مبطن طبي", "ظهر شبك يساعد على التهوية", "ميزة إمالة للكرسي", "يتحمل حتى 150 كجم"],
    specs: [
      { label: "مسند الرأس", value: "قابل لتعديل الارتفاع" },
      { label: "ارتفاع الكرسي", value: "قابل للتعديل" },
      { label: "الأذرع", value: "مسند يد ثابت" },
      { label: "التحمل", value: "حتى 150 كجم" },
    ],
    proof: "اختيار البداية الذكي لمن يريد أساسيات الراحة بسعر واضح.",
  },
  {
    slug: "kia",
    name: "كيا",
    price: 1700,
    category: "اقتصادي بترقية راحة",
    role: "راحة أكبر للذراعين في نفس الفئة",
    heroLine: "خطوة صغيرة في السعر. فرق محسوس في راحتك.",
    introduction: "كيا يحتفظ بكل أساسيات فوكس، ثم يضيف أذرعًا مبطنة لمن يريد جلسة أهدأ أثناء استخدام الكمبيوتر لفترات أطول.",
    image: `${assetBase}/kia-chair.webp`,
    imageAlt: "كرسي كيا المكتبي الأسود",
    accent: "kia",
    features: ["كل مميزات فوكس", "أذرع مبطنة لراحة أكبر", "ظهر شبك للتهوية", "مسند رأس قابل للتعديل"],
    specs: [
      { label: "المقعد", value: "مبطن طبي" },
      { label: "الأذرع", value: "مبطنة" },
      { label: "الإمالة", value: "متاحة" },
      { label: "التحمل", value: "حتى 150 كجم" },
    ],
    proof: "مناسب لمن يحب الكرسي الاقتصادي، لكن لا يريد التنازل عن راحة الذراعين.",
  },
  {
    slug: "mawasir",
    name: "المواسير",
    price: 2800,
    category: "فئة الراحة المتقدمة",
    role: "كرسي يتحرك مع يومك الطويل",
    heroLine: "لما يومك يطول، الكرسي لازم يتحرك معاك.",
    introduction: "المواسير يرفع مستوى الجلسة تمامًا: دعم قطني، شازلونج، وأذرع تتظبط مع وضعية شغلك بدل ما أنت تتظبط عليه.",
    image: `${assetBase}/mawasir-chair.jpeg`,
    imageAlt: "كرسي المواسير المكتبي الأسود",
    accent: "mawasir",
    features: ["دعم قطني", "شازلونج / مسند قدم", "أذرع متحركة في أكثر من اتجاه", "يتحمل حتى 200 كجم"],
    specs: [
      { label: "المقعد", value: "متاح جلد أو شبك" },
      { label: "الظهر", value: "شبك للتهوية" },
      { label: "الأذرع", value: "أعلى/أسفل وأمام/خلف" },
      { label: "التحمل", value: "حتى 200 كجم" },
    ],
    proof: "ترقية حقيقية لمن يعمل ساعات طويلة ويريد مرونة أكثر في كل جلسة.",
  },
  {
    slug: "harley",
    name: "هارلي",
    price: 3900,
    category: "الفئة الاحترافية",
    role: "ضبط شخصي لجلسة عمل أثبت",
    heroLine: "لما كل نقطة راحة تفرق، هارلي يظبطها على مقاسك.",
    introduction: "هارلي هو الاختيار الأعلى للعميل الذي يريد تحكمًا أكبر: دعم قطني متحرك، مسند رأس متحرك، وأذرع ربر تتحرك في أكثر من اتجاه.",
    image: `${assetBase}/harley-chair.jpeg`,
    imageAlt: "كرسي هارلي المكتبي الأسود",
    accent: "harley",
    features: ["دعم قطني متحرك", "مسند رأس متحرك لأعلى وأسفل", "أذرع ربر قابلة للضبط", "يتحمل حتى 200 كجم"],
    specs: [
      { label: "الدعم القطني", value: "متحرك" },
      { label: "مسند الرأس", value: "أعلى وأسفل" },
      { label: "الأذرع", value: "ربر، أعلى/أسفل ويمين/يسار" },
      { label: "التحمل", value: "حتى 200 كجم" },
    ],
    proof: "أعلى مستوى من الضبط الشخصي لمن يجعل الكرسي جزءًا أساسيًا من يوم عمله.",
  },
];

export const unavailableProduct = {
  name: "تفاحة",
  image: `${assetBase}/tofaha-chair.jpeg`,
  imageAlt: "كرسي تفاحة المكتبي الأسود نفد من المخزون",
};

export function money(value: number) {
  return new Intl.NumberFormat("ar-EG").format(value);
}

export function orderUrl(product: Product) {
  const message = `أهلًا البركة، مهتم بطلب كرسي ${product.name} بسعر ${money(product.price)} جنيه.\nالاسم: \nرقم الهاتف: \nالمحافظة والعنوان بالتفصيل: \n`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function generalWhatsappUrl() {
  const message = "أهلًا البركة، محتاج مساعدة في اختيار كرسي مناسب.";
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
