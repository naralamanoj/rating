import { useState } from 'react'
import clsx from 'clsx'

/**
 * Accessible Tabs component
 * @param {Array<{id: string, label: string, content: ReactNode}>} tabs
 */
export default function Tabs({ tabs, defaultTab, className }) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.id)

  return (
    <div className={className}>
      {/* Tab list */}
      <div
        role="tablist"
        className="flex gap-1 border-b border-surface-700 overflow-x-auto scrollbar-none"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={active === tab.id}
            aria-controls={`tabpanel-${tab.id}`}
            onClick={() => setActive(tab.id)}
            className={clsx(
              'px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2 -mb-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
              active === tab.id
                ? 'border-brand-500 text-brand-400'
                : 'border-transparent text-neutral-400 hover:text-neutral-200',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab panels */}
      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`tabpanel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          hidden={active !== tab.id}
          className="pt-6"
        >
          {active === tab.id && tab.content}
        </div>
      ))}
    </div>
  )
}
