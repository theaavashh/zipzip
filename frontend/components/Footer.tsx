'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
  const { language } = useLanguage();

  const t = {
    brand: 'ZipZip',
    resources: language === 'zh' ? '资源' : 'Resources',
    company: language === 'zh' ? '公司' : 'Company',
    blog: language === 'zh' ? '博客' : 'Blog',
    podcasts: language === 'zh' ? '播客' : 'Podcasts',
    guides: language === 'zh' ? '指南' : 'Guides',
    new: language === 'zh' ? '新' : 'New',
    help: language === 'zh' ? '帮助中心' : 'Help Center',
    product: language === 'zh' ? '产品' : 'Product',
    about: language === 'zh' ? '关于我们' : 'About',
    careers: language === 'zh' ? '招聘' : 'Careers',
    hiring: language === 'zh' ? '招聘中' : 'Hiring',
    wall: language === 'zh' ? '口碑墙' : 'Wall of Love',
    pitchTitle: language === 'zh' ? '让出口更轻松' : 'Make Exporting a Breeze',
    pitch1: language === 'zh' ? '提升时间与资金回报' : 'Get better returns on your time & money',
    pitch2: language === 'zh' ? '每次合作节省 75% 的时间' : 'Save 75% of your time per campaign',
    access: language === 'zh' ? '获取访问' : 'Get access',
    talk: language === 'zh' ? '联系我们' : 'Talk to us',
    blurb: language === 'zh'
      ? 'ZipZip 帮助企业通过可信的尼泊尔产品进入全球市场，在一个平台上完成采购、交付与合作管理。'
      : 'ZipZip helps businesses scale globally with trusted Nepali products, managing sourcing, delivery and partnerships in one place.',
    copyright: language === 'zh' ? '版权所有' : 'All rights reserved',
    privacy: language === 'zh' ? '隐私政策' : 'Privacy Policy'
  };

  return (
    <footer className="title-regular bg-gradient-to-b from-gray-900 to-black text-white px-6 py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <Image src="/zipzip-logo.png" alt="ZipZip" width={160} height={60} className="mb-8 w-auto h-24" />
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <div className="text-gray-300 font-semibold mb-4">{t.resources}</div>
              <ul className="space-y-3 text-gray-300">
                <li><a href="#" className="hover:text-white">{t.blog}</a></li>
                <li><a href="#" className="hover:text-white">{t.podcasts}</a></li>
                <li className="flex items-center gap-2">
                  <a href="#" className="hover:text-white">{t.guides}</a>
                  <span className="text-xs bg-white/10 text-white px-2 py-0.5 rounded-full">{t.new}</span>
                </li>
                <li><a href="#" className="hover:text-white">{t.help}</a></li>
              </ul>
            </div>
            <div>
              <div className="text-gray-300 font-semibold mb-4">{t.company}</div>
              <ul className="space-y-3 text-gray-300">
                <li><a href="#" className="hover:text-white">{t.product}</a></li>
                <li><a href="#" className="hover:text-white">{t.about}</a></li>
                <li className="flex items-center gap-2">
                  <a href="#" className="hover:text-white">{t.careers}</a>
                  <span className="text-xs bg-white/10 text-white px-2 py-0.5 rounded-full">{t.hiring}</span>
                </li>
                <li><a href="#" className="hover:text-white">{t.wall}</a></li>
              </ul>
            </div>
          </div>

          <div className="flex items-center gap-4 text-gray-300 mb-6">
            <a href="#" aria-label="Twitter" className="hover:text-white">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M22 5.8c-.7.3-1.5.6-2.3.7.8-.5 1.4-1.2 1.7-2.1-.8.5-1.7.9-2.6 1.1A4 4 0 0016 4c-2.3 0-4.1 1.9-4.1 4.2 0 .3 0 .6.1.9-3.4-.2-6.4-1.8-8.4-4.3-.4.7-.6 1.5-.6 2.3 0 1.4.7 2.7 1.9 3.5-.6 0-1.2-.2-1.7-.5v.1c0 2 1.4 3.6 3.3 4-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.6 2 2.8 3.7 2.8A8.1 8.1 0 013 19.4 11.5 11.5 0 009.4 21c7 0 10.9-5.9 10.9-11 0-.2 0-.3 0-.5.7-.5 1.3-1.1 1.7-1.7z"/></svg>
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-white">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3a5 5 0 110 10 5 5 0 010-10zm6.5-.8a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/></svg>
            </a>
            <a href="#" aria-label="YouTube" className="hover:text-white">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.4 3.5 12 3.5 12 3.5s-7.4 0-9.4.6A3 3 0 00.5 6.2C0 8.2 0 12 0 12s0 3.8.5 5.8a3 3 0 002.1 2.1c2 .6 9.4.6 9.4.6s7.4 0 9.4-.6a3 3 0 002.1-2.1c.5-2 .5-5.8.5-5.8s0-3.8-.5-5.8zM9.5 15.5v-7l6 3.5-6 3.5z"/></svg>
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-white">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8.98h5V24H0V8.98zM8.98 8.98h4.78v2.05h.07c.67-1.26 2.3-2.59 4.73-2.59 5.06 0 6 3.33 6 7.66V24h-5v-6.39c0-1.52-.03-3.47-2.11-3.47-2.12 0-2.44 1.65-2.44 3.36V24h-5V8.98z"/></svg>
            </a>
          </div>

          <p className="text-gray-400 max-w-2xl mb-6">{t.blurb}</p>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="bg-orange-500 rounded-2xl p-6 md:p-8 text-black w-full max-w-md shadow-lg">
            <div className="text-2xl md:text-3xl font-bold mb-4">{t.pitchTitle}</div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-black/20 text-black">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                </span>
                <span>{t.pitch1}</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-black/20 text-black">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                </span>
                <span>{t.pitch2}</span>
              </li>
            </ul>
            <div className="flex gap-3">
              <button className="flex-1 bg-black text-white py-2.5 rounded-lg font-semibold hover:bg-black/90">{t.access}</button>
              <button className="flex-1 bg-white text-black py-2.5 rounded-lg font-semibold hover:bg-white/90">{t.talk}</button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-400 text-sm">
        <div>© 2025 {t.brand}. {t.copyright}.</div>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-white">{t.privacy}</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
