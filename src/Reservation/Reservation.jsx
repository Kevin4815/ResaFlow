import { useQuery } from '@tanstack/react-query'
import AppointmentCard from '../Appointments/AppointmentCard'
import { useEffect, useState } from 'react'

export default function Reservation() {
  const { isPending, error, data } = useQuery({
    queryKey: ['getAppointments'],
    queryFn: async () => {
      const res = await fetch('http://localhost:5218/api/appointments', {
        credentials: 'include',
      })
      if (res.status === 401) navigate("/login");
      if (!res.ok) throw new Error('Network error');
      return res.json();
    }
  })

  useEffect(() => {
    console.log('data', data)
  }, [data])

  if (isPending) return 'Loading...'
  if (error) return 'An error has occurred: ' + error.message

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800">Mes rendez-vous</h1>
          <p className="text-slate-500 text-sm mt-1">Retrouvez l'ensemble de vos réservations</p>
        </div>

        <div className="flex flex-col gap-3">
          {data.map((item) => <AppointmentCard key={item.id} appointment={item} />)}
        </div>

      </div>
    </div>
  )
}