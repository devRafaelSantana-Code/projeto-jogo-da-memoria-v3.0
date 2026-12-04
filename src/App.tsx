import { useMemoryGame } from "./hooks/useMemoryGame";
import { CardItem } from "./components/CardItem";
import { GameOverModal } from "./components/GameOverModal";
import { formatTime } from "./utils/gameHelpers";

export default function App() {
   const { cards, moves, seconds, gameOver, startGame, handleCardClick } =
      useMemoryGame();

   return (
      <div className="h-dvh w-full bg-linear-150 from-[#14cde6] to-[#ae0cee] font-[Righteous,sans-serif] flex flex-col justify-between items-center select-none overflow-hidden">
         <header className="w-full flex flex-col items-center mt-6 md:mt-10 shrink-0 gap-2 md:gap-3">
            <h1 className="text-center text-white text-2xl sm:text-3xl md:text-5xl font-normal tracking-wide drop-shadow-[0_5px_5px_rgba(0,0,0,0.33)]">
               Jogo da memória
            </h1>

            <div
               aria-live="polite"
               className="flex items-center gap-4 sm:gap-6 text-white text-xs sm:text-sm md:text-lg bg-black/20 px-4 sm:px-6 py-1 sm:py-1.5 rounded-full shadow-inner drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]"
            >
               <span>
                  Movimentos:{" "}
                  <strong className="font-bold text-[#5e0]">{moves}</strong>
               </span>

               <span aria-hidden="true" className="w-px h-4 bg-white/30" />

               <span>
                  Tempo:{" "}
                  <strong className="font-bold text-[#14cde6]">
                     {formatTime(seconds)}
                  </strong>
               </span>
            </div>
         </header>

         <main className="w-full grow flex items-center justify-center p-4 sm:p-6 min-h-0 overflow-hidden">
            <section
               aria-label="Tabuleiro do jogo da memória"
               className="w-full max-w-65 sm:max-w-xs md:max-w-lg lg:max-w-xl grid grid-cols-4 gap-2.5 md:gap-4 place-items-center"
            >
               {cards.map((card) => (
                  <CardItem
                     key={card.id}
                     card={card}
                     onClick={handleCardClick}
                  />
               ))}
            </section>
         </main>

         {gameOver && (
            <GameOverModal
               moves={moves}
               seconds={seconds}
               onRestart={startGame}
            />
         )}

         <footer className="flex justify-center items-center w-full h-14 md:h-16 font-sans font-semibold text-[10px] sm:text-xs text-white bg-black/30 drop-shadow-[0_0_5px_rgba(0,0,0,0.31)] shrink-0">
            Criado por Dev. Rafael Santana
         </footer>
      </div>
   );
}
