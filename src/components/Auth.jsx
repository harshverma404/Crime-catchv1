import { useState } from "react";

function Auth() {

  const [isLogin, setIsLogin] = useState(false);

  return (
    <div className="container">

      <div className="card p-4 w-50 mx-auto">

        <h4 className="text-center">
          {isLogin ? "Login" : "Signup"}
        </h4>

        <input className="form-control my-2"
        type="email"
        placeholder="example@email.com" />
        <input className="form-control my-2"
        type="password"
         placeholder="Password" />

        {!isLogin && (
          <input className="form-control my-2" placeholder="Confirm Password" />
        )}

        <button className="btn btn-dark w-100">
          {isLogin ? "Login" : "Signup"}
        </button>

        <p
          className="text-center mt-2 text-primary"
          style={{cursor:"pointer"}}
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin
            ? "Create new account"
            : "Already have account?"}
        </p>

      </div>

    </div>
  );
}

export default Auth;
