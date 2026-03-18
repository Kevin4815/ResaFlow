import Select from 'react-select'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react';
import ProfessionalsContent from '../Professionals/ProfessionalsContent';
import { useNavigate } from 'react-router-dom';

const options = [];

export default function Dashboard() {
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [selectedValue, setSelectedValue] = useState("");
  const [professionals, setProfessionals] = useState([]);
  const [isClearable, setIsClearable] = useState(true);

  const handleSubmit = () => {
    const professionalList = data.filter((p) => {
      const cityMatch = selectedValue
        ? p.city?.toLowerCase() === selectedValue.toLowerCase()
        : true;
      const searchMatch = searchInput
        ? p.specialty?.toLowerCase().includes(searchInput.toLowerCase()) ||
          p.lastName?.toLowerCase().includes(searchInput.toLowerCase())
        : true;
      return cityMatch && searchMatch;
    });
    setProfessionals(professionalList)
  };

  const handleInputChange = (event) => {
    setSearchInput(event.target.value);
  };

  const handleChange = e => {
    setSelectedValue(e ? e.value : '');
  };

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['getProfessionals'],
    queryFn: async () => {
      try {
        const res = await fetch('http://localhost:5218/api/professionals', {
          credentials: 'include'
        });
  
        if (res.status === 401) {
          navigate("/login");
          return [];
        }
  
        if (!res.ok) {
          const text = await res.text();
          throw new Error(`Erreur réseau : ${res.status} ${text}`);
        }
  
        return res.json();
      } catch (err) {
        throw new Error(`Impossible de récupérer les professionnels : ${err.message}`);
      }
    }
  });

  useEffect(() => {
    if(data) {
      data.map((item) => {
        if(!options.some(o => o.value === item.city)){
          options.push({ value: item.city, label: item.city })
        }
      })
    }
  }, [data])

  useEffect(() => {
    console.log("Professionals mis à jour :", professionals);
  }, [professionals]);

  {isLoading && <p>Chargement des professionnels...</p>}
  {isError && <p>Erreur : {error.message}</p>}
  {data && data.length === 0 && <p>Aucun professionnel trouvé.</p>}

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800">Trouvez. Réservez. Consultez.</h1>
          <p className="text-slate-500 text-sm mt-1">Recherchez un professionnel de santé près de chez vous</p>
        </div>

        <div className="flex gap-4 border border-slate-200 rounded-2xl p-4 shadow-sm bg-white">
          <input
            value={searchInput}
            onChange={handleInputChange}
            className="flex-1 border border-slate-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400"
            placeholder="Nom, spécialité..."
          />
          <div className="flex-1">
            <Select
              isClearable={isClearable}
              value={options?.filter(obj => obj.value === selectedValue)}
              onChange={handleChange}
              onInputChange={(value) => setInputValue(value)}
              menuIsOpen={inputValue.length > 0}
              styles={{
                control: (baseStyles, state) => ({
                  ...baseStyles,
                  minHeight: '50px',
                  borderRadius: '7px'
                }),
              }}
              className="rounded-lg"
              options={options}
              placeholder="Où ?"
            />
          </div>
          <button
            onClick={handleSubmit}
            className="text-white font-semibold px-6 py-3 rounded-xl transition hover:opacity-90 whitespace-nowrap"
            style={{ background: "linear-gradient(135deg, #475569 0%, #64748b 100%)" }}
          >
            Rechercher
          </button>
        </div>

        <div className="mt-8">
          <ProfessionalsContent professionals={professionals} />
        </div>

      </div>
    </div>
  );
}