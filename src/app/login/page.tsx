
import { LoginForm } from "@/features/auth/LoginForm";

export default function LoginPage() {
    return (
        <div className="relative min-h-screen flex items-center justify-center bg-[#fcfcfd] overflow-hidden">
            {/* Background Decor (Image removed to prevent 400 errors) */}

            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-blue-50/20 via-transparent to-purple-50/20 pointer-events-none" />

            {/* Floating Blobs */}
            <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-blue-100/30 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-purple-100/30 blur-[120px] rounded-full" />

            <LoginForm />
        </div>
    );
}
