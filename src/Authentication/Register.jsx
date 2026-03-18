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

export default function RegisterPage() {

    const navigate = useNavigate();

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [isCreated, setIsCreated] = useState(false)
    const [isPassDifferent, setIsPassDifferent] = useState(false)
    const [isDifferent, setIsDifferent] = useState(false)


    const mutation = useMutation({
        queryKey: ['register'],
        mutationFn: (newUser) => fetch('http://localhost:5218/api/register', 
            { 
                method: 'POST', 
                headers: {
                    "Content-Type": "application/json",
                  },
                body: JSON.stringify(newUser)
            }).then(res => {
          if (!res.ok) throw new Error('Failed to fetch');
          return res.json()
        }),
        onSuccess: (data) => {
            if(data.created){
                setName("");
                setEmail("");
                setPassword("");
                setConfirmPassword("");
                setIsCreated(true);
                setIsDifferent(false);
    
                setTimeout(() => {
                    setIsCreated(false);
                    navigate("/login")
                }, 2000);
        
                console.log("Utilisateur créé !");
            } else if (data.alreadyExist) {
                // Compte existant → afficher un message dans l'UI
                setIsDifferent(true)
            }
          },
          onError: (error) => {
            console.error("Erreur :", error);
          },
        refetchOnWindowFocus: false,
        enabled: false 
      });

    async function handleLogin(e){
        e.preventDefault()
        const now = new Date();
        const dateString = now.toISOString();
        const mysqlDate = dateString.split('T')[0];

        if(password === confirmPassword){
            mutation.mutate({
                name: "Pierre dupont",
                email: email,
                password: password,
                role: "technicien",
                created_at: mysqlDate,
                updated_at: mysqlDate,
                isActive: true
            })
        }
        else {
            setIsPassDifferent(true);
            setTimeout(() => {
                setIsPassDifferent(false);
            }, 2000);
        }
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
                        type="text"
                        name="name"
                        placeholder="Nom complet"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400"
                    />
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

                    <input
                        type="password"
                        name="confirm-password"
                        placeholder="Confirmez mot de passe"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400"
                    />

                    <button
                        type="submit"
                        className="w-full py-3 bg-slate-600 hover:bg-slate-700 text-white font-semibold rounded-lg transition-colors"
                    >
                        Connexion
                    </button>
                </form>

                {isCreated ? <p className="rounded text-center bg-green-500 mt-4 text-white">Compte créer avec succès !</p>: null}
                {isPassDifferent ? <p className="rounded text-center bg-red-600 mt-4 text-white">Les mots de passe ne correspondent pas</p>: null}
                {isDifferent ? <p className="rounded text-center bg-red-600 mt-4 text-white">Un compte est déjà associé à cette adresse e-mail</p>: null}

                {/* Footer */}
                <p className="text-gray-500 text-center mt-4">
                    Déjà inscrit ?{" "}
                    <Link to="/login" className="text-slate-600 font-medium hover:underline">
                        Se connecter
                    </Link>
                </p>
            </div>
        </div>
    )
}