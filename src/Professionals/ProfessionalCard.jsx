import { Navigate, useNavigate } from "react-router-dom";


export default function ProfessionalCard({ professional}) {

    const navigate = useNavigate();

    const handleClick = () => {
      navigate("/home/professionals", { state: { professional } });
    };

    return (
      <div
        className="flex items-center p-4 mt-4 mb-4 bg-white rounded-lg shadow-sm hover:shadow-md cursor-pointer transition-shadow"
        onClick={handleClick}
      >
        <img
          src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
          alt="avatar"
          className="w-16 h-16 rounded-full object-cover mr-4"
        />
    
        <div className="flex flex-col">
          <h2 className="text-lg font-semibold text-slate-700">
            {professional.firstName} {professional.lastName}
          </h2>
          <p className="text-slate-500">{professional.specialty}</p>
          <p className="text-slate-400 text-sm">
            {professional.address}, {professional.city}
          </p>
        </div>
      </div>
    );
  }