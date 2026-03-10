
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// In a real app, I'd check DB. Here I'll mock one for the demo 
// and the user can later sync it with Prisma.
export const authOptions = {
    secret: process.env.NEXTAUTH_SECRET,
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                id: { label: "ID", type: "text", placeholder: "ID de usuario" },
                password: { label: "Contraseña", type: "password" }
            },
            async authorize(credentials) {
                // Mocking user: id=admin, password=admin
                if (credentials?.id === "admin" && credentials?.password === "admin") {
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
        strategy: "jwt" as const,
    },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
