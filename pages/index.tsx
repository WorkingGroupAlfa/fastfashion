import { GetServerSideProps } from 'next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import ProductCard from '../components/ProductCard'
import { fetchProducts } from '../server/fetchers'

export default function Home({ products }:{ products:any[] }){
  const hero = products[0] || null
  const collections = products.slice(1,4)
  return (
    <main>
      <section className="relative h-[60vh] bg-black text-white flex items-center">
        <div className="container mx-auto px-6 flex lg:gap-12">
          <div className="flex-1 py-12">
            <h1 className="text-5xl font-bold">LuxuryShop</h1>
            <p className="mt-6 max-w-xl">Curated pieces — new collections and exclusive drops.</p>
          </div>
          <div className="w-1/2 hidden lg:block">
            {hero && <img src={hero.image} alt={hero.title} className="object-cover rounded-xl w-full h-[420px]" />}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold mb-6">New Collections</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map(c => (
            <div key={c.id} className="group relative overflow-hidden rounded-2xl">
              <img src={c.image} alt={c.title} className="w-full h-64 object-cover group-hover:scale-105 transition-transform" />
              <div className="absolute bottom-4 left-4 text-white">
                <div className="font-semibold text-lg">{c.title}</div>
                <div className="text-sm opacity-80">{c.brand}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold mb-6">Featured</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </main>
  )
}

export const getServerSideProps: GetServerSideProps = async ({ req, locale }) => {
  const products = await fetchProducts()
  return { props: { ...(await serverSideTranslations(locale||'en',['common'])), products } }
}
