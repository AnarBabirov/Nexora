import { useState, } from "react"
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";
export interface RegistrationInput {
    name: string,
    email: string,
    password: string
}


export const Registration = () => {
    const [data, setData] = useState<RegistrationInput>({ name: "", email: "", password: "" });
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState<boolean>(false)
    const navigate = useNavigate();
    const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setData(prev => ({
            ...prev,
            [name]: value
        }))

    }
    const handleConfirmedPassword = (e: React.ChangeEvent<HTMLInputElement>) => {

        setConfirmPassword(e.target.value);
    }
    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (data.password !== confirmPassword) {
            setError("Passwords are different");
            return;
        }
        try {
            setError("");
            setLoading(true);
            await registerUser(data);
            navigate("/login")






        }
        catch (error) {
            if (error instanceof Error)
                setError(error.message)
        }
        finally {
            setLoading(false)
        }


    }
    return (

        <div className="register-page">
            <div className="register-card">
                <div className="register-header">
                    <h1>Nexora</h1>
                    <p>Registration</p>

                </div>
                <div className="register-form">
                    <form onSubmit={handleSubmit}>
                        {error && (<h2>{error}</h2>)}
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input onChange={handleOnChange} disabled={loading} name="name" value={data.name} id="name" type="text" required placeholder="Write down your name" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input disabled={loading} onChange={handleOnChange} name="email" value={data.email} id="email" type="email" required placeholder="Write down your email" />

                        </div>
                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input disabled={loading} onChange={handleOnChange} name="password" id="password" value={data.password} type="password" required placeholder="Write down your password" />

                        </div>
                        <div className="form-group">
                            <label htmlFor="confirmPassword">Confirm Password</label>
                            <input disabled={loading} onChange={handleConfirmedPassword} id="confirmPassword" value={confirmPassword} type="password" required placeholder="Repeat your password" />

                        </div>




                        <button disabled={loading} type="submit">
                            {loading ? "Creating account..." : "Create Account"}
                        </button>
                        <div className="login-link">
                            <span>Already have an account?</span>
                            <Link to="/login">Login</Link>
                        </div>



                    </form>
                </div>
            </div>


        </div>
    )
}
