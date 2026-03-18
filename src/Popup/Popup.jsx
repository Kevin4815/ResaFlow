function PopUp({ showPopUp, closePopUp, children }) {
    if (!showPopUp) return null;
  
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
        <div className="bg-white p-6 rounded-lg shadow-lg text-center min-w-[300px]">
          {children}
  
          <button
            className="mt-4 bg-slate-300 text-white px-4 py-2 rounded"
            onClick={closePopUp}
          >
            Fermer
          </button>
        </div>
      </div>
    );
  }
  
  export default PopUp;