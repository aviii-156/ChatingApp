import React from "react";
import AuthBrand from "../components/Authentication/AuthBrand";
import LoginForm from "../components/Authentication/LoginForm";
import AuthFooter from "../components/Authentication/AuthFooter";

const LoginPage = () => {
  return (
    <div className="bg-surface text-on-surface font-body min-h-screen overflow-x-hidden">
      <main className="flex min-h-screen w-full flex-col md:flex-row">
        <AuthBrand />
        <LoginForm />
      </main>
      <AuthFooter />
    </div>
  );
};

export default LoginPage;