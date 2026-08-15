/**
 * Design reminder: "دليل الجلسة العملية" — the footer ends the purchase path
 * with concrete trust details: showroom, hours, official Facebook, and WhatsApp.
 */
import { Clock3, Facebook, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { facebookUrl, generalWhatsappUrl, mapsUrl, showroomAddress } from "@/lib/store-data";
import { Wordmark } from "./StoreHeader";

export default function StoreFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div>
          <Wordmark inverse />
          <p>كراسي مكتبية مختارة بعناية، وضمان واضح، ومساعدة مباشرة لحد ما تختار الأنسب ليومك.</p>
        </div>
        <div className="footer-detail">
          <MapPin />
          <div><strong>معرض البركة</strong><span>{showroomAddress}</span></div>
        </div>
        <div className="footer-detail">
          <Clock3 />
          <div><strong>مواعيد العمل</strong><span>يوميًا 12 ظهرًا – 10 مساءً، الجمعة إجازة</span></div>
        </div>
        <div className="footer-links">
          <Button asChild variant="outline"><a href={mapsUrl} target="_blank" rel="noreferrer">اعرف طريق المعرض</a></Button>
          <a href={facebookUrl} target="_blank" rel="noreferrer"><Facebook /> فيسبوك الرسمي</a>
          <a href={generalWhatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle /> تواصل على واتساب</a>
        </div>
      </div>
      <div className="site-footer__bottom">© {new Date().getFullYear()} AL BARAKAH Office furniture — جميع الحقوق محفوظة.</div>
    </footer>
  );
}
