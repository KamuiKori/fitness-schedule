import MyBookings from "../components/MyBookings";

export default function ProfilePage() {
  return (
    <main className="mx-auto  w-full max-w-5xl px-6 py-8">
      <h1 className="text-3xl font-bold">Мои записи</h1>
      <MyBookings />
    </main>
  );
}