"use server"
import Razorpay from "razorpay"
import Payment from "@/models/Payment"
import connectDB from "@/db/connectDb"
import User from "@/models/User"
import Username from "@/app/[username]/page"

export const initiate = async (amount, to_username, paymentform) => {
    await connectDB()
    //fetch the secret of the user who is getting the payment
    let user = await User.findOne({ username: to_username })
    const secret = user.razorpaySecret

    var instance = new Razorpay({ key_id: user.razorpayId, key_secret: secret })
    let options = {
        amount: Number.parseInt(amount),
        currency: "INR"
    }
    let x = await instance.orders.create(options)
    //create a payment object which shows a pending payment in the database
    await Payment.create({ oid: x.id, amount: amount / 100, to_user: to_username, name: paymentform.name, message: paymentform.message })
    return x
}
export const fetchuser = async (username) => {
    await connectDB()
    let u = await User.findOne({ username }).lean()
    // let user = u.toObject({ flattenObjectIds: true })
    // return user
    return JSON.parse(JSON.stringify(u))


}
export const fetchpayments = async (username) => {
    await connectDB()
    //find all payments sorted by decreasing order of amount and flatten object Ids
    let p = await Payment.find({ to_user: username, done: true }).sort({ amount: -1 }).limit(4).lean()
    // return p
    return JSON.parse(JSON.stringify(p))
}

// export const updateProfile = async (data, oldusername) => {
//     await connectDB()
//     let ndata = Object.fromEntries(data)
//     //If the username is being updated,check if username is available
//     if (oldusername !== ndata.username) {
//         //let u = await User.findOneAndUpdate({ username: ndata.username }, data, { new: true })
//         let u = await User.findOne({ username: ndata.username })
//         if (u) {
//             return { error: "Username already exists" }
//         }
//         //await User.updateOne({ email: ndata.email }, ndata)
//         await User.updateOne(
//             { username: oldusername },
//             ndata
//         )
//         //now update all the username in the payments table
//        // await Payment.updateMany({ to_user: oldusername }, { to_user: ndata.username })
//        await Payment.updateMany(
//     { to_user: oldusername },
//     { $set: { to_user: ndata.username } }
// )
//     }
//     else {
//         await User.updateOne({ email: ndata.email }, ndata)
//     }

// }
export const updateProfile = async (data, oldusername) => {
    await connectDB()
    let ndata = Object.fromEntries(data)
      if (oldusername !== ndata.username) {
        let u = await User.findOne({ username: ndata.username })
        if (u) {
            return { error: "Username already exists" }
        }
        const paymentResult = await Payment.updateMany(
            { to_user: oldusername },
            { $set: { to_user: ndata.username } }
        )

        

        await User.updateOne(
            { username: oldusername },
            ndata
        )
    }
}