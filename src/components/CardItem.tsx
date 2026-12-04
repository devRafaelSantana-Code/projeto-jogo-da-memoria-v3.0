import { memo } from "react";
import { type Card } from "../types";

interface CardItemProps {
   card: Card;
   onClick: (card: Card) => void;
}

export const CardItem = memo(function CardItem({
   card,
   onClick,
}: CardItemProps) {
   return (
      <button
         type="button"
         onClick={() => onClick(card)}
         aria-label={card.flipped ? `Carta ${card.icon}` : "Carta oculta"}
         aria-pressed={card.flipped}
         className={`w-full h-full aspect-square max-h-[8.5dvh] sm:max-h-[10.5dvh] md:max-h-[11dvh] relative transition-transform duration-500 cursor-pointer transform-3d border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded-lg sm:rounded-xl md:rounded-[20px] ${
            card.flipped ? "rotate-y-180" : ""
         }`}
      >
         <span className="w-full h-full inset-0 absolute flex justify-center items-center rounded-lg sm:rounded-xl md:rounded-[20px] shadow-[2px_2px_8px_rgba(0,0,0,0.4)] md:shadow-[4px_4px_12px_rgba(0,0,0,0.4)] backface-hidden rotate-y-180 bg-[#123]">
            <img
               className="w-[65%] h-[65%] object-contain pointer-events-none"
               src={`/assets/images/${card.icon}.png`}
               alt=""
               draggable={false}
            />
         </span>

         <span
            aria-hidden="true"
            className="w-full h-full inset-0 absolute flex justify-center items-center rounded-lg sm:rounded-xl md:rounded-[20px] shadow-[2px_2px_8px_rgba(0,0,0,0.4)] md:shadow-[4px_4px_12px_rgba(0,0,0,0.4)] backface-hidden text-white font-medium text-xl md:text-4xl drop-shadow-[0_0_20px_rgba(0,0,0,0.31)] bg-[#5e0] transition-colors ease-in-out duration-200 hover:bg-[#e92]"
         >
            &lt;/&gt;
         </span>
      </button>
   );
});
