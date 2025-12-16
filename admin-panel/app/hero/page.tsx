'use client';

import ClientLayout from '../client-layout';
import { useState, useEffect } from 'react';

export default function HeroManager() {
  const [heroData, setHeroData] = useState({
    title: '',
    subtitle: '',
    ctaText: '',
    ctaLink: '',
  });

  useEffect(() => {
    // In a real app, this would fetch from an API
    setHeroData({
      title: 'Artisan Pickles Crafted with Care',
      subtitle: 'Experience the authentic taste of hand-pickled vegetables, made using traditional methods and the finest ingredients.',
      ctaText: 'Explore Our Flavors',
      ctaLink: '#products',
    });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setHeroData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would save to a database
    console.log('Saving hero data:', heroData);
    alert('Hero section updated successfully!');
  };

  return (
    <ClientLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Manage Hero Section</h1>
          <p className="mt-1 text-sm text-gray-500">
            Update the content displayed in the hero section of your homepage.
          </p>
        </div>

        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  id="title"
                  value={heroData.title}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="subtitle" className="block text-sm font-medium text-gray-700">
                  Subtitle
                </label>
                <textarea
                  name="subtitle"
                  id="subtitle"
                  rows={3}
                  value={heroData.subtitle}
                  onChange={handleChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>

              <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ctaText" className="block text-sm font-medium text-gray-700">
                    Call to Action Text
                  </label>
                  <input
                    type="text"
                    name="ctaText"
                    id="ctaText"
                    value={heroData.ctaText}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="ctaLink" className="block text-sm font-medium text-gray-700">
                    Call to Action Link
                  </label>
                  <input
                    type="text"
                    name="ctaLink"
                    id="ctaLink"
                    value={heroData.ctaLink}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  />
                </div>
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
              <h3 className="text-3xl font-bold text-gray-900 mb-2">{heroData.title}</h3>
              <p className="text-lg text-gray-600 mb-4">{heroData.subtitle}</p>
              <button className="bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700">
                {heroData.ctaText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </ClientLayout>
  );
}