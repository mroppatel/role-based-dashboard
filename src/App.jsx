import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import UsersList from './pages/Users/UsersList'
import ProductsList from './pages/Products/ProductsList'
import ProtectedRoute from './components/ProtectedRoute'
import Page403 from './pages/403'
import Page404 from './pages/404'

export default function App(){
  useEffect(()=>{ 
    if (localStorage.getItem('theme')==='dark') document.documentElement.classList.add('dark')
  },[])
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Navigate to='/dashboard' replace />} />
        <Route path='/login' element={<Login/>} />
        <Route element={<ProtectedRoute allowedRoles={['admin','user']} />}>
          <Route path='/dashboard' element={<Dashboard/>} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path='/users' element={<UsersList/>} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['admin','user']} />}>
          <Route path='/products' element={<ProductsList/>} />
        </Route>

        <Route path='/403' element={<Page403/>} />
        <Route path='*' element={<Page404/>} />
      </Routes>
    </BrowserRouter>
  )
}
