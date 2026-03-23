import { useState, useCallback, useEffect } from 'react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Anchor, Users, Music, Camera, ChevronLeft, ChevronRight } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import { Button } from './ui/button';

interface Boat {
  id: string;
  name: string;
  description: string;
  fullDescription: string;
  images: string[];
  features: Array<{
    icon: React.ReactNode;
    title: string;
    description: string;
  }>;
}

const boats: Record<string, Boat> = {
  onegin: {
    id: 'onegin',
    name: 'Онегин',
    description: 'Катер премиум-класса в ретро-стиле специально для романтических прогулок по водным артериям Северной столицы',
    fullDescription: 'Наш катер выполнен в классическом стиле начала XX века. Деревянная отделка, панорамное остекление и мягкие диваны создают атмосферу уюта и роскоши. Это идеальное место для проведения торжеств, романтических свиданий, деловых встреч или семейного отдыха.',
    images: [
      'https://images.unsplash.com/photo-1764543603780-e12600da1cd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYm9hdCUyMGRlY2slMjBzdW5zZXR8ZW58MXx8fHwxNzcxMjU4NDk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1702968502564-c4ff4a854114?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwd29vZGVuJTIweWFjaHQlMjB3YXRlcnxlbnwxfHx8fDE3NzEyNTg0OTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1737061296028-2eb5cb0a62df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib2F0JTIwaW50ZXJpb3IlMjBsdXh1cnklMjBjYWJpbnxlbnwxfHx8fDE3NzEyNTg0OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    features: [
      {
        icon: <Anchor className="w-6 h-6" />,
        title: 'Премиум класс',
        description: 'Элегантный катер в ретро-стиле с комфортабельным салоном',
      },
      {
        icon: <Users className="w-6 h-6" />,
        title: 'До 12 гостей',
        description: 'Идеально для семейных праздников и корпоративов',
      },
      {
        icon: <Music className="w-6 h-6" />,
        title: 'Музыка',
        description: 'Профессиональная аудиосистема и живая музыка',
      },
      {
        icon: <Camera className="w-6 h-6" />,
        title: 'Фотосессии',
        description: 'Уникальные виды для незабываемых фотографий',
      },
    ],
  },
  tatyana: {
    id: 'tatyana',
    name: 'Татьяна',
    description: 'Современный катер с классическим дизайном и максимальным комфортом для особых мероприятий',
    fullDescription: 'Катер "Татьяна" сочетает современные технологии с классической элегантностью. Просторный салон с панорамными окнами, комфортные зоны отдыха и профессиональное оборудование создают идеальные условия для любого события - от романтического свидания до корпоративного мероприятия.',
    images: [
      'https://images.unsplash.com/photo-1570348712760-1c208e9569fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWludCUyMHBldGVyc2J1cmclMjBuZXZhJTIwcml2ZXJ8ZW58MXx8fHwxNzcxMjU4NDk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1692957135120-72a730f8de3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWludCUyMHBldGVyc2J1cmclMjBwYWxhY2UlMjBjYW5hbHxlbnwxfHx8fDE3NzEyNTg0OTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      'https://images.unsplash.com/photo-1764543603780-e12600da1cd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYm9hdCUyMGRlY2slMjBzdW5zZXR8ZW58MXx8fHwxNzcxMjU4NDk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    features: [
      {
        icon: <Anchor className="w-6 h-6" />,
        title: 'Современный дизайн',
        description: 'Стильный интерьер с элементами классики',
      },
      {
        icon: <Users className="w-6 h-6" />,
        title: 'До 12 гостей',
        description: 'Комфортные зоны для любых мероприятий',
      },
      {
        icon: <Music className="w-6 h-6" />,
        title: 'Аудиосистема',
        description: 'Премиальное звуковое оборудование',
      },
      {
        icon: <Camera className="w-6 h-6" />,
        title: 'Панорамный вид',
        description: 'Большие окна для лучших снимков',
      },
    ],
  },
};

interface BoatSectionProps {
  selectedBoatId: string;
}

export function BoatSection({ selectedBoatId }: BoatSectionProps) {
  const boat = boats[selectedBoatId] || boats.onegin;
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section id="boat" className="py-20 bg-white scroll-mt-20">
      <div className="container mx-auto px-4">
        <motion.div
          key={selectedBoatId}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-4">О катере «{boat.name}»</h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            {boat.description}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            key={`${selectedBoatId}-slider`}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-2xl shadow-2xl" ref={emblaRef}>
              <div className="flex">
                {boat.images.map((image, index) => (
                  <div key={index} className="flex-[0_0_100%] min-w-0">
                    <ImageWithFallback
                      src={image}
                      alt={`${boat.name} - фото ${index + 1}`}
                      className="w-full h-[500px] object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
            
            {/* Slider Controls */}
            <Button
              onClick={scrollPrev}
              variant="outline"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <Button
              onClick={scrollNext}
              variant="outline"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>

            {/* Pagination Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {boat.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollTo(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    index === selectedIndex
                      ? 'bg-[#FF5722] w-8'
                      : 'bg-white/70 hover:bg-white'
                  }`}
                  aria-label={`Перейти к слайду ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            key={`${selectedBoatId}-content`}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-serif mb-6">Элегантность и комфорт</h3>
            <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
              {boat.fullDescription}
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {boat.features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-[#FF5722]/10 rounded-full flex items-center justify-center text-[#FF5722]">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{feature.title}</h4>
                    <p className="text-sm text-neutral-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}