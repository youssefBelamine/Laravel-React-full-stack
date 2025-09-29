import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosClient from "./axios-client";
import {FadeLoader} from "react-spinners"; // import FadeLoader
import { useStateContext } from "../contexts/ContextProvider";

export default function UserForm() {
  const {setNotification} = useStateContext();
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState(null);
    const navigate = useNavigate();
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
                console.log(data.data);
                setUser(data.data);
            } catch (error) {
                setLoading(false)
                console.error(error);
            }
        };
        getUser();
    }, []);

    const onSubmit = async (ev) => {
        ev.preventDefault();
        try {
            if (user.id) {
                const {data} = await axiosClient.put(`/users/${user.id}`, user);
                setNotification(data)
                // console.log(data)
            }else {
                const {data} = await axiosClient.post("/users", user);
                setNotification(data)
                // console.log(data)
            }
            navigate("/users");
        } catch (error) {
            const response = error.response;
            if (response && response.status == 422){
                setErrors(response.data.errors);
            }
            console.error(response.data.message);
        }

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
                    {loading && <div  style={{display: "flex", justifyContent: "center"}}>
                                          <FadeLoader color="#3498db" height={10} radius={1} margin={0} />
                                          </div>}
                    {errors && (
                        <div className="alert">
                            {Object.keys(errors).map((key) => (
                                <p key={key}> {errors[key][0]} </p>
                            ))}
                        </div>
                    )}
                    {!loading && (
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
                                onChange={updateUserInfo}
                                type="password"
                                placeholder="Password"
                            />
                            <input
                            name="password_confirmation"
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
