import React from 'react'
export default function Button({children, onClick, variant='primary', className='', ...props}){
  const base = 'px-3 py-1 rounded'
  const cls = variant==='danger' ? base + ' bg-red-600 text-white' : base + ' bg-blue-600 text-white'
  return <button onClick={onClick} className={cls + ' ' + className} {...props}>{children}</button>
}
