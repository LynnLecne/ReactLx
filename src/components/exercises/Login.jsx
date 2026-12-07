import ButtonComponent from '../ButtonComponent';
import './Login.css';
import { useState } from 'react';

export default function Login({name}) {
const [isActive, setIsActive] = useState(false);

    function handleLogin(name){
      setIsActive(true);
        console.log(name);
    alert(`Olá, ${name}`);
    

 }

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 login-wrapper">
      <div className="login-card p-5 rounded-3 shadow">
        <h2 className="text-center text-white mb-4 fw-bold">Login</h2>

        <div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label login-label">
              EMAIL
            </label>
            <input
              type="email"
              className="form-control login-input"
              id="email"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="form-label login-label">
              PASSWORD
            </label>
            <input
              type="password"
              className="form-control login-input"
              id="password"
            />
          </div>

          <div className="text-end mt-4">
            <ButtonComponent isActive={isActive} functionForClick={() => handleLogin(name)}>Login</ButtonComponent>
          </div>
        </div>
      </div>
    </div>
  );
}