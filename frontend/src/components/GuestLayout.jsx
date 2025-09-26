import React, { useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useStateContext } from "../contexts/ContextProvider";

export default function GuestLayout() {
    const { user, token, setUser, setToken } = useStateContext();
    setToken("efghdfghdgf");
    if (token) {
        return <Navigate to="/" />;
    }
    return (
        <div>
            <div>
                For guest user only
                <Outlet />
            </div>
        </div>
    );
}
