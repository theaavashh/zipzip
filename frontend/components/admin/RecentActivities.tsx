'use client';

export default function RecentActivities() {
  const activities = [
    { id: 1, person: 'Alex Johnson', action: 'updated product information', time: '2 hours ago' },
    { id: 2, person: 'Maria Garcia', action: 'added new flavor', time: '4 hours ago' },
    { id: 3, person: 'David Smith', action: 'responded to customer message', time: '6 hours ago' },
    { id: 4, person: 'Sarah Williams', action: 'modified hero section', time: '1 day ago' },
  ];

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Activities</h3>
      </div>
      <div className="divide-y divide-gray-200">
        <ul className="divide-y divide-gray-200">
          {activities.map((activity) => (
            <li key={activity.id} className="py-4">
              <div className="flex space-x-3">
                <div className="flex-shrink-0">
                  <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center">
                    <span className="text-white text-xs font-medium">
                      {activity.person.charAt(0)}
                    </span>
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="font-medium text-gray-900">{activity.person}</span>{' '}
                    {activity.action}
                  </p>
                  <p className="text-sm text-gray-500">{activity.time}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}