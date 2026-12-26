import { LazyMotion, domAnimation } from 'framer-motion'
import { Suspense, lazy } from 'react'
import { Outlet, RouterProvider, createBrowserRouter } from 'react-router-dom'
import { BottomBar } from './components/BottomBar'
import { CursorGlow } from './components/CursorGlow'
import { Navbar } from './components/Navbar'
import { ScrollManager } from './components/ScrollManager'
import { PrefsProvider } from './lib/prefs'
import { GamesPage } from './pages/GamesPage'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

const ProjectDetail = lazy(() => import('./pages/ProjectDetail').then((m) => ({ default: m.ProjectDetail })))

function Layout() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <CursorGlow />
      <ScrollManager />
      <Navbar />
      <Outlet />
      <BottomBar />
    </>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'games', element: <GamesPage /> },
      {
        path: 'work/:slug',
        element: (
          <Suspense fallback={<div style={{ minHeight: '100svh' }} />}>
            <ProjectDetail />
          </Suspense>
        ),
      },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export function App() {
  return (
    <PrefsProvider>
      <LazyMotion features={domAnimation} strict>
        <RouterProvider router={router} />
      </LazyMotion>
    </PrefsProvider>
  )
}
