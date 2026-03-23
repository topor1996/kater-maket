import { motion } from 'motion/react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

export function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedReview, setSelectedReview] = useState<typeof reviews[0] | null>(null);

  const reviews = [
    {
      name: 'Татьяна',
      date: '25 сентября 2023',
      rating: 5,
      text: 'Потрясающая экскурсия! Были у Андрея в прошлом году и в этом году с нашими гостями из-за границы. Все остались очень довольны. Андрей обладает материалом экскурсии и маршрут, поэтому нам было очень интересно. Превосходный вариант для компании друзей. Андрей, спасибо еще раз огромное и до новых встреч!)',
    },
    {
      name: 'Светлана',
      date: '17 апреля 2023',
      rating: 5,
      text: 'Самый удачный наш выбор для дамской компании. При том что про моих подруг на катере, что Андрей открыла нам не только Питер и исторические персонажи с другой стороны (очень интересные замки). Группа из направления которых слушать с удовольствием. Плюсы, но и превосходящее разнообразие знаний, которыми он делится с нами.',
    },
    {
      name: 'Лилия',
      date: '11 сентября 2023',
      rating: 5,
      text: 'Огромное спасибо экскурсоводу Андрею за конструкцию нашего Великого Града! Были на экскурсии единственной семьей, всем нам очень понравилось! Безупречно подана информация! Спасибо вам большое!',
    },
    {
      name: 'Дмитрий',
      date: '5 августа 2023',
      rating: 5,
      text: 'Прекрасная прогулка в компании профессионального гида. Узнали много нового о любимом городе. Катер удобный, атмосфера уютная. Рекомендую всем!',
    },
    {
      name: 'Екатерина',
      date: '20 июня 2023',
      rating: 5,
      text: 'Отметили на катере день рождения мужа. Все прошло идеально! Красивые виды, отличный сервис, внимательная команда. Гости в восторге!',
    },
  ];

  const isTextLong = (text: string) => text.length > 200;

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="reviews" className="py-20 bg-white scroll-mt-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Что о нас говорят</h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Отзывы наших довольных гостей
          </p>
        </motion.div>

        {/* Reviews Carousel */}
        <div className="max-w-5xl mx-auto relative">
          <div className="grid md:grid-cols-3 gap-6">
            {[0, 1, 2].map((offset) => {
              const index = (currentIndex + offset) % reviews.length;
              const review = reviews[index];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: offset === 1 ? 1 : 0.5, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className={`bg-neutral-50 rounded-2xl p-6 flex flex-col h-[380px] ${
                    offset === 1 ? 'md:scale-105 shadow-2xl' : 'hidden md:block shadow-lg'
                  }`}
                >
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#FF5722] text-[#FF5722]" />
                    ))}
                  </div>
                  <div className="mb-4 flex-1 overflow-hidden flex flex-col">
                    <p className="text-neutral-700 line-clamp-6">
                      {review.text}
                    </p>
                    {isTextLong(review.text) && (
                      <button
                        onClick={() => setSelectedReview(review)}
                        className="text-[#FF5722] hover:text-[#E64A19] text-sm font-medium mt-2 transition-colors flex-shrink-0"
                      >
                        Подробнее
                      </button>
                    )}
                  </div>
                  <div className="border-t border-neutral-200 pt-4 mt-auto flex-shrink-0">
                    <div className="font-semibold text-neutral-900">{review.name}</div>
                    <div className="text-sm text-neutral-500">{review.date}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevReview}
              className="w-12 h-12 rounded-full bg-white border-2 border-neutral-200 flex items-center justify-center hover:border-[#FF5722] hover:text-[#FF5722] transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-[#FF5722] w-8' : 'bg-neutral-300'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={nextReview}
              className="w-12 h-12 rounded-full bg-white border-2 border-neutral-200 flex items-center justify-center hover:border-[#FF5722] hover:text-[#FF5722] transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-[#FF5722] mb-2">500+</div>
            <div className="text-neutral-600">Довольных клиентов</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[#FF5722] mb-2">5.0</div>
            <div className="text-neutral-600">Средний рейтинг</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[#FF5722] mb-2">200+</div>
            <div className="text-neutral-600">Отзывов</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[#FF5722] mb-2">98%</div>
            <div className="text-neutral-600">Рекомендуют нас</div>
          </div>
        </motion.div>
      </div>

      {/* Dialog for Full Review */}
      <Dialog open={selectedReview !== null} onOpenChange={() => setSelectedReview(null)}>
        <DialogContent className="max-w-2xl" aria-describedby="review-text">
          <DialogHeader>
            <DialogTitle>Отзыв от {selectedReview?.name}</DialogTitle>
          </DialogHeader>
          <div id="review-text" className="mt-4">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(selectedReview?.rating || 0)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#FF5722] text-[#FF5722]" />
              ))}
            </div>
            <div className="text-neutral-700">
              {selectedReview?.text}
            </div>
            <div className="border-t border-neutral-200 pt-4 mt-auto flex-shrink-0">
              <div className="font-semibold text-neutral-900">{selectedReview?.name}</div>
              <div className="text-sm text-neutral-500">{selectedReview?.date}</div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}