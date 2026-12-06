"use client";

import { useBookingStore } from "../store/useBookingStore";

function BookButton({ id }: { id: string }) {
  const bookedIds = useBookingStore((state) => state.bookedIds);
  const book = useBookingStore((state) => state.book);
  const cancel = useBookingStore((state) => state.cancel);

  const isBooked = bookedIds.includes(id);

  return (
    <button
      onClick={() => {
        if (isBooked) {
            cancel(id);
        } else {
            book(id);
        }
      }}
      className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
    >
      {isBooked ? "Отменить запись" : "Записаться"}
    </button>
  );
}

export default BookButton;