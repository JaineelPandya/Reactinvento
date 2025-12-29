import "./Login.css";

export default function Login() {
  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>Invento</h2>

        <input placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button>Sign In</button>
      </div>
    </div>
  );
}