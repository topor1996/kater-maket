import { useState } from 'react';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Calendar, Clock, Users, Send, Phone, Mail } from 'lucide-react';
import { toast } from 'sonner';
import { PolicyDialog } from './PolicyDialog';
import { OfferDialog } from './OfferDialog';
import { PaymentDialog } from './PaymentDialog';

interface FormData {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  message: string;
}

export function BookingSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPolicy, setShowPolicy] = useState(false);
  const [showOffer, setShowOffer] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Booking data:', data);
    
    // TODO: Send to Telegram and MaxButtons here
    // const message = `
    // 🆕 НОВАЯ ЗАЯВКА
    // 
    // Имя: ${data.name}
    // Телефон: ${data.phone}
    // Дата: ${data.date}
    // Время: ${data.time}
    // Гостей: ${data.guests}
    // Пожелания: ${data.message || 'Нет'}
    // `;
    
    toast.success('Заявка отправлена!', {
      description: 'Наш менеджер свяжется с вами в ближайшее время',
    });
    
    setIsSubmitting(false);
    reset();
  };

  return (
    <section id="booking" className="py-20 bg-gradient-to-b from-neutral-50 to-white scroll-mt-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Оставить заявку</h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Заполните форму, и наш менеджер свяжется с вами в ближайшее время
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-serif mb-6">Свяжитесь с нами</h3>
                <div className="space-y-4">
                  <a
                    href="tel:+79213266660"
                    className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow border border-neutral-200"
                  >
                    <div className="w-12 h-12 bg-[#FF5722]/10 rounded-full flex items-center justify-center text-[#FF5722]">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm text-neutral-500">Телефон</div>
                      <div className="font-semibold text-lg">+7 (921) 326-66-60</div>
                    </div>
                  </a>
                  <a
                    href="mailto:guide-to-spb@yandex.ru"
                    className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow border border-neutral-200"
                  >
                    <div className="w-12 h-12 bg-[#FF5722]/10 rounded-full flex items-center justify-center text-[#FF5722]">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm text-neutral-500">Email</div>
                      <div className="font-semibold">guide-to-spb@yandex.ru</div>
                    </div>
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-md border border-neutral-200">
                <h4 className="text-xl font-semibold mb-4">Почему выбирают нас?</h4>
                <ul className="space-y-3">
                  {[
                    'Гостеприимство',
                    'Индивидуальный подход',
                    'Система бонусов и скидок',
                    'Гибкий выбор маршрутов',
                    'Профессионализм',
                    'Безопасность',
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-[#FF5722] rounded-full" />
                      <span className="text-neutral-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Booking Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl p-8 shadow-xl border border-neutral-200">
                <div className="space-y-6">
                  {/* Name */}
                  <div>
                    <Label htmlFor="name">Ваше имя *</Label>
                    <Input
                      id="name"
                      {...register('name', { required: 'Укажите ваше имя' })}
                      placeholder="Иван Иванов"
                      className={errors.name ? 'border-red-500' : ''}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <Label htmlFor="phone">Ваш контактный телефон *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      {...register('phone', {
                        required: 'Укажите номер телефона',
                        pattern: {
                          value: /^[\d\s+()-]+$/,
                          message: 'Неверный формат телефона',
                        },
                      })}
                      placeholder="+7 (000) 000-00-00"
                      className={errors.phone ? 'border-red-500' : ''}
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                    )}
                  </div>

                  {/* Date and Time */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="date" className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#FF5722]" />
                        Желаемая дата *
                      </Label>
                      <Input
                        id="date"
                        type="date"
                        {...register('date', { required: 'Выберите дату' })}
                        min={new Date().toISOString().split('T')[0]}
                        className={errors.date ? 'border-red-500' : ''}
                      />
                      {errors.date && (
                        <p className="text-red-500 text-sm mt-1">{errors.date.message}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="time" className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#FF5722]" />
                        Время начала *
                      </Label>
                      <Input
                        id="time"
                        type="time"
                        {...register('time', { required: 'Укажите время' })}
                        className={errors.time ? 'border-red-500' : ''}
                      />
                      {errors.time && (
                        <p className="text-red-500 text-sm mt-1">{errors.time.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Number of guests */}
                  <div>
                    <Label htmlFor="guests" className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#FF5722]" />
                      Количество гостей *
                    </Label>
                    <Input
                      id="guests"
                      type="number"
                      min="1"
                      max="12"
                      {...register('guests', {
                        required: 'Укажите количество гостей',
                        min: { value: 1, message: 'Минимум 1 человек' },
                        max: { value: 12, message: 'Максимум 12 человек' },
                      })}
                      placeholder="От 1 до 12 человек"
                      className={errors.guests ? 'border-red-500' : ''}
                    />
                    {errors.guests && (
                      <p className="text-red-500 text-sm mt-1">{errors.guests.message}</p>
                    )}
                  </div>

                  {/* Additional message */}
                  <div>
                    <Label htmlFor="message">Дополнительные пожелания</Label>
                    <Textarea
                      id="message"
                      {...register('message')}
                      placeholder="Например: нужен кейтеринг, живая музыка, фотограф..."
                      rows={4}
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#FF5722] hover:bg-[#E64A19] text-white text-lg py-6"
                  >
                    {isSubmitting ? (
                      'Отправка...'
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Отправить
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-neutral-500 text-center leading-relaxed">
                    Нажимая на кнопку 'Отправить' Вы соглашаетесь с{' '}
                    <button type="button" className="text-[#FF5722] hover:underline" onClick={(e) => { e.preventDefault(); setShowPolicy(true); }}>
                      Политикой обработки персональных данных
                    </button>
                    ,{' '}
                    <button type="button" className="text-[#FF5722] hover:underline" onClick={(e) => { e.preventDefault(); setShowOffer(true); }}>
                      Договором Оферты
                    </button>
                    {' '}и{' '}
                    <button type="button" className="text-[#FF5722] hover:underline" onClick={(e) => { e.preventDefault(); setShowPayment(true); }}>
                      Условиями оплаты
                    </button>
                  </p>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      <PolicyDialog open={showPolicy} onOpenChange={setShowPolicy} />
      <OfferDialog open={showOffer} onOpenChange={setShowOffer} />
      <PaymentDialog open={showPayment} onOpenChange={setShowPayment} />
    </section>
  );
}