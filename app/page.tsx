import Link from 'next/link';
import { Database, Zap, Search, ShieldCheck, ArrowRight, Server, FileCode2 } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: <Zap className="text-blue-500" size={24} />,
      title: 'Чистый PHP 7.0+',
      description: 'Никаких тяжелых фреймворков и сторонних библиотек. Идеальная скорость загрузки кода (90+ в Google PageSpeed).'
    },
    {
      icon: <Database className="text-blue-500" size={24} />,
      title: 'Оптимизация MySQL',
      description: 'Специальные архитектурные решения позволяют системе выдерживать высокие нагрузки при сложной работе с базой данных (MySQL 5.0+)'
    },
    {
      icon: <Search className="text-blue-500" size={24} />,
      title: 'Встроенный SEO-модуль',
      description: 'Готовые инструменты для Title, Description, Keywords, Canonical, Noindex. Websource любят поисковики.'
    },
    {
      icon: <ShieldCheck className="text-blue-500" size={24} />,
      title: 'Абсолютная безопасность',
      description: 'Без открытого исходного кода в публичном доступе, ваша система защищена от массовых уязвимостей, присущих бесплатным CMS.'
    }
  ];

  return (
    <div className="flex flex-col bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-32 border-b border-gray-100">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50/50 via-white to-white"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-medium">
            <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
            Обновление 0.8.345 (с визуальным редактором) уже доступно
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6 font-display max-w-4xl mx-auto leading-tight">
            Коммерческий движок на чистом PHP для <span className="text-blue-600">серьезного бизнеса</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Легковесная, недорогая и феноменально быстрая система управления контентом без лишнего мусора. Идеально под SEO-продвижение в Яндекс и Google.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/pricing" 
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-8 py-4 text-base font-semibold text-white hover:bg-blue-700 transition shadow-lg shadow-blue-600/20"
            >
              Выбрать тариф (от 18 у.е.)
              <ArrowRight size={20} />
            </Link>
            <Link 
              href="/portfolio" 
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white border border-gray-200 px-8 py-4 text-base font-semibold text-gray-900 hover:bg-gray-50 transition"
            >
              Посмотреть кейсы
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 font-display mb-4">
              Только код. Ничего лишнего.
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Разработано специально для высоких нагрузок и нестандартных проектов, когда конструкторы не справляются.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
                <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Developer CTA section */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-3xl overflow-hidden relative border border-slate-800">
            <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
              <Server size={300} />
            </div>
            <div className="relative z-10 p-10 md:p-16 grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6 font-display">
                  Документация для разработчиков
                </h2>
                <p className="text-slate-400 mb-8 leading-relaxed">
                  Websource поддерживает Apache mod_rewrite. Подробное руководство по развертыванию, архитектуре базы данных, сео-модулю и API для вашей команды.
                </p>
                <Link 
                  href="/docs" 
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition"
                >
                  <FileCode2 size={18} />
                  Читать техническую документацию
                </Link>
              </div>
              <div className="bg-slate-950 rounded-xl p-6 border border-slate-800 shadow-2xl font-mono text-sm text-slate-300">
                <div className="flex gap-2 mb-4">
                  <div className="h-3 w-3 rounded-full bg-red-500"></div>
                  <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                  <div className="h-3 w-3 rounded-full bg-green-500"></div>
                </div>
                <p className="text-blue-400">{'// Требования к серверу'}</p>
                <p>php_version: <span className="text-emerald-400">&quot;7.0+&quot;</span>,</p>
                <p>mysql_version: <span className="text-emerald-400">&quot;5.0+&quot;</span>,</p>
                <p>apache_modules: [<span className="text-emerald-400">&quot;mod_rewrite&quot;</span>],</p>
                <p className="text-blue-400 mt-4">{'// Подключаем сео-модуль'}</p>
                <p>{'$seo = new SEO_Module();'}</p>
                <p>{'$seo->setCanonical(true);'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
