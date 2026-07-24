"use client"

import React, { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { updateProfile, fetchuser } from '@/actions/useractions'
import { ToastContainer,Bounce, toast } from 'react-toastify'

const Dashboard = () => {

  const { data: session, update } = useSession()
  const router = useRouter()
  const [form, setForm] = useState({})

  useEffect(() => {
    if (!session?.user?.name) return;
    if (!session?.user?.name) {
      router.push("/login")
      return;
    }
    getData()
  }, [session])

  const getData = async () => {
    try {
      if (!session?.user?.name) return;
      let u = await fetchuser(session.user.name);
      setForm(u || {});
    } catch (err) {
      console.error("fetchuser error:", err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }
  const handleSubmit = async (e) => {
    let a = await updateProfile(e, session.user.name)
    toast.success("Profile Updated")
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
      <div className='text-white'>

        <div className="flex justify-center items-center my-2 pt-2">
          <h1 className=' md:text-3xl  text-lg font-bold'>Welcome to your Dashboard</h1>
        </div>

        <form className="flex flex-col items-center" action={handleSubmit}>

          {/* Name */}
          <div className="m-2 w-1/2">
            <div className="p-1">Name</div>
            <input
              name="name"
              type="text"
              onChange={handleChange}
              value={form.name || ""}
              className="w-full bg-slate-800 rounded-md h-9 p-1.5"
            />
          </div>

          {/* Email */}
          <div className="m-2 w-1/2">
            <div className="p-1">Email</div>
            <input
              name="email"
              type="text"
              onChange={handleChange}
              value={form.email || ""}
              className="w-full bg-slate-800 rounded-md h-9 p-1.5"
            />
          </div>

          {/* Username */}
          <div className="m-2 w-1/2">
            <div className="p-1">Username</div>
            <input
              name="username"
              type="text"
              onChange={handleChange}
              value={form.username || ""}
              className="w-full bg-slate-800 rounded-md h-9 p-1.5"
            />
          </div>

          {/* Profile Picture */}
          <div className="m-2 w-1/2">
            <div className="p-1">Profile Picture</div>
            <input
              name="profilepic"
              type="text"
              onChange={handleChange}
              value={form.profilepic || ""}
              className="w-full bg-slate-800 rounded-md h-9 p-1.5"
            />
          </div>

          {/* Cover Picture */}
          <div className="m-2 w-1/2">
            <div className="p-1">Cover Picture</div>
            <input
              name="coverpic"
              type="text"
              onChange={handleChange}
              value={form.coverpic || ""}
              className="w-full bg-slate-800 rounded-md h-9 p-1.5"
            />
          </div>

          {/* Razorpay Id */}
          <div className="m-2 w-1/2">
            <div className="p-1">Razorpay Id</div>
            <input
              name="razorpayId"
              type="text"
              onChange={handleChange}
              value={form.razorpayId || ""}
              className="w-full bg-slate-800 rounded-md h-9 p-1.5"
            />
          </div>

          {/* Razorpay Secret */}
          <div className="m-2 w-1/2">
            <div className="p-1">Razorpay Secret</div>
            <input
              name="razorpaySecret"
              type="password"
              onChange={handleChange}
              value={form.razorpaySecret || ""}
              className="w-full bg-slate-800 rounded-md h-9 p-1.5"
            />
          </div>

          {/* Button */}
          <div className="mt-4">
            <button
              type="submit"
              className="text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5"
            >
              Save
            </button>
          </div>

        </form>

      </div>
    </>
  )
}

export default Dashboard