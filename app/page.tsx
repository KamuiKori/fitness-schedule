import ScheduleList from "./components/ScheduleList";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-8">
      <h1 className="mb-6 text-3xl font-bold">Расписание тренировок</h1>
      <ScheduleList />
    </main>
  );
}