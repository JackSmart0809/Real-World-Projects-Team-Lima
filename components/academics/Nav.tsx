import { Link } from "react-router-dom";

export default function Nav (){

    return (
        <header className={`bg-[#C9CBF6] min-h-[10vh]`}>
            <div className="flex max-w-7xl items-center justify-between px-8 py-8 mx-auto">
                <img
                    src='https://interface-online.org.uk/wp-content/uploads/2022/09/logo.png?x65564'
                    alt='Interface Logo'
                    width={272}
                    height={39}
                    className="h-8 w-auto md:h-10"
                />


                <div className="flex items-end justify-between pl-4">

                    <Link to="/academics" className="hidden md:block">
                        <div className="bg-[#8aa7a7]  w-24 h-12 overflow-hidden flex items-center justify-center font-bold mr-8  ">
                            Home
                        </div>
                    </Link>

                    <Link to="/academics/support" className="hidden md:block">
                        <div className="bg-[#8aa7a7] w-24 h-12 overflow-hidden flex items-center justify-center font-bold mr-8 ">
                            Support
                        </div>
                    </Link>


                    <div className="bg-[#8aa7a7] w-12 h-12 overflow-hidden rounded-full text-brown-dark ">
                        <svg viewBox="0 0 32 32" className="h-full w-full" fill="currentColor">
                            <circle cx={16} cy={10} r={6} />
                            <path d="M4 32 C4 24 9 20 16 20 C23 20 28 24 28 32 Z" />
                        </svg>
                    </div>
                </div>


            </div>

            <div className="flex items-center justify-between px-8 py-1 mx-auto md:hidden">
                <Link to="/" className="">
                    <div className="bg-[#8aa7a7]  w-24 h-12 overflow-hidden flex items-center justify-center font-bold mr-8  ">
                        Home
                    </div>
                </Link>

                <Link to="/support" className="">
                    <div className="bg-[#8aa7a7] w-24 h-12 overflow-hidden flex items-center justify-center font-bold mr-8 ">
                        Support
                    </div>
                </Link>
            </div>

        </header>
    )
}