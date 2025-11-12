import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";

const { VITE_API_ENDPOINT } = import.meta.env;

type RegisterForm = {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export const SignUpPage = () => {
    const { register, handleSubmit } = useForm<RegisterForm>();
    const navegate = useNavigate();

    const handleSend = async ({username, email, password, confirmPassword}: RegisterForm) => {
        if(password !== confirmPassword) {
            console.log("Passwords doens't matches!");
            return;
        }

        const response = await fetch(`${VITE_API_ENDPOINT}/users/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, email, password})
        });
        const { status } = await response.json();

        if(status !== 200) {
            console.log("Something went wrong when creating a user!");
            return;
        }

        navegate('/');
    }

    const handleError = (err: any) => {
        Object.values(err).map((err: any) => {
            console.log(err.message);
        })
        return;
    }

    return (
        <div className="page">
            <div className="box">
                <h1>SignUp</h1>

                <form onSubmit={handleSubmit(handleSend, handleError)}>
                    <label>Name</label>
                    <input type="text" {...register('username', {
                        required: "You need to put an username!",
                        maxLength: {
                            value: 50,
                            message: "Username input has a max of 50 characters!"
                        }
                    })} />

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

                    <label>Confirm password</label>
                    <input type="password" {...register('confirmPassword', {
                        required: "You need to confirm password!",
                        maxLength: {
                            value: 255,
                            message: "Confirm Password input has a max of 255 characters!"
                        }
                    })} />
                    
                    <Link to="/" >Have an account?</Link>

                    <input type="submit"/>
                </form>
            </div>
        </div>
    );
};