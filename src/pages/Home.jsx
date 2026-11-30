import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { INITIAL_PRODUCTS } from '../data/products';

export default function Home() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const { addToCart } = useCart();

  const filteredProducts = INITIAL_PRODUCTS.filter(prod => {
    const matchesSearch = prod.nome.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || prod.categoria === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Danilo Store</h1>
        <Link to="/cart" className="bg-blue-600 px-4 py-2 rounded-lg">Carrinho</Link>
      </header>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Pesquisar produtos..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full p-3 bg-gray-900 rounded-lg border border-gray-800"
        />
        <select
          value={categoryFilter}
          onChange={e => setCategoryFilter(e.target.value)}
          className="p-3 bg-gray-900 rounded-lg border border-gray-800"
        >
          <option value="all">Todas as categorias</option>
          <option value="Gaming">Gaming</option>
          <option value="Tech">Tech</option>
          <option value="Casa & Cozinha">Casa & Cozinha</option>
          <option value="Moda & Estilo">Moda & Estilo</option>
          <option value="Desporto & Lazer">Desporto & Lazer</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {filteredProducts.map(prod => (
          <div key={prod.id} className="bg-gray-900 p-4 rounded-xl border border-gray-800 flex flex-col justify-between">
            <div>
              <img
                src={prod.imagem || prod.image || 'https://placehold.co/600x400/111827/9ca3af?text=Sem+Imagem'}
                alt={prod.nome || prod.name || 'Produto'}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = 'https://placehold.co/600x400/111827/9ca3af?text=Sem+Imagem';
                }}
                className="w-full h-48 object-cover rounded-lg mb-3"
              />
              <h2 className="text-lg font-semibold mb-1">{prod.nome}</h2>
              {prod.descricao && (
                <p className="text-sm text-gray-400 mb-3">{prod.descricao}</p>
              )}
              <p className="text-green-400 font-bold mb-4">
                €{Number(String(prod.preco ?? prod.price ?? 0).replace(',', '.')).toFixed(2)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => addToCart(prod)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors"
            >
              Adicionar ao Carrinho
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}