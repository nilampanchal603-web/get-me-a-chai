"use client"
import React, { useState } from 'react'
import Script from "next/script";
import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react'

const Navbar = () => {
    const { data: session } = useSession()
    const [showdropdown, setShowdropdown] = useState(false)
    const handleMenuClick = () => {
        setTimeout(() => {
            setShowdropdown(false);
        }, 100); //
    };


    return (
        <>
            <Script src="https://cdn.lordicon.com/lordicon.js"></Script>
            <nav className='bg-gray-900 text-white flex justify-between items-center px-3 md:h-15 flex-col md:flex-row'>
                <div>
                    <Link href={"/"} className='logo font-bold text-lg flex justify-center items-center gap-1'>
                        <span><lord-icon src="https://cdn.lordicon.com/tonguyuk.json" trigger="hover" colors="primary:#ffffff,secondary:#848484,tertiary:#104891" style={{ width: "30px", height: "30px" }}></lord-icon></span>GetMeaChai!
                    </Link>

                </div>
                <div className='relative flex flex-col md:block gap-4'>
                    {session && <>
                        <button onClick={() => { setShowdropdown(!showdropdown) }} id="dropdownDelayButton" data-dropdown-toggle="dropdownDelay" data-dropdown-delay="500" data-dropdown-trigger="hover" className=" inline-flex items-center justify-center mx-4 text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 shadow font-medium rounded-lg text-sm px-4 py-2.5" type="button">
                            Welcome {session.user.email}
                            <svg className="w-4 h-4 ms-1.5 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeidth="2" d="m19 9-7 7-7-7" /></svg>
                        </button>


                        <div id="dropdownDelay" className={`z-10  ${showdropdown ? "" : "hidden"} absolute left-[140] bg-gray-800 border border-gray-700 rounded-lg shadow-lg w-44`}>
                            <ul className="p-2 text-sm text-white font-medium" aria-labelledby="dropdownDelayButton">
                                <li>
                                    <Link href="/dashboard" onClick={handleMenuClick} className="inline-flex items-center w-full p-2 hover:bg-gray-700 hover:text-white rounded">Dashboard</Link>
                                </li>
                                <li>
                                    <Link href={`/${session.user.name}`} onClick={handleMenuClick} className="inline-flex items-center w-full p-2 hover:bg-gray-700 hover:text-white rounded">Your Page</Link>
                                </li>
                                <li>
                                    <Link onClick={() => { handleMenuClick(); signOut({ callbackUrl: "/login" }) }} href="#" className="inline-flex items-center w-full p-2 hover:bg-gray-700 hover:text-white rounded">Sign out</Link>
                                </li>
                            </ul>
                        </div>
                    </>}
                    {!session && <Link href={"/login"}><button type="button" className="text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-4 py-2.5 text-center leading-5 me-2 ">Login</button></Link>}
                    {session && <button type="button" className="text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-4 py-2.5 text-center leading-5 me-2" onClick={() => { signOut() }}>Logout</button>}
                </div>
            </nav>
        </>
    )
}

export default Navbar
