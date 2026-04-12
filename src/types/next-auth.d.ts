import NextAuth, { DefaultSession } from "next-auth";

declare module "next-auth" {
  /**
   * Extendemos la interfaz de la sesión para que incluya 'id' y 'role'
   */
  interface Session {
    user: {
      id: string;
      role: string;
    } & DefaultSession["user"];
  }

  /**
   * También extendemos el objeto User para que coincida con tu Prisma Schema
   */
  interface User {
    role: string;
  }
}