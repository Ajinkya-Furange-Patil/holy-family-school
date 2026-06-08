import React from "react";

export const WhatsAppCTA: React.FC = () => {
  // Floating WhatsApp button targeting admissions queries
  const whatsappUrl = "https://wa.me/919876543210?text=Hello%20Holy%20Family%20School,%20I%20have%20an%20admissions%20enquiry.";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#20ba5a] text-pearl p-4 rounded-full shadow-[0_4px_16px_rgba(37,211,102,0.3)] hover:shadow-[0_8px_24px_rgba(37,211,102,0.5)] transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center group"
      aria-label="Contact us on WhatsApp"
    >
      <svg
        className="w-6 h-6 fill-current transition-transform duration-300 group-hover:rotate-12"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.29 1.98 13.827.954 11.2.952c-5.438 0-9.866 4.372-9.87 9.802 0 1.688.458 3.335 1.328 4.783L1.625 21.82l6.084-1.58-.062-.086zM17.96 14.86c-.348-.174-2.057-1.011-2.375-1.127-.318-.116-.549-.174-.779.174-.23.348-.89 1.127-1.09 1.358-.202.23-.403.26-.75.086-1.097-.534-1.897-.98-2.687-1.687-.63-.564-1.023-1.258-1.147-1.472-.124-.213-.013-.328.096-.436.1-.098.23-.26.347-.39.117-.13.156-.217.233-.362.078-.145.039-.272-.02-.39-.059-.117-.549-1.323-.75-1.808-.196-.47-.393-.403-.549-.411-.143-.008-.308-.01-.472-.01-.165 0-.433.061-.66.313-.227.252-.867.843-.867 2.057 0 1.213.89 2.383.99 2.518.099.136 1.75 2.65 4.237 3.712.592.253 1.054.404 1.414.518.595.189 1.137.162 1.565.099.478-.07 1.464-.598 1.668-1.155.203-.557.203-1.036.143-1.127-.06-.09-.22-.145-.568-.318z" />
      </svg>
      <span className="absolute right-16 bg-dark text-pearl text-[10px] tracking-wider font-sans uppercase font-semibold py-1.5 px-3 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-gold/30">
        Admissions Desk
      </span>
    </a>
  );
};
