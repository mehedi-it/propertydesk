'use client';

import { type ReactNode, useState } from 'react';

export interface TabItem {
  key: string;
  label: string;
  content: ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  defaultTab?: string;
  className?: string;
}

/** Tab navigation with content panels. */
export function Tabs({ tabs, defaultTab, className = '' }: TabsProps) {
  const [activeKey, setActiveKey] = useState(defaultTab || tabs[0]?.key || '');
  const activeTab = tabs.find((t) => t.key === activeKey);

  return (
    <div className={className}>
      <div className="flex border-b border-[#E3E7ED]" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            role="tab"
            aria-selected={tab.key === activeKey}
            onClick={() => setActiveKey(tab.key)}
            className={`px-4 py-2.5 text-sm transition-colors cursor-pointer -mb-px ${
              tab.key === activeKey
                ? 'border-b-2 border-[#0f2a4a] text-[#0f2a4a] font-semibold'
                : 'text-[#566171] hover:text-[#1B2430]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="pt-4" role="tabpanel">
        {activeTab?.content}
      </div>
    </div>
  );
}
