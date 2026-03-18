import ProfessionalCard from "./ProfessionalCard";


export default function ProfessionalsContent({professionals}) {
  return (
    <div>
      { professionals.length > 0 && <p className="m-2">{professionals.length} résultats</p>}
        { professionals.map((item, index) => {
            return <ProfessionalCard key={index} professional={item} />
        }) }
       
    </div>
  )
}