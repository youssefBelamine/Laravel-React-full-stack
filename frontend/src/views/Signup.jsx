import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosClient from "./axios-client";
import { useStateContext } from "../contexts/ContextProvider";

export default function Signup() {
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState(null);
    const nameRef = useRef();
    const emailRef = useRef();
    const passwordRef = useRef();
    const passwordConfirmationRef = useRef();

    const navigate = useNavigate();

    const { setUser, setToken } = useStateContext();

    const onSubmit = async (ev) => {
        ev.preventDefault();

        // simulate API call

        const payload = {
            name: nameRef.current.value,
            email: emailRef.current.value,
            password: passwordRef.current.value,
            password_confirmation: passwordConfirmationRef.current.value,
        };

        console.log(payload);
        try {
            setErrors(null);
            setLoading(true);
            await new Promise((resolve) => setTimeout(resolve, 2000));
            const { data } = await axiosClient.post("/signup", payload);

            setUser(data.user);
            setToken(data.token);

            setLoading(false);
            await new Promise((resolve) => setTimeout(resolve, 4000));

            navigate("/");

            // nameRef.current.value = "";
            // emailRef.current.value = "";
            passwordRef.current.value = "";
            // passwordConfirmationRef.current.value = "";
        } catch (error) {
            setLoading(false);
            const response = error.response;
            if (response && response.status == 422) {
                setErrors(response.data.errors);
                console.error(response.data.errors);
            }
            // console.error("=> Error creating user:", error);
        }
    };

    return (
        <div className="form-container">
            <form onSubmit={onSubmit}>
                <h1 className="title">Signup for free</h1>

                {errors && (
                    <div className="alert">
                        {Object.keys(errors).map((key) => (
                            <p key={key}>{errors[key][0]}</p>
                        ))}
                    </div>
                )}

                <input ref={nameRef} type="text" placeholder="Full name" />
                <input ref={emailRef} type="email" placeholder="Email" />
                <input
                    ref={passwordRef}
                    type="password"
                    placeholder="Password"
                />
                <input
                    ref={passwordConfirmationRef}
                    type="password"
                    placeholder="Password Confirmation"
                />

                <button className="btn btn-block" disabled={loading}>
                    {loading ? "Signup..." : "Submit"}
                </button>
                <p className="message">
                    Already Registered? <Link to="/login">Sign in</Link>
                </p>
            </form>
        </div>
    );
}
