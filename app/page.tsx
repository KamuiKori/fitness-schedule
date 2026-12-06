import { classes } from "./data/classes";
import ClassCard from "./components/ClassCard";
import MyBookings from "./components/MyBookings";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-8">
      <h1 className="text-3xl font-bold">Расписание тренировок</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {classes.map((gymClass) => (
          <ClassCard key={gymClass.id} {...gymClass} />
        ))}
      </div>
      <h1 className="text-3xl font-bold">Мои записи</h1>
      <MyBookings/>
    </main>
  );
}