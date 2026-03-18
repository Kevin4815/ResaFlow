import React from "react";
import { useLocation, Navigate, useNavigate } from "react-router-dom";
import { FaMapMarkerAlt, FaStethoscope, FaCalendarAlt } from "react-icons/fa";
import { MdEuro } from "react-icons/md";

export default function ProfessionalPage() {
  const location = useLocation();
  const professional = location.state?.professional;
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/home/schedules', { state: { professional } });
  };

  if (!professional) {
    return <Navigate to="/home/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">

        <div className="flex items-center gap-6 mb-8">
          <div className="relative">
            <img
              src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
              alt="avatar"
              className="w-24 h-24 rounded-2xl border-4 border-white shadow-xl object-cover bg-white"
            />
            <span
              className="absolute -bottom-2 -right-2 w-5 h-5 rounded-full border-2 border-white"
              style={{ backgroundColor: "#22c55e" }}
              title="Disponible"
            />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 leading-tight">
              Dr {professional.firstName} {professional.lastName}
            </h1>
            <p className="text-slate-500 font-medium mt-0.5">{professional.specialty}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 flex flex-col gap-4">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
              <p className="text-xs uppercase tracking-widest text-slate-400 mb-3 font-semibold">Consultation</p>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-lg" style={{ backgroundColor: "#64748b" }}>
                  <MdEuro />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">{professional.averagePrice} €</p>
                  <p className="text-xs text-slate-400">Tarif moyen</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
              <p className="text-xs uppercase tracking-widest text-slate-400 mb-3 font-semibold">Adresse</p>
              <div className="flex gap-3">
                <div className="mt-0.5 w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm flex-shrink-0" style={{ backgroundColor: "#94a3b8" }}>
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <p className="text-slate-700 font-medium">{professional.address}</p>
                  <p className="text-slate-500 text-sm">{professional.zipCode} {professional.city}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
              <p className="text-xs uppercase tracking-widest text-slate-400 mb-3 font-semibold">Spécialité</p>
              <div className="flex gap-3 items-center">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm flex-shrink-0" style={{ backgroundColor: "#94a3b8" }}>
                  <FaStethoscope />
                </div>
                <p className="text-slate-700 font-medium">{professional.specialty}</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex-1">
              <p className="text-xs uppercase tracking-widest text-slate-400 mb-4 font-semibold">Présentation</p>
              <p className="text-slate-600 leading-relaxed text-sm">
                {professional.presentation}
              </p>
            </div>

            <div
              className="rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
              style={{ background: "linear-gradient(135deg, #475569 0%, #64748b 100%)" }}
            >
              <div>
                <p className="text-white font-semibold text-lg">Prendre rendez-vous</p>
                <p className="text-slate-300 text-sm mt-0.5">Consultez les disponibilités en temps réel</p>
              </div>
              <button
                onClick={handleClick}
                className="flex items-center gap-2 bg-white font-semibold px-6 py-3 rounded-xl shadow-md transition hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
                style={{ color: "#475569" }}
              >
                <FaCalendarAlt />
                Voir le planning
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}