import Image from 'next/image'
import Link from 'next/link'

export default function ProductCard({ product, showAdd = true }:{ product:any, showAdd?:boolean }){
  return (
    <article className="bg-white rounded-2xl shadow p-4 flex flex-col">
      <div className="relative h-56 rounded-lg overflow-hidden">
        <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
      </div>
      <div className="mt-3 flex-1">
        <h3 className="font-semibold text-lg">{product.title}</h3>
        <p className="text-sm text-zinc-500">{product.brand} • {product.style}</p>
        <p className="mt-2 text-sm text-zinc-600 line-clamp-3">{product.description}</p>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div>
          <div className="text-sm text-zinc-500">{new Intl.NumberFormat('en-US',{style:'currency',currency:product.currency}).format(product.basePrice)}</div>
        </div>
        <Link href={`/product/${product.id}`}><a className="px-4 py-2 rounded-xl bg-black text-white text-sm">View</a></Link>
      </div>
    </article>
  )
}
