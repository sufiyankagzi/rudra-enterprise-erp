import { Link } from "react-router-dom";
import { MdBlock, MdArrowBack } from "react-icons/md";

const Unauthorized = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#F5F3ED] p-5">

            <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 text-center">

                <div className="w-20 h-20 mx-auto rounded-full bg-red-50 flex items-center justify-center">
                    <MdBlock className="text-5xl text-red-500" />
                </div>

                <h1 className="mt-6 text-3xl font-bold text-[#783B35]">
                    Access Denied
                </h1>

                <p className="mt-3 text-sm text-gray-500 leading-6">
                    You don't have permission to access this page.
                    Please contact your administrator.
                </p>

                <Link
                    to="/dashboard"
                    className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#783B35] text-white text-sm font-semibold hover:bg-[#5D302C] transition"
                >
                    <MdArrowBack />
                    Back to Dashboard
                </Link>

            </div>

        </div>
    );
};

export default Unauthorized;