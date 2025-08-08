import React, { useState } from "react";
import PropTypes from "prop-types";

function LoginForm({ initialLogin, initialPassword }) {
  const [login, setLogin] = useState(initialLogin);
  const [password, setPassword] = useState(initialPassword);

  return (
    <div className="login-form">
      <h3>Форма входу</h3>
      <label>
        Логін:
        <input type="text" value={login} onChange={(e) => setLogin(e.target.value)} />
      </label>
      <label>
        Пароль:
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      <p><strong>Поточний логін:</strong> {login}</p>
      <p><strong>Поточний пароль:</strong> {password}</p>
    </div>
  );
}

LoginForm.propTypes = {
  initialLogin: PropTypes.string,
  initialPassword: PropTypes.string,
};

LoginForm.defaultProps = {
  initialLogin: "",
  initialPassword: "",
};

export default LoginForm;
