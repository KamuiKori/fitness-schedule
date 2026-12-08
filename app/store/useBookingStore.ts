import { create } from "zustand";
import { persist } from "zustand/middleware";

type BookingState = {
  bookedIds: string[];
  book: (id: string) => void;
  cancel: (id: string) => void;
};

export const useBookingStore = create<BookingState>()(
  persist(
    (set) => ({
      bookedIds: [],
      book: (id) =>
        set((state) => {
          if (state.bookedIds.includes(id)) return state;
          return { bookedIds: [...state.bookedIds, id] };
        }),
      cancel: (id) =>
        set((state) => ({
          bookedIds: state.bookedIds.filter((bookedId) => bookedId !== id),
        })),
    }),
    { name: "bookings", skipHydration: true }
  )
);