import { Link } from "react-router-dom";


function LatestProjects() {

    let length = 4;

    return (
        <>
            <section className="bg-[#C9CBF6] pb-4">
                <section className="relative isolate mx-auto max-w-[1200px] px-8 py-18">


                    <div className="-skew-x-12 rounded-[28px] bg-[#2F7A73] px-8 py-4">
                        <div className="flex items-center justify-between gap-6 skew-x-12">
                            <h2 className="font-display text-3xl font-bold text-white">Up and coming</h2>
                            <a href="#allProjects" className="font-semibold text-white underline-offset-4 hover:underline">
                                View all projects
                            </a>
                        </div>
                    </div>

                    <ul className="-mx-8 flex snap-x gap-4 overflow-x-auto px-8 py-4 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">

                        {Array.from({ length }, (_, i) => (
                            <li key={i}>
                                <Link to="/academics/Inspectahire" className="flex h-full flex-col overflow-hidden rounded-3xl bg-white duration-200 hover:shadow-lg">
                                    <img src="https://interface-online.org.uk/wp-content/uploads/2026/09/Dr-Dayi-Zhang-Scottish-Knowledge-Exchange-Awards-2026-scaled.jpg" alt="Inspectahire project" width={400} height={300} loading="lazy" className="w-full object-cover" />
                                    <div className="flex flex-col gap-3 p-6">
                                        <span className="self-start rounded-full bg-[#E36A3F]/50 px-4 py-1 text-xs font-bold">Aberdeenshire</span>
                                        <h3 className="font-display text-lg font-bold leading-snug">Inspectahire Instrument Co. Limited</h3>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            </section>
        </>
    )
}
export default LatestProjects;