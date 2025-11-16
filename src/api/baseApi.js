import { createApi } from '@reduxjs/toolkit/query/react'

const SEED_KEY = 'rb_dashboard_seed_v1'

function seedInitialData(){
  if (localStorage.getItem(SEED_KEY)) return
  const users = [
    { id: 'u1', name: 'Admin User', email: 'admin@company.com', role: 'admin', createdAt: new Date().toISOString() },
    { id: 'u2', name: 'Normal User', email: 'user@company.com', role: 'user', createdAt: new Date().toISOString() }
  ]
  const products = []
  for(let i=1;i<=25;i++){
    products.push({ id: 'p'+i, name: 'Product '+i, description: 'Description for product '+i, price: (10+i), category: i%2? 'A':'B', stock: 10+i, createdAt: new Date().toISOString() })
  }
  const db = { users, products }
  localStorage.setItem('rb_dashboard_db', JSON.stringify(db))
  localStorage.setItem(SEED_KEY, '1')
}

function readDB(){ seedInitialData(); return JSON.parse(localStorage.getItem('rb_dashboard_db')||'{}') }
function writeDB(db){ localStorage.setItem('rb_dashboard_db', JSON.stringify(db)) }

const fakeBaseQuery = async ({ url, method='GET', body }) => {
  const db = readDB()
  const [path, queryString] = url.split('?')
  const params = {}
  if (queryString){
    new URLSearchParams(queryString).forEach((v,k)=>params[k]=v)
  }

  const respond = (status, data) => ({ data, meta: { status }, status })
  // USERS
  if (path.startsWith('/users')){
    if (method === 'GET' && path === '/users'){
      const page = Number(params.page||1), limit = Number(params.limit||10), search = params.search||'', role = params.role||''
      let list = db.users.slice()
      if (search) list = list.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
      if (role) list = list.filter(u => u.role === role)
      const start = (page-1)*limit, paged = list.slice(start, start+limit)
      return respond(200, { data: paged, meta: { total: list.length, page, limit } })
    }
    if (method === 'GET' && path.match(/^\/users\/[^\/]+$/)){
      const id = path.split('/')[2]
      const item = db.users.find(u=>u.id===id)
      return respond(200, item||null)
    }
    if (method === 'POST' && path === '/users'){
      const newItem = { id: 'u'+Date.now(), ...body, createdAt: new Date().toISOString() }
      db.users.unshift(newItem); writeDB(db)
      return respond(201, newItem)
    }
    if (method === 'PUT' && path.match(/^\/users\/[^\/]+$/)){
      const id = path.split('/')[2]; const idx = db.users.findIndex(u=>u.id===id)
      if (idx===-1) return respond(404,null)
      db.users[idx] = { ...db.users[idx], ...body }
      writeDB(db)
      return respond(200, db.users[idx])
    }
    if (method === 'DELETE' && path.match(/^\/users\/[^\/]+$/)){
      const id = path.split('/')[2]; db.users = db.users.filter(u=>u.id!==id); writeDB(db)
      return respond(200, { success: true, id })
    }
  }

  // PRODUCTS
  if (path.startsWith('/products')){
    if (method === 'GET' && path === '/products'){
      const page = Number(params.page||1), limit = Number(params.limit||10), search = params.search||'', category = params.category||''
      let list = db.products.slice()
      if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()))
      if (category) list = list.filter(p => p.category === category)
      const start = (page-1)*limit, paged = list.slice(start, start+limit)
      return respond(200, { data: paged, meta: { total: list.length, page, limit } })
    }
    if (method === 'GET' && path.match(/^\/products\/[^\/]+$/)){
      const id = path.split('/')[2]
      const item = db.products.find(p=>p.id===id)
      return respond(200, item||null)
    }
    if (method === 'POST' && path === '/products'){
      const newItem = { id: 'p'+Date.now(), ...body, createdAt: new Date().toISOString() }
      db.products.unshift(newItem); writeDB(db)
      return respond(201, newItem)
    }
    if (method === 'PUT' && path.match(/^\/products\/[^\/]+$/)){
      const id = path.split('/')[2]; const idx = db.products.findIndex(p=>p.id===id)
      if (idx===-1) return respond(404,null)
      db.products[idx] = { ...db.products[idx], ...body }
      writeDB(db)
      return respond(200, db.products[idx])
    }
    if (method === 'DELETE' && path.match(/^\/products\/[^\/]+$/)){
      const id = path.split('/')[2]; db.products = db.products.filter(p=>p.id!==id); writeDB(db)
      return respond(200, { success: true, id })
    }
  }

  return respond(404, null)
}

export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: fakeBaseQuery,
  tagTypes: ['Users','Products'],
  endpoints: () => ({})
})
