import { useState } from 'react';
import { Phone, Mail, Menu, X, QrCode } from 'lucide-react';
import { Button } from './ui/button';
import { Logo } from './Logo';
import QRCode from 'react-qr-code';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface HeaderProps {
  onBookingClick: () => void;
}

export function Header({ onBookingClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showQR, setShowQR] = useState(false);

  // vCard format for contact
  const vCardData = `BEGIN:VCARD
VERSION:3.0
FN:Яхта Онегин
ORG:Катер Онегин
TEL:+79213266660
EMAIL:guide-to-spb@yandex.ru
URL:https://oneginboat.ru
ADR:;;Ул. Восстания 40, оф. 32;Санкт-Петербург;;191014;Россия
NOTE:Кодовое слово на скидку 2026: ПУШКИН
END:VCARD`;

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <button onClick={() => scrollToSection('boats')} className="text-neutral-700 hover:text-[#FF5722] transition-colors">
              Катера
            </button>
            <button onClick={() => scrollToSection('routes')} className="text-neutral-700 hover:text-[#FF5722] transition-colors">
              Маршруты
            </button>
            <button onClick={() => scrollToSection('prices')} className="text-neutral-700 hover:text-[#FF5722] transition-colors">
              Стоимость/Условия
            </button>
            <button onClick={() => scrollToSection('services')} className="text-neutral-700 hover:text-[#FF5722] transition-colors">
              Услуги
            </button>
            <a 
              href="https://yandex.ru/maps/org/onegin/133767995237/reviews/?ll=30.283034%2C59.954948&z=15" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-neutral-700 hover:text-[#FF5722] transition-colors"
            >
              Отзывы
            </a>
          </nav>

          {/* Desktop Contact & Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex flex-col items-end">
              <a href="tel:+79213266660" className="text-[#FF5722] font-semibold hover:underline flex items-center gap-2">
                <Phone className="w-4 h-4" />
                +7 (921) 326-66-60
              </a>
              <a href="mailto:guide-to-spb@yandex.ru" className="text-xs text-neutral-600 hover:text-[#FF5722] flex items-center gap-1">
                <Mail className="w-3 h-3" />
                guide-to-spb@yandex.ru
              </a>
            </div>
            <button 
              onClick={() => setShowQR(true)} 
              className="p-2 rounded-lg hover:bg-neutral-100 transition-colors"
              aria-label="QR-код для связи"
            >
              <QrCode className="w-5 h-5 text-neutral-700" />
            </button>
            <Button onClick={onBookingClick} className="bg-[#FF5722] hover:bg-[#E64A19] text-white">
              Оставить заявку
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-neutral-100 transition-colors"
            aria-label="Меню"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-neutral-200">
            <nav className="flex flex-col gap-4">
              <button onClick={() => scrollToSection('boats')} className="text-left text-neutral-700 hover:text-[#FF5722] transition-colors">
                Катера
              </button>
              <button onClick={() => scrollToSection('routes')} className="text-left text-neutral-700 hover:text-[#FF5722] transition-colors">
                Маршруты
              </button>
              <button onClick={() => scrollToSection('prices')} className="text-left text-neutral-700 hover:text-[#FF5722] transition-colors">
                Стоимость/Условия
              </button>
              <button onClick={() => scrollToSection('services')} className="text-left text-neutral-700 hover:text-[#FF5722] transition-colors">
                Услуги
              </button>
              <a 
                href="https://yandex.ru/maps/org/onegin/133767995237/reviews/?ll=30.283034%2C59.954948&z=15" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-left text-neutral-700 hover:text-[#FF5722] transition-colors"
              >
                Отзывы
              </a>
              <div className="pt-4 border-t border-neutral-200">
                <a href="tel:+79213266660" className="text-[#FF5722] font-semibold hover:underline flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  +7 (921) 326-66-60
                </a>
                <a href="mailto:guide-to-spb@yandex.ru" className="text-sm text-neutral-600 hover:text-[#FF5722] flex items-center gap-2 mt-2">
                  <Mail className="w-3 h-3" />
                  guide-to-spb@yandex.ru
                </a>
                <button 
                  onClick={() => { setShowQR(true); setIsMenuOpen(false); }} 
                  className="text-sm text-neutral-600 hover:text-[#FF5722] flex items-center gap-2 mt-2"
                >
                  <QrCode className="w-4 h-4" />
                  QR-код для связи
                </button>
                <Button onClick={onBookingClick} className="w-full mt-4 bg-[#FF5722] hover:bg-[#E64A19] text-white">
                  Оставить заявку
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>

      {/* QR Code Dialog */}
      <Dialog open={showQR} onOpenChange={setShowQR}>
        <DialogContent className="sm:max-w-[425px]" aria-describedby="qr-code-description">
          <DialogHeader>
            <DialogTitle>QR-код для контактов</DialogTitle>
          </DialogHeader>
          <div id="qr-code-description" className="space-y-4">
            <p className="text-sm text-neutral-600 text-center">
              Отсканируйте QR-код, чтобы добавить контакт "Яхта Онегин" в телефонную книгу
            </p>
            <div className="flex justify-center">
              <QRCode
                value={vCardData}
                size={256}
                bgColor="#ffffff"
                fgColor="#000000"
                level="L"
                includeMargin={true}
              />
            </div>
            <p className="text-sm text-center font-semibold text-[#FF5722]">
              Кодовое слово на скидку: ПУШКИН
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </header>
  );
}
