import React from 'react';

export default function Card({ item }) {
  if (!item) return null; // item bo'lmasa render qilinmaydi

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden border">
      <img
        src={item?.img || 'fallback.png'}
        className="w-full aspect-square object-cover"
        alt={item?.title || 'item'}
      />
      <div className="p-3">
        <h3 className="text-sm font-semibold leading-tight h-10 overflow-hidden">
          {item?.title || 'No Title'}
        </h3>
        <div className="text-xs text-gray-500 mt-2 space-y-1">
          <p>Размер: {item?.size || '-'}</p>
          <p>Стена: {item?.wall || '-'}</p>
          <p>Площадь: {item?.area || '-'}</p>
        </div>
        <div className="mt-3 font-bold text-red-600">{item?.price || '-'}</div>
        <button className="mt-3 w-full bg-yellow-400 hover:bg-yellow-500 text-sm py-1.5 rounded">
          Купить
        </button>
      </div>
    </div>
  );
}
