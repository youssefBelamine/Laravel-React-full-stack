import React, { useEffect } from "react";
import { Link, Navigate, Outlet, useNavigate } from "react-router-dom";
import { useStateContext } from "../contexts/ContextProvider";
import axiosClient from "../views/axios-client";

export default function DefaultLayout() {
    const { user, token, setUser, setToken } = useStateContext();
    const navigate = useNavigate();


    const onLogout = async (ev) => {
        ev.preventDefault();
        axiosClient.post("/logout").then((res) => {
            setToken(null);
            setUser(null);
            navigate("/login");
        }).catch(({message}) => {
            console.error(message);

        })
    };
    
     useEffect(() => {
        // if (!token) return; // early return inside effect is fine

        async function apiRequest() {
            try {
                const { data } = await axiosClient.get("/user");
                setUser(data);
            } catch (err) {
                console.log(err);
            }
        }

        apiRequest();
    }, []);


    if (!token) {
        console.log("no token")
        return <Navigate to="/login" />;
    }

    return (
        <div id="defaultLayout">
            <aside>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/users">Users</Link>
            </aside>
            <div className="content">
                <header>
                    <div>Header</div>
                    <div>
                        {user?.name}
                        <a href="#" onClick={onLogout} className="btn-logout">
                            Logout
                        </a>
                    </div>
                </header>
                <main>
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
