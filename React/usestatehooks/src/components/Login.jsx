import { useState } from "react";

function Login() {
    const [username, setusername] = useState("");
    const [password, setpassword] = useState("");

    const handlesubmit = (e) => {
        e.preventDefault();
        const logindata = {
            username: username,
            password: password
        };
        console.log("login successful:", logindata);
    };

    return (
        <>
            <form onSubmit={handlesubmit}>
                <div className="bg-blue-300 py-3 w-3xl justify-items-center justify-self-center align-middle ">
                    <input
                        type="text"
                        name="username"
                        value={username}
                        onChange={(e) => setusername(e.target.value)}
                        placeholder="enter name"
                        className="border-2 flex  m-5 bg-white p-2 w-80 rounded-sm"

                    />
                    <input
                        type="password"
                        name="password"
                        value={password}
                        onChange={(e) => setpassword(e.target.value)}
                        placeholder="enter password"
                        className="border-2 flex m-5 bg-white p-2 w-80 rounded-sm"
                    />
                    <button
                        type="submit"
                        className="border py-2 px-5 bg-white rounded-2xl w-30  hover:bg-blue-600 hover:text-white mx-72"
                    >
                        login
                    </button>
                </div>
            </form>
        </>
    );
}

export default Login;
