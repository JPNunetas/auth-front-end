import { BrowserRouter, Routes as ReactRoutes, Route } from "react-router";

import { SignInPage } from "./pages/SignInPage";
import { SignUpPage } from "./pages/SignUpPage";
import { Dashboard } from "./pages/Dashboard";

export const Routes = () => {
    return (
        <BrowserRouter>
            <ReactRoutes>
                <Route path="/" element={<SignInPage />} />
                <Route path="/signup" element={<SignUpPage />} />
                <Route path="/dashboard" element={<Dashboard />} />
            </ReactRoutes>
        </BrowserRouter>
    );
}