import { useEffect } from 'react'
import { Bell, Search, Sun, Moon, User } from 'lucide-react'
import { useThemeStore } from '../../store/themeStore'

export const Header = () => {
  const { theme, toggleTheme, setTheme } = useThemeStore()

  // Initialisation du thème au premier rendu
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  return (
    <header className="top-header">
      {/* Search Bar */}
      <div className="w-80 max-w-full">
        <div className="search-bar">
          <Search size={18} className="text-muted-color shrink-0" />
          <input 
            type="text" 
            placeholder="Rechercher par N° dossier, nom, téléphone..." 
            className="bg-transparent outline-none w-full text-sm text-primary-color placeholder-muted-color"
          />
        </div>
      </div>

      {/* Actions (Theme / Notifications / Profile) */}
      <div className="flex items-center justify-end gap-5 ml-auto">
        
        {/* Toggle Theme */}
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full text-secondary-color hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          title={`Passer au mode ${theme === 'light' ? 'sombre' : 'clair'}`}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded-full text-secondary-color hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <Bell size={20} />
          <span className="notif-dot">3</span>
        </button>

        {/* Profile Dropdown (Simplified) */}
        <div className="flex items-center gap-3 pl-4 border-l border-theme cursor-pointer select-none">
          <div className="flex flex-col items-end">
            <span className="text-sm font-semibold text-primary-color leading-tight">Admin Hopital</span>
            <span className="text-xs text-muted-color flex-1">Administrateur</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900 border-2 border-primary-200 dark:border-primary-700 flex flex-1 items-center justify-center text-primary-600 dark:text-primary-300">
            <User size={20} />
          </div>
        </div>
        
      </div>
    </header>
  )
}
