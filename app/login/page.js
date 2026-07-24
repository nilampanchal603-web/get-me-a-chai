"use client"
import React, { useEffect } from 'react'
import { useSession, signIn, signOut } from "next-auth/react"
import { FaGoogle, FaLinkedinIn, FaTwitter, FaFacebookF, FaGithub, FaApple, } from "react-icons/fa";
import { useRouter } from 'next/navigation';

 

const Login = () => {
    const { data: session } = useSession()
    const router = useRouter()
    useEffect(() => {
        if (session) {
            router.push('/dashboard')
        }

    },[])

    const socialButtons = [{ icon: <FaGoogle size={22} className="text-red-500" />, text: "Continue with Google", },
    { icon: <FaLinkedinIn size={22} className="text-blue-600" />, text: "Continue with LinkedIn", },
    { icon: <FaTwitter size={22} className="text-sky-500" />, text: "Continue with Twitter", },
    { icon: <FaFacebookF size={22} className="text-blue-700" />, text: "Continue with Facebook", },
    { icon: <FaGithub size={22} className="text-black" />, text: "Continue with Github", onClick: () => signIn("github") },
    { icon: <FaApple size={22} className="text-black" />, text: "Continue with Apple", },];

    return (
        <div className='text-white py-14 container mx-auto'>
            <h1 className=' text-center font-bold md:text-3xl text-2xl '>Login to Get Started</h1>
            <div className="min-h-screen  flex items-start justify-center pt-14">
                <div className="flex flex-col gap-3 relative">
                    {socialButtons.map((item, index) => (
                        <button key={index} onClick={item.onClick} className="w-72 h-10 bg-white border rounded-lg shadow-sm flex items-center px-5 text-[15px] font-medium text-gray-800  hover:bg-gray-300 transition-all " >
                            <span className="w-8 flex justify-center"> {item.icon} </span>
                            <span className="ml-4">{item.text}</span></button>))}
                </div>
            </div>
        </div>
    )
}


export default Login


