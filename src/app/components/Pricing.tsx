import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';

interface PricingProps {
  onBookingClick: () => void;
}

export function Pricing({ onBookingClick }: PricingProps) {
  const [activeTab, setActiveTab] = useState<'onegin' | 'shtoss' | 'conditions'>('onegin');

  return (
    <section id="prices" className="py-20 bg-white scroll-mt-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Стоимость/Условия</h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Прозрачность цен. Гибкость условий. Ваш комфорт.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-neutral-100 rounded-full p-2 gap-2">
            <button
              onClick={() => setActiveTab('onegin')}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                activeTab === 'onegin'
                  ? 'bg-[#FF5722] text-white shadow-lg'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Катер ОНЕГИН
            </button>
            <button
              onClick={() => setActiveTab('shtoss')}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                activeTab === 'shtoss'
                  ? 'bg-[#FF5722] text-white shadow-lg'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Катер ШТОСС
            </button>
            <button
              onClick={() => setActiveTab('conditions')}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                activeTab === 'conditions'
                  ? 'bg-[#FF5722] text-white shadow-lg'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Условия бронирования
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-5xl mx-auto">
          {/* Катер ОНЕГИН */}
          {activeTab === 'onegin' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-neutral-50 rounded-2xl p-8 md:p-12"
            >
              <h3 className="text-3xl font-serif mb-8 text-center">
                Прайс на катер <span className="text-[#FF5722]">ОНЕГИН</span>
              </h3>
              
              <div className="space-y-6 mb-8">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h4 className="text-xl font-semibold">1 час</h4>
                      <p className="text-neutral-600 text-sm">До 11 гостей</p>
                    </div>
                    <div className="text-3xl font-bold text-[#FF5722]">8 000 ₽</div>
                  </div>
                  <p className="text-neutral-700 text-sm">
                    Минимальное время аренды. Идеально для короткой романтической прогулки.
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h4 className="text-xl font-semibold">2 часа</h4>
                      <p className="text-neutral-600 text-sm">До 11 гостей</p>
                    </div>
                    <div className="text-3xl font-bold text-[#FF5722]">15 000 ₽</div>
                  </div>
                  <p className="text-neutral-700 text-sm">
                    Популярный выбор! Достаточно времени для насыщенного маршрута.
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h4 className="text-xl font-semibold">3 часа</h4>
                      <p className="text-neutral-600 text-sm">До 11 гостей</p>
                    </div>
                    <div className="text-3xl font-bold text-[#FF5722]">21 000 ₽</div>
                  </div>
                  <p className="text-neutral-700 text-sm">
                    Расширенная программа с выходом в Финский залив.
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h4 className="text-xl font-semibold">4 часа</h4>
                      <p className="text-neutral-600 text-sm">До 11 гостей</p>
                    </div>
                    <div className="text-3xl font-bold text-[#FF5722]">27 000 ₽</div>
                  </div>
                  <p className="text-neutral-700 text-sm">
                    VIP программа с полным обзором исторического и современного Петербурга.
                  </p>
                </div>
              </div>

              <div className="text-center">
                <Button
                  onClick={onBookingClick}
                  className="bg-[#FF5722] hover:bg-[#E64A19] text-white px-12 py-6 text-lg"
                >
                  Оставить заявку
                </Button>
              </div>
            </motion.div>
          )}

          {/* Катер ШТОСС */}
          {activeTab === 'shtoss' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-neutral-50 rounded-2xl p-8 md:p-12"
            >
              <h3 className="text-3xl font-serif mb-8 text-center">
                Прайс на катер <span className="text-[#FF5722]">ШТОСС</span>
              </h3>
              
              <div className="space-y-6 mb-8">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h4 className="text-xl font-semibold">1 час</h4>
                      <p className="text-neutral-600 text-sm">До 5 гостей</p>
                    </div>
                    <div className="text-3xl font-bold text-[#FF5722]">5 000 ₽</div>
                  </div>
                  <p className="text-neutral-700 text-sm">
                    Компактный катер для небольшой компании или семьи.
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h4 className="text-xl font-semibold">2 часа</h4>
                      <p className="text-neutral-600 text-sm">До 5 гостей</p>
                    </div>
                    <div className="text-3xl font-bold text-[#FF5722]">9 000 ₽</div>
                  </div>
                  <p className="text-neutral-700 text-sm">
                    Оптимальное время для водной прогулки и фотосессии.
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h4 className="text-xl font-semibold">3 часа</h4>
                      <p className="text-neutral-600 text-sm">До 5 гостей</p>
                    </div>
                    <div className="text-3xl font-bold text-[#FF5722]">12 000 ₽</div>
                  </div>
                  <p className="text-neutral-700 text-sm">
                    Выход в акваторию Невы и Финского залива с мощным мотором.
                  </p>
                </div>
              </div>

              <div className="text-center">
                <Button
                  onClick={onBookingClick}
                  className="bg-[#FF5722] hover:bg-[#E64A19] text-white px-12 py-6 text-lg"
                >
                  Оставить заявку
                </Button>
              </div>
            </motion.div>
          )}

          {/* Условия бронирования */}
          {activeTab === 'conditions' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-neutral-50 rounded-2xl p-8 md:p-12"
            >
              <h3 className="text-3xl font-serif mb-8 text-center">Условия бронирования</h3>
              
              <div className="space-y-6 max-w-3xl mx-auto">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h4 className="text-lg font-semibold mb-3 text-[#FF5722]">Скидки и бонусы</h4>
                  <ul className="space-y-2 text-neutral-700">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#FF5722] rounded-full mt-2 flex-shrink-0" />
                      <span>Постоянным клиентам — скидка 10%</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#FF5722] rounded-full mt-2 flex-shrink-0" />
                      <span>При бронировании от 4 часов — скидка 15%</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#FF5722] rounded-full mt-2 flex-shrink-0" />
                      <span>Кодовое слово "ПУШКИН" — дополнительная скидка 5% (действует в 2026 году)</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h4 className="text-lg font-semibold mb-3 text-[#FF5722]">Порядок оплаты</h4>
                  <ul className="space-y-2 text-neutral-700">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#FF5722] rounded-full mt-2 flex-shrink-0" />
                      <span>Предоплата 30% для подтверждения бронирования</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#FF5722] rounded-full mt-2 flex-shrink-0" />
                      <span>Остальная сумма оплачивается перед началом прогулки</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#FF5722] rounded-full mt-2 flex-shrink-0" />
                      <span>Принимаем наличные и банковские карты</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h4 className="text-lg font-semibold mb-3 text-[#FF5722]">Отмена и перенос</h4>
                  <ul className="space-y-2 text-neutral-700">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#FF5722] rounded-full mt-2 flex-shrink-0" />
                      <span>Бесплатная отмена за 48 часов до начала</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#FF5722] rounded-full mt-2 flex-shrink-0" />
                      <span>Перенос бронирования возможен за 24 часа</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#FF5722] rounded-full mt-2 flex-shrink-0" />
                      <span>При отмене менее чем за 24 часа предоплата не возвращается</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h4 className="text-lg font-semibold mb-3 text-[#FF5722]">Важная информация</h4>
                  <ul className="space-y-2 text-neutral-700">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#FF5722] rounded-full mt-2 flex-shrink-0" />
                      <span>Минимальное время аренды — 1 час</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#FF5722] rounded-full mt-2 flex-shrink-0" />
                      <span>Рекомендуем бронировать за 24 часа до мероприятия</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#FF5722] rounded-full mt-2 flex-shrink-0" />
                      <span>Цены указаны без учета дополнительных услуг (гид, кейтеринг, музыка)</span>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
