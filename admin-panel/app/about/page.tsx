'use client';

import ClientLayout from '../client-layout';
import { useState, useEffect } from 'react';

export default function AboutManager() {
  const [aboutData, setAboutData] = useState({
    title: '',
    content: '',
    mission: '',
    story: '',
  });

  useEffect(() => {
    // In a real app, this would fetch from an API
    setAboutData({
      title: 'Our Story',
      content: 'At ZipZip, we believe in the art of pickling. Our journey began in a small kitchen with a passion for preserving the authentic flavors of vegetables using traditional methods passed down through generations.',
      mission: 'Our mission is to bring you the finest hand-crafted pickles made with natural ingredients, no artificial preservatives, and a commitment to quality that has made us the preferred choice of pickle enthusiasts nationwide.',
      story: 'Founded in 2010 by Maria Rodriguez, a third-generation pickle maker, ZipZip started as a small farmers market stand. Today, we operate from a state-of-the-art facility while maintaining the same dedication to traditional techniques that made our grandmother\'s pickles legendary. We source our vegetables from local organic farms and use only the finest spices and natural ingredients.'
    });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    setAboutData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would save to a database
    console.log('Saving about data:', aboutData);
    alert('About page updated successfully!');
  };

  return (
    <ClientLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage About Page</h1>
          <p className="mt-1 text-sm text-gray-500">
            Update the content displayed on your about page.
          </p>
        </div>

        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                  Page Title
                </label>
                <input
                  type="text"
                  name="title"
                  id="title"
                  value={aboutData.title}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="content" className="block text-sm font-medium text-gray-700">
                  Main Content
                </label>
                <textarea
                  name="content"
                  id="content"
                  rows={4}
                  value={aboutData.content}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="mission" className="block text-sm font-medium text-gray-700">
                  Our Mission
                </label>
                <textarea
                  name="mission"
                  id="mission"
                  rows={3}
                  value={aboutData.mission}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="story" className="block text-sm font-medium text-gray-700">
                  Our Story
                </label>
                <textarea
                  name="story"
                  id="story"
                  rows={5}
                  value={aboutData.story}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Preview</h2>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{aboutData.title}</h3>
              <p className="text-gray-700 mb-6">{aboutData.content}</p>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Our Mission</h4>
              <p className="text-gray-700 mb-6">{aboutData.mission}</p>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">Our Story</h4>
              <p className="text-gray-700">{aboutData.story}</p>
            </div>
          </div>
        </div>
      </div>
    </ClientLayout>
  );
}