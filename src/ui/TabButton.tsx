type Tab = {
  id: string
  label: string
}

type TabButtonProps = {
  tab: Tab
  onClick: () => void
  activeTab?: string
}

const TabButton = ({ tab, onClick, activeTab }: TabButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`flex-1 md:flex-0 px-14 py-2 rounded-md border border-dark-hover transition ${
        activeTab === tab.id ? 'bg-accent text-white' : 'text-light hover:bg-dark-hover'
      }`}
    >
      {tab.label}
    </button>
  )
}

export default TabButton
