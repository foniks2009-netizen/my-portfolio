import Link from 'next/link';

export default function BlogPage() {
  const posts = [
    {
      date: 'Сентябрь 2024',
      title: 'Обновление 0.8.345: Интеграция нового визуального редактора',
      excerpt: 'Мы полностью переработали визуальный редактор в админ-панели CMS Websource. Теперь работа с контентом стала еще быстрее, а генерируемый HTML-код — чище, что положительно скажется на SEO.',
      tag: 'Обновление'
    },
    {
      date: 'Август 2024',
      title: 'Как мы написали быструю CMS на чистом PHP без лишнего мусора',
      excerpt: 'История создания Websource. Почему мы отказались от фреймворков вроде Laravel или Symfony в пользу нативного PHP кода для достижения максимальной производительности.',
      tag: 'Разработка'
    },
    {
      date: 'Июль 2024',
      title: 'Оптимизация работы с БД: опыт Websource',
      excerpt: 'Разбираем под капотом, как правильное проектирование таблиц MySQL и отказ от абстракций ORM позволяет нашим клиентским интернет-магазинам с фильтрами летать.',
      tag: 'Технологии'
    }
  ];

  return (
    <div className="flex flex-col bg-white min-h-screen pt-12 pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 w-full">
        
        <div className="mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 font-display mb-6">
            Новости и Блог
          </h1>
          <p className="text-lg text-gray-600">
            Анонсы обновлений, патчи безопасности и технические статьи о развитии системы.
          </p>
        </div>

        <div className="space-y-12 border-l-2 border-gray-100 pl-8 relative">
          {posts.map((post, i) => (
            <article key={i} className="relative">
              <span className="absolute -left-[41px] top-1 flex h-6 w-6 items-center justify-center rounded-full border-4 border-white bg-blue-500"></span>
              <div className="flex items-center gap-4 mb-3">
                <time className="text-sm font-semibold text-gray-500 uppercase tracking-widest">{post.date}</time>
                <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded">{post.tag}</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors cursor-pointer">
                {post.title}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {post.excerpt}
              </p>
              <Link href="#" className="font-semibold text-blue-600 hover:text-blue-800 transition-colors">
                Читать далее &rarr;
              </Link>
            </article>
          ))}
        </div>

      </div>
    </div>
  );
}
