import { Outlet, Navigate, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

export const MainLayout = () => {
  const location = useLocation()

  // Squelette de vérification auth (optionnel, pour l'instant on redirige pas si on est sur login)
  const isAuth = true 

  if (!isAuth) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return (
    <div className="flex h-screen overflow-hidden bg-page text-primary-color transition-colors duration-200">
      {/* Sidebar fixe à gauche */}
      <Sidebar />

      {/* Reste de la page */}
      <div className="flex-1 flex flex-col relative w-full h-full">
        {/* Header en haut, prend toute la largeur restante */}
        <Header />
        
        {/* Contenu principal défilable */}
        <main className="flex-1 overflow-y-auto bg-page ml-64 pt-16">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
