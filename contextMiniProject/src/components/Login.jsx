import React, {useContext, useState} from "react";
import UserContext from "../context/UserContext";

function Login () {
    const [username, setUsername] = useState(null);
    const [password, setPassword] = useState(null);

    const {setUser} = useContext(UserContext);
    
    function handleButton(e) {
        e.preventDefault();
        if(!username) return <p>Please Login</p>;
        setUser( {username,password} );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-800 text-gray-400">
            <div className="bg-gray-700 p-8 rounded-xl shadow-md flex flex-col justify-center items-center">

                <h2 className="text-lg mb-2">Login</h2>
                <input 
                type="text"
                value={username}
                placeholder="username"
                className="flex justify-center border border-gray-400 rounded-lg w-full px-3 py-1 focus:border-gray-200 focus: outline-none mb-1"
                onChange={(e)=> setUsername(e.target.value)}
                />
                <input 
                type="text"
                value={password}
                placeholder="password"
                className="flex justify-center border border-gray-400 rounded-lg w-full px-3 py-1 focus:border-gray-200 focus: outline-none mb-2"
                onChange={(e)=> setPassword(e.target.value)}
                />
                <button 
                onClick={handleButton}
                className="flex justify-center text-gray-100 border bg-gray-400 rounded-lg w-full px-3 py-1 border-0 focus:bg-gray-300 focus: outline-none"
                >Submit</button>
            </div>
        </div>
    )
}

export default Login