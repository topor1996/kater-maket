import { motion } from 'motion/react';
import { Button } from './ui/button';
import { MapPin, Clock } from 'lucide-react';

interface Route {
  id: string;
  title: string;
  duration: string;
  description: string;
  details: string;
  highlights: string[];
  mapImage: string;
}

interface RoutesProps {
  onBookingClick?: () => void;
}

export function Routes({ onBookingClick }: RoutesProps = {}) {
  const handleBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const routes: Route[] = [
    {
      id: 'route1',
      title: 'Маршрут 1',
      duration: '1 час',
      description: 'Откройте Центральную Неву с воды — от Благовещенского моста до легендарной «Авроры»!',
      details: 'Сделайте вашу водную прогулку особенной — закажите сопровождение профессионального гида за дополнительную плату.',
      highlights: [
        'Эрмитаж во всей красе',
        'Петропавловская крепость с золочёным шпилем',
        'Символичный Медный всадник',
        'Стрелку Васильевского острова',
        'Легендарный крейсер «Аврора»',
      ],
      mapImage: 'https://images.unsplash.com/photo-1769184614284-a1ebf0570825?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwbWFwJTIwbmF2aWdhdGlvbiUyMHJpdmVyfGVufDF8fHx8MTc3MTc2NTUwMXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 'route2',
      title: 'Маршрут 2',
      duration: '2 часа',
      description: 'По фасадной Фонтанке к камерной Мойке и таинственной Зимней канавке и выйти в просторы величественной Невы.',
      details: 'Пусть история оживёт: дополните водную прогулку рассказом профессионального гида!',
      highlights: [
        'Фонтанка: дворцы, мосты, Чижик-Пыжик',
        'Мойка: Юсуповский дворец, Мариинский дворец',
        'Зимняя канавка: Эрмитаж в отражении воды',
        'Нева: Стрелка, Петропавловка, панорамы центра',
      ],
      mapImage: 'https://lh3.googleusercontent.com/d/1v5pxvBaq3sxRxDSG8',
    },
    {
      id: 'route3',
      title: 'Маршрут 3',
      duration: '3 часа',
      description: 'Маршрут повторяет пути первых петербуржцев — по тихой глади Ждановки мимо островов к просторам Финского залива.',
      details: 'Создайте свой маршрут впечатлений: добавьте к прогулке рассказ профессионального гида!',
      highlights: [
        'Ждановка: особняки, мосты, Петровский остров',
        'Елагин остров: дворец и парки в отражении воды',
        'Финский залив: ощущение простора и свободы',
        'Крейсер «Аврора»: легендарный корабль у набережной',
      ],
      mapImage: 'https://images.unsplash.com/photo-1769184614284-a1ebf0570825?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwbWFwJTIwbmF2aWdhdGlvbiUyMHJpdmVyfGVufDF8fHx8MTc3MTc2NTUwMXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 'route4',
      title: 'Маршрут 4',
      duration: '4 часа',
      description: 'Маршрут гармонично соединяет величие прошлого и динамику настоящего, позволяя увидеть, как исторический Петербург перетекает в его современный облик.',
      details: 'Не просто плыть, а узнавать: закажите сопровождение гида и откройте скрытые истории Петербурга!',
      highlights: [
        'Имперский Петербург',
        '«Газпром Арена»',
        'Елагиноостровский дворец',
        'Лахта Центр — самое высокое здание Европы (462 м)',
        'Панорама залива',
        'Символ эпохи: крейсер «Аврора» на финальном отрезке пути',
      ],
      mapImage: 'https://lh3.googleusercontent.com/d/1mdFoakTiFMfFpxe7',
    },
  ];

  return (
    <section id="routes" className="py-20 bg-white scroll-mt-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Маршруты</h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Погрузитесь в сердце Санкт‑Петербурга с воды! От романтичной Мойки до просторов Большой Невы — маршруты по самым живописным участкам водной карты города
          </p>
        </motion.div>

        <div className="space-y-12">
          {routes.map((route, index) => (
            <motion.div
              key={route.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-neutral-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
            >
              <div className="grid lg:grid-cols-[400px_1fr] gap-0">
                {/* Left: Map Image */}
                <div className="relative h-[300px] lg:h-full">
                  <img
                    src={route.mapImage}
                    alt={`${route.title} карта`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-[#FF5722] text-white px-4 py-2 rounded-full font-semibold flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {route.duration}
                  </div>
                </div>

                {/* Right: Content */}
                <div className="p-6 lg:p-8 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-serif mb-3 text-[#FF5722]">{route.title}</h3>
                    <p className="text-base text-neutral-700 mb-3 leading-relaxed">
                      {route.description}
                    </p>
                    <p className="text-sm text-neutral-600 mb-4 italic">
                      {route.details}
                    </p>

                    {/* Highlights */}
                    <div className="mb-4">
                      <h4 className="font-semibold mb-2 text-neutral-800">Что увидите:</h4>
                      <ul className="space-y-1.5">
                        {route.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <MapPin className="w-4 h-4 text-[#FF5722] mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-neutral-700">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Button
                    onClick={onBookingClick || handleBooking}
                    className="w-full bg-[#FF5722] hover:bg-[#E64A19] text-white"
                  >
                    Оставить заявку
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}