export const TECHS = [
   "bootstrap",
   "css",
   "electron",
   "firebase",
   "html",
   "javascript",
   "jquery",
   "mongo",
   "node",
   "react",
] as const;

export type TechName = (typeof TECHS)[number];

export function shuffleCards<T>(items: readonly T[]): T[] {
   const shuffled = [...items];

   for (let i = shuffled.length - 1; i > 0; i--) {
      const randomIndex = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[randomIndex]] = [
         shuffled[randomIndex],
         shuffled[i],
      ];
   }

   return shuffled;
}

export function formatTime(totalSeconds: number): string {
   const safeSeconds = Math.max(0, Math.floor(totalSeconds));
   const minutes = Math.floor(safeSeconds / 60);
   const seconds = safeSeconds % 60;

   return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
