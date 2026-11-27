import { Outlet } from "react-router-dom";
import authImg from "../assets/auth/authImg.png";

const AuthLayout = () => {
    return (
        <div className="flex min-h-screen items-center justify-center bg-sky-50 px-4 py-8 sm:px-6 lg:px-10">
            <div className="mx-auto flex w-full max-w-5xl items-center justify-center gap-12 rounded-4xl">
                <div className="hidden w-1/2 justify-center lg:flex">
                    <img
                        src={authImg}
                        alt="A person preparing food"
                        className="h-auto max-h-[80vh] w-full max-w-xl object-contain"
                    />
                </div>
                <div className="w-full max-w-md">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;