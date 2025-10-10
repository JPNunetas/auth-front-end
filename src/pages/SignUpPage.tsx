export const SignUpPage = () => {
    return (
        <div className="page">
            <div className="box">
                <h1>SignUp</h1>

                <form action="">
                    <label>Name</label>
                    <input type="text"/>

                    <label>Email</label>
                    <input type="email"/>

                    <label>Password</label>
                    <input type="password"/>

                    <label>Confirm password</label>
                    <input type="password"/>

                    <input type="submit"/>
                </form>
            </div>
        </div>
    );
};