/**
 * Design reminder: "دليل الجلسة العملية" — each landing page earns attention
 * with a product-specific visual rhythm and a focused WhatsApp conversion path.
 */
import { Link, useRoute } from "wouter";
import { ArrowRight, Check, ChevronLeft, CircleHelp, MapPin, MessageCircle, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import StoreFooter from "@/components/StoreFooter";
import StoreHeader from "@/components/StoreHeader";
import { generalWhatsappUrl, mapsUrl, money, orderUrl, products } from "@/lib/store-data";

function ProductNotFound() {
  return (
    <main className="not-found-store">
      <p>المنتج الذي تبحث عنه غير موجود.</p>
      <Button asChild><Link href="/">الرجوع للكراسي المتاحة</Link></Button>
    </main>
  );
}

export default function ProductPage() {
  const [, params] = useRoute("/korsi/:slug");
  const product = products.find((item) => item.slug === params?.slug);
  if (!product) return <ProductNotFound />;

  const nextProduct = products[(products.findIndex((item) => item.slug === product.slug) + 1) % products.length];
  const isPremium = product.slug === "harley";

  return (
    <div className={`product-page product-page--${product.accent}`} dir="rtl">
      <StoreHeader minimal />
      <main>
        <section className="product-hero">
          <div className="product-hero__edge" aria-hidden="true">{product.slug === "fox" ? "01" : product.slug === "kia" ? "02" : product.slug === "mawasir" ? "03" : "04"}</div>
          <div className="product-hero__content">
            <Link href="/" className="back-link"><ArrowRight /> كل الكراسي</Link>
            <span className="product-eyebrow">{product.category}</span>
            <h1>{product.heroLine}</h1>
            <p>{product.introduction}</p>
            <div className="product-hero__cta-row">
              <Button asChild size="lg" className="order-main">
                <a href={orderUrl(product)} target="_blank" rel="noreferrer"><MessageCircle /> اطلب {product.name} على واتساب</a>
              </Button>
              <span className="product-price"><b>{money(product.price)}</b> جنيه</span>
            </div>
            <div className="hero-mini-proof">
              <span><ShieldCheck /> ضمان 18 شهر</span>
              <span><Truck /> شحن لكل المحافظات</span>
            </div>
          </div>
          <div className="product-hero__visual">
            <div className="visual-label">{product.role}</div>
            <img src={product.image} alt={product.imageAlt} />
            {isPremium && <div className="premium-orbit" aria-hidden="true" />}
          </div>
        </section>

        <section className="landing-section landing-proof">
          <div className="section-kicker">ليه ده مختلف؟</div>
          <div className="feature-rail">
            {product.features.map((feature, index) => (
              <article className="feature-rail__item" key={feature}>
                <span>0{index + 1}</span>
                <h2>{feature}</h2>
              </article>
            ))}
          </div>
        </section>

        <section className="landing-section product-story">
          <div className={`product-story__art product-story__art--${product.slug}`}>
            <span>AL BARAKAH<br /><small>Office furniture</small></span>
            <img src={product.image} alt={product.imageAlt} />
          </div>
          <div className="product-story__copy">
            <span className="section-kicker">اختيار على حسب يومك</span>
            <h2>{product.proof}</h2>
            <p>
              كل كرسي من البركة يتسلم بضمان واضح وخدمة عملاء تساعدك بعد الاستلام في طريقة التركيب.
              اختار الموديل على حسب وقت شغلك، احتياجك للدعم، ودرجة التحكم التي تريدها في الجلسة.
            </p>
            <Button asChild variant="outline"><a href={generalWhatsappUrl()} target="_blank" rel="noreferrer"><CircleHelp /> اسألنا قبل ما تقرر</a></Button>
          </div>
        </section>

        <section className="landing-section specs-section">
          <div className="specs-section__head">
            <span className="section-kicker">مواصفات مؤكدة</span>
            <h2>تفاصيل {product.name} باختصار.</h2>
          </div>
          <div className="specs-list">
            {product.specs.map((spec) => <div key={spec.label}><span>{spec.label}</span><strong>{spec.value}</strong></div>)}
          </div>
        </section>

        <section className="landing-section purchase-path">
          <div className="purchase-path__intro">
            <span className="section-kicker">طلبك في 3 خطوات</span>
            <h2>سعر الكرسي واضح. الشحن يتأكد حسب محافظتك.</h2>
            <p>أرسل طلبك على واتساب، واكتب اسمك ورقمك وعنوانك بالتفصيل. نؤكد تكلفة الشحن أولًا، ثم تحوّل قيمة الشحن فقط عبر InstaPay أو Vodafone Cash لتأكيد الطلب.</p>
          </div>
          <div className="path-steps">
            <div><b>01</b><span>تختار الكرسي</span></div>
            <div><b>02</b><span>نؤكد العنوان والشحن</span></div>
            <div><b>03</b><span>يوصلك خلال 48 ساعة</span></div>
          </div>
          <Button asChild size="lg" className="order-main"><a href={orderUrl(product)} target="_blank" rel="noreferrer"><MessageCircle /> ابدأ طلب {product.name}</a></Button>
        </section>

        <section className="landing-section product-faq">
          <div><span className="section-kicker">معلومة قبل الطلب</span><h2>كل التفاصيل المهمة.</h2></div>
          <Accordion type="single" collapsible className="faq-accordion">
            <AccordionItem value="shipping"><AccordionTrigger>هل الشحن متاح لمحافظتي؟</AccordionTrigger><AccordionContent>نعم، الشحن متاح لجميع محافظات مصر. نؤكد تكلفة الشحن معك على واتساب قبل تأكيد الطلب.</AccordionContent></AccordionItem>
            <AccordionItem value="assembly"><AccordionTrigger>هل الكرسي يصل مركبًا؟</AccordionTrigger><AccordionContent>يصل الكرسي مفكوكًا للحفاظ عليه أثناء النقل، وبعد الاستلام تتواصل مع خدمة العملاء لتحصل على شرح التركيب خطوة بخطوة.</AccordionContent></AccordionItem>
            <AccordionItem value="warranty"><AccordionTrigger>ما الذي يشمله الضمان؟</AccordionTrigger><AccordionContent>ضمان 18 شهر يشمل عيوب الصناعة وقطع الغيار وأي عطل في الميكانيزم أو الهيدروليك.</AccordionContent></AccordionItem>
          </Accordion>
        </section>

        <section className="next-product">
          <span>عايز تشوف فرق الفئة اللي بعدها؟</span>
          <Link href={`/korsi/${nextProduct.slug}`}>اكتشف كرسي {nextProduct.name} <ChevronLeft /></Link>
        </section>

        <section className="product-showroom">
          <MapPin />
          <div><strong>تقدر تعاين الكرسي في المعرض</strong><span>المندرة قبلي، شارع قاعة نورهان، متفرع من النبوي المهندس، الإسكندرية.</span></div>
          <Button asChild variant="outline"><a href={mapsUrl} target="_blank" rel="noreferrer">اعرف الطريق</a></Button>
        </section>
      </main>
      <a className="mobile-order-bar" href={orderUrl(product)} target="_blank" rel="noreferrer"><PackageCheck /> اطلب {product.name} — {money(product.price)} جنيه</a>
      <StoreFooter />
    </div>
  );
}
