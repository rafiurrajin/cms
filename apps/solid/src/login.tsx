const LoginForm = () => {
    return (
        <>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                }}
            >
                <h1>Please fill this, Mr Rafi</h1>
            </form>
        </>
    );
};

const Login = LoginForm;

export default Login;
