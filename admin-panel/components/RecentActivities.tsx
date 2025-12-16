'use client';

export default function RecentActivities() {
  const activities = [
    { 
      id: 1, 
      person: 'Alex Johnson', 
      action: 'updated product information', 
      time: '2 hours ago',
      type: 'product',
      avatarColor: 'bg-indigo-500',
      badgeClass: 'bg-indigo-100 text-indigo-800'
    },
    { 
      id: 2, 
      person: 'Maria Garcia', 
      action: 'added new flavor', 
      time: '4 hours ago',
      type: 'product',
      avatarColor: 'bg-pink-500',
      badgeClass: 'bg-indigo-100 text-indigo-800'
    },
    { 
      id: 3, 
      person: 'David Smith', 
      action: 'responded to customer message', 
      time: '6 hours ago',
      type: 'message',
      avatarColor: 'bg-blue-500',
      badgeClass: 'bg-blue-100 text-blue-800'
    },
    { 
      id: 4, 
      person: 'Sarah Williams', 
      action: 'modified hero section', 
      time: '1 day ago',
      type: 'content',
      avatarColor: 'bg-green-500',
      badgeClass: 'bg-green-100 text-green-800'
    },
    { 
      id: 5, 
      person: 'James Wilson', 
      action: 'processed order #1234', 
      time: '1 day ago',
      type: 'order',
      avatarColor: 'bg-amber-500',
      badgeClass: 'bg-amber-100 text-amber-800'
    },
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'product':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
          </svg>
        );
      case 'message':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        );
      case 'content':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        );
      case 'order':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        );
      default:
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
    }
  };

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Activities</h3>
          <button className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
            View all
          </button>
        </div>
      </div>
      <div className="divide-y divide-gray-200">
        <ul className="divide-y divide-gray-200">
          {activities.map((activity) => (
            <li key={activity.id} className="py-4 px-4 hover:bg-gray-50 transition-colors">
              <div className="flex space-x-3">
                <div className="flex-shrink-0">
                  <div className={`${activity.avatarColor} h-10 w-10 rounded-full flex items-center justify-center`}>
                    <span className="text-white text-sm font-medium">
                      {activity.person.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center">
                    <p className="text-sm text-gray-800">
                      <span className="font-medium text-gray-900">{activity.person}</span>{' '}
                      {activity.action}
                    </p>
                    <div className="ml-2 flex-shrink-0 flex">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${activity.badgeClass}`}>
                        {getTypeIcon(activity.type)}
                        <span className="ml-1 capitalize">{activity.type}</span>
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}