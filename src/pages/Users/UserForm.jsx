import React, { useState, useEffect } from 'react'

export default function UserForm({ initial, onCancel, onCreate, onUpdate }){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [role,setRole]=useState('user')

  useEffect(()=>{ if (initial){ setName(initial.name); setEmail(initial.email); setRole(initial.role) } },[initial])

  const submit = (e) => {
    e.preventDefault()
    const payload = { name, email, role }
    if (initial) onUpdate(initial.id, payload)
    else onCreate(payload)
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      <div><label>Name<input className="w-full p-2 border" value={name} onChange={e=>setName(e.target.value)} /></label></div>
      <div><label>Email<input className="w-full p-2 border" value={email} onChange={e=>setEmail(e.target.value)} /></label></div>
      <div><label>Role<select className="w-full p-2 border" value={role} onChange={e=>setRole(e.target.value)}><option value="admin">admin</option><option value="user">user</option></select></label></div>
      <div className="flex justify-end space-x-2"><button type="button" onClick={onCancel} className="px-3 py-1 border rounded">Cancel</button><button className="px-3 py-1 bg-blue-600 text-white rounded">Save</button></div>
    </form>
  )
}
