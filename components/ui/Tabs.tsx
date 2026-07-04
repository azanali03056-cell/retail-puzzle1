'use client';

import React, { useState, useEffect, useRef } from 'react';

export interface TabItem {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  defaultTab?: string;
  className?: string;
}

export function Tabs({ tabs, defaultTab, className = '' }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const activeIndex = tabs.findIndex((t) => t.id === activeTab);
    const activeElement = tabsRef.current[activeIndex];
    
    if (activeElement) {
      setIndicatorStyle({
        left: activeElement.offsetLeft,
        width: activeElement.offsetWidth,
      });
    }
  }, [activeTab, tabs]);

  return (
    <div className={`w-full ${className}`}>
      {/* Tab List */}
      <div className="relative flex border-b border-[#DDD4C4]">
        {tabs.map((tab, index) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabsRef.current[index] = el;
              }}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-6 py-3 font-[family-name:var(--font-heading)] font-bold uppercase text-[12px] tracking-[0.15em]
                transition-colors duration-200 outline-none
                ${isActive ? 'text-[#0D0B08]' : 'text-[#6B5E4E] hover:text-[#1A1510]'}
              `}
            >
              {tab.label}
            </button>
          );
        })}
        {/* Sliding Indicator */}
        <div
          className="absolute bottom-[-1px] h-[2px] bg-[#C8963A] transition-all duration-300 ease-in-out"
          style={{ left: indicatorStyle.left, width: indicatorStyle.width }}
        />
      </div>

      {/* Tab Content with cross-fade */}
      <div className="relative mt-6">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`
              transition-opacity duration-300
              ${tab.id === activeTab ? 'opacity-100 relative z-10' : 'opacity-0 absolute inset-0 pointer-events-none z-0'}
            `}
          >
            {tab.content}
          </div>
        ))}
      </div>
    </div>
  );
}
