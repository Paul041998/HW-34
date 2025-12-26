import { useState, type ChangeEvent, type FormEvent } from "react";
import { login, logout } from "../../store/features/auth";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import "./AuthForm.scss";

export default function AuthForm() {
  const dispatch = useAppDispatch();
  const { isLoggedIn, user } = useAppSelector((state) => state.auth);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!username || !password) return;
    dispatch(login({ name: username, password }));
    setUsername("");
    setPassword("");
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleUsernameChange = (event: ChangeEvent<HTMLInputElement>) => {
    setUsername(event.target.value);
  };

  const handlePasswordChange = (event: ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };

  if (isLoggedIn) {
    return (
      <div className="AuthForm">
        <span>Welcome, {user?.name}</span>
        <button type="button" className="Logout_btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    );
  }

  return (
    <form className="AuthForm" onSubmit={handleLogin}>
      <input
        value={username}
        onChange={handleUsernameChange}
        placeholder="Username"
        autoComplete="username"
      />
      <input
        type="password"
        value={password}
        onChange={handlePasswordChange}
        placeholder="Password"
        autoComplete="current-password"
      />
      <button type="submit" className="primary">
        Login
      </button>
    </form>
  );
}
