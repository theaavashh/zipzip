'use client';

import ClientLayout from '../client-layout';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { getAdminToken } from '@/lib/auth';

export default function ContactSettingsPage() {
  const [form, setForm] = useState({
    heroTitle: '',
    heroDescription: '',
    showDistributor: false,
    offices: [{ city: '', lines: [''] }, { city: '', lines: [''] }],
  } as any);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
        const token = getAdminToken();
        const api = axios.create({ baseURL, headers: { Authorization: token ? `Bearer ${token}` : '' } });
        const res = await api.get('/contact');
        const cfg = res.data?.config;
        setForm({
          heroTitle: cfg?.heroTitle || '',
          heroDescription: cfg?.heroDescription || '',
          showDistributor: !!cfg?.showDistributor,
          offices: Array.isArray(cfg?.offices) ? cfg?.offices : [{ city: '', lines: [''] }, { city: '', lines: [''] }],
        });
      } catch {}
      setLoading(false);
    };
    load();
  }, []);

  const updateField = (name: string, value: any) => setForm((f: any) => ({ ...f, [name]: value }));

  const updateOfficeCity = (idx: number, city: string) => {
    const next = [...form.offices];
    next[idx] = { ...next[idx], city };
    setForm({ ...form, offices: next });
  };

  const updateOfficeLine = (oIdx: number, lIdx: number, val: string) => {
    const next = [...form.offices];
    const lines = [...(next[oIdx]?.lines || [])];
    lines[lIdx] = val;
    next[oIdx] = { ...next[oIdx], lines };
    setForm({ ...form, offices: next });
  };

  const addOfficeLine = (oIdx: number) => {
    const next = [...form.offices];
    const lines = [...(next[oIdx]?.lines || [])];
    lines.push('');
    next[oIdx] = { ...next[oIdx], lines };
    setForm({ ...form, offices: next });
  };

  const onSave = async () => {
    try {
      setSaving(true);
      const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api';
      const token = getAdminToken();
      const api = axios.create({ baseURL, headers: { Authorization: token ? `Bearer ${token}` : '' } });
      await api.put('/contact', form);
    } catch {}
    setSaving(false);
  };

  return (
    <ClientLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Manage Contact Page</h1>
            <p className="mt-1 text-sm text-gray-500">Edit content shown on the frontend Contact page.</p>
          </div>
          <button onClick={onSave} disabled={saving} className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${saving ? 'bg-indigo-400' : 'bg-indigo-600 hover:bg-indigo-700'}`}>{saving ? 'Saving...' : 'Save Changes'}</button>
        </div>

        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6 space-y-6">
            {loading ? (
              <div className="text-gray-600">Loading...</div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Hero Title</label>
                    <input value={form.heroTitle} onChange={(e) => updateField('heroTitle', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Show Distributor Section</label>
                    <div className="mt-1">
                      <label className="inline-flex items-center">
                        <input type="checkbox" checked={!!form.showDistributor} onChange={(e) => updateField('showDistributor', e.target.checked)} className="mr-2" />
                        <span className="text-sm text-gray-700">Enable distributor promo</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Hero Description</label>
                  <textarea value={form.heroDescription} onChange={(e) => updateField('heroDescription', e.target.value)} rows={3} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Office Addresses</label>
                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {form.offices.map((office: any, oIdx: number) => (
                      <div key={oIdx} className="border rounded-lg p-4">
                        <div>
                          <label className="block text-xs font-medium text-gray-700">City</label>
                          <input value={office.city} onChange={(e) => updateOfficeCity(oIdx, e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                        </div>
                        <div className="mt-3 space-y-2">
                          <label className="block text-xs font-medium text-gray-700">Address Lines</label>
                          {office.lines.map((ln: string, lIdx: number) => (
                            <input key={`${oIdx}-${lIdx}`} value={ln} onChange={(e) => updateOfficeLine(oIdx, lIdx, e.target.value)} className="block w-full border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
                          ))}
                          <button type="button" onClick={() => addOfficeLine(oIdx)} className="mt-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-md">+ Add Line</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </ClientLayout>
  );
}

