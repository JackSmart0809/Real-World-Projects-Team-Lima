import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
type UserType = "business" | "academics";

export default function Login() {

    const [userType, setUserType] = useState<UserType>("business");
    const [name, setName] = useState("");
    const navigate = useNavigate();

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        navigate(`/${userType}?name=${encodeURIComponent(name)}`);
    }

    return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <Link
                to="/admin"
                className="inline-block rounded-2xl bg-[#C9CBF6] px-6 py-2 font-bold text-white hover:bg-[#C9CBF6]/80 m-4"
            >
                View admin page
            </Link>

        <form onSubmit={handleSubmit} className="flex flex-col items-center justify-center w-full max-w-md p-8 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6">Login</h2>

            <select
                id="userType"
                className="border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={userType}
                onChange={(e) => setUserType(e.target.value as UserType)}
            >
                <option value="business">Business</option>
                <option value="academics">Academics</option>
            </select>

            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button type="submit" className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500">
                Login
            </button>
        </form>

    </div>
  )
}