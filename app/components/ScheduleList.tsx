'use client'

import { useState } from "react"
import { GymClass } from "../data/classes"
import { classes } from "../data/classes";
import ClassCard from "./ClassCard";

function ScheduleList(){
    const [level,setLevel] = useState<"all"| GymClass['level']>("all")
    const visibleClasses = level === 'all'?classes:classes.filter((someClass)=>someClass.level === level)
    return(
        <div>
            <select
                value={level}
                onChange={(e) => setLevel(e.target.value as "all" | GymClass["level"])}
                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm mb-6"
                >
                <option value="all">Все уровни</option>
                <option value="beginner">Начинающий</option>
                <option value="intermediate">Средний</option>
                <option value="advanced">Продвинутый</option>
            </select>
            <div className=' grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
                {visibleClasses.map((gymClass) => (
                    <ClassCard key={gymClass.id} {...gymClass} />
                ))}
            </div>
        </div>
        
        
    )
}
export default ScheduleList