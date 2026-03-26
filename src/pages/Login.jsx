import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { setToken } from "../utils/auth";

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error,setError]=useState('');
    const [loading,setLoading]=useState(false);

    const navigate=useNavigate();

    const onLoginFormSubmit = async (event) => {
        event.preventDefault();
        setError('');

        try {
            setLoading(true);
            const userData = { email, password };
            const response = await loginUser(userData);

            const token = response.data.token;

            setToken(token);
            navigate('/', { replace: true });

        } catch (err) {
            setError(err.response?.data?.error || 'Login failed');
        }finally{
            setLoading(false);
        }
    };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">Welcome back</p>
        <h2>Log in to continue</h2>
        <p className="muted">Use the account you already created to open your dashboard.</p>

        <form className="auth-form" onSubmit={onLoginFormSubmit}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            id='email'
            value={email}
            onChange={(event)=>setEmail(event.target.value)}
          />

          <label htmlFor="password">Password</label>
          <input
            type='password'
            placeholder="Your password"
            id='password'
            value={password}
            onChange={(event)=>setPassword(event.target.value)}
          />

          {error && <p className="error-text">{error}</p>}

          <button type='submit' disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="auth-footer">
          Don&apos;t have an account? <Link to="/register">Create one</Link>
        </p>
      </div>
    </section>
  );
}   

export default Login;
