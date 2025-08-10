// index.js // MANA PRO MENU — All-in-one flashy pro menu (single-file React component) // Uses: Tailwind CSS, framer-motion, lucide-react // Drop into a React project (e.g. src/components/ManaProMenu/index.js)

import React, { useState, useEffect } from "react"; import { motion, AnimatePresence } from "framer-motion"; import { Home, Zap, ShieldCheck, Settings, Cpu, SlidersHorizontal, Power, Play, Pause } from "lucide-react";

export default function ManaProMenu() { const [open, setOpen] = useState(true); const [active, setActive] = useState("dashboard"); const [toggles, setToggles] = useState({ esp: true, aimbot: false, silent: false }); const [slider, setSlider] = useState(75); const [injected, setInjected] = useState(false); const [progress, setProgress] = useState(0);

useEffect(() => { let t; if (injected && progress < 100) { t = setInterval(() => setProgress(p => Math.min(100, p + Math.floor(Math.random() * 8) + 2)), 350); } if (progress === 100) { clearInterval(t); } return () => clearInterval(t); }, [injected, progress]);

function toggle(k) { setToggles(prev => ({ ...prev, [k]: !prev[k] })); }

function startInject() { setInjected(true); setProgress(0); }

function stopInject() { setInjected(false); setProgress(0); }

const menuItems = [ { id: "dashboard", label: "แดชบอร์ด", Icon: Home }, { id: "features", label: "ฟีเจอร์", Icon: Zap }, { id: "protect", label: "ป้องกัน", Icon: ShieldCheck }, { id: "perf", label: "ประสิทธิภาพ", Icon: Cpu }, { id: "settings", label: "ตั้งค่า", Icon: Settings } ];

return ( <div className="fixed inset-0 pointer-events-none z-50 font-sans"> {/* dim background glow when open */} <AnimatePresence> {open && ( <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.18 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-sky-900 to-purple-800" /> )} </AnimatePresence>

{/* main container */}
  <div className="absolute right-8 top-8 pointer-events-auto">
    <div className="flex items-start gap-4">
      <div className="relative">
        <motion.div
          initial={{ scale: 0.98, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="w-96 rounded-2xl p-4 backdrop-blur-md bg-black/40 border border-white/8 shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-indigo-500 to-sky-400 shadow-lg text-white text-xl font-bold">M</div>
              <div>
                <div className="text-white font-semibold">MANA PRO</div>
                <div className="text-slate-300 text-xs">เมนูโปรเต็มระบบ — เฟี้ยวจัด แสงสีมาเต็ม</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button onClick={() => setOpen(false)} className="text-slate-200/80 hover:text-white px-2 py-1 rounded-md">ปิด</button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {/* left column - menu */}
            <div className="col-span-1">
              <div className="space-y-2">
                {menuItems.map(item => (
                  <button
                    key={item.id}
                    onClick={() => setActive(item.id)}
                    className={`w-full flex items-center gap-3 p-2 rounded-lg transition-all duration-200 ${active === item.id ? 'bg-indigo-600/20 ring-1 ring-indigo-400/30' : 'hover:bg-white/5'}`}
                  >
                    <item.Icon className={`w-5 h-5 ${active === item.id ? 'text-indigo-200' : 'text-slate-300/80'}`} />
                    <span className={`text-sm ${active === item.id ? 'text-white' : 'text-slate-300'}`}>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* center column - controls */}
            <div className="col-span-2">
              <div className="bg-gradient-to-b from-white/3 to-black/10 rounded-xl p-3 backdrop-blur-sm border border-white/6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-slate-200 font-semibold">{active === 'dashboard' ? 'แดชบอร์ด' : active === 'features' ? 'ฟีเจอร์' : active === 'protect' ? 'ป้องกัน' : active === 'perf' ? 'ประสิทธิภาพ' : 'ตั้งค่า'}</div>
                    <div className="text-xs text-slate-400">สถานะ: <span className="text-indigo-300">พร้อมใช้งาน</span></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="px-3 py-1 rounded-lg bg-white/5 text-xs">VER 1.0</div>
                    <button className="px-3 py-1 rounded-lg bg-indigo-500/90 text-white text-xs shadow-md">Save</button>
                  </div>
                </div>

                <div className="mt-3 space-y-3">
                  {/* feature toggles */}
                  <div className="grid grid-cols-2 gap-3">
                    <FeatureCard title="ESP" enabled={toggles.esp} onToggle={() => toggle('esp')} desc="มองทะลุ ผีไม่หลบ" />
                    <FeatureCard title="Aimbot" enabled={toggles.aimbot} onToggle={() => toggle('aimbot')} desc="ล็อกหัว เป๊ะเว่อร์" />
                    <FeatureCard title="Silent" enabled={toggles.silent} onToggle={() => toggle('silent')} desc="ยิงเงียบ ไม่มีเด้ง" />
                    <div className="p-3 rounded-lg bg-gradient-to-br from-indigo-700/10 to-sky-700/6 border border-white/6">
                      <div className="text-xs text-slate-300">Sensitivity</div>
                      <input type="range" min="0" max="100" value={slider} onChange={e => setSlider(Number(e.target.value))} className="w-full mt-2" />
                      <div className="text-sm mt-1 text-white font-medium">{slider}%</div>
                    </div>
                  </div>

                  {/* inject control */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="text-xs text-slate-300">Injector</div>
                      <div className="w-full h-3 bg-white/6 rounded-full mt-2 overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${progress}%`, background: 'linear-gradient(90deg,#7c3aed,#60a5fa)' }} />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {!injected ? (
                        <button onClick={startInject} className="px-3 py-2 rounded-lg bg-gradient-to-br from-indigo-500 to-sky-400 text-white flex items-center gap-2 shadow"> <Play className="w-4 h-4" />Inject</button>
                      ) : (
                        <button onClick={stopInject} className="px-3 py-2 rounded-lg bg-red-500 text-white flex items-center gap-2 shadow"> <Pause className="w-4 h-4" />Stop</button>
                      )}
                    </div>
                  </div>

                  {/* advanced settings */}
                  <div className="grid grid-cols-3 gap-3">
                    <MiniStat label="FPS" value={Math.max(30, Math.floor(60 * (slider / 100)))} />
                    <MiniStat label="Ping" value={`${Math.max(12, 120 - slider)} ms`} />
                    <MiniStat label="CPU" value={`${Math.min(99, Math.floor(50 + slider / 2))}%`} />
                  </div>

                </div>
              </div>
            </div>

          </div>

          {/* glow footer */}
          <div className="mt-4 flex items-center justify-between">
            <div className="text-xs text-slate-400">Developed by MANA • โปรดใช้อย่างรับผิดชอบ</div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-2 rounded-lg bg-white/6 text-white/90">Profile</button>
              <button className="px-3 py-2 rounded-lg bg-indigo-500/90 text-white">Activate</button>
            </div>
          </div>

        </motion.div>

        {/* decorative glowing orb */}
        <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full filter blur-3xl opacity-80" style={{ background: 'radial-gradient(circle at 30% 30%, rgba(124,58,237,0.6), transparent 30%), radial-gradient(circle at 70% 70%, rgba(96,165,250,0.45), transparent 25%)' }} />

      </div>
    </div>
  </div>

  {/* small control toggle */}
  <div className="absolute left-6 bottom-6 pointer-events-auto">
    <button onClick={() => setOpen(o => !o)} className="flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-to-br from-indigo-700 to-sky-600 text-white shadow-lg">
      <SlidersHorizontal className="w-5 h-5" />
      <span className="font-medium">MANA PANEL</span>
      <div className={`ml-2 w-2 h-2 rounded-full ${open ? 'bg-green-400' : 'bg-red-400'}`} />
    </button>
  </div>
</div>

); }

function FeatureCard({ title, enabled, onToggle, desc }) { return ( <div className="p-3 rounded-lg bg-gradient-to-br from-white/3 to-black/6 border border-white/6 flex items-start gap-3"> <div className={w-12 h-12 rounded-lg flex items-center justify-center ${enabled ? 'bg-indigo-600/30' : 'bg-white/4'}}> <Zap className="w-5 h-5 text-white/90" /> </div> <div className="flex-1"> <div className="flex items-center justify-between"> <div> <div className="text-sm text-white font-semibold">{title}</div> <div className="text-xs text-slate-300">{desc}</div> </div> <div> <label className="relative inline-flex items-center cursor-pointer"> <input type="checkbox" checked={enabled} onChange={onToggle} className="sr-only" /> <span className={w-11 h-6 inline-block rounded-full transition-all ${enabled ? 'bg-gradient-to-r from-indigo-500 to-sky-400' : 'bg-white/6'}} /> </label> </div> </div> </div> </div> ); }

function MiniStat({ label, value }) { return ( <div className="p-3 rounded-lg bg-gradient-to-br from-white/2 to-black/5 border border-white/6 text-center"> <div className="text-xs text-slate-300">{label}</div> <div className="text-lg font-semibold text-white mt-1">{value}</div> </div> ); }

/* Notes:

Install dependencies: npm install framer-motion lucide-react

Tailwind classes used; if not using Tailwind, convert classes to CSS

To "lock" the file: set file system permissions read-only or store in a private repo and restrict write access.

Want an HTML/CSS/JS (no React) version or a zipped package? Reply andผมจะเตรียมให้ */


