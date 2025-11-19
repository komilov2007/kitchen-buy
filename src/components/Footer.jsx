import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#1b1b1b] text-gray-300 pt-10 pb-6 w-full">
      <div className="max-w-7xl mx-auto px-4">
        {/* TOP GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* LOGO + ADDRESS */}
          <div>
            <div className="flex gap-2 mb-4">
              <div className="w-6 h-6 bg-orange-400 rounded" />
              <div className="w-6 h-6 bg-yellow-300 rounded" />
              <div className="w-6 h-6 bg-white rounded" />
            </div>
            <p className="text-sm leading-relaxed">
              Наш адрес:
              <br />
              Москва, ул. Новокосимская д.7
            </p>
          </div>

          {/* ДЛЯ ПОКУПАТЕЛЕЙ */}
          <div>
            <h3 className="text-white font-semibold mb-3">Для покупателей:</h3>
            <ul className="space-y-2 text-sm">
              <li>Доставка</li>
              <li>Гарантия</li>
              <li>Политики конфиденциальности</li>
              <li>Отзывы</li>
              <li>Наши работы</li>
            </ul>
          </div>

          {/* О КОМПАНИИ */}
          <div>
            <h3 className="text-white font-semibold mb-3">О компании:</h3>
            <ul className="space-y-2 text-sm">
              <li>О нас</li>
              <li>Доставка и оплата</li>
              <li>Наши работы</li>
              <li>Контакты</li>
              <li>Гарантии</li>
            </ul>
          </div>

          {/* КАТЕГОРИИ */}
          <div>
            <h3 className="text-white font-semibold mb-3">Категории:</h3>
            <ul className="space-y-2 text-sm">
              <li>Беседки</li>
              <li>Бани</li>
              <li>Площадки</li>
              <li>Дома</li>
              <li>Перголы</li>
              <li>Бренды</li>
            </ul>
          </div>
        </div>

        {/* CONTACTS SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10 border-t border-gray-700 pt-8">
          <div>
            <p className="text-orange-400 text-xl font-semibold">
              8 (800) 800-00-00
            </p>
            <p className="text-sm mt-1">Для регионов (Звонок бесплатный)</p>
            <p className="mt-3 text-sm">Email: youremail@mailbox.ru</p>
            <div className="flex gap-4 mt-3 text-lg">
              <span>📷</span>
              <span>💬</span>
            </div>
          </div>

          <div>
            <p className="text-orange-400 text-xl font-semibold">
              8 (495) 700-00-00
            </p>
            <p className="text-sm mt-1">Для Москвы и Московской области</p>
            <p className="text-sm mt-3">Сообщить об ошибке на сайте</p>
          </div>

          <div className="text-sm">
            <p>ООО "Фаза Групп"</p>
            <p>ИНН: 7753140879</p>
            <p>ОГРН: 1187746275461</p>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>Публичная оферта © 2013–2024</p>
          <div className="flex gap-4 items-center mt-4 md:mt-0 opacity-70">
            <span>VISA</span>
            <span>Mastercard</span>
            <span>МИР</span>
            <span className="px-2 py-1 border border-gray-600 rounded">
              Яндекс 👍
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
