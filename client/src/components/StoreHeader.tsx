/**
 * Design reminder: "دليل الجلسة العملية" — navigation stays restrained,
 * readable, and always gives WhatsApp a clear, trustworthy place.
 */
import { useState } from "react";
import { Link } from "wouter";
import { Menu, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { generalWhatsappUrl } from "@/lib/store-data";

export function Wordmark({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className={`wordmark ${inverse ? "wordmark-inverse" : ""}`} aria-label="البركة للأثاث المكتبي - الصفحة الرئيسية">
      <span>AL BARAKAH</span>
      <small>Office furniture</small>
    </Link>
  );
}

export default function StoreHeader({ minimal = false }: { minimal?: boolean }) {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Wordmark />
        {!minimal && (
          <nav className="desktop-nav" aria-label="التنقل الرئيسي">
            <a href="/#chairs">الكراسي</a>
            <a href="/#guide">دليل الاختيار</a>
            <a href="/#showroom">المعرض</a>
            <a href="/#faq">الأسئلة الشائعة</a>
          </nav>
        )}
        <div className="header-actions">
          <Button asChild className="header-whatsapp">
            <a href={generalWhatsappUrl()} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden="true" /> <span>مساعدة على واتساب</span>
            </a>
          </Button>
          {!minimal && (
            <Button
              variant="outline"
              size="icon"
              className="mobile-menu-button"
              onClick={() => setOpen(true)}
              aria-label="فتح القائمة"
            >
              <Menu />
            </Button>
          )}
        </div>
      </div>
      {open && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="قائمة التنقل">
          <div className="mobile-menu__panel">
            <div className="mobile-menu__top">
              <Wordmark />
              <Button variant="outline" size="icon" onClick={closeMenu} aria-label="إغلاق القائمة"><X /></Button>
            </div>
            <a href="/#chairs" onClick={closeMenu}>الكراسي المتاحة</a>
            <a href="/#guide" onClick={closeMenu}>اختار حسب استخدامك</a>
            <a href="/#showroom" onClick={closeMenu}>زور المعرض</a>
            <a href="/#faq" onClick={closeMenu}>الأسئلة الشائعة</a>
          </div>
        </div>
      )}
    </header>
  );
}
