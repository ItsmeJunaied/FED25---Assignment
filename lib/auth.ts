import NextAuth from "next-auth";
import type { NextAuthOptions, Session } from "next-auth";
import type { JWT } from "next-auth/jwt";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { findUserByEmailWithStorage, createUserWithStorage, getAllUsers } from './serverUserStorage';

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const user = findUserByEmailWithStorage(credentials.email);
        if (!user) {
          console.log('User not found:', credentials.email);
          return null;
        }


        if (user.password === 'google_oauth_user') {
          console.log('Google OAuth user trying to login with credentials - not allowed');
          return null;
        }

        if (user.password !== credentials.password) {
          console.log('Invalid password for user:', credentials.email);
          return null;
        }

        console.log('User authenticated successfully:', user.email, 'Role:', user.role);
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        };
      }
    })
  ],
  pages: {
    signIn: "/auth/login",
  },
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === 'google') {

        const existingUser = findUserByEmailWithStorage(user.email!);
        if (!existingUser) {

          const newUser = createUserWithStorage(user.email!, 'google_oauth_user', user.name || user.email!);
          console.log('Created Google OAuth user:', newUser);
        }
      }
      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role || (findUserByEmailWithStorage(user.email!)?.role || 'customer');
      } else if (token.email) {

        token.role = token.role || (findUserByEmailWithStorage(token.email as string)?.role || 'customer');
      }
      return token;
    },
    async session({ session, token }: { session: Session; token: JWT }) {
      if (token) {
        session.user.id = token.id as string;
        (session.user as any).role = token.role;
        console.log('Session callback - Token role:', token.role);
        console.log('Session callback - Session user:', session.user);
      }
      return session;
    },
  },
  session: {
    strategy: "jwt" as const,
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export default NextAuth(authOptions);
