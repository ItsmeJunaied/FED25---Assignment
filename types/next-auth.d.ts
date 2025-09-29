import { DefaultSession, DefaultUser } from "next-auth";

declare module "next-auth" {
  interface User extends DefaultUser {
    id: string;
    role?: "admin" | "customer";
  }

  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      role?: "admin" | "customer";
    };
  }
}


