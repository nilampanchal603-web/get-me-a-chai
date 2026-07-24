"use client"
import React, { useEffect, useState } from 'react'
import Script from 'next/script'
import { initiate, fetchuser, fetchpayments } from '@/actions/useractions'
import { useSession } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast, Bounce, ToastContainer } from 'react-toastify'
 



const PaymentPage = ({ username }) => {
    const [paymentform, setPaymentform] = useState({name:"",message:"",amount:""})
    const [currentUser, setcurrentUser] = useState({})
    const [payments, setPayments] = useState([])
    const searchParams = useSearchParams()
    const router = useRouter()
    // const { data: session } = useSession()
   
    useEffect(() => {
        getData()
    }, [])

    useEffect(() => {
        if (searchParams.get("paymentdone") === "true") {
            toast.success("Thanks for your donation!");

            setTimeout(() => {
                router.push(`/${username}`);
            }, 1500);
        }
    }, [searchParams, router, username]);

    const handleChange = (e) => {
        setPaymentform({ ...paymentform, [e.target.name]: e.target.value })
    }
    const getData = async () => {
        let u = await fetchuser(username)
        setcurrentUser(u)
        let dbpayments = await fetchpayments(username)
        setPayments(dbpayments)


    }

    const pay = async (amount) => {
        //Get the order Id
        let a = await initiate(amount, username, paymentform)
        let orderId = a.id
        var options = {
            "key": currentUser.razorpayId,
            "amount": amount,
            "currency": "INR",
            "name": "Get Me A Chai",
            "description": "Test Transaction",
            "image": "https://example.com/your_logo",
            "order_id": orderId,
            "callback_url": `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
            "prefill": { //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
                "name": "Gaurav Kumar", //your customer's name
                "email": "gaurav.kumar@example.com",
                "contact": "+919876543210" //Provide the customer's phone number for better conversion rates 
            },
            "notes": {
                "address": "Razorpay Corporate Office"
            },
            "theme": {
                "color": "#3399cc"
            }
        }
        var rzp1 = new window.Razorpay(options);
        rzp1.open();

    }
     
    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
            <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>
            <Script src="https://cdn.lordicon.com/lordicon.js" strategy="afterInteractive"></Script>
            <div className="cover my-2 md:my-0 w-full h-85 bg-cover bg-center" style={{ backgroundImage: "url('/cover.png')" }}></div>
            <div className="flex flex-col items-center md:-mt-17 -mt-14 text-white">
                <lord-icon src="https://cdn.lordicon.com/tonguyuk.json" trigger="hover" colors="primary:#ebe6ef,secondary:#242424,tertiary:#109121" className=" w-24 h-24  border-2 md:w-32 md:h-32 rounded-full md:border-4 border-white bg-slate-700 "></lord-icon>
                <h1 className="text-2xl font-bold mt-2">@{username}</h1>
                <p className="text-gray-400">Let's help {username} get a chai! ☕</p>
                <p className="text-gray-400">{payments.length}  Pyments . ₹{payments.reduce((a, b) => a + b.amount, 0)} raised </p>
            </div>
            <div className='payment flex gap-3 w-[80%] mt-6 my-7 mx-auto  flex-col md:flex-row'>
                <div className="supporters w-full md:w-1/2  bg-slate-900 rounded-lg text-white p-9 ">
                    <h2 className='text-2xl font-bold my-4'>Supporters</h2>
                    {/* Show list of all the supporters as a leaderboard */}
                    <ul className='mx-3 text-lg'>
                        {payments.length == 0 && <li> No payment yet</li>}
                        {payments.map((p, i) => {
                            return <li key={i} className='my-4 gap-2 flex items-center'><lord-icon src="https://cdn.lordicon.com/hroklero.json" trigger="hover" state="hover-looking-around" colors="primary:#104891,secondary:#c7c116" style={{ width: "28px", height: "30px" }} className='border-2 border-amber-50 rounded-full'></lord-icon><span>{p.name} donated<span className='font-bold'> ₹{p.amount} </span> with a message" {p.message} "</span></li>
                        })}


                    </ul>
                </div>
                <div className="makePayment w-full md:w-1/2 bg-slate-900 rounded-lg text-white p-9">
                    <h2 className='text-2xl font-bold my-4'>Make a Payment</h2>
                    <div className='flex  flex-col gap-2'>
                        {/* input for name and message */}
                        <input onChange={handleChange} value={paymentform.name || ""} name='name' type="text" className='w-full p-3 rounded-lg bg-slate-800' placeholder='Enter Name' />
                        <input onChange={handleChange} value={paymentform.message || ""} name='message' type="text" className='w-full p-3 rounded-lg bg-slate-800' placeholder='Enter Message' />
                        <input onChange={handleChange} value={paymentform.amount || ""} name='amount' type="text" className='w-full p-3 rounded-lg bg-slate-800' placeholder='Enter Amount' />
                        <button onClick={() => pay(Number.parseInt(paymentform.amount) * 100)} type="button" className=" w-26  items-center text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-5 py-2.5 text-center leading-5 rounded-lg  disabled:bg-slate-600 disabled:from-slate-400 disabled:to-slate-900" disabled={paymentform.name?.length < 3 || paymentform.message?.length < 4 ||paymentform.amount?.length < 1}>Pay</button>

                    </div>
                    {/* Choose form these amounts */}
                    <div className='flex gap-2 mt-5 flex-col md:flex-row'>
                        <button className='bg-slate-800 p-3 rounded-lg' onClick={() => pay(1000)}>Pay ₹10</button>
                        <button className='bg-slate-800 p-3 rounded-lg' onClick={() => pay(2000)}>Pay ₹20</button>
                        <button className='bg-slate-800 p-3 rounded-lg' onClick={() => pay(3000)}>Pay ₹30</button>
                    </div>
                </div>
            </div>

        </>

    )
}

export default PaymentPage
