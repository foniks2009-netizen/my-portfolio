import { FileText, Cpu, Database, Webhook } from 'lucide-react';
import Link from 'next/link';

export default function DocsPage() {
  const sections = [
    {
      id: "server-requirements",
      title: "Требования к серверу",
      icon: <Cpu className="text-blue-500" />,
      content: `CMS Websource разработана с фокусом на минимальное потребление ресурсов. Никаких тяжелых зависимостей.
      • PHP 7.0 или выше. Рекомендуется PHP 8+ для максимальной производительности.
      • MySQL 5.0 или выше.
      • Веб-сервер Apache с включенным модулем mod_rewrite для работы ЧПУ (SEO-ссылок).`
    },
    {
      id: "database",
      title: "Архитектура базы данных",
      icon: <Database className="text-blue-500" />,
      content: `Мы отказались от избыточных ORM в пользу прямых оптимизированных PDO-запросов. Это позволяет выдерживать огромные нагрузки на бюджетных серверах. Все таблицы индексируются автоматически при установке.`
    },
    {
      id: "api",
      title: "Работа с API",
      icon: <Webhook className="text-blue-500" />,
      content: `Система предоставляет легковесный JSON REST API для интеграции с 1С, CRM-системами и мобильными приложениями. Авторизация происходит по статичному токену, генерируемому в админ-панели.`
    },
    {
      id: "seo-module",
      title: "Интеграция сео-модуля",
      icon: <FileText className="text-blue-500" />,
      content: `Встроенный SEO-инструментарий позволяет управлять мета-тегами на уровне роутера.
      Для подключения модуля в вашем шаблоне достаточно вызвать глобальный объект $seo и передать нужные параметры для Title, Description, и Canonical.`
    }
  ];

  return (
    <div className="flex flex-col bg-white min-h-screen pt-12 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        
        <div className="flex flex-col md:flex-row gap-12">
          
          {/* Sidebar */}
          <aside className="w-full md:w-64 shrink-0">
            <div className="sticky top-24">
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Навигация</h3>
              <ul className="space-y-3">
                {sections.map(s => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-sm font-medium text-gray-600 hover:text-blue-600">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Content */}
          <div className="flex-1 max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 font-display mb-8">
              Техническая документация
            </h1>
            <p className="text-lg text-gray-600 mb-12">
              Подробное руководство по развертыванию, архитектуре и возможностям коммерческой CMS Websource. Разработчики выбирают платформу глазами и кодом.
            </p>

            <div className="space-y-16">
              {sections.map(s => (
                <section key={s.id} id={s.id} className="scroll-mt-24">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-50 rounded-lg">{s.icon}</div>
                    <h2 className="text-2xl font-bold text-gray-900">{s.title}</h2>
                  </div>
                  <div className="prose prose-slate max-w-none text-gray-600 leading-relaxed whitespace-pre-line">
                    {s.content}
                  </div>
                </section>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
