import React, { useState } from 'react';
import { useSignup } from '../hooks/useSignup';
import './Signup.css';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [username, setUsername] = useState('');
  const { signup, error, isLoading } = useSignup();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (password !== confirmPassword) {
      return;
    }
    
    await signup(email, password);
  };

  return (
    <div className="signup-page">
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
        <div className="signup">
          <h2>Sign Up</h2>
          <form onSubmit={handleSubmit}>
            <div className="inputBox">
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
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
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            <div className="inputBox">
              <input type="submit" value={isLoading ? "Creating Account..." : "Sign Up"} id="btn" disabled={isLoading} />
            </div>
            {error && <div className="error" style={{color: '#8f2c24', textAlign: 'center', marginTop: '10px'}}>{error}</div>}
            {password !== confirmPassword && confirmPassword && (
              <div className="error" style={{color: '#8f2c24', textAlign: 'center', marginTop: '10px'}}>
                Passwords do not match
              </div>
            )}
          </form>
          <div className="group">
            <a href="/forgot-password">Forget Password</a>
            <a href="/login">Already have an account? Login</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Signup;
