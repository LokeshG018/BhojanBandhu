// import { useContext, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { FiEye, FiEyeOff, FiLock, FiMail } from "react-icons/fi";
// import { toast } from "react-hot-toast";

// import { AuthContext } from "../../context/contexts";
// import { authService } from "../../services/authService";

// function Login() {
//   const navigate = useNavigate();
//   const { login } = useContext(AuthContext);

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     if (!email || !password) {
//       toast.error("Please enter email and password");
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await authService.login({
//         email,
//         password,
//       });

//       const token = response.data?.token || response.token;
//       const user = response.data?.user || response.user;

//       login({
//         token,
//         user,
//       });

//       toast.success("Login successful");

//       switch ((user?.role || "").toUpperCase()) {
//         case "ADMIN":
//           navigate("/admin/dashboard");
//           break;

//         case "PROVIDER":
//         case "VENDOR":
//           navigate("/vendor/dashboard");
//           break;

//         default:
//           navigate("/customer/dashboard");
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error(
//         error?.response?.data?.message ||
//           error?.message ||
//           "Invalid email or password"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="min-h-screen bg-orange-50 flex items-center justify-center px-4 py-12">
//       <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-8 shadow-xl">

//         <div className="text-center">
//           <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-600 text-2xl font-black text-white">
//             BB
//           </div>

//           <h1 className="mt-5 text-3xl font-extrabold text-stone-900">
//             Welcome Back
//           </h1>

//           <p className="mt-2 text-stone-500">
//             Sign in to your BhojanBandhu account
//           </p>
//         </div>

//         <form onSubmit={handleLogin} className="mt-8 space-y-5">

//           <div>
//             <label className="mb-2 block text-sm font-bold text-stone-700">
//               Email Address
//             </label>

//             <div className="flex items-center rounded-xl border border-stone-300 px-4">
//               <FiMail className="text-stone-400" />

//               <input
//                 type="email"
//                 placeholder="Enter email"
//                 className="w-full bg-transparent px-3 py-3 outline-none"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//               />
//             </div>
//           </div>

//           <div>
//             <label className="mb-2 block text-sm font-bold text-stone-700">
//               Password
//             </label>

//             <div className="flex items-center rounded-xl border border-stone-300 px-4">
//               <FiLock className="text-stone-400" />

//               <input
//                 type={showPassword ? "text" : "password"}
//                 placeholder="Enter password"
//                 className="w-full bg-transparent px-3 py-3 outline-none"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//               />

//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//               >
//                 {showPassword ? (
//                   <FiEyeOff className="text-stone-500" />
//                 ) : (
//                   <FiEye className="text-stone-500" />
//                 )}
//               </button>
//             </div>
//           </div>

//           <div className="flex items-center justify-between text-sm">
//             <label className="flex items-center gap-2 text-stone-600">
//               <input type="checkbox" />
//               Remember me
//             </label>

//             <Link
//               to="/forgot-password"
//               className="font-semibold text-orange-600 hover:underline"
//             >
//               Forgot Password?
//             </Link>
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full rounded-xl bg-orange-600 py-3 font-bold text-white transition hover:bg-orange-700 disabled:opacity-60"
//           >
//             {loading ? "Signing In..." : "Login"}
//           </button>
//         </form>

//         <div className="mt-8 border-t pt-6 text-center text-sm text-stone-600">
//           Don't have an account?{" "}
//           <Link
//             to="/register"
//             className="font-bold text-orange-600 hover:underline"
//           >
//             Register
//           </Link>
//         </div>

//       </div>
//     </main>
//   );
// }

// export default Login;

import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff, FiLock, FiMail } from "react-icons/fi";
import { toast } from "react-hot-toast";

import { AuthContext } from "../../context/contexts";

function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      // AuthContext handles the backend API call
      const user = await login({
        email,
        password,
      });

      toast.success("Login Successful");

      switch ((user?.role || "").toUpperCase()) {
        case "ROLE_ADMIN":
          navigate("/admin/dashboard");
          break;

        case "ROLE_VENDOR":
          navigate("/vendor/dashboard");
          break;

        case "ROLE_CUSTOMER":
        default:
          navigate("/customer/dashboard");
          break;
      }
    } catch (error) {
      console.error(error);

      toast.error(
        error?.message ||
          error?.data?.message ||
          "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-orange-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-8 shadow-xl">

        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-600 text-2xl font-black text-white">
            BB
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-stone-900">
            Welcome Back
          </h1>

          <p className="mt-2 text-stone-500">
            Sign in to your BhojanBandhu account
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">

          <div>
            <label className="mb-2 block text-sm font-bold text-stone-700">
              Email Address
            </label>

            <div className="flex items-center rounded-xl border border-stone-300 px-4">
              <FiMail className="text-stone-400" />

              <input
                type="email"
                placeholder="Enter email"
                className="w-full bg-transparent px-3 py-3 outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-stone-700">
              Password
            </label>

            <div className="flex items-center rounded-xl border border-stone-300 px-4">
              <FiLock className="text-stone-400" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                className="w-full bg-transparent px-3 py-3 outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <FiEyeOff className="text-stone-500" />
                ) : (
                  <FiEye className="text-stone-500" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-stone-600">
              <input type="checkbox" />
              Remember me
            </label>

            <Link
              to="/forgot-password"
              className="font-semibold text-orange-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-orange-600 py-3 font-bold text-white transition hover:bg-orange-700 disabled:opacity-60"
          >
            {loading ? "Signing In..." : "Login"}
          </button>
        </form>

        <div className="mt-8 border-t pt-6 text-center text-sm text-stone-600">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-bold text-orange-600 hover:underline"
          >
            Register
          </Link>
        </div>

      </div>
    </main>
  );
}

export default Login;