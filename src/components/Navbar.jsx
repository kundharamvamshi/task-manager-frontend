import { Link, useNavigate } from 'react-router-dom';
import { getToken, removeToken } from '../utils/auth';

function Navbar() {
    const navigate = useNavigate();
    const token = getToken();

    const handleLogout = () => {
        removeToken();
        navigate('/login', { replace: true });
    };

    return (
        <header className="topbar">
            <div>
                <p className="eyebrow">Task Manager</p>
                <h1 className="brand">Keep work simple.</h1>
            </div>

            <nav className="topbar-nav">
                <Link to="/">Home</Link>
                <Link to="/dashboard">Dashboard</Link>
                {token ? (
                    <button type="button" className="text-button" onClick={handleLogout}>
                        Log out
                    </button>
                ) : (
                    <Link to="/login">Login</Link>
                )}
            </nav>
        </header>
    );
}

export default Navbar;
