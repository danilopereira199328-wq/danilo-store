import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { useCart } from '../context/CartContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export default function Cart() {
  const { cart, removeFromCart, total } = useCart();
  const [loading, setLoading] = useState(false);

 const handleCheckout = async () => {
  if (cart.length === 0 || loading) return;

  setLoading(true);
  try {
    const response = await fetch(`${API_URL}/create-checkout-session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cart }), // Envia o cart diretamente
    });

    const data = await response.json();

    if (!response.ok || !data.url) {
      throw new Error(data.error || 'Não foi possível iniciar o pagamento.');
    }

    window.location.href = data.url;
  } catch (err) {
    toast.error(err.message || 'Erro ao comunicar com o servidor de pagamento.');
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-gray-950 text-white p-8">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Carrinho</h1>
        <Link to="/" className="text-blue-400 hover:underline">Voltar às Compras</Link>
      </header>

      {cart.length === 0 ? (
        <p className="text-gray-400">O teu carrinho está vazio.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => {
            const precoUnit = Number(String(item.preco ?? item.price ?? 0).replace(',', '.')) || 0;
            const qtd = Number(item.quantity ?? item.quantidade ?? 1) || 1;

            return (
              <div key={item.id} className="bg-gray-900 p-4 rounded-xl flex justify-between items-center">
                <div>
                  <h2 className="font-bold">{item.nome || item.name}</h2>
                  <p className="text-gray-400">Qtd: {qtd} x €{precoUnit.toFixed(2)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-400"
                >
                  Remover
                </button>
              </div>
            );
          })}

          <div className="text-right mt-6 space-y-4">
            <p className="text-2xl font-bold">Total: €{total.toFixed(2)}</p>
            <button
              type="button"
              onClick={handleCheckout}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              {loading ? 'A redirecionar para o Stripe...' : 'Finalizar Compra com Stripe'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}