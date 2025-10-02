import { useState } from 'react'

export default function AdminProductEditor({ initial }: { initial?: any }){
  const [form, setForm] = useState(initial || { title: '', brand: '', price: 0, description: '', image: '', shippingRules: {} })

  function onChange(e:any){
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="bg-white rounded-xl p-4 shadow">
      <h3 className="font-semibold mb-4">Edit product</h3>
      <label className="block text-sm">Title</label>
      <input name="title" value={form.title} onChange={onChange} className="w-full border rounded p-2 mb-3" />
      <label className="block text-sm">Brand</label>
      <input name="brand" value={form.brand} onChange={onChange} className="w-full border rounded p-2 mb-3" />
      <label className="block text-sm">Price (base)</label>
      <input type="number" name="price" value={form.price} onChange={onChange} className="w-full border rounded p-2 mb-3" />
      <label className="block text-sm">Image URL</label>
      <input name="image" value={form.image} onChange={onChange} className="w-full border rounded p-2 mb-3" />
      <label className="block text-sm">Description</label>
      <textarea name="description" value={form.description} onChange={onChange} className="w-full border rounded p-2 mb-3" />
      <div className="flex gap-2">
        <button className="px-4 py-2 bg-green-800 text-white rounded">Save</button>
        <button className="px-4 py-2 bg-zinc-200 rounded">Cancel</button>
      </div>
    </div>
  )
}
