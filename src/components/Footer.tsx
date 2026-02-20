'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  TrendingUp,
  Mail,
  MessageCircle,
  Twitter,
  Youtube,
  Send,
  CreditCard,
  Shield,
  Lock
} from 'lucide-react';

export default function Footer() {
  const { t, isRTL } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">{t.footer.brand}</span>
            </Link>
            <p className="text-slate-400 mb-6 leading-relaxed">
              {t.footer.description}
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="https://infinityalgoacademy.net"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/rayanreo04-ui/SuperTrend-Recovery-byrayan"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
              >
                <Send className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">{t.footer.links.product}</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/#docs" className="text-slate-400 hover:text-white transition-colors">
                  {t.footer.items.documentation}
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="text-slate-400 hover:text-white transition-colors">
                  {t.footer.items.faq}
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="text-slate-400 hover:text-white transition-colors">
                  {t.footer.items.pricing}
                </Link>
              </li>
              <li>
                <a
                  href="https://infinityalgoacademy.net/checkout/?fct_cart_hash=08fbcfde8f713bcad6034350ec5dd865"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {t.nav.checkout}
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">{t.footer.links.resources}</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://infinityalgoacademy.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {t.footer.items.blog}
                </a>
              </li>
              <li>
                <a
                  href="https://infinityalgoacademy.net/item/honoalgo-tradingview-pinescript-free-download/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {t.footer.items.tutorials}
                </a>
              </li>
              <li>
                <Link href="/#docs" className="text-slate-400 hover:text-white transition-colors">
                  {t.footer.items.documentation}
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">{t.footer.links.company}</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://infinityalgoacademy.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {t.footer.items.about}
                </a>
              </li>
              <li>
                <a
                  href="https://infinityalgoacademy.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {t.footer.items.contact}
                </a>
              </li>
              <li>
                <a
                  href="https://infinityalgoacademy.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {t.footer.items.privacy}
                </a>
              </li>
              <li>
                <a
                  href="https://infinityalgoacademy.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {t.footer.items.terms}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-green-400" />
              <span className="text-sm text-slate-400">{t.footer.payment_methods}</span>
            </div>
            <div className="flex items-center gap-6">
              {/* Stripe Icon */}
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg">
                <CreditCard className="w-5 h-5 text-blue-400" />
                <span className="text-sm font-medium">Stripe</span>
              </div>
              {/* PayPal Icon */}
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg">
                <Lock className="w-5 h-5 text-yellow-400" />
                <span className="text-sm font-medium">PayPal</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-400">
              © {currentYear} {t.footer.brand}. {isRTL ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
            </p>
            <div className="flex items-center gap-6 text-sm text-slate-400">
              <a
                href="https://infinityalgoacademy.net"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {t.footer.items.privacy}
              </a>
              <a
                href="https://infinityalgoacademy.net"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {t.footer.items.terms}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
