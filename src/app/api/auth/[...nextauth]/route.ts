import NextAuth, { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        try {
          // ENVIAR DATOS A PYTHON
          const response = await fetch("http://127.0.0.1:8000/auth/google-login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: user.name,
              email: user.email,
              image: user.image,
            }),
          });

          if (response.ok) {
            const data = await response.json();
            // Guardamos el ID y el Rol que nos devolvió Python en el objeto user
            (user as any).id = data.id;
            (user as any).role = data.role;
            return true;
          }
        } catch (error) {
          console.error("Error sincronizando con el Backend de Python:", error);
          return false; // Bloquea el login si el backend está caído
        }
      }
      return true;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.sub;
        (session.user as any).role = token.role;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role;
      }
      return token;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/auth/signin", // Tu página personalizada si la tienes
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
