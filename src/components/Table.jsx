import React from 'react'
export default function Table({columns, data, actions}) {
  return (
    <table className="w-full table-auto">
      <thead><tr>{columns.map(c=> <th key={c.accessor} className="text-left p-2">{c.header}</th>)}</tr></thead>
      <tbody>
        {data.length===0 && <tr><td colSpan={columns.length} className="p-4 text-center">No results</td></tr>}
        {data.map(row=>(
          <tr key={row.id} className="border-t">
            {columns.map(c=> <td key={c.accessor} className="p-2">{c.cell ? c.cell(row) : row[c.accessor]}</td>)}
            {actions && <td className="p-2">{actions(row)}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
