import { useState, useEffect, useCallback, useRef } from "react";
import { type Card } from "../types";
import { TECHS, shuffleCards } from "../utils/gameHelpers";

const FLIP_DELAY_MS = 1000;

function createDeck(): Card[] {
   const deck = TECHS.flatMap((tech) => [
      { id: `${tech}-1`, icon: tech, flipped: false },
      { id: `${tech}-2`, icon: tech, flipped: false },
   ]);

   return shuffleCards(deck);
}

export function useMemoryGame() {
   const [cards, setCards] = useState<Card[]>(createDeck);
   const [firstCardId, setFirstCardId] = useState<string | null>(null);
   const [lockMode, setLockMode] = useState(false);
   const [gameOver, setGameOver] = useState(false);
   const [moves, setMoves] = useState(0);
   const [seconds, setSeconds] = useState(0);
   const [gameStarted, setGameStarted] = useState(false);

   const flipTimeoutRef = useRef<number | null>(null);

   const clearFlipTimeout = useCallback(() => {
      if (flipTimeoutRef.current !== null) {
         window.clearTimeout(flipTimeoutRef.current);
         flipTimeoutRef.current = null;
      }
   }, []);

   const startGame = useCallback(() => {
      clearFlipTimeout();
      setCards(createDeck());
      setFirstCardId(null);
      setLockMode(false);
      setGameOver(false);
      setMoves(0);
      setSeconds(0);
      setGameStarted(false);
   }, [clearFlipTimeout]);

   useEffect(() => {
      return clearFlipTimeout;
   }, [clearFlipTimeout]);

   useEffect(() => {
      if (!gameStarted || gameOver) return;

      const timer = window.setInterval(() => {
         setSeconds((prev) => prev + 1);
      }, 1000);

      return () => window.clearInterval(timer);
   }, [gameStarted, gameOver]);

   const handleCardClick = useCallback(
      (clickedCard: Card) => {
         if (
            lockMode ||
            clickedCard.flipped ||
            clickedCard.id === firstCardId
         ) {
            return;
         }

         if (!gameStarted) {
            setGameStarted(true);
         }

         const updatedCards = cards.map((card) =>
            card.id === clickedCard.id ? { ...card, flipped: true } : card,
         );
         setCards(updatedCards);

         if (!firstCardId) {
            setFirstCardId(clickedCard.id);
            return;
         }

         const firstCard = cards.find((card) => card.id === firstCardId);
         if (!firstCard) return;

         setLockMode(true);
         setMoves((prev) => prev + 1);

         if (firstCard.icon === clickedCard.icon) {
            setFirstCardId(null);
            setLockMode(false);

            if (updatedCards.every((card) => card.flipped)) {
               setGameOver(true);
            }
            return;
         }

         const currentFirstId = firstCard.id;
         const currentSecondId = clickedCard.id;

         flipTimeoutRef.current = window.setTimeout(() => {
            setCards((prevCards) =>
               prevCards.map((card) =>
                  card.id === currentFirstId || card.id === currentSecondId
                     ? { ...card, flipped: false }
                     : card,
               ),
            );
            setFirstCardId(null);
            setLockMode(false);
            flipTimeoutRef.current = null;
         }, FLIP_DELAY_MS);
      },
      [cards, firstCardId, gameStarted, lockMode],
   );

   return {
      cards,
      moves,
      seconds,
      gameOver,
      startGame,
      handleCardClick,
   };
}
