import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden text-xl">
      <div className="bg-noise"></div>
      <div className="scanlines"></div>

      <header className="relative z-10 mb-8 text-center tear">
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter glitch" data-text="ENTITY_0x01">
          ENTITY_0x01
        </h1>
        <p className="text-magenta mt-2 text-2xl">
          SYS.AUDIO_SYNC // V.ERR.99
        </p>
      </header>

      <main className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sidebar */}
        <div className="lg:col-span-3 space-y-6 hidden lg:block tear" style={{animationDelay: '1s'}}>
          <div className="bg-black p-6 crt-border">
            <h2 className="text-2xl text-magenta mb-4 border-b-2 border-magenta pb-2">INPUT_VECTORS</h2>
            <ul className="space-y-3 text-lg">
              <li className="flex justify-between">
                <span>DIR_CTRL</span>
                <span className="text-white">ARROWS</span>
              </li>
              <li className="flex justify-between">
                <span>SYS_HALT</span>
                <span className="text-white">SPACE</span>
              </li>
              <li className="flex justify-between">
                <span>SYS_RBT</span>
                <span className="text-white">SPACE</span>
              </li>
            </ul>
          </div>

          <div className="bg-black p-6 crt-border-magenta">
            <h2 className="text-2xl text-cyan mb-4 border-b-2 border-cyan pb-2">DATA_FRAGMENTS</h2>
            <p className="text-lg leading-relaxed">
              ASSIMILATE MAGENTA SECTORS TO EXPAND MEMORY ALLOCATION. AVOID BOUNDARY COLLISIONS AND SELF-INTERSECTION.
            </p>
          </div>
        </div>

        {/* Center - Game */}
        <div className="lg:col-span-6 flex justify-center z-20">
          <SnakeGame />
        </div>

        {/* Right Sidebar - Music */}
        <div className="lg:col-span-3 flex flex-col items-center lg:items-end gap-6 tear" style={{animationDelay: '2s'}}>
          <div className="w-full">
            <h2 className="text-2xl text-magenta mb-2 border-b-2 border-magenta pb-2 text-right">AUDIO_SUBSYSTEM</h2>
            <MusicPlayer />
          </div>
          
          <div className="hidden lg:block bg-black p-6 crt-border w-full mt-4">
            <h3 className="text-xl text-magenta mb-3">DIAGNOSTICS</h3>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-cyan animate-ping" />
              <span className="text-xl text-white">UPLINK_ESTABLISHED</span>
            </div>
            <p className="mt-4 text-sm text-gray-500">MEM: 0x4FA2</p>
            <p className="text-sm text-gray-500">CPU: ERR_OVERRIDE</p>
          </div>
        </div>
      </main>
    </div>
  );
}
