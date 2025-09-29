import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosClient from "./axios-client";

export default function UserForm() {
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState(null);
    const [user, setUser] = useState({
        id: null,
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    useEffect(() => {
        if (!id) return;
        const getUser = async () => {
            try {
                setLoading(true)
                const { data } = await axiosClient.get(`/users/${id}`);
                setLoading(false)
                // console.log(data.data);
                setUser(data.data);
            } catch (error) {
                setLoading(false)
                console.log("error XXXX");
                console.error(error);
            }
        };
        getUser();
    }, []);

    const onSubmit = (ev) => {
        ev.preventDefault();

    }

    const updateUserInfo = (ev) => {
        const {target} = ev;
        const {name, value} = target;
        setUser({...user, [name]: value});
        console.log(user)
    }

    return (
        <div>
            {/* <div>
                <h1>Let's create or update a user</h1>
                <h1> {id} </h1>

            </div> */}
            <>
                {user.id && <h1> Update User: {user.name} </h1>}
                {!user.id && <h1> Create User </h1>}
                <div className="card animated fadeInDown">
                    {loading && <div className="text-center">Loading...</div>}
                    {errors && (
                        <div className="alert">
                            {Object.keys(errors).map((key) => (
                                <p key={key}> {errors[key][0]} </p>
                            ))}
                        </div>
                    )}
                    {loading && <div className="text-center">Loading...</div>}
                    {!errors && (
                        <form onSubmit={onSubmit}>
                            <input
                            name="name"
                                value={user.name}
                                onChange={updateUserInfo}
                                type="text"
                                placeholder="Full name"
                            />
                            <input
                                name="email"
                                value={user.email}
                                onChange={updateUserInfo}
                                type="email"
                                placeholder="Email"
                            />
                            <input
                            name="password"
                                value={user.password}
                                onChange={updateUserInfo}
                                type="password"
                                placeholder="Password"
                            />
                            <input
                            name="password_confirmation"
                                value={user.password}
                                onChange={updateUserInfo}
                                type="password"
                                placeholder="Password Confirmation"
                            />

                            <button
                                className="btn btn-block"
                                disabled={loading}
                            >
                                {loading ? "Signup..." : "Submit"}
                            </button>
                        </form>
                    )}
                </div>
            </>
        </div>
    );
}
