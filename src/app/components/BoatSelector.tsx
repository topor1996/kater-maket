import { useState } from 'react';
import { motion } from 'motion/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface Boat {
  id: string;
  name: string;
  capacity: number;
  description: string;
  features: string[];
}

const boats: Boat[] = [
  {
    id: 'onegin',
    name: 'Онегин',
    capacity: 12,
    description: 'Элегантный катер премиум-класса в ретро-стиле начала XX века',
    features: [
      'Панорамное остекление',
      'Деревянная отделка',
      'Мягкие диваны',
      'Аудиосистема премиум-класса',
      'Климат-контроль',
      'Открытая палуба',
    ],
  },
  {
    id: 'tatyana',
    name: 'Татьяна',
    capacity: 12,
    description: 'Современный катер с классическим дизайном и максимальным комфортом',
    features: [
      'Панорамные окна',
      'Современный интерьер',
      'Комфортные зоны отдыха',
      'Профессиональная аудиосистема',
      'Кондиционер',
      'Просторная палуба',
    ],
  },
];

interface BoatSelectorProps {
  onBoatChange?: (boatId: string) => void;
}

export function BoatSelector({ onBoatChange }: BoatSelectorProps) {
  const [selectedBoat, setSelectedBoat] = useState(boats[0].id);

  const handleBoatChange = (value: string) => {
    setSelectedBoat(value);
    onBoatChange?.(value);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-neutral-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Наши катера</h2>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Выберите катер для вашей незабываемой прогулки
          </p>
        </motion.div>

        <Tabs value={selectedBoat} onValueChange={handleBoatChange} className="max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 mb-12 h-auto p-2 bg-neutral-100">
            {boats.map((boat) => (
              <TabsTrigger
                key={boat.id}
                value={boat.id}
                className="text-lg py-4 data-[state=active]:bg-[#FF5722] data-[state=active]:text-white font-serif"
              >
                {boat.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {boats.map((boat) => (
            <TabsContent key={boat.id} value={boat.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
              >
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-3xl font-serif mb-4">Катер «{boat.name}»</h3>
                    <p className="text-lg text-neutral-600 mb-6">{boat.description}</p>
                    <div className="flex items-center gap-4 mb-8 p-4 bg-[#FF5722]/10 rounded-xl">
                      <svg
                        className="w-12 h-12 text-[#FF5722]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                      <div>
                        <div className="text-sm text-neutral-500">Вместимость</div>
                        <div className="text-2xl font-bold text-[#FF5722]">
                          До {boat.capacity} человек
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-4">Особенности:</h4>
                    <ul className="space-y-3">
                      {boat.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <svg
                            className="w-6 h-6 text-[#FF5722] flex-shrink-0 mt-0.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span className="text-neutral-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
