import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { loginSuccess } from '../features/authSlice'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const credentials = {
  'admin@company.com': { password: 'admin123', role: 'admin', name: 'Admin User' },
  'user@company.com': { password: 'user123', role: 'user', name: 'Normal User' }
}

export default function Login(){
  const [email,setEmail]=useState('admin@company.com')
  const [password,setPassword]=useState('admin123')
  const dispatch = useDispatch()
  const nav = useNavigate()
  const { t } = useTranslation()

  const submit = (e) => {
    e.preventDefault()
    const cred = credentials[email]
    if (cred && cred.password === password){
      const token = 'mock-jwt-'+Date.now()
      dispatch(loginSuccess({ token, user: { email, role: cred.role, name: cred.name } }))
      nav('/dashboard')
    } else {
      alert('Invalid credentials. Use admin@company.com/admin123 or user@company.com/user123')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={submit} className="bg-white p-6 rounded shadow w-full max-w-sm">
        <h2 className="text-xl mb-4">{t('login.title')}</h2>
        <label className="block mb-2">{t('login.email')}<input className="w-full p-2 border rounded" value={email} onChange={e=>setEmail(e.target.value)} /></label>
        <label className="block mb-4">{t('login.password')}<input type="password" className="w-full p-2 border rounded" value={password} onChange={e=>setPassword(e.target.value)} /></label>
        <button className="w-full py-2 bg-blue-600 text-white rounded">{t('login.signin')}</button>
      </form>
    </div>
  )
}
