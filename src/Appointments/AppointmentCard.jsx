import { TbClockHour3Filled } from "react-icons/tb";
import { FaUserDoctor } from "react-icons/fa6";
import { FiEdit2, FiX } from "react-icons/fi";
import { useEffect, useState } from "react";

export default function AppointmentCard({ appointment, handleCancel }) {
  var days = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  var months = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
  ];
  const statusLabels = {
    reserved: "À venir",
    finished: "Terminé"
  };
  const [rdvTime, setRdvTime] = useState({
    dateTimeStart: null,
    dateTimeEnd: null,
    start: "",
    end: "",
    date: null,
    day: null,
    month: null
  });

  useEffect(() => {
    if (appointment.startTime && appointment.endTime) {
      const startDate = new Date(appointment.startTime);
      const endDate = new Date(appointment.endTime);
      const formatHours = (date) => date.getMinutes() === 0 ? `${date.getHours()}h` : `${date.getHours()}h${date.getMinutes()}`;
      setRdvTime({
        dateTimeStart: startDate,
        dateTimeEnd: endDate,
        start: formatHours(startDate),
        end: formatHours(endDate),
        date: startDate.getDate(),
        day: startDate.getDay(),
        month: startDate.getMonth()
      });
    }
  }, [appointment.startTime, appointment.endTime]);

  const professionalName = appointment.professional
    ? `Dr ${appointment.professional.firstName} ${appointment.professional.lastName}`
    : "Médecin inconnu";

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition p-5 flex items-center justify-between">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-slate-600">
          <TbClockHour3Filled className="w-5 h-5" />
          <span>
            Le {days[rdvTime.day] || ""} {rdvTime.date || ""} {months[rdvTime.month] || ""} de {rdvTime.start} à {rdvTime.end}
          </span>
        </div>
        <div className="flex items-center gap-2 text-slate-700 font-semibold">
          <FaUserDoctor className="w-5 h-5" />
          <span>{professionalName}</span>
        </div>
      </div>

      <div className="flex flex-col items-end gap-3">
        <span className={`text-white px-3 py-1 rounded-lg text-sm font-medium ${appointment.status === "reserved" ? 'bg-green-400' : 'bg-slate-400'}`}>
          {statusLabels[appointment.status] || "—"}
        </span>
        <div className="flex gap-2">
          <button
            className="flex items-center gap-1.5 text-slate-500 hover:text-slate-700 border border-slate-200 hover:border-slate-300 bg-white px-3 py-1.5 rounded-lg text-xs font-medium transition"
            onClick={() => handleEdit(appointment)}
          >
            <FiEdit2 className="w-3.5 h-3.5" />
            Modifier
          </button>
          <button
            className="flex items-center gap-1.5 text-red-400 hover:text-red-600 border border-red-100 hover:border-red-300 bg-white px-3 py-1.5 rounded-lg text-xs font-medium transition"
            onClick={() => handleCancel(appointment)}
          >
            <FiX className="w-3.5 h-3.5" />
            Annuler
          </button>
        </div>
      </div>
    </div>

    
  );
}