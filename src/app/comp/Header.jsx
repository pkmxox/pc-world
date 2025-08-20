import React from 'react'
import Link from 'next/link'
import {House, Laptop, Smile, UserCheck, Phone, Menu} from 'lucide-react'




const Header = () => {
  return (
    <>
        <header className="w-screen lg:h-20 h-14 text-white flex justify-start items-start z-[9999] px-4">
  <div className="container  fixed top-3 sm:top-5 left-2 w-fit h-14 lg:h-20 mx-auto flex items-center justify-between backdrop-blur-md rounded-lg shadow-lg px-3 sm:px-6 border border-slate-200 dark:border-slate-700 bg-slate-200/10 dark:bg-slate-800/10">
    
    <Link href="/"><div className="logo flex items-end justify-center mr-4">
      <h4 className="text-2xl sm:text-4xl lg:text-4xl font-bold text-slate-800 dark:text-slate-50">PC</h4>
      <h4 className="text-lg sm:text-xl lg:text-2xl font-bold text-zinc-400 -ml-4 sm:-ml-4 lg:-ml-4">World</h4>
    </div></Link>

    <div className="navBox hidden md:flex items-center justify-center">
      <nav className="nav flex items-center justify-center gap-3 lg:gap-4 text-base lg:text-lg font-semibold">
        <Link 
          href="/" 
          className="px-3 py-2 flex flex-col items-center justify-center rounded-md transition-colors duration-300 text-slate-800 dark:text-slate-50 hover:text-red-500 dark:hover:text-red-500"
        >
        <House size={20} />
          Home
        </Link>
        <Link 
          href="/Shop" 
          className="px-3 py-2 flex flex-col items-center justify-center rounded-md transition-colors duration-300 text-slate-800 dark:text-slate-50 hover:text-red-500 dark:hover:text-red-500"

        >
            <Laptop size={20}/>
            
          Shop
        </Link>
        <Link 
          href="/Deal" 
          className="px-3 py-2 flex flex-col items-center justify-center rounded-md transition-colors duration-300 text-slate-800 dark:text-slate-50 hover:text-red-500 dark:hover:text-red-500"
        >
            <Smile size={20}/>
          Deals
        </Link>
        <Link 
          href="/About" 
          className="px-3 py-2 flex flex-col items-center justify-center rounded-md transition-colors duration-300 text-slate-800 dark:text-slate-50 hover:text-red-500 dark:hover:text-red-500"

        >
            <UserCheck size={20}/>
         About
        </Link>
        <Link 
          href="/ContactUs" 
          className="px-3 py-2 flex flex-col items-center justify-center  rounded-md transition-colors duration-300 text-slate-800 dark:text-slate-50 hover:text-red-500 dark:hover:text-red-500"
        >
            <Phone size={20} />
          Contact  US
        </Link>
      </nav>
    </div>
 </div>
 

</header>
    </>
  )
}

export default Header