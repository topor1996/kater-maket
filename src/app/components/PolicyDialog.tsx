import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';

interface PolicyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PolicyDialog({ open, onOpenChange }: PolicyDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh]" aria-describedby="policy-description">
        <DialogHeader>
          <DialogTitle>Политика обработки персональных данных</DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-[60vh] pr-4">
          <div id="policy-description" className="space-y-4 text-sm text-neutral-700">
            <p className="font-semibold">
              ИП Исаков АА (далее — «Оператор») обязуется защищать персональные данные пользователей в соответствии с законодательством РФ.
            </p>

            <div>
              <h3 className="font-semibold text-base mb-2">1. Общие положения</h3>
              <p>
                Настоящая Политика обработки персональных данных разработана в соответствии с Федеральным законом от 27.07.2006. №152-ФЗ «О персональных данных».
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-base mb-2">2. Какие данные мы собираем</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>ФИО</li>
                <li>Контактный телефон</li>
                <li>Адрес электронной почты</li>
                <li>Дополнительная информация, предоставленная добровольно</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-base mb-2">3. Цели обработки персональных данных</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Обработка заявок на бронирование</li>
                <li>Связь с клиентами для подтверждения бронирования</li>
                <li>Информирование о специальных предложениях и акциях</li>
                <li>Улучшение качества обслуживания</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-base mb-2">4. Защита персональных данных</h3>
              <p>
                Оператор принимает необходимые организационные и технические меры для защиты персональных данных от неправомерного доступа, уничтожения, изменения, блокирования, копирования, распространения, а также от иных неправомерных действий.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-base mb-2">5. Передача персональных данных третьим лицам</h3>
              <p>
                Персональные данные пользователей не передаются третьим лицам, за исключением случаев, предусмотренных законодательством РФ.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-base mb-2">6. Права субъекта персональных данных</h3>
              <p>Субъект персональных данных имеет право:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Получать информацию, касающуюся обработки его персональных данных</li>
                <li>Требовать уточнения, блокирования или уничтожения персональных данных</li>
                <li>Отозвать согласие на обработку персональных данных</li>
                <li>Обжаловать действия Оператора в уполномоченный орган по защите прав субъектов персональных данных или в судебном порядке</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-base mb-2">7. Контактная информация</h3>
              <p>
                По вопросам обработки персональных данных вы можете обратиться:
                <br />
                Email: guide-to-spb@yandex.ru
                <br />
                Телефон: +7 (921) 326-66-60
              </p>
            </div>

            <div className="pt-4 border-t">
              <p className="text-xs text-neutral-500">
                ИП Исаков АА
                <br />
                ИНН 781409558283
                <br />
                ОГРНИП 315784700173291
                <br />
                Санкт-Петербург, 2023
              </p>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
