import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from "@fullcalendar/interaction"
import { useLocation, useNavigate } from "react-router-dom";
import { useQueryClient, useMutation, useQuery } from '@tanstack/react-query'
import PopUp from '../Popup/popup';
import { useEffect, useState } from 'react';
import frLocale from '@fullcalendar/core/locales/fr'
import { TbClockHour3Filled } from "react-icons/tb";
import { FaUserDoctor } from "react-icons/fa6";

export default function Schedules() {
  const queryClient = useQueryClient()
  var days = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  var months = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
  ];
  const navigate = useNavigate();
  const location = useLocation();
  const professional = location.state?.professional;
  const [isCreated, setIsCreated] = useState(false)
  const [showPopUp, setShowPopUp] = useState(false)
  const [rdvTime, setRdvTime] = useState({ dateTimeStart: null, dateTimeEnd: null, start: null, end: null, date: null, day: null, month: null })

  function toLocalISOString(date) {
    const offset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() - offset).toISOString().slice(0, -1);
  }

  function generateEvents(data) {
    return data.map(appointment => ({
      start: appointment.startTime,
      end: appointment.endTime,
      color: appointment.isOwner ? "#22c55e" : "#ef4444"
    }));
  }

  const { data, isError, error } = useQuery({
    queryKey: ['getAppointments'],
    queryFn: async () => {
      try {
        const res = await fetch(`http://localhost:5218/api/professional-schedule/${professional.id}`, {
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
        throw new Error(`Impossible de récupérer le planning : ${err.message}`);
      }
    }
  });

  const mutation = useMutation({
    mutationFn: async (newAppointment) => {
      try {
        const res = await fetch('http://localhost:5218/api/appointment', {
          credentials: 'include',
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(newAppointment)
        });
  
        if (!res.ok) {
          const text = await res.text();
          throw new Error(`Erreur serveur ${res.status} : ${text}`);
        }
  
        return res.json();
      } catch (err) {
        throw new Error(err.message || "Erreur réseau inconnue");
      }
    },
    onSuccess: async (data) => {
      if (data.created) {
        setIsCreated(true);
        await queryClient.invalidateQueries({ queryKey: ['getAppointments'] });
      }
    },
    onError: (error) => {
      console.error("Erreur lors de la création du rendez-vous :", error);
    },
  });

  useEffect(() => {
    console.log(data);
  })

  const handleSelect = (info) => {
    const start = info.start.getMinutes() === 0 ? info.start.getHours() + "h" : info.start.getHours() + "h" + info.start.getMinutes()
    const end = info.end.getMinutes() === 0 ? info.end.getHours() + "h" : info.end.getHours() + "h" + info.end.getMinutes()
    const date = info.start.getDate()
    const month = info.start.getMonth();
    const day = info.start.getDay();
    setRdvTime({ ...rdvTime, dateTimeStart: info.start, dateTimeEnd: info.end, start: start, end: end, date: date, day: day, month: month });
    setShowPopUp(true)
  }

  const handleConfirm = () => {
    setShowPopUp(false)
    mutation.mutate({
      professionalId: professional.id,
      startTime: toLocalISOString(rdvTime.dateTimeStart),
      endTime: toLocalISOString(rdvTime.dateTimeEnd),
      status: "Reserved",
      createdAt: toLocalISOString(new Date()),
      updatedAt: toLocalISOString(new Date())
    })
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800">
            Planning du Dr {professional.firstName} {professional.lastName}
          </h2>
          <p className="text-slate-500 text-sm mt-1">Sélectionnez un créneau pour prendre rendez-vous</p>
        </div>

        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="flex items-center gap-2 bg-white border border-slate-100 rounded-xl px-4 py-2 shadow-sm">
            <span className="w-3 h-3 rounded-full bg-red-500 inline-block"></span>
            <span className="text-sm text-slate-600 font-medium">Créneau déjà pris</span>
          </div>
          <div className="flex items-center gap-2 bg-white border border-slate-100 rounded-xl px-4 py-2 shadow-sm">
            <span className="w-3 h-3 rounded-full bg-green-500 inline-block"></span>
            <span className="text-sm text-slate-600 font-medium">Mes rendez-vous</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
          {data && (
            <FullCalendar
              plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
              initialView="timeGridWeek"
              weekends={false}
              selectable={true}
              select={handleSelect}
              locale={frLocale}
              slotMinTime="08:00:00"
              slotMaxTime="20:00:00"
              slotDuration="00:30:00"
              expandRows={true}
              eventClick={(info) => { console.log('Rendez-vous existant cliqué :', info.event); }}
              events={generateEvents(data)}
              headerToolbar={{
                left: 'prev,next today',
                center: 'title',
                right: 'timeGridWeek,timeGridDay'
              }}
            />
          )}
        </div>

      </div>

      <PopUp showPopUp={showPopUp} closePopUp={() => setShowPopUp(false)}>
        <h2 className="text-lg font-semibold mb-5 text-center text-slate-800">
          Souhaitez-vous confirmer le rendez-vous ?
        </h2>
        <div className="bg-slate-50 rounded-xl p-4 mb-5 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm flex-shrink-0" style={{ backgroundColor: "#64748b" }}>
              <TbClockHour3Filled />
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Date & heure</p>
              <p className="text-slate-700 font-medium">
                Le {days[rdvTime.day]} {rdvTime.date} {months[rdvTime.month]} à {rdvTime.start}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm flex-shrink-0" style={{ backgroundColor: "#94a3b8" }}>
              <FaUserDoctor />
            </div>
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Médecin</p>
              <p className="text-slate-700 font-semibold">
                Dr {professional.firstName} {professional.lastName}
              </p>
            </div>
          </div>
        </div>
        <button
          className="w-full text-white font-semibold px-4 py-3 rounded-xl transition hover:opacity-90"
          style={{ background: "linear-gradient(135deg, #475569 0%, #64748b 100%)" }}
          onClick={handleConfirm}
        >
          Confirmer le rendez-vous
        </button>
      </PopUp>

      <PopUp showPopUp={isCreated} closePopUp={() => setIsCreated(false)}>
        <div className="flex flex-col items-center text-center">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
            style={{ backgroundColor: "#dcfce7" }}
          >
            <span className="text-green-500 text-2xl">✓</span>
          </div>
          <h2 className="text-lg font-bold text-slate-800 mb-2">Rendez-vous confirmé !</h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            Votre rendez-vous avec le{" "}
            <strong className="text-slate-700">Dr {professional.firstName} {professional.lastName}</strong>{" "}
            est confirmé pour le{" "}
            <strong className="text-slate-700">{days[rdvTime.day]} {rdvTime.date} {months[rdvTime.month]} à {rdvTime.start}</strong>.
          </p>
        </div>
      </PopUp>

    </div>
  )
}