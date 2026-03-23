import { useState } from 'react';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Calendar, Clock, Users, Send } from 'lucide-react';
import { toast } from 'sonner';

interface BookingFormProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  message: string;
}

export function BookingForm({ isOpen, onClose }: BookingFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Booking data:', data);
    toast.success('Заявка отправлена!', {
      description: 'Наш менеджер свяжется с вами в ближайшее время',
    });
    
    setIsSubmitting(false);
    reset();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" aria-describedby="booking-form-description">
        <DialogHeader>
          <DialogTitle className="text-3xl font-serif text-center">Оставить заявку</DialogTitle>
          <p id="booking-form-description" className="text-center text-neutral-600">
            Заполните форму ниже и наш менеджер с вами свяжется
          </p>
        </DialogHeader>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Logo Circle */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-neutral-100 flex items-center justify-center">
                <svg width="64" height="64" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 32C8 32 10 28 14 28C18 28 20 32 24 32C28 32 30 28 34 28C38 28 40 32 40 32V38C40 38 38 34 34 34C30 34 28 38 24 38C20 38 18 34 14 34C10 34 8 38 8 38V32Z" fill="#FF5722"/>
                  <path d="M24 12L28 28H20L24 12Z" fill="#FF5722"/>
                  <path d="M12 22L16 28L8 26L12 22Z" fill="#FF5722"/>
                  <path d="M36 22L32 28L40 26L36 22Z" fill="#FF5722"/>
                </svg>
              </div>
              <div className="absolute inset-0 rounded-full border-4 border-[#FF5722]/20 animate-pulse" style={{ animationDuration: '2s' }} />
              {/* Decorative text around circle */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <defs>
                    <path
                      id="circle"
                      d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
                    />
                  </defs>
                  <text className="text-[10px] fill-[#FF5722] font-serif">
                    <textPath href="#circle">
                      КАТЕР ОНЕГИН • САНКТ-ПЕТЕРБУРГ • 
                    </textPath>
                  </text>
                </svg>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
                Сколько человек будет на катере *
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
              <Label htmlFor="message">Дополнительные пожелания или услуги</Label>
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
                  Отправить заявку
                </>
              )}
            </Button>

            <p className="text-sm text-neutral-500 text-center">
              Нажимая на кнопку "Отправить", Вы соглашаетесь с{' '}
              <a href="#" className="text-[#FF5722] hover:underline">
                Политикой обработки персональных данных
              </a>
              ,{' '}
              <a href="#" className="text-[#FF5722] hover:underline">
                Договором Оферты
              </a>{' '}
              и{' '}
              <a href="#" className="text-[#FF5722] hover:underline">
                Условиями оплаты
              </a>
            </p>
          </form>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}