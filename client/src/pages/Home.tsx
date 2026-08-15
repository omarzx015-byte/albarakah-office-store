/**
 * Design reminder: "دليل الجلسة العملية" — the homepage reduces choice anxiety:
 * show four roles, explain the value ladder, and keep every CTA pointed to WhatsApp.
 */
import { Link } from "wouter";
import { ArrowLeft, Check, ChevronLeft, Clock3, Facebook, MapPin, MessageCircle, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import StoreFooter from "@/components/StoreFooter";
import StoreHeader from "@/components/StoreHeader";
import { facebookUrl, generalWhatsappUrl, mapsUrl, money, orderUrl, products, showroomAddress, unavailableProduct } from "@/lib/store-data";

const guide = [
  { title: "عايز بداية عملية؟", body: "فوكس يديك أساسيات الراحة بسعر اقتصادي.", slug: "fox", note: "1450 جنيه" },
  { title: "عايز راحة أكثر للذراعين؟", body: "كيا يضيف أذرعًا مبطنة على نفس أساسيات الكرسي العملي.", slug: "kia", note: "1700 جنيه" },
  { title: "شغلك طويل وبتغيّر وضعيتك؟", body: "المواسير يدعمك بدعم قطني وشازلونج وأذرع متحركة.", slug: "mawasir", note: "2800 جنيه" },
  { title: "محتاج تحكم شخصي في الجلسة؟", body: "هارلي هو الاختيار الاحترافي لضبط الرأس والظهر والذراعين.", slug: "harley", note: "3900 جنيه" },
];

export default function Home() {
  return (
    <div className="store-home" dir="rtl">
      <div className="topline"><span>شحن لجميع محافظات مصر</span><i /> <span>ضمان 18 شهر على كل الكراسي</span><i /> <span>التسليم خلال 48 ساعة</span></div>
      <StoreHeader />
      <main>
        <section className="home-hero">
          <div className="home-hero__image" />
          <div className="home-hero__content">
            <span className="home-hero__eyebrow">AL BARAKAH / كراسي مكتبية مختارة</span>
            <h1>اختار كرسي مكتبك<br /><em>على حسب يومك.</em></h1>
            <p>أربع موديلات واضحة من البركة — من بداية عملية للشغل اليومي إلى دعم احترافي لجلسة أطول وأثبت.</p>
            <div className="home-hero__chooser" aria-label="سلم اختيار الكراسي">
              <a href="#fox"><b>01</b><span>اقتصادي<br /><small>يبدأ من 1450</small></span></a>
              <a href="#kia"><b>02</b><span>راحة أكثر<br /><small>أذرع مبطنة</small></span></a>
              <a href="#mawasir"><b>03</b><span>شغل طويل<br /><small>دعم وشازلونج</small></span></a>
              <a href="#harley"><b>04</b><span>احترافي<br /><small>ضبط شخصي</small></span></a>
            </div>
            <div className="home-hero__ctas">
              <Button asChild size="lg" className="order-main"><a href="#chairs">شوف الكراسي <ArrowLeft /></a></Button>
              <Button asChild size="lg" variant="outline"><a href={generalWhatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle /> ساعدني أختار</a></Button>
            </div>
            <div className="hero-availability"><span><Check /> كل الموديلات متاحة</span><span><ShieldCheck /> ضمان واضح</span></div>
          </div>
          <div className="hero-side-note"><b>4</b><span>اختيارات<br />من غير دوشة</span></div>
        </section>

        <section className="trust-ribbon" aria-label="مزايا البركة">
          <div><Truck /><span>شحن لكل المحافظات<small>نؤكد التكلفة قبل الطلب</small></span></div>
          <div><ShieldCheck /><span>ضمان 18 شهر<small>يشمل عيوب الصناعة والميكانيزم</small></span></div>
          <div><MessageCircle /><span>طلب على واتساب<small>بمساعدة بشرية مباشرة</small></span></div>
          <div><PackageCheck /><span>تسليم خلال 48 ساعة<small>بعد تأكيد الطلب</small></span></div>
        </section>

        <section id="chairs" className="chairs-section">
          <div className="section-header">
            <div><span className="section-kicker">المتاح الآن</span><h2>من بداية مريحة<br />إلى جلسة متظبطة عليك.</h2></div>
            <p>مش محتاج تلف وسط عشرات الموديلات. اختار من أربع كراسي، وكل واحد له سبب شراء واضح.</p>
          </div>
          <div className="chair-ladder" aria-label="تدرج الكراسي من الاقتصادي إلى الاحترافي">
            <span><b>01</b> اقتصادي</span><span><b>02</b> ترقية راحة</span><span><b>03</b> راحة متقدمة</span><span><b>04</b> احترافي</span>
          </div>
          <div className="chairs-grid">
            {products.map((product, index) => (
              <article id={product.slug} className={`chair-card chair-card--${product.slug}`} key={product.slug}>
                <div className="chair-card__visual"><span>0{index + 1}</span><img src={product.image} alt={product.imageAlt} /></div>
                <div className="chair-card__body">
                  <div className="chair-card__top"><span>{product.category}</span><strong>{money(product.price)} جنيه</strong></div>
                  <h3>كرسي {product.name}</h3>
                  <p>{product.role}</p>
                  <ul>{product.features.slice(0, 2).map((item) => <li key={item}><Check /> {item}</li>)}</ul>
                  <div className="chair-card__actions">
                    <Button asChild variant="outline"><Link href={`/korsi/${product.slug}`}>اعرف التفاصيل</Link></Button>
                    <a className="icon-link" href={orderUrl(product)} target="_blank" rel="noreferrer" aria-label={`اطلب كرسي ${product.name} على واتساب`}><MessageCircle /></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <aside className="soldout-card">
            <img src={unavailableProduct.image} alt={unavailableProduct.imageAlt} />
            <div><span>اختيار سابق من البركة</span><h3>كرسي {unavailableProduct.name}</h3><p>نفد من المخزون حاليًا. تصفح الموديلات المتاحة وشوف الأقرب لاحتياجك.</p></div>
            <strong>نفد من المخزون</strong>
          </aside>
        </section>

        <section id="guide" className="guide-section">
          <div className="guide-section__visual guide-graphic" aria-hidden="true"><div className="guide-graphic__arch" /><div className="guide-graphic__numbers"><span>01</span><span>02</span><span>03</span><span>04</span></div><strong>اختار على حسب<br />شكل يومك.</strong><small>من الاقتصادي إلى الاحترافي</small></div>
          <div className="guide-section__content"><span className="section-kicker">دليل الاختيار</span><h2>مش عارف تبدأ منين؟<br />ابدأ من شكل يومك.</h2><p>الفرق بين الكراسي مش مجرد سعر. كل خطوة للأعلى بتديك تحكم وراحة أكثر في جلسة الشغل.</p>
            <div className="guide-list">{guide.map((item, index) => <Link href={`/korsi/${item.slug}`} className="guide-list__item" key={item.slug}><span>0{index + 1}</span><div><strong>{item.title}</strong><small>{item.body}</small></div><em>{item.note}</em><ChevronLeft /></Link>)}</div>
          </div>
        </section>

        <section className="steps-section">
          <div><span className="section-kicker">طلب بسيط من أي محافظة</span><h2>اختار. كلمنا. واستلم.</h2></div>
          <div className="steps-row">
            <article><b>01</b><h3>اختار الموديل</h3><p>افتح صفحة الكرسي وشوف مميزاته والمواصفات المؤكدة.</p></article>
            <article><b>02</b><h3>أرسل طلبك على واتساب</h3><p>اكتب الاسم ورقم الهاتف والعنوان بالتفصيل.</p></article>
            <article><b>03</b><h3>أكد الشحن واستلم</h3><p>نحسب الشحن حسب محافظتك، وتحوّل قيمته فقط لتأكيد الطلب.</p></article>
          </div>
          <p className="steps-note">قيمة الكرسي تُدفع عند الاستلام. وقت التوصيل يصل إلى 48 ساعة بعد التأكيد.</p>
        </section>

        <section id="showroom" className="showroom-section">
          <div className="showroom-section__pattern" aria-hidden="true"><span>AL</span><i /><span>BRK</span></div>
          <div className="showroom-section__panel"><span className="section-kicker">عايز تعاين بنفسك؟</span><h2>زور معرض البركة<br />في المندرة قبلي.</h2><p><MapPin /> {showroomAddress}</p><p><Clock3 /> يوميًا من 12 ظهرًا إلى 10 مساءً — الجمعة إجازة.</p><div><Button asChild><a href={mapsUrl} target="_blank" rel="noreferrer">اعرف طريق المعرض</a></Button><Button asChild variant="outline"><a href={facebookUrl} target="_blank" rel="noreferrer"><Facebook /> فيسبوك الرسمي</a></Button></div></div>
        </section>

        <section id="faq" className="home-faq">
          <div><span className="section-kicker">أسئلة قبل الطلب</span><h2>كل ما تحتاج تعرفه<br />قبل ما تختار.</h2><p>لو ما لقيتش إجابة سؤالك، تواصل معنا على واتساب وسنساعدك في اختيار الموديل المناسب.</p><Button asChild variant="outline"><a href={generalWhatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle /> كلمنا على واتساب</a></Button></div>
          <Accordion type="single" collapsible className="faq-accordion">
            <AccordionItem value="shipping"><AccordionTrigger>هل متاح شحن لكل المحافظات؟</AccordionTrigger><AccordionContent>نعم، الشحن متاح لكل محافظات مصر. بعد إرسال الطلب، نتواصل معك لتأكيد العنوان وتكلفة الشحن النهائية قبل التأكيد.</AccordionContent></AccordionItem>
            <AccordionItem value="payment"><AccordionTrigger>كيف يتم تأكيد الطلب والدفع؟</AccordionTrigger><AccordionContent>بعد تأكيد تكلفة الشحن، تحوّل قيمة الشحن فقط عبر InstaPay أو Vodafone Cash لتأكيد الطلب. قيمة الكرسي تُدفع عند الاستلام.</AccordionContent></AccordionItem>
            <AccordionItem value="assembly"><AccordionTrigger>هل الكرسي بيجي مركب؟</AccordionTrigger><AccordionContent>يصل الكرسي مفكوكًا للحفاظ عليه أثناء النقل. بعد الاستلام تتواصل مع خدمة العملاء لتحصل على شرح التركيب خطوة بخطوة.</AccordionContent></AccordionItem>
            <AccordionItem value="warranty"><AccordionTrigger>الضمان يشمل إيه؟</AccordionTrigger><AccordionContent>ضمان 18 شهر يشمل عيوب الصناعة وقطع الغيار وأي عطل في الميكانيزم أو الهيدروليك.</AccordionContent></AccordionItem>
          </Accordion>
        </section>
      </main>
      <a className="floating-whatsapp" href={generalWhatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle /> <span>محتاج مساعدة؟</span></a>
      <StoreFooter />
    </div>
  );
}
