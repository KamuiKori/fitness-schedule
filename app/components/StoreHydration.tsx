"use client";

import { useEffect } from "react";
import { useBookingStore } from "../store/useBookingStore";

export default function StoreHydration() {
  useEffect(() => {
    useBookingStore.persist.rehydrate();
  }, []);
  return null;
}