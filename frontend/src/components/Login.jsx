import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLogin } from '../hooks/useLogin';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login, error, isLoading } = useLogin();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(email, password);
  };

  return (
    <div className="login-page">
      <section>
        <div className="leaves">
          <div className="set">
            <div><img src="/assets/images/leaf_01.png" alt="leaf" /></div>
            <div><img src="/assets/images/leaf_02.png" alt="leaf" /></div>
            <div><img src="/assets/images/leaf_03.png" alt="leaf" /></div>
            <div><img src="/assets/images/leaf_04.png" alt="leaf" /></div>
            <div><img src="/assets/images/leaf_01.png" alt="leaf" /></div>
            <div><img src="/assets/images/leaf_02.png" alt="leaf" /></div>
            <div><img src="/assets/images/leaf_03.png" alt="leaf" /></div>
            <div><img src="/assets/images/leaf_04.png" alt="leaf" /></div>
          </div>
        </div>
        <img src="/assets/images/bg.jpg" className="bg" alt="background" />
        <img src="/assets/images/girl.png" className="girl" alt="girl" />
        <img src="/assets/images/trees.png" className="trees" alt="trees" />
        <div className="login">
          <h2>Sign In</h2>
          <form onSubmit={handleSubmit}>
            <div className="inputBox">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="inputBox">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="inputBox">
              <input type="submit" value={isLoading ? "Logging in..." : "Login"} id="btn" disabled={isLoading} />
            </div>
            {error && <div className="error" style={{color: '#8f2c24', textAlign: 'center', marginTop: '10px'}}>{error}</div>}
          </form>
          <div className="group">
            <a href="/forgot-password">Forget Password</a>
            <a href="/signup">Signup</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Login;
