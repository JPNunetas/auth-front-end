import { useEffect } from "react";
import { useNavigate } from "react-router";

export const Dashboard = () => {
    const navegate = useNavigate();

    useEffect(() => {
        if(!localStorage.getItem("userId")) {
            navegate('/');
        }
    }, []);

    return (
        <h1>Hello, from Dashboard!</h1>
    );
};