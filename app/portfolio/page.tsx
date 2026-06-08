import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';

export default function PortfolioPage() {
  const cases = [
    {
      name: 'Papa Döner',
      desc: 'Сайт для доставки еды на PHP. Интеграция с локальной системой лояльности.',
      category: 'Доставка еды',
      stats: 'Google PageSpeed: 98/100',
    },
    {
      name: 'Тима Белорусских',
      desc: 'Официальный сайт исполнителя. Высокая отказоустойчивость при пиковых нагрузках.',
      category: 'Шоу-бизнес',
      stats: '50 000+ посещений в пике',
    },
    {
      name: 'Боровая',
      desc: 'Сайт автомобильной тематики на CMS. Интеграция каталога автомобилей.',
      category: 'Автомобили',
      stats: 'Быстрый поиск по каталогу',
    },
    {
      name: 'Отличные Люди',
      desc: 'Корпоративный ресурс с внедренным SEO-модулем Websource.',
      category: 'Услуги',
      stats: 'Рост SEO-трафика в 2.5 раза',
    },
    {
      name: 'Мобискар',
      desc: 'Каталог автостекол со сложной структурой фильтрации на MySQL.',
      category: 'Автозапчасти',
      stats: 'Мгновенная фильтрация',
    },
    {
      name: 'Woodman',
      desc: 'Сайт-каталог производителя мебели премиум класса.',
      category: 'Производство',
      stats: 'Адаптивный дизайн',
    }
  ];

  return (
    <div className="flex flex-col bg-white min-h-screen pt-12 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 font-display mb-6">
            Наши кейсы
          </h1>
          <p className="text-lg text-gray-600">
            Сильный пул клиентов, доверивших свой бизнес CMS Websource. Демонстрация высоких показателей скорости и надежности.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases.map((c) => (
            <div key={c.name} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300">
              <div className="aspect-[4/3] w-full bg-slate-100 flex items-center justify-center p-8 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-200/50 to-transparent"></div>
                <h3 className="text-3xl font-bold text-slate-800 z-10 font-display text-center">{c.name}</h3>
              </div>
              <div className="p-6">
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-semibold rounded-full mb-4">
                  {c.category}
                </span>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {c.desc}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <div className="text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                    {c.stats}
                  </div>
                  <button className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-sm font-medium transition-colors">
                    Кейс <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
