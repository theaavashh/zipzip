'use client';

import ClientLayout from '../client-layout';
import { useState, useEffect } from 'react';

export default function MessagesManager() {
  const [messages, setMessages] = useState<any[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<any>(null);

  useEffect(() => {
    // In a real app, this would fetch from an API
    setMessages([
      {
        id: 1,
        name: 'John Smith',
        email: 'john@example.com',
        subject: 'Product Inquiry',
        message: 'I would like to know more about your pickle varieties. Are they available nationwide?',
        date: '2023-06-15',
        status: 'unread',
      },
      {
        id: 2,
        name: 'Sarah Johnson',
        email: 'sarahj@gmail.com',
        subject: 'Wholesale Order',
        message: 'My restaurant is interested in placing a wholesale order. Please send pricing information.',
        date: '2023-06-10',
        status: 'read',
      },
      {
        id: 3,
        name: 'Michael Brown',
        email: 'mikeb@email.com',
        subject: 'Feedback',
        message: 'Love your products! The spicy dill pickles are amazing. Keep up the great work!',
        date: '2023-06-05',
        status: 'read',
      },
    ]);
  }, []);

  const handleSelectMessage = (message: any) => {
    setSelectedMessage(message);
    // Mark as read when opened
    setMessages(messages.map(m => 
      m.id === message.id ? {...m, status: 'read'} : m
    ));
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this message?')) {
      setMessages(messages.filter(message => message.id !== id));
      if (selectedMessage && selectedMessage.id === id) {
        setSelectedMessage(null);
      }
    }
  };

  const unreadCount = messages.filter(m => m.status === 'unread').length;

  return (
    <ClientLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customer Messages</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage messages from customers. Unread messages: {unreadCount}
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          <div className={`${selectedMessage ? 'hidden md:block' : ''} md:w-1/3 bg-white shadow rounded-lg`}>
            <div className="px-4 py-5 sm:p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Messages</h2>
              <div className="space-y-4">
                {messages.map((message) => (
                  <div 
                    key={message.id}
                    onClick={() => handleSelectMessage(message)}
                    className={`border rounded-lg p-4 cursor-pointer ${
                      selectedMessage?.id === message.id 
                        ? 'border-indigo-500 bg-indigo-50' 
                        : message.status === 'unread' 
                          ? 'border-gray-300 bg-white' 
                          : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex justify-between">
                      <h3 className="font-medium text-gray-900">{message.name}</h3>
                      <span className="text-xs text-gray-500">{message.date}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{message.subject}</p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs text-gray-500">{message.email}</span>
                      {message.status === 'unread' && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          Unread
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={`${selectedMessage ? '' : 'hidden md:block'} md:w-2/3 bg-white shadow rounded-lg`}>
            {selectedMessage ? (
              <div className="px-4 py-5 sm:p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{selectedMessage.subject}</h2>
                    <div className="mt-1 flex items-center">
                      <span className="text-sm font-medium text-gray-900">{selectedMessage.name}</span>
                      <span className="mx-2 text-gray-300">•</span>
                      <span className="text-sm text-gray-500">{selectedMessage.email}</span>
                      <span className="mx-2 text-gray-300">•</span>
                      <span className="text-sm text-gray-500">{selectedMessage.date}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleDelete(selectedMessage.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => setSelectedMessage(null)}
                      className="text-gray-600 hover:text-gray-900 md:hidden"
                    >
                      Back
                    </button>
                  </div>
                </div>
                <div className="mt-6 prose max-w-none">
                  <p className="text-gray-700 whitespace-pre-wrap">{selectedMessage.message}</p>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Reply
                  </button>
                </div>
              </div>
            ) : (
              <div className="px-4 py-5 sm:p-6">
                <div className="text-center py-12">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No message selected</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Select a message from the list to view its details.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </ClientLayout>
  );
}