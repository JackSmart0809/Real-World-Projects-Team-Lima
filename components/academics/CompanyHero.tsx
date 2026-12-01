import { Link } from "react-router-dom";

function CompanyHero() {

    return (
        <section
            className="bg-[url(https://interface-online.org.uk/wp-content/uploads/2026/09/Dr-Dayi-Zhang-Scottish-Knowledge-Exchange-Awards-2026-scaled.jpg)] flex min-h-[70vh] items-end bg-black/50 bg-cover bg-center bg-blend-multiply"
        >

            <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-5 px-8 pb-64 pt-16">
                <Link to="/academics" className="font-semibold text-blue-500/85 hover:text-white duration-200">
                    Back to all projects
                </Link>

                <span className="rounded-full bg-[#2F7A73]/75 px-4 py-1 text-xs font-bold text-white">
                Aberdeenshire
                </span>

                <h1 className="font-display text-4xl font-bold text-white md:text-6xl">
                    Inspectahire Instrument Co. Limited
                </h1>

                <p className="text-gray-200 md:text-2xl">
                    Transforming whisky cask monitoring through ultrasonic technology bringing digital innovation to one of Scotland’s most traditional industries.
                </p>

                <span> <a     className="inline-flex h-12 items-center rounded-xl border-2  px-6 font-semibold bg-[#2F7A73] text-[#EBCDC3] hover:bg-main hover:text-white duration-200">Contact The Team</a>
                <a     className="inline-flex h-12 items-center rounded-xl border-2 px-6 font-semibold bg-transparent text-[#EBCDC3] hover:bg-main hover:text-white duration-200 ml-8">Visit Website</a></span>
            </div>
        </section>

    )
}
export default CompanyHero
