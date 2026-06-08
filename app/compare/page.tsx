import { CheckCircle2, XCircle } from 'lucide-react';
import Link from 'next/link';

export default function ComparePage() {
  const comparison = [
    {
      feature: 'Скорость работы (Отклик сервера)',
      websource: 'Менее 50мс. Чистый PHP без лишних библиотек.',
      competitors: 'От 300мс до 2с. Множество плагинов и тяжелый код.',
      w_win: true
    },
    {
      feature: 'Безопасность',
      websource: 'Закрытый исходный код. Нет массовых уязвимостей.',
      competitors: 'Открытый код приводит к постоянным взломам, если не обновлять плагины.',
      w_win: true
    },
    {
      feature: 'Оптимизация под SEO',
      websource: 'Встроенный SEO-модуль "из коробки" (Canonical, Noindex, микроразметка).',
      competitors: 'Требуется установка сторонних (часто платных) плагинов, которые тормозят сайт.',
      w_win: true
    },
    {
      feature: 'Нагрузка на базу данных',
      websource: 'Легкие PDO-запросы, мгновенная фильтрация каталогов.',
      competitors: 'Медленная генерация сложных ORM-запросов (например, метаполя WP).',
      w_win: true
    },
    {
      feature: 'Количество бесплатных шаблонов',
      websource: 'Ограничено/Отсутствует. Мы строим кастомный дизайн для бизнеса.',
      competitors: 'Тысячи бесплатных шаблонов (часто с вирусами и мусорным кодом).',
      w_win: false
    }
  ];

  return (
    <div className="flex flex-col bg-slate-50 min-h-screen pt-12 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 font-display mb-6">
            Websource vs WordPress & Конструкторы
          </h1>
          <p className="text-lg text-gray-600">
            Почему коммерческий движок на чистом PHP быстрее и надежнее популярных бесплатных решений.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-16">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="p-6 border-b border-gray-200 bg-slate-50 font-semibold text-gray-900 w-1/3">Критерий</th>
                  <th className="p-6 border-b border-gray-200 bg-blue-50 font-bold text-blue-900 w-1/3 text-lg leading-none">CMS Websource</th>
                  <th className="p-6 border-b border-gray-200 bg-slate-100 font-semibold text-gray-600 w-1/3 leading-none">Бесплатные CMS / Конструкторы</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {comparison.map((item, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-6 text-sm font-medium text-gray-900 align-top">{item.feature}</td>
                    <td className="p-6 text-sm text-gray-700 bg-blue-50/30 align-top">
                      <div className="flex items-start gap-2">
                        {item.w_win ? <CheckCircle2 className="text-emerald-500 shrink-0 mt-0.5" size={18} /> : <span className="w-4"></span>}
                        {item.websource}
                      </div>
                    </td>
                    <td className="p-6 text-sm text-gray-500 align-top">
                      <div className="flex items-start gap-2">
                        {!item.w_win ? <CheckCircle2 className="text-emerald-500 shrink-0 mt-0.5" size={18} /> : <XCircle className="text-red-400 shrink-0 mt-0.5" size={18} />}
                        {item.competitors}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-blue-600 rounded-2xl p-8 md:p-12 text-center shadow-xl">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 font-display">
            Готовы к молниеносной скорости?
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Перенесем ваш медленный сайт с WordPress или конструктора на Websource. Сохраним все URL-адреса для SEO-позиций.
          </p>
          <Link 
            href="/pricing"
            className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-base font-bold text-blue-600 hover:bg-slate-50 transition"
          >
            Изучить тарифы
          </Link>
        </div>

      </div>
    </div>
  );
}
