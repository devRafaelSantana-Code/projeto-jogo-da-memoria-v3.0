import { useEffect, useRef } from "react";
import { formatTime } from "../utils/gameHelpers";

interface GameOverModalProps {
   moves: number;
   seconds: number;
   onRestart: () => void;
}

export function GameOverModal({
   moves,
   seconds,
   onRestart,
}: GameOverModalProps) {
   const restartButtonRef = useRef<HTMLButtonElement>(null);

   useEffect(() => {
      restartButtonRef.current?.focus();
   }, []);

   return (
      <div
         role="dialog"
         aria-modal="true"
         aria-labelledby="game-over-title"
         className="fixed inset-0 w-full h-dvh bg-black/80 backdrop-blur-xs flex flex-col justify-center items-center z-50 px-4"
      >
         <h2
            id="game-over-title"
            className="text-white text-3xl md:text-[40px] text-center max-w-75 md:max-w-200 font-normal leading-normal"
         >
            Parabéns, você completou o jogo!
         </h2>

         <div className="text-white/90 text-sm md:text-lg mt-4 flex flex-col items-center gap-1">
            <p>
               Precisou de{" "}
               <strong className="text-[#5e0] font-bold">{moves}</strong>{" "}
               movimentos
            </p>
            <p>
               Tempo total:{" "}
               <strong className="text-[#14cde6] font-bold">
                  {formatTime(seconds)}
               </strong>
            </p>
         </div>

         <button
            ref={restartButtonRef}
            type="button"
            onClick={onRestart}
            className="text-white text-sm md:text-xl font-[Righteous,sans-serif] bg-linear-150 from-[#14cde6] to-[#ae0cee] mt-8 md:mt-12 px-6 py-3 md:px-8 md:py-4 border-0 rounded-[30px] transition-all duration-300 hover:scale-105 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer shadow-md"
         >
            Jogar novamente
         </button>
      </div>
   );
}
