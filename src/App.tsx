/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, CalendarDays, CalendarRange, Clock, RotateCcw, Trash2 } from 'lucide-react';
import { getDaysInMonth, getDayOfWeekChinese, generateLuResult } from './utils/dateUtils';

interface HistoryItem {
  time: string;
  result: string;
}

export default function App() {
  const [todayResult, setTodayResult] = useState<string | null>(null);
  const [todayHistory, setTodayHistory] = useState<HistoryItem[]>([]);
  const [weekResults, setWeekResults] = useState<(string | null)[]>([]);
  const [monthResults, setMonthResults] = useState<{ day: number, result: string | null }[]>([]);
  
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleTodayLu = () => {
    const result = generateLuResult();
    setTodayResult(result);
    setTodayHistory(prev => [{ time: new Date().toLocaleTimeString(), result }, ...prev].slice(0, 5));
  };

  const handleWeekLu = () => {
    const now = new Date();
    // Monday is 1, Sunday is 0
    let dayOfWeek = now.getDay();
    if (dayOfWeek === 0) dayOfWeek = 7; // Treat Sunday as 7

    const results: (string | null)[] = [];
    for (let i = 1; i <= 7; i++) {
      if (i < dayOfWeek) {
        results.push(null); // Past days
      } else {
        results.push(generateLuResult());
      }
    }
    setWeekResults(results);
  };

  const handleMonthLu = () => {
    const now = new Date();
    const today = now.getDate();
    const daysCount = getDaysInMonth(now.getFullYear(), now.getMonth());
    
    const results = [];
    for (let i = 1; i <= daysCount; i++) {
      if (i < today) {
        results.push({ day: i, result: null });
      } else {
        results.push({ day: i, result: generateLuResult() });
      }
    }
    setMonthResults(results);
  };

  const clearToday = () => {
    setTodayResult(null);
    setTodayHistory([]);
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#1d1d1f] font-sans p-6 md:p-12">
      <header className="max-w-4xl mx-auto mb-16 space-y-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <h1 id="app-title" className="text-4xl font-bold tracking-tight">鹿鸣</h1>
          <div className="flex items-center space-x-2 text-gray-500 font-mono text-sm">
            <Clock size={16} />
            <span>{currentTime.toLocaleDateString('zh-CN')} {getDayOfWeekChinese(currentTime.getDay())}</span>
          </div>
        </motion.div>
        <p className="text-gray-500 max-w-lg">
          专注当下的决定。简洁、纯粹、自然的随机博弈。
        </p>
      </header>

      <main className="max-w-4xl mx-auto space-y-12">
        {/* Today Section */}
        <section id="section-today" className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 transition-all hover:shadow-md">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-50 text-blue-500 rounded-xl">
                <Sparkles size={24} />
              </div>
              <h2 className="text-xl font-semibold">今天鹿吗？</h2>
            </div>
            {todayResult && (
              <button 
                onClick={clearToday}
                className="text-gray-400 hover:text-red-500 transition-colors"
                title="清空记录"
              >
                <Trash2 size={20} />
              </button>
            )}
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleTodayLu}
              className="w-full md:w-auto px-12 py-4 bg-black text-white rounded-2xl font-medium shadow-lg hover:bg-zinc-800 transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw size={18} />
              点击揭晓
            </motion.button>

            <div className="flex-1 w-full">
              <AnimatePresence mode="wait">
                {todayResult ? (
                  <motion.div
                    key={todayResult}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="text-center md:text-left"
                  >
                    <div className={`text-5xl font-bold mb-4 ${todayResult === '今天鹿' ? 'text-green-600' : 'text-gray-400'}`}>
                      {todayResult}
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">最近记录</p>
                      {todayHistory.map((item, idx) => (
                        <div key={idx} className="flex items-center text-sm text-gray-500">
                          <span className="w-20 font-mono text-xs">{item.time}</span>
                          <span className={`font-medium ${item.result === '今天鹿' ? 'text-green-500/70' : 'text-gray-400'}`}>{item.result}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <div className="text-gray-300 italic py-4">等待你的内心决定...</div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Weekly Section */}
        <section id="section-week" className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 transition-all hover:shadow-md">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-50 text-purple-500 rounded-xl">
                <CalendarDays size={24} />
              </div>
              <h2 className="text-xl font-semibold">这周怎么鹿？</h2>
            </div>
            <button 
              onClick={handleWeekLu}
              className="px-6 py-2 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-all"
            >
              生成本周计划
            </button>
          </div>

          <div className="flex flex-wrap gap-4 overflow-x-auto pb-4">
            {['一', '二', '三', '四', '五', '六', '日'].map((day, idx) => (
              <div key={idx} className="flex-1 min-w-[80px] flex flex-col items-center">
                <span className="text-xs text-gray-400 mb-2 font-medium">周{day}</span>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={JSON.stringify(weekResults)}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`w-full aspect-square rounded-2xl flex items-center justify-center p-2 text-center text-sm font-bold border-2 transition-all
                      ${weekResults.length === 0 ? 'bg-gray-50 border-dashed border-gray-200 text-gray-300' : 
                        weekResults[idx] === null ? 'bg-gray-50 border-gray-100 text-gray-300' :
                        weekResults[idx] === '今天鹿' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-gray-100 border-gray-200 text-gray-500'}
                    `}
                  >
                    {weekResults.length === 0 ? '?' : 
                     weekResults[idx] === null ? <div className="h-[2px] w-4 bg-gray-300" /> : 
                     weekResults[idx]?.replace('今天', '')}
                  </motion.div>
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        {/* Monthly Section */}
        <section id="section-month" className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 transition-all hover:shadow-md">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-orange-50 text-orange-500 rounded-xl">
                <CalendarRange size={24} />
              </div>
              <h2 className="text-xl font-semibold">这个月怎么鹿？</h2>
            </div>
            <button 
              onClick={handleMonthLu}
              className="px-6 py-2 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition-all"
            >
              生成月度蓝图
            </button>
          </div>

          <div className="grid grid-cols-7 gap-3 mb-4">
            {monthResults.length > 0 ? (
              monthResults.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.01 }}
                  className={`relative aspect-square rounded-xl flex items-center justify-center text-[10px] font-bold border transition-all
                    ${item.result === null ? 'bg-gray-50/50 border-gray-100 text-gray-200' :
                      item.result === '今天鹿' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-gray-50 border-gray-200 text-gray-400'}
                  `}
                >
                  <span className="absolute top-1 left-1.5 opacity-40 font-mono">{item.day}</span>
                  {item.result === null ? '-' : item.result === '今天鹿' ? '鹿' : '不鹿'}
                </motion.div>
              ))
            ) : (
              Array.from({ length: 31 }).map((_, idx) => (
                <div key={idx} className="aspect-square rounded-xl bg-gray-50 border border-dashed border-gray-200 flex items-center justify-center text-gray-200 text-[10px]">
                  {idx + 1}
                </div>
              ))
            )}
          </div>
          <div className="flex gap-4 text-xs text-gray-400 justify-end">
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-green-500" /> 适合</div>
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-gray-300" /> 暂缓</div>
            <div className="flex items-center gap-1.5"><div className="w-2 h-2 border border-dashed border-gray-200" /> 已过期</div>
          </div>
        </section>
      </main>

      <footer className="max-w-4xl mx-auto mt-20 pt-8 border-t border-gray-100 text-center text-gray-400 text-sm">
        “鹿”不在远方，而在每个决定之间。
      </footer>
    </div>
  );
}
