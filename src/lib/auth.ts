import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// In a real app, I'd check DB. Here I'll mock one for the demo 
// and the user can later sync it with Prisma.
export const authOptions: NextAuthOptions = {
    secret: process.env.NEXTAUTH_SECRET,
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                username: { label: "ID", type: "text", placeholder: "ID de usuario" },
                password: { label: "Contraseña", type: "password" }
            },
            async authorize(credentials) {
                // Mocking user: id=admin, password=admin
                if (credentials?.username === "admin" && credentials?.password === "admin") {
                    return { id: "1", name: "Administrador", email: "admin@vistracker.com" };
                }
                return null;
            }
        })
    ],
    pages: {
        signIn: '/login',
    },
    session: {
        strategy: "jwt",
    },
};
