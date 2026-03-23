import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { Logo } from './Logo';
import QRCode from 'react-qr-code';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { PolicyDialog } from './PolicyDialog';
import { OfferDialog } from './OfferDialog';
import { PaymentDialog } from './PaymentDialog';

export function Footer() {
  const [showQR, setShowQR] = useState(false);
  const [showPolicy, setShowPolicy] = useState(false);
  const [showOffer, setShowOffer] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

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

  return (
    <footer className="bg-[#F5E6D3] text-neutral-800 py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Logo />
              <div className="font-serif text-xl">Катер ОНЕГИН</div>
            </div>
            <p className="text-neutral-600 text-sm mb-4">
              Плыви стильно, чувствуй свободно.
              <br />
              Прогулки по рекам и каналам Санкт-Петербурга
            </p>
            <div className="flex items-start gap-2 text-sm">
              <MapPin className="w-4 h-4 text-[#FF5722] mt-1 flex-shrink-0" />
              <a
                href="https://yandex.ru/maps/org/royal_kater/207176786345/?from=tableau_yabro&ll=30.284194%2C59.955056&z=16.33"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-600 hover:text-[#FF5722] transition-colors"
              >
                Причал Ждановская набережная 2а
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold mb-4 text-[#FF5722]">Навигация</h3>
            <ul className="space-y-3">
              <li>
                <button onClick={() => scrollToSection('boats')} className="text-neutral-600 hover:text-[#FF5722] transition-colors">
                  Катера
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('routes')} className="text-neutral-600 hover:text-[#FF5722] transition-colors">
                  Маршруты
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('prices')} className="text-neutral-600 hover:text-[#FF5722] transition-colors">
                  Стоимость/Условия
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="text-neutral-600 hover:text-[#FF5722] transition-colors">
                  Услуги
                </button>
              </li>
              <li>
                <a 
                  href="https://yandex.ru/maps/org/onegin/133767995237/reviews/?ll=30.283034%2C59.954948&z=15" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-neutral-600 hover:text-[#FF5722] transition-colors"
                >
                  Отзывы
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-[#FF5722]">Контакты</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+79213266660" className="flex items-center gap-2 text-neutral-600 hover:text-[#FF5722] transition-colors">
                  <Phone className="w-4 h-4" />
                  +7 (921) 326-66-60
                </a>
              </li>
              <li>
                <a href="mailto:guide-to-spb@yandex.ru" className="flex items-center gap-2 text-neutral-600 hover:text-[#FF5722] transition-colors">
                  <Mail className="w-4 h-4" />
                  guide-to-spb@yandex.ru
                </a>
              </li>
              <li>
                <button onClick={() => setShowQR(true)} className="flex items-center gap-2 text-neutral-600 hover:text-[#FF5722] transition-colors">
                  <MessageCircle className="w-4 h-4" />
                  QR-код для связи
                </button>
              </li>
            </ul>
            
            {/* Social Media Links */}
            <div className="mt-6">
              <h4 className="font-semibold mb-3 text-[#FF5722]">Мессенджеры</h4>
              <div className="flex gap-3">
                <a 
                  href="https://wa.me/79213266660" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-neutral-700 hover:bg-[#25D366] flex items-center justify-center transition-colors"
                  aria-label="WhatsApp"
                >
                  <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </a>
                <a 
                  href="https://t.me/+79213266660" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-neutral-700 hover:bg-[#0088cc] flex items-center justify-center transition-colors"
                  aria-label="Telegram"
                >
                  <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                  </svg>
                </a>
                <a 
                  href="https://vk.com/oneginboat" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-neutral-700 hover:bg-[#FF5722] flex items-center justify-center transition-colors"
                  aria-label="VK"
                >
                  <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14c5.6 0 6.93-1.33 6.93-6.93V8.93C22 3.33 20.67 2 15.07 2zm3.45 14.88c-.34.96-1.74 2.04-2.96 2.27-.65.13-1.5.2-2.45.2-2.48 0-4.51-.55-5.28-2.48-.14-.36-.21-.79-.21-1.31 0-1.25.43-2.65 2.11-2.65.89 0 1.43.3 1.81.65.3.28.5.62.66.96.21-.87.8-1.61 1.97-1.61 1.42 0 2.25 1.17 2.39 2.1.08.51.03.99-.13 1.41l-.02.04c.45-.17.88-.49 1.16-1.07.13-.26.34-.65.34-1.11 0-1.29-.85-2.35-2.5-2.35-.19 0-.38.02-.57.05v-1.8c.19-.03.38-.04.57-.04 2.57 0 4.3 1.7 4.3 4.15 0 .81-.23 1.55-.6 2.15-.3.49-.7.89-1.14 1.2z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4 text-[#FF5722]">Информация</h3>
            <ul className="space-y-3 text-sm text-neutral-600">
              <li>
                <button onClick={() => setShowOffer(true)} className="hover:text-[#FF5722] transition-colors">
                  Договор оферты
                </button>
              </li>
              <li>
                <button onClick={() => setShowPayment(true)} className="hover:text-[#FF5722] transition-colors">
                  Порядок проведения оплаты
                </button>
              </li>
              <li>
                <button onClick={() => setShowPolicy(true)} className="hover:text-[#FF5722] transition-colors">
                  Политика обработки персональных данных
                </button>
              </li>
              <li>
                <a href="#" className="hover:text-[#FF5722] transition-colors">
                  Условия оплаты
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-300 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-600">
            <div>
              <p>ИП Исаков АА ИНН 781409558283</p>
              <p>ОГРНИП 315784700173291</p>
            </div>
            <div className="text-center md:text-right">
              <p>© {new Date().getFullYear()} Катер ОНЕГИН. Все права защищены.</p>
              <p className="text-xs mt-1">Санкт-Петербург 2023</p>
            </div>
          </div>
        </div>
      </div>

      {/* QR Code Dialog */}
      <Dialog open={showQR} onOpenChange={setShowQR}>
        <DialogContent className="sm:max-w-[425px]" aria-describedby="qr-description">
          <DialogHeader>
            <DialogTitle>Сохранить контакт</DialogTitle>
          </DialogHeader>
          <div id="qr-description" className="space-y-4">
            <p className="text-sm text-neutral-600 text-center">
              Отсканируйте QR-код для добавления контакта в телефонную книгу
            </p>
            <div className="flex justify-center p-4 bg-white rounded-lg">
              <QRCode value={vCardData} size={256} />
            </div>
            <div className="bg-[#FFF3E0] border border-[#FF5722] rounded-lg p-4">
              <p className="text-sm text-center">
                <span className="font-semibold text-[#FF5722]">Кодовое слово на скидку 2026:</span>
                <br />
                <span className="text-lg font-bold">ПУШКИН</span>
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Policy Dialog */}
      <PolicyDialog open={showPolicy} onOpenChange={setShowPolicy} />

      {/* Offer Dialog */}
      <OfferDialog open={showOffer} onOpenChange={setShowOffer} />

      {/* Payment Dialog */}
      <PaymentDialog open={showPayment} onOpenChange={setShowPayment} />
    </footer>
  );
}