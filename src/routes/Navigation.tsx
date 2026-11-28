import { Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom'

import logo from '../logo.svg'
import { routes } from './routes'
// import { LazyPage1, LazyPage2, LazyPage3 } from '../01-lazyload/pages'

export const Navigation = () => {
  return (
    <Suspense fallback={null}>
      <Router>
        <div className="main-layout">
          <nav>
            <img src={logo} alt="React Logo" />
            <ul>
              {
                routes.map(route => (
                  <li key={route.path} >
                    <NavLink to={route.to} className={({ isActive }) => isActive ? 'nav-active' : ''}>{route.name}</NavLink>
                  </li>
                ))
              }
            </ul>
          </nav>

          <Routes>
            {
              routes.map(route => (
                <Route key={route.path} path={route.path} element={<route.Component />} />
              ))
            }
            <Route path='/*' element={<Navigate to={routes[0].to} replace />}/>
          </Routes>
        </div>
      </Router>
    </Suspense>
  )
}
