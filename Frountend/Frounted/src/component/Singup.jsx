import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Signup = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await axios.post("/api/user/signup", {
        fullname: data.name,
        email: data.email,
        password: data.password
      });

      alert("Signup Success");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.msg);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-500 to-orange-500">
      
      <div className="bg-white/20 backdrop-blur-xl p-8 rounded-2xl shadow-2xl w-[350px] border border-white/30">
        
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Create Account 🚀
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">

          <input {...register("name")} placeholder="Full Name"
            className="p-2 rounded bg-white/80 outline-none" />

          <input {...register("email")} placeholder="Email"
            className="p-2 rounded bg-white/80 outline-none" />

          <input {...register("password")} placeholder="Password"
            className="p-2 rounded bg-white/80 outline-none" />

          <button className="bg-black text-white py-2 rounded hover:bg-gray-800">
            Signup
          </button>
        </form>

        <p className="text-white text-sm text-center mt-4">
          Already have account?{" "}
          <Link to="/login" className="text-yellow-300 font-bold">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;