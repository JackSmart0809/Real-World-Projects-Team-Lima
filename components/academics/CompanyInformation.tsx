
function CompanyInformation() {
    return (
        <section className="relative -mt-32 rounded-t-4xl bg-[#C9CBF6]">
            <div className="mx-auto max-w-7xl px-8 py-16">
                <div className="">

                    <div className="self-start rounded-3xl bg-[#2F7A73] text-white p-8 lg:col-span-4 mb-4">
                        <h2 className="mb-5 font-display text-2xl font-bold">Key details</h2>
                        <dl className="flex flex-col gap-4">
                            <div>
                                <dt className="text-sm font-semibold uppercase">Region</dt>
                                <dd className="mt-1 text-lg font-semibold">Aberdeenshire</dd>
                            </div>
                            <div>
                                <dt className="text-sm font-semibold uppercase ">Partner</dt>
                                <dd className="mt-1 text-lg font-semibold">University of Strathclyde</dd>
                            </div>
                        </dl>
                    </div>

                    <div className="rounded-3xl bg-white/30 p-8 mb-4">
                        <h2 className="font-display text-3xl font-bold ">Key highlights</h2>
                        <ul className="flex flex-col gap-3 pl-5 text-lg ">
                            <li>Development of a portable, non-invasive ultrasonic whisky cask monitoring device</li>
                            <li>Initial collaboration enabled by an Interface Advanced Innovation Voucher, progressing to a Knowledge Transfer Partnership (KTP) (2022–2024)</li>
                            <li>KTP Associate Dr Dayi Zhang awarded Innovator of the Future at the Scottish Knowledge Exchange Awards 2025, and the University of Strathclyde 2025 Strategic Themes R&amp;KE Impact Award</li>
                            <li>Generated £40,000 additional turnover from new whisky-sector clients</li>
                            <li>Safeguarded 3 jobs, with further job creation anticipated</li>
                            <li>Established partnerships with 5 Scottish whisky groups and early international interest</li>
                            <li>Won Innovation of the Year at the Scottish Knowledge Exchange Awards 2026</li>
                        </ul>
                    </div>

                    <div className="flex flex-col gap-4 rounded-3xl bg-white/30 p-8">
                        <h2 className="font-display text-3xl font-bold">About this project</h2>
                        <div className="flex max-w-5xl flex-col gap-4 text-lg">
                            <p>
                                Inspectahire Instrument Co. Limited, headquartered in Aberdeen, is a leading provider of specialist inspection services and equipment with over 40 years of experience. Operating across oil &amp; gas, renewables and infrastructure, the company is recognised for its expertise in hazardous and confined environments where safety and precision are critical.
                            </p>
                            <p>
                                Inspectahire has built a strong reputation delivering inspection solutions for complex and hazardous environments. As part of its growth strategy, the company has diversified beyond traditional energy markets into sectors such as whisky maturation, supporting efficiency and net-zero ambitions.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default CompanyInformation