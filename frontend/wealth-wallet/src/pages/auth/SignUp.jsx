import React,{useContext,useState} from "react";
import AuthLayout from "../../components/layouts/AuthLayout";
import { Link, useNavigate } from "react-router-dom";
import Input from "../../components/Inputs/input";
import { validateEmail } from "../../utils/helper";
import ProfilePhotoSelector from "../../components/Inputs/ProfilePhotoSelector";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { UserContext } from "../../context/userContext";
import uploadImage from "../../utils/uploadimage";
const SignUp = () => {
  const [profilePic, setProfilePic] = useState(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]=useState(null);

  const {updateUser} = useContext(UserContext);
  const navigate = useNavigate();

  // handle form submission
  const handleSignUp = async (e) => {
    e.preventDefault();

    let profileImageUrl = "";
    if (!fullName) {
      setError("Full name is required.");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Password is required.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    setError("");
    //sign up api call
    try {

      // upload image if present
      if (profilePic) {
        const imgUploadRes = await uploadImage(profilePic);
        profileImageUrl = imgUploadRes.imageUrl||"";
      }
      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        fullName,
        email,
        password,
        profileImageUrl,
      });
      const { token ,user} = response.data;
      if (token) {
        // Store token in local storage
        localStorage.setItem("token", token);
        updateUser(user);
        navigate("/dashboard");
      }
    } catch (error) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError("An error occurred. Please .");
      }
    }
  };



  return (
  <AuthLayout>
    <div className="lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center">
      <h3 className="text-xl font-semibold text-black">Create Account</h3>
      <p className="text-xs text-slate-700 mt-[5px] mb-6">Sign up to get started!</p>
      <form onSubmit={handleSignUp}>
        <ProfilePhotoSelector image={profilePic} setImage={setProfilePic} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input 
        value={fullName}
        onChange={({target}) => setFullName(target.value)}
        label="Full Name"
        type="text"
        placeholder="Enter your full name"
        />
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
        label="Password"
        type="password"
        placeholder="min. 8 characters"
        />
        </div>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        <button
        type="submit"
        className="btn-primary"
        >
          Sign Up
        </button>
        <p className="text-sm text-slate-700 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-medium">
            Login
          </Link>
        </p>
      </form>
    </div>
    </AuthLayout>
  )
};
export default SignUp;