"use client";

import { useSyncExternalStore } from "react";
import { developers } from "@/data/developers";

function subscribeToLikes(onChange: () => void) {
    function handleStorage(event: StorageEvent) {
        if (event.key === "likedDeveloper" || event.key === null) onChange();
    }

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
}

function getStoredLikes() {
    try {
        return window.localStorage.getItem("likedDeveloper");
    } catch {
        return null;
    }
}

function getServerLikes() {
    return null;
}

function parseLikedIds(savedLikes: string | null): number[] {
    try {
        const value: unknown = JSON.parse(savedLikes ?? "[]");
        return Array.isArray(value)
            ? value.filter((id): id is number => typeof id === "number" && Number.isInteger(id))
            : [];
    } catch {
        return [];
    }
}

export default function ConnectionsPage(){
   // The server and initial hydration share an empty snapshot; browser storage
   // is read after hydration without a synchronous state update in an effect.
   const savedLikes = useSyncExternalStore(subscribeToLikes, getStoredLikes, getServerLikes);
   const likedIds = parseLikedIds(savedLikes);
   const likedDevelopers = developers.filter((developer)=>likedIds.includes(developer.id))



    return (
        <div className="min-h-screen bg-slate-50 px-4 py-16 dark:bg-slate-950 sm:px-6 lg:px-8">
            <h1 className="text-center text-4xl">My connections</h1>
            <div className="mt-8">
                {likedDevelopers.length===0?(
                    <p>NO connection yet</p>
                ):(
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {likedDevelopers.map((developer) => (
                           <article key={developer.id} className="">
                            <h2>{developer.name} </h2>
                            <p>{developer.role} </p>

                            <div>
                                {developer.skills.map((skill)=>(
                                    <span key={skill} className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                                        {skill}
                                    </span>
                                ))}
                            </div>

                           </article>
                        ))}
                    </div>
                )}
            </div>
           
        </div>
    )
}
