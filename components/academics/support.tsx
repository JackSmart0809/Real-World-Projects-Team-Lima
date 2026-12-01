export default function SupportBar() {
    return (
            <section className="mx-auto max-w-7xl px-8 py-16">
                <div className="-skew-x-12 rounded-[28px] bg-[#2F7A73] px-8 py-4 m-4">
                    <div className="flex items-center justify-between gap-6 skew-x-12">
                        <h3 className="text-3xl font-bold text-white"> Where To Begin</h3>
                    </div>
                </div>

                <div id="allProjects" className="flex h-full flex-col overflow-hidden rounded-3xl bg-white duration-200 hover:shadow-lg">
                    <img src="https://interface-online.org.uk/wp-content/uploads/2026/09/Dr-Dayi-Zhang-Scottish-Knowledge-Exchange-Awards-2026-scaled.jpg" alt="Inspectahire project" width={400} height={300} loading="lazy" className="w-full object-cover" />
                    <div className="flex flex-col gap-3 p-6">

                        <h3 className=" text-lg font-bold">What is Interface?</h3>

                    </div>
                </div>
                <div id="allProjects" className="flex h-full flex-col overflow-hidden rounded-3xl bg-white duration-200 hover:shadow-lg">
                    <img src="https://interface-online.org.uk/wp-content/uploads/2026/09/Dr-Dayi-Zhang-Scottish-Knowledge-Exchange-Awards-2026-scaled.jpg" alt="Inspectahire project" width={400} height={300} loading="lazy" className="w-full object-cover" />
                    <div className="flex flex-col gap-3 p-6">

                        <h3 className=" text-lg font-bold">What is Interface?</h3>

                    </div>
                </div>
            </section>
    )}