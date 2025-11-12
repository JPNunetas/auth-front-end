import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";

const { VITE_API_ENDPOINT } = import.meta.env;

type LoginForm = {
    email: string,
    password: string
}

export const SignInPage = () => {
    const { register, handleSubmit } = useForm<LoginForm>();
    const navegate = useNavigate();

    const handleSend = async ({email, password}: LoginForm) => {
        const response = await fetch(`${VITE_API_ENDPOINT}/signin/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({email, password})
        });
        const { status, data } = await response.json();
        const { u_id } = data;

        if(status !== 200) {
            console.log("Something went wrong when creating a user!");
            return;
        }

        localStorage.setItem("userId", u_id);
        navegate('/dashboard');
    }

    const handleError = (err: any) => {
        Object.values(err).map((err: any) => {
            console.log(err.message);
        })
        return;
    }

    useEffect(() => {
        if(localStorage.getItem("userId")) {
            navegate('/dashboard');
        }
    }, [])
    
    return (
        <div className="page">
            <div className="box">
                <h1>SignIn</h1>

                <form onSubmit={handleSubmit(handleSend, handleError)}>
                    <label>Email</label>
                    <input type="email" {...register('email', {
                        required: "You need to put an email!",
                        pattern: {
                            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i,
                            message: "You need to put an valid email!"
                        },
                        maxLength: {
                            value: 100,
                            message: "Email input has a max of 100 characters!"
                        }
                    })} />

                    <label>Password</label>
                    <input type="password" {...register('password', {
                        required: "You need to put an password!",
                        maxLength: {
                            value: 255,
                            message: "Password input has a max of 255 characters!"
                        }
                    })} />

                    <Link to="/signup">Dont have an account?</Link>

                    <input type="submit"/>
                </form>
            </div>
        </div>
    );
};