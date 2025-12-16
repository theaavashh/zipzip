'use client';

export default function DashboardStats({ stats }: { stats: any }) {
  const statItems = [
    { name: 'Total Visitors', value: stats.totalVisitors, change: '+12%', changeType: 'positive' },
    { name: 'Contact Messages', value: stats.contactMessages, change: '+3%', changeType: 'positive' },
    { name: 'Newsletter Subscribers', value: stats.newsletterSubscribers, change: '+15%', changeType: 'positive' },
    { name: 'Products Sold', value: stats.productsSold, change: '-2%', changeType: 'negative' },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {statItems.map((item) => (
        <div key={item.name} className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-indigo-500 rounded-md p-3">
                <div className="h-6 w-6 text-white"></div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">{item.name}</dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">{item.value}</div>
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${item.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                      {item.change}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}