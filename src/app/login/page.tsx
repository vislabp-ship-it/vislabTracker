
import { LoginForm } from "@/features/auth/LoginForm";
import Image from "next/image";

export default function LoginPage() {
    return (
        <div className="relative min-h-screen flex items-center justify-center bg-[#fcfcfd] overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] grayscale pointer-events-none">
                <Image
                    src="/assets/login_bg.png"
                    alt="Laboratory Background"
                    fill
                    className="object-cover"
                    priority
                />
            </div>

            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-blue-50/20 via-transparent to-purple-50/20 pointer-events-none" />

            {/* Floating Blobs */}
            <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-blue-100/30 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-purple-100/30 blur-[120px] rounded-full" />

            <LoginForm />
        </div>
    );
}
