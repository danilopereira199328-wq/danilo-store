import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase'; // ajusta para o caminho real do teu ficheiro
import { useCart } from '../context/CartContext';

export default function Success() {
  const { cart, total, clearCart } = useCart();
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [saved, setSaved] = useState(false);
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    const finalizeOrder = async () => {
      try {
        if (sessionId && cart.length > 0) {
          const orderRef = doc(db, 'orders', sessionId);
          await setDoc(
            orderRef,
            {
              sessionId,
              items: cart,
              total: Number(total.toFixed(2)),
              currency: 'EUR',
              status: 'paid',
              createdAt: serverTimestamp(),
            },
            { merge: true }
          );
          setSaved(true);
        }
      } catch (err) {
        console.error('Erro ao guardar encomenda no Firestore:', err);
      } finally {
        if (clearCart) {
          clearCart();
        }
      }
    };

    finalizeOrder();
  }, [sessionId, cart, total, clearCart]);

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center space-y-5">
        <div className="w-16 h-16 mx-auto rounded-full bg-green-600/20 text-green-400 flex items-center justify-center text-3xl font-bold">
          ✓
        </div>

        <h1 className="text-2xl font-bold">Compra Concluída!</h1>

        <p className="text-gray-400 text-sm">
          O teu pagamento foi processado com sucesso.
          {saved ? ' A encomenda ficou registada.' : ''}
        </p>

        {sessionId && (
          <p className="text-xs text-gray-500 break-all bg-gray-950 p-3 rounded-lg border border-gray-800">
            Referência: {sessionId}
          </p>
        )}

        <Link
          to="/"
          className="inline-block w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
        >
          Voltar à Loja
        </Link>
      </div>
    </div>
  );
}