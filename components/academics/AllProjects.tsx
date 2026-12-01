import { Link } from "react-router-dom";
import { useState } from "react";

export default function AllProjects() {
    const [length, setLength] = useState(8);
    return (
        <div className="bg-[#E2D0CF] rounded-t-4xl -mt-8 min-h-screen">
            <div className="max-w-7xl mx-auto px-8 py-16">
                <div className="mb-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                    <input
                        type="search"
                        placeholder="Search"
                        className="h-14 col-span-full min-w-full rounded-xl border-2 border-main bg-white pl-5 pr-14 text-lg placeholder:text-gray-600"
                    />
                    <select className="h-14 min-w-full appearance-none rounded-xl border-2 border-inset border-[#D9D9D9] bg-white pl-5 pr-12 text-lg">
                        <option value="">All Categories</option>
                    </select>
                    <select className="h-14 min-w-full appearance-none rounded-xl border-2 border-inset border-[#D9D9D9] bg-white pl-5 pr-12 text-lg">
                    <option value="">All Locations</option>
                    </select>
                    <select className="h-14 min-w-full appearance-none rounded-xl border-2 border-inset border-[#D9D9D9] bg-white pl-5 pr-12 text-lg">
                    <option value="">All Statuses</option>
                    </select>
                    <select className="h-14 min-w-full appearance-none rounded-xl border-2 border-inset border-[#D9D9D9] bg-white pl-5 pr-12 text-lg">
                    <option value="">All Statuses</option>
                    </select>

                </div>
                <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {Array.from({ length }, (_, i) => (
                        <li key={i}>
                            <Link to="/academic/Inspectahire" id="allProjects" className="flex h-full flex-col overflow-hidden rounded-3xl bg-white duration-200 hover:shadow-lg">
                                <img src="https://interface-online.org.uk/wp-content/uploads/2026/09/Dr-Dayi-Zhang-Scottish-Knowledge-Exchange-Awards-2026-scaled.jpg" alt="Inspectahire project" width={400} height={300} loading="lazy" className="w-full object-cover" />
                                <div className="flex flex-col gap-3 p-6">
                                    <span className="self-start rounded-full bg-[#E36A3F]/50 px-4 py-1 text-xs font-bold">Aberdeenshire</span>
                                    <h3 className="font-display text-lg font-bold">Inspectahire Instrument Co. Limited</h3>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>

                <button onClick={() => setLength(length + 8)} className="mt-8 w-full rounded-xl  px-6 py-3 text-lg font-bold border  text-[#2F7A73] hover:text-white hover:bg-[#2F7A73]/80 duration-500">
                    Load More
                </button>
            </div>
        </div>
    )
    }