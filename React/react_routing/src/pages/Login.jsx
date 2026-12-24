
import { useState } from "react";

const Login = () => {

    const [username, setusername] = useState("");
    const [password, setpassword] = useState("");

    const handlesubmit = (e) => {
        e.preventDefault();

        const logindata = {
            username: username,
            password: password
        };

        console.log("Login successful:", logindata);
    };

    return (
        <div className="min-h-screen flex justify-center items-center bg-gray-100">

            <div className="w-full max-w-md bg-purple-200 p-6 rounded-lg shadow-lg">

                <h1 className="text-2xl font-bold text-center mb-5">
                    Login
                </h1>

                <form onSubmit={handlesubmit}>

                    <div className="flex flex-col gap-4 ">

                        <input
                            type="text"
                            name="username"
                            value={username}
                            onChange={(e) => setusername(e.target.value)}
                            placeholder="Enter name"
                            className="border p-3 rounded w-full"
                            required
                        />

                        <input
                            type="password"
                            name="password"
                            value={password}
                            onChange={(e) => setpassword(e.target.value)}
                            placeholder="Enter password"
                            className="border p-3 rounded w-full"
                            required
                        />

                        <button
                            type="submit"
                            className=" bg-purple-950 text-white p-3 rounded hover:bg-fuchsia-900"
                        >
                            Login
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
