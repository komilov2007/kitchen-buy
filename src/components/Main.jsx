import React from 'react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen w-full bg-white text-gray-800 overflow-x-hidden">
      {/* TOP INFO BAR */}
      <div className="w-full bg-[#3b210f] text-white text-sm py-2 px-4 flex flex-wrap justify-between gap-2">
        <div className="flex gap-4">
          <span>Ваш город: Константинополь</span>
          <span>Наш офис: Москва, ул. Новокосинская д.7</span>
        </div>
        <div className="flex gap-4">
          <p>Статьи</p>
          <p>Оплата</p>
          <p>Гарантия</p>
          <p>Дилерам</p>
          <p>Вакансии</p>
        </div>
      </div>

      {/* HEADER */}
      <header className="w-full border-b bg-white px-4 py-3 flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="items-center gap-3">
          <div className="flex gap-1 mb-1">
            <div className="w-8 h-8 bg-[#FF7A1B] rounded"></div>
            <div className="w-8 h-8 bg-[#2B150D] rounded"></div>
            <div className="w-8 h-8 bg-[#FFD634] rounded"></div>
          </div>
          <span className="font-semibold">Логотип вашего магазина</span>
        </div>

        <div className="flex gap-4 text-sm">
          <span>Лучшие цены</span>
          <span>Бесплатная доставка</span>
          <span>Гарантия 3 года</span>
        </div>

        {/* SEARCH */}
        <div className="flex items-center w-full md:w-auto flex-shrink-0">
          <input
            type="text"
            className="px-3 py-1 border border-[#FFD634] rounded w-full md:w-64"
            placeholder="Поиск по каталогу..."
          />
          <button className="bg-yellow-400 px-4 py-1 rounded ml-[-5px] flex-shrink-0">
            Найти
          </button>
        </div>

        {/* CONTACT */}
        <div className="text-right text-sm">
          <p>Ежедневно с 9:00 до 21:00</p>
          <p>8 (800) 800-00-00</p>
          <p>8 (495) 700-00-00</p>
        </div>

        <button className="bg-orange-400 text-white px-3 py-1 rounded text-sm flex-shrink-0">
          Заказать звонок
        </button>
      </header>

      {/* NAVIGATION */}
      <nav className="w-full flex gap-6 text-sm overflow-x-auto md:overflow-x-visible px-4 py-3 whitespace-nowrap">
        <span className="font-semibold bg-yellow-400 p-2 rounded">
          Каталог товаров
        </span>
        <span>О компании</span>
        <span>Отзывы</span>
        <span>Наши работы</span>
        <span>Доставка</span>
        <span>Контакты</span>
      </nav>

      {/* MAIN CONTENT */}
      <div className="container mx-auto max-w-[1280px] px-4 w-full py-10">
        <h1 className="text-3xl font-bold mb-4">Страница не найдена</h1>
        <p className="mb-6 text-gray-600">
          Страница не найдена, пожалуйста
          <a href="#" className="text-[#FF7A1B]">
            перейдите на главную
          </a>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* LEFT SIDE */}
          <div>
            <h2 className="font-semibold mb-3">Почему так бывает?</h2>
            <ul className="list-disc ml-5 text-gray-700 mb-6 space-y-1">
              <li>изменился адрес...</li>
              <li>при наборе адреса страницы была допущена ошибка</li>
              <li>указаны неверные или сокращённые ссылки</li>
            </ul>

            <h2 className="font-semibold mb-3">Рекомендуем:</h2>
            <ul className="list-disc ml-5 text-gray-700 space-y-1 mb-6">
              <li>перейти на главную страницу</li>
              <li>
                выбрать одну из категорий:{' '}
                <span className="text-[#FF7A1B]">
                  Беседки, Бани, Дома, Площадки, Перголы, Бренды
                </span>
              </li>
              <li>позвонить нам по номеру 8 (800) 800-00-00</li>
            </ul>

            <h2 className="font-semibold mb-2">
              Можете так-же воспользоваться нашим поиском
            </h2>

            <div className="flex items-center gap-2 max-w-sm">
              <input
                type="text"
                placeholder="Поиск по каталогу..."
                className="border px-3 py-2 rounded w-full"
              />
              <button className="bg-yellow-400 px-4 py-2 rounded flex-shrink-0">
                Найти
              </button>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="border rounded-xl p-6 shadow-sm bg-white">
            <h2 className="font-semibold text-lg mb-4">
              Форма обратной связи:
            </h2>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Ваше имя *"
                className="border w-full px-3 py-2 rounded"
              />
              <input
                type="email"
                placeholder="Ваш почтовый ящик *"
                className="border w-full px-3 py-2 rounded"
              />
              <input
                type="text"
                placeholder="Ваш номер телефона"
                className="border w-full px-3 py-2 rounded"
              />
              <textarea
                placeholder="Текст сообщения..."
                className="border w-full px-3 py-2 rounded h-28"
              ></textarea>

              <div className="flex items-center gap-2 text-sm">
                <input type="checkbox" />
                <span>
                  Согласен с условиями{' '}
                  <a className="text-orange-500">соглашения</a>
                </span>
              </div>

              <button className="bg-orange-400 text-white w-full py-2 rounded">
                Отправить
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
