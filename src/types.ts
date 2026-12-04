export interface Card {
   readonly id: string;
   readonly icon: string;
   flipped: boolean;
   matched?: boolean;
}
