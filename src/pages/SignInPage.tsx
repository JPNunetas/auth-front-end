export const SignInPage = () => {
    return (
        <div className="page">
            <div className="box">
                <h1>SignIn</h1>

                <form action="./pages/SignUpPage.tsx">
                    <label>Email</label>
                    <input type="email"/>

                    <label>Password</label>
                    <input type="password"/>

                    <input type="submit"/>
                </form>
            </div>
        </div>
    );
};