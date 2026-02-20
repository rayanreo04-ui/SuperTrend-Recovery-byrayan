'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  TrendingUp,
  TrendingDown,
  Clock,
  Shield,
  Zap,
  Settings,
  Bell,
  BarChart3,
  CheckCircle,
  Star,
  ArrowRight,
  ChevronRight,
  Sparkles,
  Gift,
  Timer,
  Lock,
  CreditCard,
  Users,
  Target,
  Award,
  Play,
  Github,
  ExternalLink
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Icon mapping for features
const featureIcons: Record<string, React.ReactNode> = {
  dynamic_recovery: <Zap className="w-6 h-6" />,
  multi_timeframe: <Clock className="w-6 h-6" />,
  visual_signals: <TrendingUp className="w-6 h-6" />,
  customizable: <Settings className="w-6 h-6" />,
  alerts: <Bell className="w-6 h-6" />,
  backtested: <BarChart3 className="w-6 h-6" />,
};

const whyChooseIcons: Record<string, React.ReactNode> = {
  proven: <Target className="w-6 h-6" />,
  support: <Users className="w-6 h-6" />,
  updates: <Gift className="w-6 h-6" />,
  easy_setup: <CheckCircle className="w-6 h-6" />,
};

export default function HomePage() {
  const { t, isRTL } = useLanguage();
  const [orderBumpChecked, setOrderBumpChecked] = useState(false);

  // Smooth scroll handler
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={cn("min-h-screen bg-white", isRTL && "font-cairo")}>
      <Header />

      {/* Hero Section */}
      <section className="relative pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-blue-100/50 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6 animate-fade-in-up">
              <Sparkles className="w-4 h-4" />
              {t.hero.badge}
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              {t.hero.title}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                {t.hero.subtitle}
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              {t.hero.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <Button
                asChild
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg shadow-xl shadow-blue-500/30 animate-pulse-glow"
              >
                <a href={t.pricing.plans[1].link} target="_blank" rel="noopener noreferrer">
                  {t.hero.cta}
                  <ArrowRight className={cn("w-5 h-5", isRTL ? "mr-2 rotate-180" : "ml-2")} />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="px-8 py-6 text-lg"
              >
                <button onClick={() => scrollToSection('docs')}>
                  {t.hero.cta_secondary}
                </button>
              </Button>
              <Button
                asChild
                variant="ghost"
                size="lg"
                className="px-6 py-6 text-lg"
              >
                <a
                  href="https://github.com/rayanreo04-ui/SuperTrend-Recovery-byrayan"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className={cn("w-5 h-5", isRTL ? "ml-2" : "mr-2")} />
                  {t.hero.github}
                </a>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center gap-2 text-slate-600">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-sm">{isRTL ? "تحديثات مجانية" : "Free Updates"}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Shield className="w-5 h-5 text-blue-500" />
                <span className="text-sm">{isRTL ? "دفع آمن" : "Secure Payment"}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Users className="w-5 h-5 text-purple-500" />
                <span className="text-sm">{isRTL ? "آلاف المستخدمين" : "Thousands of Users"}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              {t.features.title}
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              {t.features.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(t.features.items).map(([key, feature], index) => (
              <Card
                key={key}
                className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 card-hover bg-white"
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 mb-6">
                    {featureIcons[key]}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              {t.whyChoose.title}
            </h2>
            <p className="text-lg text-slate-600">
              {t.whyChoose.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(t.whyChoose.items).map(([key, item]) => (
              <div
                key={key}
                className="text-center p-6 rounded-2xl bg-gradient-to-b from-slate-50 to-white border border-slate-100"
              >
                <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-blue-500/30">
                  {whyChooseIcons[key]}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documentation Section */}
      <section id="docs" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              {t.docs.title}
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              {t.docs.subtitle}
            </p>
          </div>

          {/* What Is Section */}
          <div className="mb-16">
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardContent className="p-0">
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6">
                  <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                    <TrendingUp className="w-7 h-7" />
                    {t.docs.sections.what_is.title}
                  </h3>
                </div>
                <div className="p-8">
                  <div className="prose prose-lg max-w-none text-slate-600">
                    {t.docs.sections.what_is.content.split('\n\n').map((paragraph, idx) => (
                      <p key={idx} className="mb-4 leading-relaxed">{paragraph}</p>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* How It Works Section */}
          <div className="mb-16">
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardContent className="p-0">
                <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-6">
                  <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                    <Zap className="w-7 h-7" />
                    {t.docs.sections.how_it_works.title}
                  </h3>
                </div>
                <div className="p-8">
                  <div className="prose prose-lg max-w-none text-slate-600">
                    {t.docs.sections.how_it_works.content.split('\n\n').map((paragraph, idx) => (
                      <p key={idx} className="mb-4 leading-relaxed whitespace-pre-line">{paragraph}</p>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Parameters Section */}
          <div className="mb-16">
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardContent className="p-0">
                <div className="bg-gradient-to-r from-green-600 to-green-700 p-6">
                  <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                    <Settings className="w-7 h-7" />
                    {t.docs.sections.settings.title}
                  </h3>
                </div>
                <div className="p-8">
                  <div className="grid gap-4">
                    {t.docs.sections.settings.parameters.map((param, idx) => (
                      <div key={idx} className="flex flex-col md:flex-row md:items-center p-4 rounded-lg bg-slate-50 border border-slate-100">
                        <div className="md:w-1/3 mb-2 md:mb-0">
                          <span className="font-semibold text-slate-900">{param.name}</span>
                          <span className="text-sm text-slate-500 ml-2">({isRTL ? "الافتراضي" : "Default"}: {param.default})</span>
                        </div>
                        <div className="md:w-2/3 text-slate-600">
                          {param.description}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Strategies Section */}
          <div className="mb-16">
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardContent className="p-0">
                <div className="bg-gradient-to-r from-orange-600 to-orange-700 p-6">
                  <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                    <Target className="w-7 h-7" />
                    {t.docs.sections.strategies.title}
                  </h3>
                </div>
                <div className="p-8">
                  <div className="grid md:grid-cols-2 gap-6">
                    {t.docs.sections.strategies.strategies.map((strategy, idx) => (
                      <div key={idx} className="p-6 rounded-xl bg-gradient-to-br from-slate-50 to-white border border-slate-200">
                        <h4 className="text-lg font-semibold text-slate-900 mb-3">{strategy.name}</h4>
                        <p className="text-slate-600 mb-4">{strategy.description}</p>
                        <div className="flex items-start gap-2 text-sm text-blue-600 bg-blue-50 p-3 rounded-lg">
                          <Sparkles className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <span>{strategy.tips}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Examples Section */}
          <div>
            <Card className="border-0 shadow-lg overflow-hidden">
              <CardContent className="p-0">
                <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 p-6">
                  <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                    <Play className="w-7 h-7" />
                    {t.docs.sections.examples.title}
                  </h3>
                </div>
                <div className="p-8">
                  <div className="space-y-6">
                    {t.docs.sections.examples.examples.map((example, idx) => (
                      <div key={idx} className="p-6 rounded-xl border border-slate-200 bg-white">
                        <h4 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
                          <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm font-bold">
                            {idx + 1}
                          </span>
                          {example.title}
                        </h4>
                        <p className="text-slate-600 leading-relaxed">{example.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              {t.pricing.title}
            </h2>
            <p className="text-lg text-slate-600">
              {t.pricing.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {t.pricing.plans.map((plan, idx) => (
              <Card
                key={idx}
                className={cn(
                  "border-0 shadow-lg overflow-hidden transition-all duration-300 card-hover",
                  plan.popular && "ring-2 ring-blue-600 ring-offset-4"
                )}
              >
                {plan.popular && (
                  <div className="bg-blue-600 text-white text-center py-2 text-sm font-medium">
                    {isRTL ? "الأكثر شعبية" : "Most Popular"}
                  </div>
                )}
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                    {plan.period && (
                      <span className="text-slate-500 ml-2">/ {plan.period}</span>
                    )}
                  </div>
                  <p className="text-slate-600 mb-6">{plan.description}</p>
                  
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-600">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    asChild
                    className={cn(
                      "w-full py-6 text-lg",
                      plan.popular
                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-900"
                    )}
                  >
                    <a href={plan.link} target="_blank" rel="noopener noreferrer">
                      {plan.cta}
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Guarantee */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-green-50 border border-green-200">
              <Shield className="w-5 h-5 text-green-600" />
              <span className="text-green-700 font-medium">{t.pricing.guarantee.title}</span>
            </div>
            <p className="mt-3 text-slate-600">{t.pricing.guarantee.description}</p>
          </div>
        </div>
      </section>

      {/* Checkout/Order Bump Section */}
      <section id="checkout" className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              {t.checkout.title}
            </h2>
            <p className="text-lg text-slate-600">
              {t.checkout.subtitle}
            </p>
          </div>

          <Card className="border-0 shadow-2xl overflow-hidden">
            <CardContent className="p-0">
              {/* Product Summary */}
              <div className="p-8 border-b border-slate-200">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {t.checkout.product.name}
                    </h3>
                    <p className="text-slate-600 mb-4">
                      {t.checkout.product.description}
                    </p>
                    <ul className="space-y-2">
                      {t.checkout.product.includes.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Order Bump */}
              <div className="p-8 bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-200">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-red-500 text-white text-sm font-bold animate-pulse">
                    {t.checkout.order_bump.badge}
                  </span>
                  <Timer className="w-5 h-5 text-red-500" />
                </div>

                <div className="flex items-start gap-4">
                  <Checkbox
                    id="order-bump"
                    checked={orderBumpChecked}
                    onCheckedChange={(checked) => setOrderBumpChecked(checked as boolean)}
                    className="mt-1 w-5 h-5"
                  />
                  <label htmlFor="order-bump" className="flex-1 cursor-pointer">
                    <h4 className="text-lg font-bold text-slate-900 mb-2">
                      {t.checkout.order_bump.title}
                    </h4>
                    <p className="text-slate-600 mb-3 text-sm">
                      {t.checkout.order_bump.description}
                    </p>
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-green-600">
                        {t.checkout.order_bump.sale_price}
                      </span>
                      <span className="text-slate-400 line-through">
                        {t.checkout.order_bump.original_price}
                      </span>
                      <span className="px-2 py-1 rounded bg-green-100 text-green-700 text-sm font-medium">
                        {t.checkout.order_bump.savings}
                      </span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Urgency Banner */}
              <div className="px-8 py-4 bg-red-600 text-white text-center">
                <p className="font-medium flex items-center justify-center gap-2">
                  <Timer className="w-5 h-5" />
                  {t.checkout.urgency.title}: {t.checkout.urgency.description}
                </p>
              </div>

              {/* Checkout Button */}
              <div className="p-8">
                <Button
                  asChild
                  className="w-full py-6 text-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-xl shadow-blue-500/30"
                >
                  <a
                    href={orderBumpChecked
                      ? "https://infinityalgoacademy.net/checkout/?fct_cart_hash=08fbcfde8f713bcad6034350ec5dd865"
                      : "https://infinityalgoacademy.net/checkout/?fct_cart_hash=9b96cc6397bc86b43dce91f64ff5f74a"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Lock className={cn("w-5 h-5", isRTL ? "ml-2" : "mr-2")} />
                    {t.checkout.cta}
                  </a>
                </Button>

                {/* Security Features */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500">
                  {t.checkout.security.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-green-500" />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Payment Methods */}
                <p className="mt-4 text-center text-sm text-slate-500">
                  {t.checkout.payment_methods}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              {t.faq.title}
            </h2>
            <p className="text-lg text-slate-600">
              {t.faq.subtitle}
            </p>
          </div>

          {/* Group FAQs by category */}
          {['general', 'technical', 'purchase'].map((category) => (
            <div key={category} className="mb-12">
              <h3 className="text-xl font-semibold text-slate-900 mb-6 flex items-center gap-2">
                <span className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center text-white",
                  category === 'general' ? "bg-blue-600" : category === 'technical' ? "bg-purple-600" : "bg-green-600"
                )}>
                  {category === 'general' ? <Star className="w-5 h-5" /> : category === 'technical' ? <Settings className="w-5 h-5" /> : <CreditCard className="w-5 h-5" />}
                </span>
                {t.faq.categories[category as keyof typeof t.faq.categories]}
              </h3>
              <Accordion type="single" collapsible className="space-y-4">
                {t.faq.items
                  .filter((item) => item.category === category)
                  .map((item, idx) => (
                    <AccordionItem
                      key={idx}
                      value={`${category}-${idx}`}
                      className="border border-slate-200 rounded-xl px-6 bg-white shadow-sm"
                    >
                      <AccordionTrigger className="hover:no-underline py-4">
                        <span className="text-left font-medium text-slate-900">{item.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-slate-600 pb-4 leading-relaxed">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t.cta_section.title}
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            {t.cta_section.description}
          </p>
          <Button
            asChild
            size="lg"
            className="bg-white text-blue-600 hover:bg-blue-50 px-12 py-6 text-lg shadow-xl"
          >
            <a
              href="https://infinityalgoacademy.net/checkout/?fct_cart_hash=08fbcfde8f713bcad6034350ec5dd865"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.cta_section.button}
              <ArrowRight className={cn("w-5 h-5", isRTL ? "mr-2 rotate-180" : "ml-2")} />
            </a>
          </Button>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              {t.testimonials.title}
            </h2>
            <p className="text-lg text-slate-600">
              {t.testimonials.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.testimonials.items.map((testimonial, idx) => (
              <Card key={idx} className="border-0 shadow-lg card-hover">
                <CardContent className="p-8">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 mb-6 leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{testimonial.name}</p>
                      <p className="text-sm text-slate-500">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
