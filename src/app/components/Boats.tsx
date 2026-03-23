import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Users, Anchor, Zap, Wind, Shield, Music, Wifi, Utensils, Coffee, Armchair, Droplets, MapPin } from 'lucide-react';

interface BoatsProps {
  onBookingClick: () => void;
}

export function Boats({ onBookingClick }: BoatsProps) {
  const [activeBoat, setActiveBoat] = useState<'onegin' | 'shtoss'>('onegin');

  const oneginImages = [
    'https://images.unsplash.com/photo-1600812703042-38e573598898?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB5YWNodCUyMGludGVyaW9yfGVufDF8fHx8MTc3MTc2NjAyNXww&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1604771868982-003c36db0814?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5YWNodCUyMGRlY2slMjBzdW5zZXQlMjB3YXRlcnxlbnwxfHx8fDE3NzE3NjYwMjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1742304938141-711ad73b289a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5YWNodCUyMHN0ZWVyaW5nJTIwd2hlZWx8ZW58MXx8fHwxNzcxNzY2MDI2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1633892224063-8ef7ff14508f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBib2F0JTIwc2VhdGluZ3xlbnwxfHx8fDE3NzE3NjYwMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1769433584905-8962e55fed74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5YWNodCUyMG5hdmlnYXRpb24lMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzcxNzY2MDI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1723543805457-57434963fed6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5YWNodCUyMGV4dGVyaW9yJTIwd2hpdGV8ZW58MXx8fHwxNzcxNzY2MDI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1598448154313-6e7789856d06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5YWNodCUyMGxvdW5nZSUyMGZ1cm5pdHVyZXxlbnwxfHx8fDE3NzE3NjYwMzB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    'https://images.unsplash.com/photo-1551028938-9e291daaee59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2F0JTIwaW50ZXJpb3IlMjBsaWdodHN8ZW58MXx8fHwxNzcxNzY2MDMxfDA&ixlib=rb-4.1.0&q=80&w=1080',
  ];

  const shtossImages = [
    'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=1080',
    'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=1080',
    'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1080',
    'https://images.unsplash.com/photo-1535024966711-94d1db7b7821?w=1080',
    'https://images.unsplash.com/photo-1514395462725-fb4566210144?w=1080',
    'https://images.unsplash.com/photo-1606316311032-69dc36b5f685?w=1080',
    'https://images.unsplash.com/photo-1621277224630-81d9af65e40e?w=1080',
    'https://images.unsplash.com/photo-1605281317010-fe5ffe798166?w=1080',
  ];

  const oneginFeatures = [
    { icon: <Users className="w-6 h-6" />, text: 'До 11 гостей' },
    { icon: <Anchor className="w-6 h-6" />, text: 'Длина 14.5 м' },
    { icon: <Zap className="w-6 h-6" />, text: 'Мощность 2×260 л.с.' },
    { icon: <Wind className="w-6 h-6" />, text: 'Скорость до 30 узлов' },
    { icon: <Shield className="w-6 h-6" />, text: 'Полная страховка' },
    { icon: <Music className="w-6 h-6" />, text: 'Аудиосистема' },
    { icon: <Wifi className="w-6 h-6" />, text: 'Wi-Fi на борту' },
    { icon: <Utensils className="w-6 h-6" />, text: 'Кухня/бар' },
    { icon: <Coffee className="w-6 h-6" />, text: 'Чай/кофе' },
    { icon: <Armchair className="w-6 h-6" />, text: 'Комфортный салон' },
    { icon: <Droplets className="w-6 h-6" />, text: 'Санузел' },
    { icon: <MapPin className="w-6 h-6" />, text: 'GPS навигация' },
  ];

  const shtossFeatures = [
    { icon: <Users className="w-6 h-6" />, text: 'До 5 гостей' },
    { icon: <Anchor className="w-6 h-6" />, text: 'Длина 6 м' },
    { icon: <Zap className="w-6 h-6" />, text: 'Мощность 150 л.с.' },
    { icon: <Wind className="w-6 h-6" />, text: 'Скорость до 35 узлов' },
    { icon: <Shield className="w-6 h-6" />, text: 'Полная страховка' },
    { icon: <Music className="w-6 h-6" />, text: 'Аудиосистема' },
    { icon: <Armchair className="w-6 h-6" />, text: 'Комфортные сиденья' },
    { icon: <MapPin className="w-6 h-6" />, text: 'GPS навигация' },
  ];

  return (
    <section id="boats" className="py-20 bg-white scroll-mt-20">
      <div className="container mx-auto px-4">
        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-neutral-100 rounded-full p-2 gap-2">
            <button
              onClick={() => setActiveBoat('onegin')}
              className={`px-8 py-4 rounded-full font-semibold text-lg transition-all ${
                activeBoat === 'onegin'
                  ? 'bg-[#FF5722] text-white shadow-lg scale-105'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Катер ОНЕГИН
            </button>
            <button
              onClick={() => setActiveBoat('shtoss')}
              className={`px-8 py-4 rounded-full font-semibold text-lg transition-all ${
                activeBoat === 'shtoss'
                  ? 'bg-[#FF5722] text-white shadow-lg scale-105'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Катер ШТОСС
            </button>
          </div>
        </div>

        {/* Content */}
        {activeBoat === 'onegin' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-2 gap-12 items-start"
          >
            {/* Left: Carousel */}
            <div>
              <Carousel className="w-full">
                <CarouselContent>
                  {oneginImages.map((image, index) => (
                    <CarouselItem key={index}>
                      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                        <img
                          src={image}
                          alt={`Катер ОНЕГИН фото ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-4" />
                <CarouselNext className="right-4" />
              </Carousel>
              <p className="text-center text-sm text-neutral-500 mt-4">
                Фото {oneginImages.length} шт. • Пролистайте для просмотра
              </p>
            </div>

            {/* Right: Content */}
            <div className="space-y-8">
              {/* Description */}
              <div>
                <h3 className="text-3xl font-serif mb-4 text-[#FF5722]">О катере ОНЕГИН</h3>
                <p className="text-neutral-700 leading-relaxed mb-4">
                  Современный премиум катер ОНЕГИН — это воплощение элегантности и комфорта на воде. 
                  Просторный салон с панорамными окнами, удобные диваны, профессиональная аудиосис��ема 
                  и все необходимые удобства создают атмосферу роскоши и уюта.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  Идеально подходит для романтических прогулок, семейных мероприятий, корпоративов 
                  и особых событий. Опытный капитан и команда обеспечат безопасность и комфорт на протяжении всей прогулки.
                </p>
              </div>

              {/* Features Grid */}
              <div>
                <Accordion type="single" collapsible defaultValue="features">
                  <AccordionItem value="features">
                    <AccordionTrigger className="text-2xl font-serif hover:text-[#FF5722]">
                      Характеристики
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="grid grid-cols-3 gap-4 pt-2">
                        {oneginFeatures.map((feature, index) => (
                          <div
                            key={index}
                            className="flex flex-col items-center text-center p-4 bg-neutral-50 rounded-xl hover:bg-[#FFF3E0] transition-colors group"
                          >
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#FF5722] mb-3 group-hover:scale-110 transition-transform shadow-md">
                              {feature.icon}
                            </div>
                            <span className="text-sm text-neutral-700 font-medium">{feature.text}</span>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

              {/* Pier Info */}
              <div className="bg-[#FFF3E0] border-l-4 border-[#FF5722] p-6 rounded-lg">
                <h4 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#FF5722]" />
                  Причал
                </h4>
                <a
                  href="https://yandex.ru/maps/org/royal_kater/207176786345/?from=tableau_yabro&ll=30.284194%2C59.955056&z=16.33"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF5722] hover:underline font-medium text-lg"
                >
                  Ждановская набережная 2а
                </a>
                <p className="text-sm text-neutral-600 mt-2">
                  Удобное расположение в центре города, легкая доступность на метро и автомобиле
                </p>
              </div>

              {/* Important Note */}
              <div className="bg-neutral-50 p-6 rounded-lg">
                <p className="text-sm text-neutral-700">
                  <strong>Важно:</strong> На борту запрещены красящие продукты (вино, соки, ягоды) 
                  и обувь на тонком каблуке во избежание повреждения палубы.
                </p>
              </div>

              {/* CTA Button */}
              <Button
                onClick={onBookingClick}
                className="w-full bg-[#FF5722] hover:bg-[#E64A19] text-white text-lg py-6"
              >
                Забронировать катер ОНЕГИН
              </Button>
            </div>
          </motion.div>
        )}

        {activeBoat === 'shtoss' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-2 gap-12 items-start"
          >
            {/* Left: Carousel */}
            <div>
              <Carousel className="w-full">
                <CarouselContent>
                  {shtossImages.map((image, index) => (
                    <CarouselItem key={index}>
                      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                        <img
                          src={image}
                          alt={`Катер ШТОСС фото ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-4" />
                <CarouselNext className="right-4" />
              </Carousel>
              <p className="text-center text-sm text-neutral-500 mt-4">
                Фото {shtossImages.length} шт. • Пролистайте для просмотра
              </p>
            </div>

            {/* Right: Content */}
            <div className="space-y-8">
              {/* Description */}
              <div>
                <h3 className="text-3xl font-serif mb-4 text-[#FF5722]">О катере ШТОСС</h3>
                <p className="text-neutral-700 leading-relaxed mb-4">
                  Катер ШТОСС — это компактный и маневренный вариант для небольших компаний до 5 человек. 
                  Мощный двигатель позволяет развивать высокую скорость и выходить далеко в акваторию 
                  Финского залива.
                </p>
                <p className="text-neutral-700 leading-relaxed">
                  Идеально подходит для романтических прогулок вдвоем, семейных выездов, фотосессий 
                  и динамичного отдыха на воде. Компактность катера не означает отсутствие комфорта — 
                  здесь есть все необходимое для приятного времяпрепровождения.
                </p>
              </div>

              {/* Features Grid */}
              <div>
                <Accordion type="single" collapsible defaultValue="features">
                  <AccordionItem value="features">
                    <AccordionTrigger className="text-2xl font-serif hover:text-[#FF5722]">
                      Характеристики
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="grid grid-cols-3 gap-4 pt-2">
                        {shtossFeatures.map((feature, index) => (
                          <div
                            key={index}
                            className="flex flex-col items-center text-center p-4 bg-neutral-50 rounded-xl hover:bg-[#FFF3E0] transition-colors group"
                          >
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#FF5722] mb-3 group-hover:scale-110 transition-transform shadow-md">
                              {feature.icon}
                            </div>
                            <span className="text-sm text-neutral-700 font-medium">{feature.text}</span>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

              {/* Pier Info */}
              <div className="bg-[#FFF3E0] border-l-4 border-[#FF5722] p-6 rounded-lg">
                <h4 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#FF5722]" />
                  Причал
                </h4>
                <a
                  href="https://yandex.ru/maps/org/royal_kater/207176786345/?from=tableau_yabro&ll=30.284194%2C59.955056&z=16.33"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF5722] hover:underline font-medium text-lg"
                >
                  Ждановская набережная 2а
                </a>
                <p className="text-sm text-neutral-600 mt-2">
                  Удобное расположение в центре города, легкая доступность на метро и автомобиле
                </p>
              </div>

              {/* Important Note */}
              <div className="bg-neutral-50 p-6 rounded-lg">
                <p className="text-sm text-neutral-700">
                  <strong>Важно:</strong> На борту запрещены красящие продукты (вино, соки, ягоды) 
                  и обувь на тонком каблуке во избежание повреждения палубы.
                </p>
              </div>

              {/* CTA Button */}
              <Button
                onClick={onBookingClick}
                className="w-full bg-[#FF5722] hover:bg-[#E64A19] text-white text-lg py-6"
              >
                Забронировать катер ШТОСС
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}