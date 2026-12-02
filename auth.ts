import NextAuth from "next-auth"
import GitHub from "next-auth/providers/github"

//followed OAuth with GitHub instructions from Auth.js

export const { handlers, auth, signIn, signOut } = NextAuth({
    providers: [GitHub],
})