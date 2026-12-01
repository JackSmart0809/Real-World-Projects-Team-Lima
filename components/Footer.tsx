// chatgpt used to convert the source code from interface-online.org.uk to tailwindcss
// https://chatgpt.com/share/6b0e509a-b98c-83eb-8f50-74676d2ba599
// also not the best but in future work could be improved

function Footer() {
    return (

        <footer className="bg-[#171717] text-white" role="contentinfo">
            <div className="mx-auto w-full max-w-7xl px-6 py-12 lg:px-8">


                <div className="flex flex-col items-center justify-between gap-12 xl:flex-row xl:items-start">


                    <div className="flex shrink-0 items-center xl:items-start">
                        <a href="/" aria-label="Back to homepage">
                            <img
                                src="https://interface-online.org.uk/wp-content/uploads/2022/09/footer-logo.png?x28416"
                                width="272"
                                height="39"
                                alt="Interface"
                                loading="lazy"
                                decoding="async"
                                className="h-auto w-[272px]"
                            />
                        </a>
                    </div>

                    <div className="w-full xl:w-auto xl:flex-1">
                        <div className="flex flex-wrap justify-between gap-x-10 gap-y-10">

                            <div className="w-full sm:w-auto">
                                <h3 className="mb-5 text-lg font-semibold">
                                    Stay in touch
                                </h3>

                                <div className="text-sm leading-7 text-gray-300">
                                    <p>
                                        <a
                                            href="mailto:info@interface-online.org.uk"
                                            className="transition-colors hover:text-white"
                                        >
                                            info@interface-online.org.uk
                                        </a>
                                        <br/>
                                        20 Potterrow, Edinburgh, EH8 9BL
                                    </p>

                                    <a
                                        href="/contact-us/"
                                        title="Contact Us"
                                        className="mt-5 inline-flex items-center border border-white px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-white hover:text-black"
                                    >
                                        Contact Us
                                    </a>
                                </div>
                            </div>

                            <div className="w-1/2 sm:w-auto">
                                <h3 className="mb-5 text-lg font-semibold">
                                    Jump to
                                </h3>

                                <ul className="space-y-2 text-sm text-gray-300">
                                    <li>
                                        <a href="https://interface-online.org.uk/what-to-expect/"
                                           className="transition-colors hover:text-white">
                                            What To Expect
                                        </a>
                                    </li>
                                    <li>
                                        <a href="https://interface-online.org.uk/funding/"
                                           className="transition-colors hover:text-white">
                                            Funding
                                        </a>
                                    </li>
                                    <li>
                                        <a href="https://interface-online.org.uk/news/"
                                           className="transition-colors hover:text-white">
                                            News
                                        </a>
                                    </li>
                                    <li>
                                        <a href="https://interface-online.org.uk/blog/"
                                           className="transition-colors hover:text-white">
                                            Blog
                                        </a>
                                    </li>
                                    <li>
                                        <a href="https://interface-online.org.uk/careers/"
                                           className="transition-colors hover:text-white">
                                            Careers
                                        </a>
                                    </li>
                                </ul>
                            </div>

                            <div className="w-1/2 sm:w-auto">
                                <h3 className="mb-5 text-lg font-semibold">
                                    Website
                                </h3>

                                <ul className="space-y-2 text-sm text-gray-300">
                                    <li>
                                        <a
                                            rel="privacy-policy"
                                            href="https://interface-online.org.uk/privacy-policy/"
                                            className="transition-colors hover:text-white"
                                        >
                                            Privacy Policy
                                        </a>
                                    </li>
                                    <li>
                                        <a href="https://interface-online.org.uk/accessibility/"
                                           className="transition-colors hover:text-white">
                                            Accessibility
                                        </a>
                                    </li>
                                </ul>
                            </div>

                        </div>
                    </div>

                    <nav
                        aria-label="Social media"
                        className="flex items-center gap-6 xl:flex-col xl:items-center"
                    >

                        <a
                            href="https://twitter.com/InterfaceOnline"
                            title="Twitter"
                            aria-label="Twitter"
                            className="h-5 w-5 transition-opacity hover:opacity-70"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="h-full w-full">
                                <path fill="white"
                                      d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"/>
                            </svg>
                        </a>

                        <a
                            href="https://www.facebook.com/InterfaceKE/"
                            title="Facebook"
                            aria-label="Facebook"
                            className="h-5 w-5 transition-opacity hover:opacity-70"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" className="h-full w-full">
                                <path fill="currentColor"
                                      d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"/>
                            </svg>
                        </a>

                        <a
                            href="https://www.youtube.com/user/InterfaceOnlineUK"
                            title="YouTube"
                            aria-label="YouTube"
                            className="h-5 w-5 transition-opacity hover:opacity-70"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" className="h-full w-full">
                                <path fill="currentColor"
                                      d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305-11.412-132.305s0-89.438 11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"/>
                            </svg>
                        </a>


                        <a
                            href="https://www.linkedin.com/company/interface-the-knowledge-connection-for-business"
                            title="LinkedIn"
                            aria-label="LinkedIn"
                            className="h-5 w-5 transition-opacity hover:opacity-70"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="h-full w-full">
                                <path fill="currentColor"
                                      d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/>
                            </svg>
                        </a>
                    </nav>

                </div>

                <div className="mt-16 border-t border-white/20 pt-8">
                    <div className="flex flex-wrap items-center justify-center gap-8">
                        <img
                            src="https://interface-online.org.uk/wp-content/uploads/2024/08/Scottish-fundering-council-2-150x62.png?x28416"
                            alt="Scottish Funding Council"
                            loading="lazy"
                            className="h-auto w-[150px] object-contain"
                        />

                        <img
                            src="https://interface-online.org.uk/wp-content/uploads/2024/08/edinburgh-inoovations-3-150x62.png?x28416"
                            alt="Edinburgh Innovations"
                            loading="lazy"
                            className="h-auto w-[150px] object-contain"
                        />
                    </div>
                </div>

                <div className="mt-8 border-t border-white/20 pt-6 text-center text-xs text-gray-400">
                    <p>
                        Copyright © 2026 Interface Online. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>

    );
}

export default Footer;
