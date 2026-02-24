import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const res = await axios.post("/api/user/login", data);
      alert(res.data.msg);

      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/home"); // home page
    } catch (err) {
      alert(err.response?.data?.msg || "Login Failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-purple-600">
      
      <div className="bg-white/20 backdrop-blur-xl p-8 rounded-2xl shadow-2xl w-[350px] border border-white/30">
        
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Welcome Back 👋
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">

          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Enter Email"
              className="w-full p-2 rounded-lg outline-none bg-white/80 focus:ring-2 focus:ring-blue-500"
              {...register("email", { required: "Email required" })}
            />
            {errors.email && <p className="text-red-400 text-sm">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
              placeholder="Enter Password"
              className="w-full p-2 rounded-lg outline-none bg-white/80 focus:ring-2 focus:ring-blue-500"
              {...register("password", { required: "Password required" })}
            />
            {errors.password && <p className="text-red-400 text-sm">{errors.password.message}</p>}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition"
          >
            Login
          </button>
        </form>

        <p className="text-white text-sm text-center mt-4">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-yellow-300 font-bold">
            Signup
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;