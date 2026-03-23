import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Utensils, Camera, Music } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
}

export function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const services: Service[] = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Экскурсии',
      description: 'Профессиональные гиды расскажут увлекательные истории о достопримечательностях Санкт-Петербурга',
      fullDescription: 'Наши опытные экскурсоводы с многолетним стажем проведут для вас увлекательную водную экскурсию. Вы узнаете исторические факты, легенды и малоизвестные истории о каждом мосте, дворце и набережной. Экскурсия проводится на русском и английском языках.',
      image: 'https://images.unsplash.com/photo-1731303070503-cba658c417c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3VyJTIwZ3VpZGUlMjBleGN1cnNpb24lMjBjaXR5fGVufDF8fHx8MTc3MTc2NTU1MXww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: <Utensils className="w-8 h-8" />,
      title: 'Кейтеринг',
      description: 'Изысканные блюда и напитки от лучших ресторанов города для вашего мероприятия',
      fullDescription: 'Мы сотрудничаем с лучшими ресторанами Санкт-Петербурга для организации кейтеринга на борту. Предлагаем разнообразное меню: от легких закусок и канапе до полноценных банкетов. Учитываем все пожелания и предпочтения гостей, включая вегетарианское меню.',
      image: 'https://images.unsplash.com/photo-1751651054945-882d49cbdbfc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXRlcmluZyUyMGZvb2QlMjBlbGVnYW50JTIwdGFibGV8ZW58MXx8fHwxNzcxNzY1NTUzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: 'Фотосессия',
      description: 'Профессиональная фотосъемка на фоне живописных панорам Петербурга',
      fullDescription: 'Запечатлейте незабываемые моменты с профессиональным фотографом! Водная прогулка — идеальное место для романтической, свадебной или семейной фотосессии. Уникальные ракурсы на фоне дворцов и мостов создадут неповторимые кадры. Все фотографии обрабатываются и передаются в электронном виде.',
      image: 'https://images.unsplash.com/photo-1742821855272-981ae713ebd5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwaG90b2dyYXBoZXIlMjB3ZWRkaW5nJTIwcGhvdG9zaG9vdHxlbnwxfHx8fDE3NzE3NjU1NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: <Music className="w-8 h-8" />,
      title: 'Живая музыка',
      description: 'Профессиональные музыканты создадут особую атмосферу вашего мероприятия',
      fullDescription: 'Живая музыка на борту катера — это особая магия! Мы предлагаем услуги профессиональных музыкантов разных жанров: классика, джаз, романсы, современная музыка. Саксофонист, скрипач, вокалисты или целый ансамбль — выбор за вами. Создадим незабываемую атмосферу для вашего праздника!',
      image: 'https://images.unsplash.com/photo-1561264819-1ccc1c6e0ae9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXZlJTIwbXVzaWMlMjBiYW5kJTIwcGVyZm9ybWFuY2V8ZW58MXx8fHwxNzcxNjY2NjQ5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <section id="services" className="py-20 bg-neutral-50 scroll-mt-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Услуги</h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Дополнительные услуги для создания комфортного и запоминающегося мероприятия на воде
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer h-full"
              onClick={() => setSelectedService(service)}
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                {/* Image */}
                <div className="relative h-56 overflow-hidden flex-shrink-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white mb-3">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <p className="text-neutral-600 mb-4 flex-grow">{service.description}</p>
                  <button className="text-[#FF5722] font-semibold hover:underline text-left">
                    Подробнее →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#FFF3E0] border-l-4 border-[#FF5722] p-6 rounded-lg"
        >
          <p className="text-lg text-neutral-800 text-center italic">
            Индивидуальный подход: создавайте впечатления по своему вкусу
          </p>
        </motion.div>
      </div>

      {/* Service Details Dialog */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="max-w-2xl" aria-describedby="service-description">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-2xl">
              <div className="w-10 h-10 bg-[#FF5722]/10 rounded-full flex items-center justify-center text-[#FF5722]">
                {selectedService?.icon}
              </div>
              {selectedService?.title}
            </DialogTitle>
          </DialogHeader>
          <div id="service-description">
            {selectedService && (
              <div className="space-y-4">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-64 object-cover rounded-lg"
                />
                <p className="text-neutral-700 leading-relaxed">
                  {selectedService.fullDescription}
                </p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}