import { useQuery } from '@tanstack/react-query'
import AppointmentCard from '../Appointments/AppointmentCard'
import { useEffect, useState } from 'react'
import PopUp from '../Popup/popup'
import { TbClockHour3Filled } from "react-icons/tb";
import { FaUserDoctor } from "react-icons/fa6";

export default function Reservation() {
  const { isLoading, isError, error, data } = useQuery({
    queryKey: ['getAppointments'],
    queryFn: async () => {
      try {
        const res = await fetch('http://localhost:5218/api/appointments', {
          credentials: 'include',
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
        throw new Error(`Impossible de récupérer les rendez-vous : ${err.message}`);
      }
    }
  });

  const [showPopUp, setShowPopUp] = useState(false)

  const handleConfirm = () => {
    setShowPopUp(false)
  }

  const handleCancel = () => {
    setShowPopUp(true)
  }

  useEffect(() => {
    console.log('data', data)
  }, [data])

  if (isLoading) return <p>Chargement...</p>;
  if (isError) return <p>Une erreur est survenue : {error.message}</p>;

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800">Mes rendez-vous</h1>
          <p className="text-slate-500 text-sm mt-1">Retrouvez l'ensemble de vos réservations</p>
        </div>

        <div className="flex flex-col gap-3">
          {data.map((item) => <AppointmentCard key={item.id} appointment={item} handleCancel={handleCancel} />)}
        </div>

      </div>

      <PopUp showPopUp={showPopUp} closePopUp={() => setShowPopUp(false)}>
        <h2 className="text-lg font-semibold mb-5 text-center text-slate-800">
          Souhaitez-vous vraiment annuler le rendez-vous ?
        </h2>
        <div className="bg-slate-50 rounded-xl p-4 mb-5 flex flex-col gap-3">
          <p className="text-slate-700">
            Vous êtes sur le point d'annuler votre rendez-vous avec <strong>Dr Jean Dupont</strong>.
          </p>
          <p className="text-slate-700">
            Date : <strong>25 mars 2026</strong>
          </p>
          <p className="text-slate-700">
            Horaire : <strong>14h00 - 14h30</strong>
          </p>
          <p className="text-red-600 font-semibold">
            Attention : cette action est définitive et le rendez-vous sera supprimé de votre calendrier.
          </p>
        </div>
        <button
            className="mt-4 bg-slate-500 text-white px-4 py-2 mr-4 rounded"
            onClick={handleConfirm}
          >
            Annuer le rendez-vous
          </button>
      </PopUp>
    </div>
  )
}