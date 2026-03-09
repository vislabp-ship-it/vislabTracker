
import { withAuth } from "next-auth/middleware";

export default withAuth({
    pages: {
        signIn: "/login",
    },
});

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - login
         * - api/auth
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - assets (public assets)
         * - favicon.ico (favicon file)
         */
        "/((?!login|api/auth|_next/static|_next/image|assets|favicon.ico).*)",
    ],
};
