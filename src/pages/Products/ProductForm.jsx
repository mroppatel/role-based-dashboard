import React, { useState, useEffect } from 'react'

export default function ProductForm({ initial, onCancel, onCreate, onUpdate }){
  const [name,setName]=useState(''); const [desc,setDesc]=useState(''); const [price,setPrice]=useState(0); const [category,setCategory]=useState('A'); const [stock,setStock]=useState(0)

  useEffect(()=>{ if (initial){ setName(initial.name); setDesc(initial.description); setPrice(initial.price); setCategory(initial.category); setStock(initial.stock) } },[initial])

  const submit = (e) => {
    e.preventDefault()
    const payload = { name, description: desc, price: Number(price), category, stock: Number(stock) }
    if (initial) onUpdate(initial.id, payload)
    else onCreate(payload)
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      <div><label>Name<input className="w-full p-2 border" value={name} onChange={e=>setName(e.target.value)} /></label></div>
      <div><label>Description<input className="w-full p-2 border" value={desc} onChange={e=>setDesc(e.target.value)} /></label></div>
      <div><label>Price<input type="number" className="w-full p-2 border" value={price} onChange={e=>setPrice(e.target.value)} /></label></div>
      <div><label>Category<select className="w-full p-2 border" value={category} onChange={e=>setCategory(e.target.value)}><option value="A">A</option><option value="B">B</option></select></label></div>
      <div><label>Stock<input type="number" className="w-full p-2 border" value={stock} onChange={e=>setStock(e.target.value)} /></label></div>
      <div className="flex justify-end space-x-2"><button type="button" onClick={onCancel} className="px-3 py-1 border rounded">Cancel</button><button className="px-3 py-1 bg-blue-600 text-white rounded">Save</button></div>
    </form>
  )
}
