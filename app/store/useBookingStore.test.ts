import { beforeEach, expect, it } from "vitest";
import { useBookingStore } from "./useBookingStore";

beforeEach(() => {
    useBookingStore.setState({ bookedIds: [] });
});

it("book добавляет id в bookedIds", () => {
    useBookingStore.getState().book("1");
    expect(useBookingStore.getState().bookedIds).toEqual(["1"]);
});

it("cancel убирает id из bookedIds", () => {
    useBookingStore.getState().book("1");
    useBookingStore.getState().book("2");
    useBookingStore.getState().cancel("1");
    expect(useBookingStore.getState().bookedIds).toEqual(["2"]);
});

it("book не добавляет один id дважды", () => {
    useBookingStore.getState().book("1");
    useBookingStore.getState().book("1");
    expect(useBookingStore.getState().bookedIds).toEqual(["1"]);
});