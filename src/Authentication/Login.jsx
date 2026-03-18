import { useState } from "react"
import { Link } from "react-router-dom"
import {
    useQuery,
    useMutation,
    useQueryClient,
    QueryClient,
    QueryClientProvider
  } from '@tanstack/react-query'
import { useNavigate } from "react-router-dom";

export default function LoginPage() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [isUserWrong, setIsUserWrong] = useState(false)

    const mutation = useMutation({
        queryKey: ['login'],
        mutationFn: async (user) => {
          try {
            const response = await fetch('http://localhost:5218/api/login', {
              method: 'POST',
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(user),
              credentials: 'include'
            });
      
            if (!response.ok) {
              const text = await response.text();
              throw new Error(`Erreur serveur (${response.status}): ${text || 'réponse vide'}`);
            }
      
            const data = await response.json();
      
            if (typeof data.success === 'undefined') {
              throw new Error('Réponse inattendue du serveur');
            }
      
            return data;
          } catch (err) {
            throw new Error(err.message || 'Erreur réseau inconnue');
          }
        },
        onSuccess: (res) => {
          if (res.success) {
            setIsUserWrong(false);
            navigate("/home");
          } else {
            setIsUserWrong(true);
          }
        },
        onError: (error) => {
          console.error("Erreur :", error);
          setIsUserWrong(true);
        },
      });

    async function handleLogin(e){
        e.preventDefault()

        mutation.mutate({ Email: email, Password: password })
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-slate-600 to-slate-400 p-4">
            <div className="bg-white shadow-lg rounded-2xl w-full max-w-md p-8">
                
                {/* Header */}
                <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">Connexion</h1>
                <p className="text-gray-500 text-center mb-6">Ravis de vous revoir !</p>

                {/* Formulaire */}
                <form className="space-y-4" onSubmit={handleLogin}>
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400"
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Mot de passe"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400"
                    />

                    <button
                        type="submit"
                        className="w-full py-3 bg-slate-600 hover:bg-slate-700 text-white font-semibold rounded-lg transition-colors"
                    >
                        Connexion
                    </button>
                </form>

                {isUserWrong ? <p className="rounded text-center bg-red-600 mt-4 text-white">Le nom d'utilisateur ou le mot de passe sont incorrect</p>: null}

                {/* Footer */}
                <p className="text-gray-500 text-center mt-6">
                    Pas encore de compte ?{" "}
                    <Link to="/register" className="text-slate-600 font-medium hover:underline">
                        S'enregistrer
                    </Link>
                </p>

            </div>
        </div>
    )
}