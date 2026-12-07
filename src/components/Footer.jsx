//<!-- Quentin Jackson, 12/6/26 -->

  //<!-- Just the layout for the footer and the reset button to start a new game -->
export default function Footer({ onReset }) {
    return (
      <footer className="border-[3px] border-black bg-[#cfe0f3] px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <h3 className="text-sm sm:text-lg font-bold text-[#ff00ff] text-center sm:text-left">
          Retry with a new word?
        </h3>
        
        <button
          onClick={onReset}
          className="w-full sm:w-36 h-11 rounded-full bg-[#ea9999] border-[3px] border-black text-base sm:text-lg font-bold text-black uppercase cursor-pointer transition hover:brightness-95 active:scale-95"
        >
          RESET
        </button>
      </footer>
    );
  }