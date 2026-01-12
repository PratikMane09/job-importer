'use client';

export default function StatsCards({ stats }) {
  const cards = [
    {
      title: 'Total Imported',
      value: stats.total,
      icon: '📊',
      bgColor: 'bg-blue-500',
      textColor: 'text-blue-600',
    },
    {
      title: 'New Records',
      value: stats.new,
      icon: '✨',
      bgColor: 'bg-green-500',
      textColor: 'text-green-600',
    },
    {
      title: 'Updated',
      value: stats.updated,
      icon: '🔄',
      bgColor: 'bg-yellow-500',
      textColor: 'text-yellow-600',
    },
    {
      title: 'Failed',
      value: stats.failed,
      icon: '❌',
      bgColor: 'bg-red-500',
      textColor: 'text-red-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-3xl">{card.icon}</span>
            <div className={`${card.bgColor} w-12 h-12 rounded-full opacity-10`}></div>
          </div>
          <h3 className="text-gray-600 text-sm font-medium mb-1">
            {card.title}
          </h3>
          <p className={`text-3xl font-bold ${card.textColor}`}>
            {card.value.toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}
