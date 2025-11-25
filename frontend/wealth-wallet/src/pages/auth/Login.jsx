import React,{useContext,useState} from "react";
import AuthLayout from "../../components/layouts/AuthLayout";
import { Link, useNavigate } from "react-router-dom";
import Input from "../../components/Inputs/input";
import { validateEmail } from "../../utils/helper";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { UserContext } from "../../context/userContext";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]=useState(null);

  const {updateUser} = useContext(UserContext);
const navigate = useNavigate();

// handle form submission
const handleLogin = async (e) => {
    e.preventDefault();
    if(!validateEmail(email)){
        setError("Please enter a valid email address");
        return;
    }
    if(!password){
        setError("Please enter your password");
        return;
    }
    setError("");
    // Login API Call
    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email,
        password,
      });
      const { token,user } = response.data;

      if(token){
        // Store token in local storage
        localStorage.setItem("token", token);
        // Update user context
        updateUser(user);
        // Redirect to dashboard
        navigate("/dashboard");
      }
    } catch (error) {
      if (error.response  && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError("An error occurred. Please try again.");
      }
    }

}
  return (
  <AuthLayout>
    <div className="lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center">
      <h3 className="text-xl font-semibold text-black">welcom Back!</h3>
      <p className="text-xs text-slate-700 mt-[5px] mb-6">Login to your account</p>

      <form onSubmit={handleLogin}>
        <Input 
        value={email}
        onChange={({target}) => setEmail(target.value)}
        label="Email Address"
        type="email"
        placeholder="Enter your email"
        />

        <Input 
        value={password}
        onChange={({target}) => setPassword(target.value)}
        label=" Password"
        type="password"
        placeholder="min. 8 characters"
        />
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        <button
        type="submit"
        className="btn-primary"
        >
          Login
        </button>
        <p className="text-sm text-slate-700 mt-4">
          Don't have an account?{" "}
          <Link  to="/signUp" className="text-blue-600 font-medium">
            Sign Up
          </Link>
        </p>

      </form>
    </div>
  </AuthLayout>);
};
export default Login;