import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, Legend, CartesianGrid } from 'recharts';
import { Brain, TrendingUp, Activity, Layers, Scan, ArrowRight, Zap, Scissors, Box, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MotionDiv = motion.div as any;
const MotionPath = motion.path as any;

// Data derived from PDF Page 23, 30, 31 (Algorithm Performance & Optimization)
const quantizationData = [
  { name: 'FP32 (原始)', size: 14, speed: 100 },
  { name: 'INT8 (量化)', size: 4, speed: 380 }, // Size in MB, Speed index
];

const pruningData = [
  { name: '原始模型', speed: 1750 },
  { name: 'ROI裁剪', speed: 1500 }, // 1800ms -> 1500ms
  { name: '剪枝优化', speed: 1350 }, // Further optimization
];

const lstmData = [
  { time: 'T-50', real: 24.2, pred: 24.1 },
  { time: 'T-40', real: 24.5, pred: 24.3 },
  { time: 'T-30', real: 24.8, pred: 24.9 },
  { time: 'T-20', real: 25.1, pred: 25.2 },
  { time: 'T-10', real: 25.0, pred: 25.1 },
  { time: 'Now', real: 24.9, pred: 24.9 },
  { time: 'T+10', real: null, pred: 24.6 },
  { time: 'T+20', real: null, pred: 24.2 },
];

const tabs = [
  { id: 'yolo', label: '见细微 (YOLOv5s)', icon: <Scan className="w-4 h-4" /> },
  { id: 'cnn', label: '寻墨路 (CNN)', icon: <Activity className="w-4 h-4" /> },
  { id: 'lstm', label: '知未然 (LSTM)', icon: <TrendingUp className="w-4 h-4" /> },
];

const AlgorithmData: React.FC = () => {
  const [activeTab, setActiveTab] = useState('yolo');

  return (
    <section className="py-32 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif text-paper-50 mb-4">
              洞悉，算法之美
            </h2>
            <p className="text-sm font-mono text-zinc-500 uppercase tracking-widest max-w-lg">
              COMPUTATIONAL ALCHEMY: OPTIMIZATION & INFERENCE
            </p>
          </div>
          <div className="mt-6 md:mt-0 text-right">
             <div className="text-xs text-jade-500 font-mono mb-1">EDGE COMPUTING</div>
             <div className="text-zinc-400 text-sm">Loongson LS2K1000LA + Neural Stick</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-4 mb-12 border-b border-white/10 pb-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-t-xl text-sm font-medium transition-all duration-300 relative ${
                activeTab === tab.id 
                  ? 'text-jade-400 bg-white/5 border-t border-x border-white/10' 
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {tab.icon}
              {tab.label}
              {activeTab === activeTab && (
                 <div className="absolute bottom-[-1px] left-0 right-0 h-[1px] bg-black"></div>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="min-h-[500px]">
          <AnimatePresence mode="wait">
            
            {/* --- TAB 1: YOLOv5s --- */}
            {activeTab === 'yolo' && (
              <MotionDiv
                key="yolo"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                 {/* Left: Stats & Charts */}
                 <div className="lg:col-span-7 space-y-6">
                    <div className="glass-panel p-8 rounded-3xl border-l-4 border-jade-500">
                       <h3 className="text-2xl font-serif text-paper-50 mb-2">YOLOv5s 量化与剪枝</h3>
                       <p className="text-zinc-400 font-light text-sm mb-8">
                          针对边缘端算力受限场景（{"<"}2TOPS），采用 <strong>INT8 量化</strong> 与 <strong>通道剪枝</strong> 技术。
                          模型体积压缩 71%，推理速度提升 3.8倍。
                       </p>

                       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          {/* Chart: Size Reduction */}
                          <div className="h-48">
                             <div className="text-xs text-zinc-500 mb-2 font-mono text-center">模型体积 (MB) - Lower is Better</div>
                             <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={quantizationData} layout="vertical">
                                  <CartesianGrid strokeDasharray="3 3" stroke="#333" horizontal={false} />
                                  <XAxis type="number" stroke="#555" tick={{fontSize: 10}} />
                                  <YAxis dataKey="name" type="category" width={80} stroke="#888" tick={{fontSize: 10}} />
                                  <Tooltip cursor={{fill: 'transparent'}} contentStyle={{backgroundColor: '#000', borderColor: '#333'}} />
                                  <Bar dataKey="size" fill="#10b981" barSize={20} radius={[0, 4, 4, 0]} label={{ position: 'right', fill: '#fff', fontSize: 10 }} />
                                </BarChart>
                             </ResponsiveContainer>
                          </div>
                          
                          {/* Chart: Speed Improvement */}
                          <div className="h-48">
                             <div className="text-xs text-zinc-500 mb-2 font-mono text-center">推理延迟 (ms) - ROI 优化效果</div>
                             <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={pruningData}>
                                  <defs>
                                    <linearGradient id="colorSpeed" x1="0" y1="0" x2="0" y2="1">
                                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                                    </linearGradient>
                                  </defs>
                                  <XAxis dataKey="name" stroke="#555" tick={{fontSize: 10}} />
                                  <YAxis stroke="#555" tick={{fontSize: 10}} domain={[1000, 2000]} />
                                  <Tooltip contentStyle={{backgroundColor: '#000', borderColor: '#333'}} />
                                  <Area type="monotone" dataKey="speed" stroke="#ef4444" fill="url(#colorSpeed)" strokeWidth={2} />
                                </AreaChart>
                             </ResponsiveContainer>
                          </div>
                       </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                       <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                          <div className="flex items-center gap-2 mb-2 text-jade-400">
                             <Scissors size={18} />
                             <span className="font-bold text-sm">ROI 动态裁剪</span>
                          </div>
                          <div className="text-xs text-zinc-400">仅对图像中“游客可能出现的区域”（占30%）进行推理，减少无效计算。</div>
                       </div>
                       <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                          <div className="flex items-center gap-2 mb-2 text-jade-400">
                             <Box size={18} />
                             <span className="font-bold text-sm">锚框适配</span>
                          </div>
                          <div className="text-xs text-zinc-400">针对手势特点重新聚类锚框尺寸 [10,13], [16,30]... 识别率提升 5%。</div>
                       </div>
                    </div>
                 </div>

                 {/* Right: Visual Schematic */}
                 <div className="lg:col-span-5 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-jade-500/10 to-transparent rounded-3xl blur-2xl"></div>
                    <div className="relative h-full glass-panel rounded-3xl p-8 flex flex-col justify-center gap-6">
                       <div className="flex items-center justify-between">
                          <span className="text-xs font-mono text-zinc-500">INPUT LAYER</span>
                          <span className="text-xs font-mono text-paper-50">640 x 640 RGB</span>
                       </div>
                       
                       <div className="flex flex-col gap-2">
                          {[1, 2, 3].map((i) => (
                             <MotionDiv 
                               key={i}
                               initial={{ width: "100%" }}
                               animate={{ width: `${100 - i * 20}%` }}
                               transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                               className="h-12 bg-zinc-800 rounded-lg border border-zinc-700 relative overflow-hidden flex items-center justify-center"
                             >
                                <span className="text-[10px] text-zinc-600 font-mono">Conv Block {i} (CSP)</span>
                                <div className="absolute inset-0 bg-jade-500/10 animate-pulse"></div>
                             </MotionDiv>
                          ))}
                       </div>
                       
                       <div className="flex justify-center">
                          <ArrowRight className="text-zinc-600 rotate-90 my-2" />
                       </div>

                       <div className="p-4 border border-jade-500/30 rounded-xl bg-jade-900/20 text-center">
                          <div className="text-jade-400 font-bold text-lg">95.4% mAP</div>
                          <div className="text-[10px] text-zinc-500 uppercase">Detection Accuracy</div>
                       </div>
                    </div>
                 </div>
              </MotionDiv>
            )}

            {/* --- TAB 2: CNN --- */}
            {activeTab === 'cnn' && (
              <MotionDiv
                key="cnn"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8"
              >
                 <div className="glass-panel p-10 rounded-3xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                       <Activity size={200} />
                    </div>
                    <h3 className="text-2xl font-serif text-paper-50 mb-6">轨迹采样与特征提取</h3>
                    
                    <ul className="space-y-8 relative z-10">
                       <li className="flex gap-4">
                          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10 text-zinc-400">1</div>
                          <div>
                             <h4 className="text-paper-50 font-bold mb-1">轨迹降维采样</h4>
                             <p className="text-zinc-400 text-sm">将原始 100 个坐标点重采样为 50 个关键点。识别延迟从 <span className="text-cinnabar">80ms</span> 降至 <span className="text-jade-400">60ms</span>。</p>
                          </div>
                       </li>
                       <li className="flex gap-4">
                          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10 text-zinc-400">2</div>
                          <div>
                             <h4 className="text-paper-50 font-bold mb-1">数据增强 (Augmentation)</h4>
                             <p className="text-zinc-400 text-sm">引入旋转 (±10°)、缩放 (0.8-1.2x)、平移。鲁棒性提升，复杂光线下准确率 88% {'->'} <span className="text-jade-400">95%</span>。</p>
                          </div>
                       </li>
                       <li className="flex gap-4">
                          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10 text-zinc-400">3</div>
                          <div>
                             <h4 className="text-paper-50 font-bold mb-1">轻量化网络结构</h4>
                             <p className="text-zinc-400 text-sm">3层卷积 + 2层全连接。仅 0.5MB 模型体积，无需 NPU，仅靠 CPU 即可实时推理。</p>
                          </div>
                       </li>
                    </ul>
                 </div>

                 <div className="glass-panel p-8 rounded-3xl flex flex-col justify-center items-center">
                    <div className="relative w-64 h-64 border border-zinc-700 bg-black/50 rounded-xl mb-6 flex items-center justify-center overflow-hidden">
                        {/* Animated Trajectory */}
                        <svg viewBox="0 0 100 100" className="w-full h-full p-4">
                           <MotionPath 
                              d="M 50 10 L 90 90 L 10 90 Z" 
                              fill="none" 
                              stroke="#ef4444" 
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                           />
                           <circle cx="50" cy="10" r="2" fill="#fff" />
                           <circle cx="90" cy="90" r="2" fill="#fff" />
                           <circle cx="10" cy="90" r="2" fill="#fff" />
                        </svg>
                        <div className="absolute bottom-2 right-2 text-[10px] font-mono text-zinc-500">INPUT: 64x64 GRAY</div>
                    </div>
                    
                    <div className="flex gap-4">
                       <div className="px-4 py-2 rounded-lg bg-zinc-800 border border-zinc-700 text-xs text-zinc-300">
                          Prob: Triangle (98%)
                       </div>
                       <div className="px-4 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-500">
                          Prob: Circle (0.2%)
                       </div>
                    </div>
                 </div>
              </MotionDiv>
            )}

            {/* --- TAB 3: LSTM --- */}
            {activeTab === 'lstm' && (
               <MotionDiv
               key="lstm"
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -20 }}
               className="glass-panel p-8 md:p-12 rounded-3xl"
             >
                <div className="flex flex-col md:flex-row justify-between mb-8 gap-8">
                   <div className="max-w-md">
                      <h3 className="text-2xl font-serif text-paper-50 mb-4">皮尔逊特征筛选 & 循环神经网络</h3>
                      <p className="text-zinc-400 font-light text-sm leading-relaxed">
                         通过 <strong>皮尔逊相关系数</strong> 剔除无关特征（如游客数量），仅保留温度、光强等强相关因子。
                         利用滑动窗口（24小时）实时更新训练集，避免模型过时。
                      </p>
                   </div>
                   <div className="flex gap-4 text-xs font-mono">
                      <div className="flex flex-col gap-1">
                         <span className="text-zinc-500">INPUT DIM</span>
                         <span className="text-paper-50 text-lg">5 <span className="text-zinc-600">→</span> 3</span>
                      </div>
                      <div className="flex flex-col gap-1 border-l border-zinc-700 pl-4">
                         <span className="text-zinc-500">PREDICT TIME</span>
                         <span className="text-jade-400 text-lg">70ms</span>
                      </div>
                      <div className="flex flex-col gap-1 border-l border-zinc-700 pl-4">
                         <span className="text-zinc-500">ERROR RATE</span>
                         <span className="text-jade-400 text-lg">{"<"}3%</span>
                      </div>
                   </div>
                </div>

                <div className="h-80 w-full bg-black/20 rounded-xl border border-white/5 p-4">
                   <ResponsiveContainer width="100%" height="100%">
                     <AreaChart data={lstmData}>
                       <defs>
                         <linearGradient id="colorPred" x1="0" y1="0" x2="0" y2="1">
                           <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                           <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                         </linearGradient>
                       </defs>
                       <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                       <XAxis dataKey="time" stroke="#444" tick={{fontSize: 10}} />
                       <YAxis domain={['dataMin - 0.5', 'dataMax + 0.5']} stroke="#444" tick={{fontSize: 10}} />
                       <Tooltip contentStyle={{backgroundColor: '#000', borderColor: '#333'}} />
                       <Legend verticalAlign="top" height={36}/>
                       <Area type="monotone" dataKey="real" name="实测值 (Real)" stroke="#10b981" fill="transparent" strokeWidth={2} />
                       <Area type="monotone" dataKey="pred" name="预测值 (Predicted)" stroke="#8b5cf6" fill="url(#colorPred)" strokeWidth={2} strokeDasharray="5 5" />
                     </AreaChart>
                   </ResponsiveContainer>
                </div>
             </MotionDiv>
            )}

          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default AlgorithmData;