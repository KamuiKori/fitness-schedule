"use client";

import { classes } from "../data/classes";
import { useBookingStore } from "../store/useBookingStore";
import ClassCard from "./ClassCard";

function MyBookings() {
  const bookedIds = useBookingStore((state) => state.bookedIds);

  const myClasses = classes.filter((someClass)=>bookedIds.includes(someClass.id))
  if(myClasses.length === 0){
    return(
        <p>Вы пока ни на что не записаны</p>
    )
  }

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {
            myClasses.map((someClass)=>(
                <ClassCard key={someClass.id} {...someClass}/>
            ))
        }
    </div>
  );
}

export default MyBookings;