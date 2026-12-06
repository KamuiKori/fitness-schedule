import Link from "next/link";
import { GymClass } from "../data/classes";

function ClassCard(gymClass: GymClass) {
  return (
    <Link href={`/classes/${gymClass.id}`} className="block rounded-lg border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md">
        <h2 className="text-lg font-semibold">{gymClass.title}</h2>
        <p className="mt-2 text-sm text-gray-600">Тренер: {gymClass.trainer}</p>
        <p className="text-sm text-gray-600">Время: {gymClass.time}</p>
        <p className="text-sm text-gray-600">Свободные места: {gymClass.spots}</p>
    </Link>
        
  );
}

export default ClassCard;