"use client";

import Link from 'next/link';
import { Check, Info } from 'lucide-react';
import { useState } from 'react';
import PurchaseModal from '@/components/PurchaseModal';

export default function PricingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleOpenModal = (planName: string) => {
    setSelectedPlan(planName);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedPlan(null), 300);
  };

  const basicPlans = [
    { name: 'Basic 1', price: '18', desc: 'Для простых блогов и визиток' },
    { name: 'Basic 2', price: '45', desc: 'Для корпоративных сайтов' },
    { name: 'Basic 3', price: '120', desc: 'Для каталогов с фильтрами' },
    { name: 'Basic 4', price: '250', desc: 'Для интернет-магазинов' },
  ];

  const premiumPlans = [
    { name: 'Premium 1', price: '500', desc: 'Сайт под ключ c базовым дизайном от Chrome' },
    { name: 'Premium 2', price: '825', desc: 'Индивидуальная разработка и внедрение от Chrome' },
  ];

  return (
    <div className="flex flex-col bg-slate-50 min-h-screen pt-12 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 font-display mb-6">
            Сколько стоит Websource
          </h1>
          <p className="text-lg text-gray-600">
            Оплата производится в BYN по курсу НБРБ. Лицензия приобретается единоразово. Никаких скрытых платежей.
          </p>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b border-gray-200 pb-4">
            Пакеты лицензий CMS (Для самостоятельной разработки)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {basicPlans.map((plan) => (
              <div 
                key={plan.name} 
                className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm flex flex-col h-full"
                itemScope itemType="https://schema.org/Product"
              >
                <meta itemProp="name" content={`Лицензия ${plan.name} CMS Websource`} />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-500 mb-6">{plan.desc}</p>
                <div className="mt-auto" itemProp="offers" itemScope itemType="https://schema.org/Offer">
                  <meta itemProp="priceCurrency" content="USD" />
                  <meta itemProp="price" content={plan.price} />
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-3xl font-extrabold text-gray-900">{plan.price}</span>
                    <span className="text-sm font-medium text-gray-500">у.е.</span>
                  </div>
                  <button 
                    onClick={() => handleOpenModal(plan.name)}
                    className="w-full rounded-lg bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-200 transition"
                  >
                    Выбрать
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between items-end border-b border-gray-200 pb-4 mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Пакеты Premium (Сайты под ключ)
            </h2>
            <div className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 px-3 py-1 rounded-full font-medium">
              <Info size={16} />
              Совместно с агентством Chrome
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {premiumPlans.map((plan) => (
              <div 
                key={plan.name} 
                className="bg-slate-900 rounded-2xl border border-slate-800 p-8 shadow-xl flex flex-col h-full relative overflow-hidden"
                itemScope itemType="https://schema.org/Product"
              >
                <meta itemProp="name" content={`Рзаработка ${plan.name} на CMS Websource`} />
                <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                  CMS В КОМПЛЕКТЕ
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-slate-400 mb-6">{plan.desc}</p>
                
                <ul className="space-y-3 mb-8 mt-4 flex-1">
                  <li className="flex items-start gap-3">
                    <Check size={18} className="text-blue-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-300">Лицензия Websource Basic 4 включена в стоимость</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check size={18} className="text-blue-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-300">Индивидуальная адаптация дизайна</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check size={18} className="text-blue-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-300">Базовая SEO-оптимизация под Яндекс и Google</span>
                  </li>
                </ul>

                <div className="mt-auto pt-6 border-t border-slate-800" itemProp="offers" itemScope itemType="https://schema.org/Offer">
                  <meta itemProp="priceCurrency" content="USD" />
                  <meta itemProp="price" content={plan.price} />
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-sm font-medium text-slate-400 mr-2">От</span>
                    <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                    <span className="text-sm font-medium text-slate-500">у.е.</span>
                  </div>
                  <button 
                    onClick={() => handleOpenModal(plan.name)}
                    className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition"
                  >
                    Оставить заявку
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <PurchaseModal 
          isOpen={isModalOpen} 
          onClose={handleCloseModal} 
          selectedPlan={selectedPlan} 
        />

      </div>
    </div>
  );
}
