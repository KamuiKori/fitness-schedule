import { classes } from "../../data/classes";
import BookButton from "@/app/components/BookButton";

export function generateStaticParams() {
  return classes.map((someClass) => ({ id: someClass.id }));
}

export default async function ClassPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const gymClass = classes.find((someClass)=> someClass.id === id)
  if(!gymClass){
    return (
        <p>Занятие не найдено</p>
    )
  }
  else{
    return(
        <main className="mx-auto w-full max-w-5xl px-6 py-8">
          <h1 className="text-3xl font-bold">{gymClass.title}</h1>
          <p className="mt-2 text-sm text-gray-600">Тренер: {gymClass.trainer}</p>
          <p className="text-sm text-gray-600">Время: {gymClass.time}</p>
          <p className="text-sm text-gray-600">Свободные места: {gymClass.spots}</p>
          <p className="text-sm text-gray-600">Уровень: {gymClass.level}</p>
          <BookButton id={gymClass.id} />
        </main>
    )
  }
}