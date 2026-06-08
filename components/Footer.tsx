import Link from 'next/link';
import { Code2, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800" itemScope itemType="https://schema.org/Organization">
      <meta itemProp="name" content="Websource CMS" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500 text-white">
                <Code2 size={20} />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Websource
              </span>
            </Link>
            <p className="text-sm leading-6 text-slate-400">
              Легковесная, быстрая система управления контентом на чистом PHP, 
              оптимизированная под высокие нагрузки и идеальное SEO.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Продукт
            </h3>
            <ul className="space-y-3">
              <li><Link href="/pricing" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">Тарифы и цены</Link></li>
              <li><Link href="/compare" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">Сравнение с конкурентами</Link></li>
              <li><Link href="/portfolio" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">Наши кейсы</Link></li>
              <li><Link href="/docs" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">Документация для разработчиков</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Ресурблика Беларусь
            </h3>
            <ul className="space-y-3" itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-slate-500 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-400" itemProp="addressLocality">г. Минск, Республика Беларусь</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-slate-500 shrink-0" />
                <a href="tel:+375290000000" className="text-sm text-slate-400 hover:text-blue-400 transition-colors" itemProp="telephone">
                  +375 (29) 000-00-00
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-slate-500 shrink-0" />
                <a href="mailto:hello@cmswebsource.com" className="text-sm text-slate-400 hover:text-blue-400 transition-colors" itemProp="email">
                  hello@cmswebsource.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">
              Партнеры
            </h3>
            <p className="text-sm text-slate-400 mb-4">
              Разработка сайтов «под ключ» осуществляется эксклюзивно веб-агентством Chrome.
            </p>
            <a 
              href="#" 
              className="inline-flex items-center justify-center rounded-md bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 transition-colors"
            >
              Заказать сайт под ключ
            </a>
          </div>

        </div>
        
        <div className="mt-12 border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} CMS Websource. Все права защищены. Оплата в BYN по курсу НБРБ.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-xs text-slate-500 hover:text-slate-300">Политика конфиденциальности</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
