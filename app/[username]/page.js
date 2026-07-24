import React from 'react'
import PaymentPage from '@/components/PaymentPage';
import { notFound } from 'next/navigation'
import User from '@/models/User';
import connectDB from '@/db/connectDb';


const Username = async ({ params }) => {
  const { username } = await params
  //If the username is not present in the database,show a 404 page
   await connectDB()
  const user = await User.findOne({ username })
  if (!user) {
    notFound()
  }
  return (
    <PaymentPage username={username} />
  )


}

export default Username
