import { useState } from 'react'

export default function BottomNavBar() {
  const [active, setActive] = useState('home')

  const tabs = [
    { id: 'home', label: '홈', icon: '⌂' },
    { id: 'category', label: '카테고리', icon: '▦' },
    { id: 'favorite', label: '즐겨찾기', icon: '♡' },
    { id: 'setting', label: '설정', icon: '⚙' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-[#1a1a2e] border-t border-gray-200 dark:border-gray-700 z-50 flex items-center justify-around max-w-[430px] mx-auto">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActive(tab.id)}
          className={`flex flex-col items-center justify-center gap-0.5 flex-1 h-full text-xs transition-colors ${
            active === tab.id
              ? 'text-purple-500'
              : 'text-gray-400'
          }`}
        >
          <span className="text-lg">{tab.icon}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  )
}
