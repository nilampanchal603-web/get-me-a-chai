import NextAuth from 'next-auth'
import GithubProvider from 'next-auth/providers/github'
import mongoose from 'mongoose'
import User from '@/models/User'
import Payment from '@/models/Payment'
import connectDB from '@/db/connectDb'

const authoptions = NextAuth({
  providers: [
    // OAuth authentication providers...
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET
    }),

  ],
  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      await connectDB()
      if (account.provider == "github") {

        //check if the user already exists in the database
        const currentUser = await User.findOne({ email: user.email })
        if (!currentUser) {
          const newUser = new User({
            email: user.email,
            username: user.email.split("@")[0],
            name: user.name
          })
          await newUser.save()
        }

        return true
      }
    },
    async session({ session, user, token }) {
      await connectDB()
      const dbUser = await User.findOne({ email: session.user.email })

      if (dbUser) {
        session.user.name = dbUser.username
      }
      return session
    },
  }
})

export { authoptions as GET, authoptions as POST }