'use client';

import React, { useState, useEffect } from 'react';
import { Search, Bell, Mic, ChevronDown, Maximize2, X, Sparkles, CheckCircle2, AlertCircle, Clock, FileText, Users, Home, CreditCard, Wrench, Plus, ArrowLeft } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area } from 'recharts';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';

// --- UI Components ---

const MeshGradient = () => (
  <div className="fixed inset-0 z-[-1] bg-[#f0f4f8] overflow-hidden pointer-events-none">
    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-200/30 rounded-full blur-[100px]"></div>
    <div className="absolute top-[10%] right-[-10%] w-[60%] h-[60%] bg-pink-200/30 rounded-full blur-[120px]"></div>
    <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] bg-yellow-200/30 rounded-full blur-[100px]"></div>
    <div className="absolute bottom-[20%] right-[20%] w-[40%] h-[40%] bg-green-200/30 rounded-full blur-[100px]"></div>
  </div>
);

const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean, onClose: () => void, title: string, children: React.ReactNode }) => (
  <AnimatePresence>
    {isOpen && (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white/90 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-2xl border border-white/60 z-50"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold">{title}</h3>
            <button onClick={onClose} className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors">
              <X size={20} />
            </button>
          </div>
          {children}
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

const Toast = ({ message, isVisible, onClose }: { message: string, isVisible: boolean, onClose: () => void }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-black text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-3 z-50 font-medium"
        >
          <CheckCircle2 size={20} className="text-green-400" />
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- Dashboard Components ---

const VoiceVisualizer = ({ isListening }: { isListening: boolean }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const bars = Array.from({ length: 36 }).map((_, i) => {
    const isCenter = i >= 14 && i <= 22;
    const baseHeight = isCenter ? 24 : 8;
    // Animate more wildly if listening
    const randomAdd = mounted ? Math.random() * (isListening ? (isCenter ? 32 : 24) : (isCenter ? 16 : 12)) : (i % 3) * 4;
    const height = baseHeight + randomAdd;

    let color = 'bg-teal-400';
    if (i > 6 && i <= 14) color = 'bg-green-400';
    if (i > 14 && i <= 22) color = 'bg-yellow-400';
    if (i > 22 && i <= 30) color = 'bg-orange-400';
    if (i > 30) color = 'bg-rose-400';

    return <div key={i} className={`w-1 rounded-full ${color} opacity-80 transition-all duration-150`} style={{ height: `${height}px` }}></div>;
  });

  return (
    <div className="flex items-center justify-center gap-[3px] h-16 w-full">
      {bars.slice(0, 18)}
      <div className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center text-white shadow-lg mx-2 z-10 transition-all duration-300 ${isListening ? 'bg-green-500 scale-110 animate-pulse' : 'bg-black hover:scale-105'}`}>
        <Mic size={20} />
      </div>
      {bars.slice(18)}
    </div>
  );
};

const AICard = ({ onOpenModal }: { onOpenModal: (type: string) => void }) => {
  const [isListening, setIsListening] = useState(false);
  const [aiMessage, setAiMessage] = useState("مرحباً، كيف يمكنني مساعدتك في إدارة المجمع اليوم؟");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleMicClick = () => {
    if (isListening) return;
    setIsListening(true);
    setAiMessage("جاري الاستماع لطلبك...");
    
    setTimeout(() => {
      setIsListening(false);
      setAiMessage("تم تسجيل طلب الصيانة لشقة 4C بنجاح. هل تحتاج لشيء آخر؟");
    }, 3000);
  };

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-sm border border-white/60 flex flex-col relative overflow-visible">
      <div className="flex justify-between items-center mb-8">
        <div className="relative">
          <div 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full text-sm font-medium cursor-pointer hover:bg-gray-800 transition-colors"
          >
            <Sparkles size={14} className="text-white" />
            GPT-5
            <ChevronDown size={14} className={`text-white/70 ml-1 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </div>
          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full mt-2 right-0 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-20"
              >
                <div className="p-2 hover:bg-gray-50 cursor-pointer text-sm font-bold border-b border-gray-50">GPT-5 (الافتراضي)</div>
                <div className="p-2 hover:bg-gray-50 cursor-pointer text-sm font-medium text-gray-600">GPT-4o</div>
                <div className="p-2 hover:bg-gray-50 cursor-pointer text-sm font-medium text-gray-600">Claude 3.5</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <button className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm border border-gray-100 text-gray-500 hover:text-black transition-colors">
          <Maximize2 size={16} />
        </button>
      </div>

      <motion.h2 
        key={aiMessage}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold leading-tight mb-8 pr-2 min-h-[5rem]"
      >
        {aiMessage}
      </motion.h2>

      <div className="flex flex-wrap gap-3 mb-12">
        <button onClick={() => onOpenModal('maintenance')} className="px-5 py-2.5 bg-white border border-gray-100 rounded-full text-sm font-bold shadow-sm hover:bg-gray-50 hover:scale-105 transition-all active:scale-95">إضافة طلب</button>
        <button onClick={() => onOpenModal('payment')} className="px-5 py-2.5 bg-white border border-gray-100 rounded-full text-sm font-bold shadow-sm hover:bg-gray-50 hover:scale-105 transition-all active:scale-95">دفع الرسوم</button>
        <button onClick={() => setAiMessage("مرحباً، كيف يمكنني مساعدتك في إدارة المجمع اليوم؟")} className="px-5 py-2.5 bg-white border border-gray-100 rounded-full text-sm font-bold shadow-sm hover:bg-gray-50 hover:scale-105 transition-all active:scale-95">إعادة التعيين</button>
      </div>

      <div className="mt-auto flex flex-col items-center justify-center cursor-pointer" onClick={handleMicClick}>
        <div className="flex items-center gap-2 mb-6 text-sm font-bold text-gray-700">
          <Sparkles size={16} className={isListening ? "text-green-500 animate-pulse" : "text-gray-400"} />
          {isListening ? "جاري الاستماع..." : "انقر للتحدث"}
        </div>
        <VoiceVisualizer isListening={isListening} />
      </div>
    </div>
  );
};

const InsightsCard = ({ showToast }: { showToast: (msg: string) => void }) => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const insights = [
    { id: 1, title: "تذكير بالرسوم", details: "يوجد 14 مالك لم يسددوا رسوم الصيانة لهذا الشهر. هل ترغب في إرسال تذكير تلقائي لهم؟", action: "إرسال تذكير" },
    { id: 2, title: "تنبيهات الصيانة", details: "تم رصد تكرار في أعطال التكييف في المبنى B. يُنصح بجدولة صيانة وقائية شاملة.", action: "جدولة صيانة" },
    { id: 3, title: "جدولة النظافة", details: "موعد النظافة الدورية للممرات والمواقف غداً صباحاً. تم تأكيد الموعد مع شركة النظافة.", action: "عرض الجدول" },
  ];

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-sm border border-white/60 flex flex-col">
      <h3 className="text-2xl font-bold mb-8 pr-2 leading-tight">احصل على رؤى حول أداء المجمع.</h3>
      <div className="flex flex-col gap-4 mb-8">
        {insights.map((item) => (
          <div key={item.id} className="flex flex-col bg-white/50 rounded-2xl border border-gray-100 overflow-hidden transition-all">
            <button 
              onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
              className="flex items-center gap-4 text-sm font-bold text-gray-700 p-3 hover:bg-white/80 transition-colors text-right w-full"
            >
              <div className={`w-8 h-8 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center shrink-0 transition-transform duration-300 ${expandedId === item.id ? 'rotate-180' : ''}`}>
                <ChevronDown size={16} className="text-gray-600" />
              </div>
              {item.title}
            </button>
            <AnimatePresence>
              {expandedId === item.id && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-4 pb-4 pt-1"
                >
                  <p className="text-sm text-gray-600 mb-3 leading-relaxed">{item.details}</p>
                  <button 
                    onClick={() => showToast(`تم تنفيذ: ${item.action}`)}
                    className="text-xs font-bold bg-black text-white px-4 py-2 rounded-full hover:bg-gray-800 transition-colors"
                  >
                    {item.action}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
      <button className="w-full py-4 bg-black text-white rounded-full font-bold hover:bg-gray-800 transition-colors mt-auto text-sm shadow-md active:scale-[0.98]">
        عرض التقرير الكامل
      </button>
    </div>
  );
};

const PropertyCard = ({ showToast }: { showToast: (msg: string) => void }) => {
  const [mounted, setMounted] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const areaData = [
    { name: '1', value: 200 },
    { name: '2', value: 300 },
    { name: '3', value: 250 },
    { name: '4', value: 400 },
    { name: '5', value: 350 },
    { name: '6', value: 500 },
    { name: '7', value: 450 },
  ];

  if (isHidden) {
    return (
      <div className="bg-white/90 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-sm border border-white/60 flex flex-col items-center justify-center h-full text-center">
        <Home size={48} className="text-gray-300 mb-4" />
        <h3 className="text-xl font-bold text-gray-500 mb-4">تم إخفاء بطاقة المجمع</h3>
        <button onClick={() => setIsHidden(false)} className="px-6 py-2 bg-gray-100 rounded-full font-bold text-sm hover:bg-gray-200 transition-colors">
          إظهار البطاقة
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white/90 backdrop-blur-xl rounded-[2.5rem] p-4 shadow-sm border border-white/60 flex flex-col h-full relative">
      <div className="absolute top-8 left-8 z-10">
        <button 
          onClick={() => setIsHidden(true)}
          className="w-10 h-10 flex items-center justify-center bg-white/80 backdrop-blur-md rounded-full shadow-sm text-gray-600 hover:text-black hover:bg-white transition-all"
        >
          <X size={16} />
        </button>
      </div>

      <div className="relative h-72 w-full rounded-[2rem] overflow-hidden mb-6 group cursor-pointer" onClick={() => showToast("تم فتح معرض الصور")}>
        <Image
          src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80"
          alt="Property"
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          priority
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
          <span className="bg-white/90 text-black px-4 py-2 rounded-full font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0">عرض الصور</span>
        </div>
      </div>

      <div className="px-4 flex flex-col flex-grow">
        <h2 className="text-2xl font-bold mb-1">مجمع الغروب السكني</h2>
        <p className="text-gray-500 text-sm mb-8 font-medium">مبنى سكني</p>

        <div className="flex items-end justify-between mb-10">
          <div className="flex flex-col gap-4 text-sm w-1/2">
            <div className="flex justify-between">
              <span className="text-gray-500 font-medium">الموقع</span>
              <span className="font-bold text-left">الرياض، السعودية</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 font-medium">الوحدات</span>
              <span className="font-bold text-left">49</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500 font-medium">رسوم الصيانة</span>
              <span className="font-bold text-left">1,250 ر.س</span>
            </div>
          </div>

          <div className="w-1/3 h-16" dir="ltr">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={areaData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4ade80" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#4ade80" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="value" stroke="#4ade80" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
            <div className="flex justify-between text-[10px] text-gray-400 mt-1 px-1 font-bold" dir="rtl">
              <span>8 ص</span>
              <span>10 ص</span>
              <span>12 م</span>
              <span>2 م</span>
            </div>
          </div>
        </div>

        <div className="bg-gray-50/80 rounded-[2rem] p-4 mt-auto border border-gray-100 hover:bg-gray-100/80 transition-colors cursor-pointer" onClick={() => showToast("جاري فتح ملف المدير...")}>
          <div className="flex items-center gap-4 mb-5 px-2">
            <img src="https://i.pravatar.cc/150?img=5" alt="Manager" className="w-12 h-12 rounded-full shadow-sm" />
            <div>
              <div className="font-bold text-base">سارة أحمد</div>
              <div className="text-sm text-gray-500 font-medium">مدير المجمع</div>
            </div>
          </div>
          <button className="w-full py-3.5 bg-white border border-gray-200 text-black rounded-full font-bold hover:bg-gray-50 transition-colors text-sm shadow-sm active:scale-[0.98]">
            عرض التفاصيل
          </button>
        </div>
      </div>
    </div>
  );
};

const RevenueCard = ({ showToast }: { showToast: (msg: string) => void }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const data = [
    { name: 'Collected', value: 66, color: '#4ade80' },
    { name: 'Due', value: 14, color: '#f97316' },
    { name: 'Late', value: 10, color: '#eab308' },
    { name: 'Other', value: 10, color: '#3b82f6' },
  ];

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-sm border border-white/60 flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold">حالة الرسوم</h3>
        <button className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm border border-gray-100 text-gray-500 hover:text-black transition-colors">
          <Maximize2 size={16} />
        </button>
      </div>

      <div className="h-56 w-full relative mb-8" dir="ltr">
        {mounted && (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={70}
                outerRadius={95}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
                startAngle={90}
                endAngle={-270}
                cornerRadius={6}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} className="hover:opacity-80 transition-opacity cursor-pointer" onClick={() => showToast(`تفاصيل: ${entry.value}%`)} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        )}
        <div className="absolute top-[25%] right-[25%] bg-green-400 text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm animate-bounce" style={{ animationDuration: '3s' }}>66%</div>
        <div className="absolute bottom-[20%] left-[30%] bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm">14%</div>
        <div className="absolute top-[40%] left-[15%] text-gray-500 text-xs font-bold bg-white/90 px-2 py-1 rounded-full shadow-sm">10%</div>
      </div>

      <div className="grid grid-cols-2 gap-y-4 gap-x-4 mb-8 text-sm font-bold text-gray-700 px-2">
        <div className="flex items-center gap-3 cursor-pointer hover:text-black transition-colors">
          <span className="w-3 h-3 rounded-full bg-green-400 shadow-sm"></span>
          محصلة
        </div>
        <div className="flex items-center gap-3 cursor-pointer hover:text-black transition-colors">
          <span className="w-3 h-3 rounded-full bg-blue-400 shadow-sm"></span>
          مرافق
        </div>
        <div className="flex items-center gap-3 cursor-pointer hover:text-black transition-colors">
          <span className="w-3 h-3 rounded-full bg-orange-500 shadow-sm"></span>
          صيانة
        </div>
        <div className="flex items-center gap-3 cursor-pointer hover:text-black transition-colors">
          <span className="w-3 h-3 rounded-full bg-gray-300 shadow-sm"></span>
          أخرى
        </div>
      </div>

      <button 
        onClick={() => showToast("تم إرسال تذكير آلي للمتأخرين")}
        className="w-full py-4 bg-black text-white rounded-full font-bold hover:bg-gray-800 transition-colors mt-auto text-sm shadow-md active:scale-[0.98]"
      >
        تحسين التحصيل
      </button>
    </div>
  );
};

const ExpirationsCard = ({ setTab }: { setTab: (tab: string) => void }) => (
  <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-sm border border-white/60 flex flex-col">
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-xl font-bold">طلبات الصيانة</h3>
      <button className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm border border-gray-100 text-gray-500 hover:text-black transition-colors">
        <Maximize2 size={16} />
      </button>
    </div>

    <div className="flex justify-between items-center text-sm font-bold text-gray-500 mb-8 px-1">
      <span>هذا الشهر: 4</span>
      <span>4 طلبات</span>
    </div>

    <div className="flex flex-col gap-5 mb-8">
      <ExpirationItem unit="شقة 2A" type="سباكة" time="منذ 5 أيام" status="pending" />
      <ExpirationItem unit="شقة 4C" type="كهرباء" time="منذ 12 يوم" status="progress" />
      <ExpirationItem unit="شقة 1B" type="تكييف" time="منذ 28 يوم" status="done" />
    </div>

    <button 
      onClick={() => setTab('maintenance')}
      className="w-full py-4 bg-gray-50 border border-gray-200 text-black rounded-full font-bold hover:bg-gray-100 transition-colors mt-auto text-sm shadow-sm active:scale-[0.98]"
    >
      مراجعة كل الطلبات
    </button>
  </div>
);

const ExpirationItem = ({ unit, type, time, status }: { unit: string, type: string, time: string, status: string }) => {
  let statusColor = "bg-gray-100 text-gray-600";
  if (status === 'pending') statusColor = "bg-orange-100 text-orange-600";
  if (status === 'progress') statusColor = "bg-blue-100 text-blue-600";
  if (status === 'done') statusColor = "bg-green-100 text-green-600";

  return (
    <div className="flex items-center justify-between text-sm group cursor-pointer hover:bg-white/50 p-2 -mx-2 rounded-xl transition-colors">
      <div className="flex items-center gap-4">
        <span className="font-bold w-16 bg-white shadow-sm border border-gray-100 px-3 py-1.5 rounded-lg text-center text-gray-800">{unit}</span>
        <span className="text-gray-700 font-bold">{type}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-gray-400 font-bold text-xs">{time}</span>
        <span className={`w-2 h-2 rounded-full ${statusColor.split(' ')[0].replace('100', '500')}`}></span>
      </div>
    </div>
  );
};

// --- Other Views (Interactive Tabs) ---

const OwnersView = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-sm border border-white/60 min-h-[60vh]">
    <div className="flex justify-between items-center mb-8">
      <h2 className="text-3xl font-bold">قائمة الملاك</h2>
      <button className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-gray-800 transition-colors">
        <Plus size={18} />
        إضافة مالك
      </button>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-right">
        <thead>
          <tr className="text-gray-500 text-sm border-b border-gray-200">
            <th className="pb-4 font-medium">المالك</th>
            <th className="pb-4 font-medium">الوحدة</th>
            <th className="pb-4 font-medium">رقم التواصل</th>
            <th className="pb-4 font-medium">حالة السداد</th>
            <th className="pb-4 font-medium">إجراءات</th>
          </tr>
        </thead>
        <tbody>
          {[1, 2, 3, 4, 5].map((i) => (
            <tr key={i} className="border-b border-gray-100 hover:bg-white/50 transition-colors">
              <td className="py-4">
                <div className="flex items-center gap-3">
                  <img src={`https://i.pravatar.cc/150?img=${i + 10}`} alt="Owner" className="w-10 h-10 rounded-full" />
                  <span className="font-bold">مالك افتراضي {i}</span>
                </div>
              </td>
              <td className="py-4 font-bold text-gray-600">شقة {i}A</td>
              <td className="py-4 text-gray-500" dir="ltr">+966 50 123 456{i}</td>
              <td className="py-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${i % 3 === 0 ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                  {i % 3 === 0 ? 'متأخر' : 'مسدد'}
                </span>
              </td>
              <td className="py-4">
                <button className="text-blue-500 hover:text-blue-700 font-bold text-sm">التفاصيل</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </motion.div>
);

const PaymentsView = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-sm border border-white/60 min-h-[60vh]">
    <div className="flex justify-between items-center mb-8">
      <h2 className="text-3xl font-bold">سجل المدفوعات</h2>
      <div className="flex gap-3">
        <button className="bg-white border border-gray-200 px-6 py-3 rounded-full font-bold text-sm hover:bg-gray-50 transition-colors">تصدير PDF</button>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
        <div className="text-gray-500 text-sm font-medium mb-2">إجمالي المحصل (هذا الشهر)</div>
        <div className="text-3xl font-bold text-green-500">45,000 ر.س</div>
      </div>
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
        <div className="text-gray-500 text-sm font-medium mb-2">المتأخرات</div>
        <div className="text-3xl font-bold text-orange-500">12,500 ر.س</div>
      </div>
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
        <div className="text-gray-500 text-sm font-medium mb-2">رصيد الصندوق</div>
        <div className="text-3xl font-bold text-black">128,000 ر.س</div>
      </div>
    </div>
    <div className="bg-white/50 rounded-3xl p-6 border border-gray-100">
      <h3 className="font-bold mb-4">أحدث العمليات</h3>
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-50">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-500">
                <CreditCard size={24} />
              </div>
              <div>
                <div className="font-bold">سداد رسوم صيانة - شقة {i}B</div>
                <div className="text-sm text-gray-500">12 مارس 2026 • تحويل بنكي</div>
              </div>
            </div>
            <div className="font-bold text-lg text-green-600">+1,250 ر.س</div>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

const MaintenanceView = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-8 shadow-sm border border-white/60 min-h-[60vh]">
    <div className="flex justify-between items-center mb-8">
      <h2 className="text-3xl font-bold">إدارة الصيانة</h2>
      <button className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-gray-800 transition-colors">
        <Wrench size={18} />
        طلب جديد
      </button>
    </div>
    <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
      <button className="px-6 py-2 bg-black text-white rounded-full font-bold text-sm whitespace-nowrap">الكل (12)</button>
      <button className="px-6 py-2 bg-white border border-gray-200 text-gray-600 rounded-full font-bold text-sm hover:bg-gray-50 whitespace-nowrap">قيد الانتظار (4)</button>
      <button className="px-6 py-2 bg-white border border-gray-200 text-gray-600 rounded-full font-bold text-sm hover:bg-gray-50 whitespace-nowrap">جاري العمل (3)</button>
      <button className="px-6 py-2 bg-white border border-gray-200 text-gray-600 rounded-full font-bold text-sm hover:bg-gray-50 whitespace-nowrap">مكتمل (5)</button>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[
        { id: 'REQ-001', unit: 'شقة 2A', type: 'سباكة', desc: 'تسريب مياه في الحمام الرئيسي', status: 'pending', date: 'اليوم' },
        { id: 'REQ-002', unit: 'شقة 4C', type: 'كهرباء', desc: 'انقطاع متكرر للتيار في المطبخ', status: 'progress', date: 'أمس' },
        { id: 'REQ-003', unit: 'الممرات', type: 'نظافة', desc: 'طلب تنظيف إضافي للدور الثالث', status: 'done', date: 'منذ 3 أيام' },
        { id: 'REQ-004', unit: 'المواقف', type: 'عام', desc: 'تغيير إضاءة الموقف رقم 12', status: 'pending', date: 'منذ 5 أيام' },
      ].map((req) => (
        <div key={req.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-lg text-sm font-bold">{req.unit}</span>
              <span className="text-gray-500 text-sm font-medium">{req.id}</span>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
              req.status === 'pending' ? 'bg-orange-100 text-orange-600' : 
              req.status === 'progress' ? 'bg-blue-100 text-blue-600' : 
              'bg-green-100 text-green-600'
            }`}>
              {req.status === 'pending' ? 'قيد الانتظار' : req.status === 'progress' ? 'جاري العمل' : 'مكتمل'}
            </span>
          </div>
          <h4 className="font-bold text-lg mb-2">{req.type}</h4>
          <p className="text-gray-600 text-sm mb-6">{req.desc}</p>
          <div className="flex justify-between items-center text-sm text-gray-500 border-t border-gray-50 pt-4">
            <div className="flex items-center gap-2"><Clock size={14} /> {req.date}</div>
            <button className="text-black font-bold hover:underline">تحديث الحالة</button>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

// --- Main Page Layout ---

export default function Page() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [toastMsg, setToastMsg] = useState('');
  const [isToastVisible, setIsToastVisible] = useState(false);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setIsToastVisible(true);
  };

  const openModal = (type: string) => {
    setModalType(type);
    setIsModalOpen(true);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsModalOpen(false);
    showToast(modalType === 'maintenance' ? 'تم إرسال طلب الصيانة بنجاح' : 'تم تسجيل الدفعة بنجاح');
  };

  const NavItem = ({ id, icon: Icon, children }: { id: string, icon: any, children: React.ReactNode }) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${activeTab === id ? 'bg-white shadow-sm text-black scale-105' : 'text-gray-600 hover:text-black hover:bg-white/50'}`}
    >
      <Icon size={16} className={activeTab === id ? 'text-black' : 'text-gray-500'} />
      {children}
    </button>
  );

  return (
    <div className="min-h-screen font-sans text-gray-900 pb-12" dir="rtl">
      <MeshGradient />
      
      <Toast message={toastMsg} isVisible={isToastVisible} onClose={() => setIsToastVisible(false)} />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={modalType === 'maintenance' ? 'طلب صيانة جديد' : 'تسجيل دفعة'}>
        <form onSubmit={handleModalSubmit} className="flex flex-col gap-4">
          {modalType === 'maintenance' ? (
            <>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">رقم الوحدة</label>
                <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/5">
                  <option>شقة 1A</option>
                  <option>شقة 2B</option>
                  <option>المرافق العامة</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">نوع العطل</label>
                <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/5">
                  <option>سباكة</option>
                  <option>كهرباء</option>
                  <option>تكييف</option>
                  <option>أخرى</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">الوصف</label>
                <textarea rows={3} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/5" placeholder="صف المشكلة هنا..."></textarea>
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">رقم الوحدة</label>
                <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/5">
                  <option>شقة 1A</option>
                  <option>شقة 2B</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">المبلغ (ر.س)</label>
                <input type="number" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/5" placeholder="1250" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">طريقة الدفع</label>
                <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/5">
                  <option>تحويل بنكي</option>
                  <option>بطاقة ائتمان</option>
                  <option>نقدي</option>
                </select>
              </div>
            </>
          )}
          <button type="submit" className="w-full py-4 bg-black text-white rounded-full font-bold hover:bg-gray-800 transition-colors mt-4 text-sm shadow-md">
            تأكيد وإرسال
          </button>
        </form>
      </Modal>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navbar */}
        <nav className="flex items-center justify-between py-6">
          <div className="text-3xl font-black tracking-tighter cursor-pointer" onClick={() => setActiveTab('dashboard')}>أملاك.</div>
          <div className="hidden lg:flex items-center gap-1 bg-white/60 backdrop-blur-md p-1.5 rounded-full shadow-sm border border-white/50">
            <NavItem id="dashboard" icon={Home}>الرئيسية</NavItem>
            <NavItem id="owners" icon={Users}>الملاك</NavItem>
            <NavItem id="payments" icon={CreditCard}>المدفوعات</NavItem>
            <NavItem id="maintenance" icon={Wrench}>الصيانة</NavItem>
            <NavItem id="reports" icon={FileText}>التقارير</NavItem>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => showToast("البحث غير متوفر في النسخة التجريبية")} className="w-12 h-12 flex items-center justify-center bg-white/80 backdrop-blur-md rounded-full shadow-sm border border-white/50 hover:bg-white transition-colors">
              <Search size={20} className="text-gray-700" />
            </button>
            <button onClick={() => showToast("لا توجد إشعارات جديدة")} className="w-12 h-12 flex items-center justify-center bg-white/80 backdrop-blur-md rounded-full shadow-sm border border-white/50 hover:bg-white transition-colors relative">
              <Bell size={20} className="text-gray-700" />
              <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 bg-white/80 backdrop-blur-md pr-2 pl-5 py-2 rounded-full shadow-sm border border-white/50 cursor-pointer hover:bg-white transition-colors">
              <img src="https://i.pravatar.cc/150?img=11" alt="User" className="w-9 h-9 rounded-full shadow-sm" />
              <div className="hidden sm:block text-sm text-right">
                <div className="font-bold leading-none mb-1">مسعود أ.</div>
                <div className="text-[11px] text-gray-500 font-medium">مدير النظام</div>
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile Navigation (Visible only on small screens) */}
        <div className="lg:hidden flex overflow-x-auto gap-2 pb-4 hide-scrollbar">
            <NavItem id="dashboard" icon={Home}>الرئيسية</NavItem>
            <NavItem id="owners" icon={Users}>الملاك</NavItem>
            <NavItem id="payments" icon={CreditCard}>المدفوعات</NavItem>
            <NavItem id="maintenance" icon={Wrench}>الصيانة</NavItem>
        </div>

        {/* Main Content Area */}
        <div className="mt-4 lg:mt-8">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                <div className="lg:col-span-4 flex flex-col gap-6">
                  <AICard onOpenModal={openModal} />
                  <InsightsCard showToast={showToast} />
                </div>
                <div className="lg:col-span-4 flex flex-col gap-6">
                  <PropertyCard showToast={showToast} />
                </div>
                <div className="lg:col-span-4 flex flex-col gap-6">
                  <RevenueCard showToast={showToast} />
                  <ExpirationsCard setTab={setActiveTab} />
                </div>
              </motion.div>
            )}

            {activeTab === 'owners' && <OwnersView key="owners" />}
            {activeTab === 'payments' && <PaymentsView key="payments" />}
            {activeTab === 'maintenance' && <MaintenanceView key="maintenance" />}
            
            {activeTab === 'reports' && (
              <motion.div key="reports" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-12 shadow-sm border border-white/60 text-center min-h-[60vh] flex flex-col items-center justify-center">
                <FileText size={64} className="text-gray-300 mb-6" />
                <h2 className="text-3xl font-bold mb-4">قسم التقارير</h2>
                <p className="text-gray-500 mb-8 max-w-md mx-auto">هذا القسم قيد التطوير. سيتم توفير تقارير مالية وتشغيلية مفصلة قريباً.</p>
                <button onClick={() => setActiveTab('dashboard')} className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-gray-800 transition-colors">
                  <ArrowLeft size={18} />
                  العودة للرئيسية
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
