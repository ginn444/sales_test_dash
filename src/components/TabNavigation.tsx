interface TabNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  darkMode: boolean;
}

export function TabNavigation({ activeTab, onTabChange, darkMode }: TabNavigationProps) {
  const tabs = [
    { id: 'customer', label: 'Customer Performance' },
    { id: 'geography', label: 'Geography' },
    { id: 'time', label: 'Over Time' }
  ];

  return (
    <div className="mb-8">
      <div className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`
                whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors
                ${activeTab === tab.id
                  ? darkMode
                    ? 'border-blue-500 text-blue-400'
                    : 'border-blue-600 text-blue-600'
                  : darkMode
                    ? 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
