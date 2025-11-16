import React, { useState } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import { useGetUsersQuery } from '../api/usersApi'
import { useGetProductsQuery } from '../api/productsApi'

export default function Dashboard(){
    const [open, setOpen] = useState(false);

  const { data: usersResp } = useGetUsersQuery({ page:1, limit:1 })
  const { data: productsResp } = useGetProductsQuery({ page:1, limit:1 })
  const usersTotal = usersResp?.meta?.total || 0
  const productsTotal = productsResp?.meta?.total || 0

  return (
    <div className="min-h-screen flex">
      <Sidebar open={open} setOpen={setOpen} />
      <div className="flex-1 flex flex-col">
        <Header setOpen={setOpen} />
        <main className="p-4"> 
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-white dark:bg-slate-800 rounded shadow">Total Users: {usersTotal}</div>
            <div className="p-4 bg-white dark:bg-slate-800 rounded shadow">Total Products: {productsTotal}</div>
          </div>
        </main>
      </div>
    </div>
  )
}
