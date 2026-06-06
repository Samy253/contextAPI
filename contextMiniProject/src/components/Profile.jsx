import React, { useContext } from "react";
import UserContext from "../context/UserContext";

function Profile() {
    const {user, setUser} = useContext(UserContext);

    
    if(!user) return (
        <p className="text-center text-gray-500 mt-4">Please login</p>
    );

    return (
        <div className="text-center mt-4">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gray-200 text-gray-700 text-xl font-semibold mb-2">
                {user.username[0].toUpperCase()}
            </div>
            <p className="text-lg font-medium text-gray-800">Welcome, {user.username}!</p>
            <button
                onClick={() => setUser(null)}
                className="mt-4 px-4 py-1 border rounded-lg text-sm text-gray-600 hover:bg-gray-100"
            >
                Logout
            </button>
        </div>
    )
}

export default Profile