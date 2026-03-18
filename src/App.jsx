import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from './Authentication/Login';
import RegisterPage from './Authentication/Register';
import Home from './Home';
import UserAppointments from './Appointments/UserAppointments';
import Dashboard from "./Dashboard/Dashboard";
import Reservation from "./Reservation/Reservation";
import Schedules from "./Schedules/Schedules";
import {
  useQuery,
  useMutation,
  useQueryClient,
  QueryClient,
  QueryClientProvider
} from '@tanstack/react-query'
import ProfessionalPage from "./Professionals/ProfessionalPage";

const queryClient = new QueryClient()

function App() {

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Layout Home */}
          <Route path="/home" element={<Home />}>
            <Route index path="dashboard" element={<Dashboard />} /> 
            <Route path="professionals" element={<ProfessionalPage/>} />
            <Route path="appointments" element={<UserAppointments />} />
            <Route path="schedules" element={<Schedules />} />
            <Route path="reservations" element={ <Reservation />} />
            {/* tu peux rajouter d'autres pages ici */}
          </Route>
          <Route path="my-schedules" element={<Schedules />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;