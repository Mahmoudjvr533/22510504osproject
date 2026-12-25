"use client";

import { useState, useEffect } from "react";

export default function OSMonitorPage() {
  const [temp, setTemp] = useState(44.5);
  const [cpuLoad, setCpuLoad] = useState(28);
  const [ramUsage, setRamUsage] = useState(52);
  const [logs, setLogs] = useState<string[]>([
    "تم تشغيل خدمة مراقبة نواة النظام بنجاح...",
  ]);

  const envMode = process.env.NEXT_PUBLIC_APP_ENV || "Production (النسخة الرئيسية)";

  // محاكاة قراءة مستشعرات النظام كل 3 ثوانٍ
  useEffect(() => {
    const interval = setInterval(() => {
      setTemp((prev) => {
        const change = (Math.random() - 0.48) * 2.5;
        const next = Math.min(95, Math.max(35, +(prev + change).toFixed(1)));
        return next;
      });
      setCpuLoad(Math.floor(Math.random() * 45) + 15);
      setRamUsage(Math.floor(Math.random() * 25) + 45);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const simulateStress = () => {
    setTemp(86.4);
    setCpuLoad(94);
    setLogs((prev) => [
      `[${new Date().toLocaleTimeString()}] تحذير: ارتفاع مفاجئ في حرارة المعالج (86.4°C)!`,
      ...prev.slice(0, 4),
    ]);
  };

  const coolDown = () => {
    setTemp(42.0);
    setCpuLoad(20);
    setLogs((prev) => [
      `[${new Date().toLocaleTimeString()}] تم تفعيل التبريد واستقرار النظام (42.0°C).`,
      ...prev.slice(0, 4),
    ]);
  };

  const isHot = temp >= 75;

  return (
    <main dir="rtl" className="min-h-screen bg-slate-900 text-white p-6 md:p-12 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* الترويسة */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-800 p-6 rounded-2xl border border-slate-700">
          <div>
            <h1 className="text-2xl font-bold text-cyan-400">
              لوحة مراقبة النظام ودرجة الحرارة (OS Monitor)
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              مشروع نظم التشغيل — الرقم الجامعي: 22510504
            </p>
          </div>
          <span
            className={`px-4 py-1.5 rounded-full text-sm font-bold w-fit ${
              envMode.includes("Test")
                ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
            }`}
          >
            البيئة: {envMode}
          </span>
        </div>

        {/* بطاقات القياس */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* درجة الحرارة */}
          <div
            className={`p-6 rounded-2xl border transition ${
              isHot
                ? "bg-red-950/50 border-red-500"
                : "bg-slate-800 border-slate-700"
            }`}
          >
            <p className="text-slate-400 text-sm mb-2">درجة حرارة المعالج (CPU Temp)</p>
            <div className={`text-4xl font-extrabold ${isHot ? "text-red-400" : "text-emerald-400"}`}>
              {temp}°C
            </div>
            <p className="text-xs mt-3 text-slate-300">
              {isHot ? "⚠️ تحذير: درجة الحرارة مرتفعة!" : "✅ درجة الحرارة ضمن المعدل الطبيعي"}
            </p>
          </div>

          {/* استهلاك المعالج */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <p className="text-slate-400 text-sm mb-2">ضغط المعالج (CPU Load)</p>
            <div className="text-4xl font-extrabold text-cyan-400">{cpuLoad}%</div>
            <div className="w-full bg-slate-700 h-2 rounded-full mt-4 overflow-hidden">
              <div
                className="bg-cyan-400 h-full transition-all duration-500"
                style={{ width: `${cpuLoad}%` }}
              />
            </div>
          </div>

          {/* استهلاك الذاكرة */}
          <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
            <p className="text-slate-400 text-sm mb-2">استهلاك الذاكرة (RAM)</p>
            <div className="text-4xl font-extrabold text-purple-400">{ramUsage}%</div>
            <div className="w-full bg-slate-700 h-2 rounded-full mt-4 overflow-hidden">
              <div
                className="bg-purple-400 h-full transition-all duration-500"
                style={{ width: `${ramUsage}%` }}
              />
            </div>
          </div>
        </div>

        {/* أزرار الاختبار */}
        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-lg">أدوات اختبار النظام (Stress Test)</h2>
            <p className="text-slate-400 text-sm">جرّب محاكاة ارتفاع الحرارة أو تبريد المعالج</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={simulateStress}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-xl font-semibold text-sm transition"
            >
              محاكاة ضغط عالي 🔥
            </button>
            <button
              onClick={coolDown}
              className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-xl font-semibold text-sm transition"
            >
              تبريد النظام ❄️
            </button>
          </div>
        </div>

        {/* سجل أحداث النظام */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 font-mono text-sm space-y-2">
          <p className="text-slate-400 text-xs mb-2">سجل النظام (System Kernel Logs):</p>
          {logs.map((log, index) => (
            <div key={index} className="text-slate-300">
              &gt; {log}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
