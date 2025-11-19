import React from 'react';

const Categories = () => {
  const items = [
    {
      title: 'Беседки',
      subs: [
        'Подкатегория 1',
        'Подкатегория 2',
        'Подкатегория 3',
        'Подкатегория 4',
        'Подкатегория 5',
        'Подкатегория 6',
      ],
      img: '',
    },
    {
      title: 'Бани',
      subs: ['Подкатегория 1', 'Подкатегория 2', '...'],
      img: '/img/bani.png',
    },
    {
      title: 'Перголы',
      subs: ['Подкатегория 1', 'Подкатегория 2', '...'],
      img: '/img/pergola.png',
    },
    {
      title: 'Бренды',
      subs: ['Подкатегория 1', 'Подкатегория 2', '...'],
      img: '/img/star.png',
    },
    {
      title: 'Детские площадки',
      subs: [
        'Подкатегория 1',
        'Подкатегория 2',
        'Подкатегория 3',
        'Подкатегория 4',
        'Подкатегория 5',
      ],
      img: '/img/playground.png',
    },
    {
      title: 'Дома',
      subs: [
        'Подкатегория 1',
        'Подкатегория 2',
        'Подкатегория 3',
        'Подкатегория 4',
      ],
      img: '/img/home.png',
    },
  ];

  return (
    <div className="w-full px-4 md:px-10 py-10">
      <h2 className="text-center text-xl md:text-2xl font-semibold mb-10">
        Или попробовать найти данный товар в следующих категориях
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, index) => (
          <div
            key={index}
            className="border border-green-600 rounded-xl p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition bg-[#FFF7D9]"
          >
            <div>
              <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
              <ul className="text-sm space-y-1">
                {item.subs.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="w-full mt-4 flex justify-center">
              <img
                src={item.img}
                alt={item.title}
                className="w-full object-contain max-h-40"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
