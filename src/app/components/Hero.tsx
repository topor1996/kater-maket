import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroProps {
  onBookingClick: () => void;
}

export function Hero({ onBookingClick }: HeroProps) {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1649872646705-c1c41b1d5f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBib2F0JTIwY3J1aXNlJTIweWFjaHQlMjB3YXRlciUyMHN1bnNldHxlbnwxfHx8fDE3NzE3NjUxMTN8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Катер ОНЕГИН"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-serif mb-6">
            Плыви стильно, чувствуй свободно
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto font-light">
            Прогулки по рекам и каналам Санкт-Петербурга
          </p>
        </motion.div>
      </div>

      {/* Social Media Icons - Right Side */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-10 hidden md:flex flex-col gap-4"
      >
        {/* WhatsApp Макс */}
        <a 
          href="https://wa.me/79213266660" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm hover:bg-[#25D366] border border-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
          aria-label="WhatsApp"
        >
          <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
        </a>
        
        {/* Telegram */}
        <a 
          href="https://t.me/+79213266660" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm hover:bg-[#0088cc] border border-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
          aria-label="Telegram"
        >
          <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
          </svg>
        </a>
        
        {/* Viber */}
        <a 
          href="viber://chat?number=%2B79213266660" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm hover:bg-[#7360f2] border border-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
          aria-label="Viber"
        >
          <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.4 0C9.473.028 5.333.344 3.02 2.467 1.302 4.187.696 6.7.633 9.817.57 12.933.488 18.617 6.55 20.23h.01l-.006 2.194c-.01.42.263.736.65.76.318.017.59-.15.76-.347l2.39-3.138c4.785.41 8.483-.598 8.928-.765 1.147-.422 7.678-1.407 8.718-11.228C28.04 2.937 24.77-.292 17.9.04c-1.267.063-2.85.232-4.5.39zm.443 1.824c.72-.054 1.448-.107 2.166-.138 6.558-.296 8.938 2.858 8.045 11.467-.89 8.6-6.355 9.537-7.327 9.897-.357.132-3.627 1.02-7.76.806-.16-.01-.316.07-.427.215l-1.7 2.232.004-1.72c0-.397-.33-.72-.73-.72-5.456-1.417-5.098-6.53-5.037-9.2.06-2.67.61-4.82 2.03-6.24 2.05-1.93 5.84-2.108 7.53-2.16.425-.014.83-.02 1.206-.035zm-.21 2.443l-.52.05c-2.134.222-3.226 1.12-3.546 2.927-.19 1.103-.088 2.51.32 4.276.41 1.766 1.12 3.35 2.12 4.77.998 1.42 2.29 2.67 3.87 3.77 1.582 1.102 3.08 1.758 4.502 1.97 1.42.21 2.668.15 3.733-.19.61-.194 1.12-.47 1.53-.85.41-.38.73-.87.96-1.48.23-.61.27-1.29.14-2.04l-.13-.72c-.09-.42-.48-.68-.91-.59l-1.93.425c-.45.1-.77.51-.75.97l.03.69c.01.17-.02.3-.08.42-.07.11-.15.2-.26.27-.23.13-.59.2-1.09.17-.5-.02-1.11-.17-1.81-.49-.7-.32-1.48-.82-2.32-1.51-.84-.7-1.56-1.47-2.14-2.33-.58-.86-.97-1.73-1.17-2.6-.2-.88-.2-1.65-.04-2.32.17-.67.51-1.13.97-1.4.12-.06.24-.1.37-.1.13-.02.26.01.4.07.24.12.41.35.49.65l.38 1.48c.12.45-.12.92-.56 1.09l-.6.23c-.39.15-.59.55-.49.95.22.88.68 1.86 1.38 2.95.7 1.09 1.43 1.92 2.21 2.5.36.26.85.17 1.12-.2l.45-.6c.27-.35.77-.45 1.16-.25l1.73.87c.4.2.59.67.44 1.09l-.15.42c-.26.73-.6 1.27-1.04 1.63-.44.36-1 .57-1.67.65-.67.08-1.42.04-2.25-.13-1.66-.33-3.48-1.21-5.44-2.64-1.96-1.43-3.58-3.08-4.87-4.95C3.95 11.83 3.14 9.8 2.82 7.78c-.16-.97-.2-1.88-.11-2.73.09-.84.32-1.6.7-2.26.37-.67.87-1.23 1.5-1.68.62-.45 1.35-.75 2.18-.9l.48-.06zm1.87 1.7l-.54.1c-.39.07-.64.45-.56.85.08.4.47.66.86.58l.52-.1c1.5-.28 2.74.16 3.73 1.32.98 1.16 1.42 2.68 1.32 4.56l-.02.52c-.03.4.28.75.68.78.4.03.76-.28.78-.68l.03-.53c.13-2.2-.4-4.07-1.6-5.53-1.2-1.45-2.82-2.1-4.86-1.75l-.54.1zm.38 1.95l-.53.1c-.4.08-.65.46-.57.86.08.4.47.65.87.57l.52-.1c.73-.14 1.32.07 1.77.63.44.56.66 1.36.64 2.39l-.01.53c-.02.4.3.74.7.76.4.02.75-.3.77-.7l.01-.53c.03-1.27-.25-2.36-.86-3.22-.62-.86-1.52-1.35-2.7-1.46l-.53-.1zm.43 2.05l-.54.1c-.4.08-.65.46-.57.86.08.4.47.65.87.57l.53-.1c.35-.07.6.02.77.26.16.25.24.64.22 1.17l-.01.53c-.01.4.3.74.7.76.4.02.75-.3.77-.7l.01-.53c.03-.73-.1-1.36-.4-1.84-.3-.49-.77-.78-1.43-.92l-.53-.1z"/>
          </svg>
        </a>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-white rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}