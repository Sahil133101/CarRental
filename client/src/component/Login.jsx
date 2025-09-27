// import React from "react";

// const Login = ({ setShowLogin }) => {
//   const [state, setState] = React.useState("login");
//   const [name, setName] = React.useState("");
//   const [email, setEmail] = React.useState("");
//   const [password, setPassword] = React.useState("");

//   const onSubmitHandler = async (event) => {
//     event.preventDefault();
//   };
//   return (
//     <div
//       onClick={() => setShowLogin(false)}
//       className="fixed top-0 bottom-0 left-0 right-0 z-100 flex items-center text-sm text-gray-600
//     bg-black/50"
//     >
//       <form
//         action={onSubmitHandler}
//         onClick={(e) => e.stopPropagation()}
//         className="flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-[352px] rounded-lgshadow-xl border border-gray-200 bg-white"
//       >
//         <p className="text-2xl font-medium m-auto">
//           <span className="text-indigo-500">User</span>{" "}
//           {state === "login" ? "login" : "Sign Up"}
//         </p>
//         {state === "register" && (
//           <div className="w-full">
//             <p>Name</p>
//             <input
//               onChange={(e) => setName(e.target.value)}
//               value={name}
//               placeholder="type-here"
//               className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
//               type="text"
//               required
//             />
//           </div>
//         )}
//         <div className="w-full">
//           <p>Email</p>
//           <input
//             onChange={(e) => setEmail(e.target.value)}
//             value={email}
//             placeholder="type here"
//             className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary"
//             type="email"
//             required
//           />
//         </div>
//         <div className="full">
//           <p>Password</p>
//           <input onChange={(e) => setPassword(e.target.value)} />
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Login;
import React from "react";
import { useAppContext } from "../context/AppContext";
import { toast } from "react-hot-toast";

const Login = () => {
  const { setShowLogin, axios, settoken, navigate } = useAppContext();
  const [state, setState] = React.useState("login"); // "login" or "register"
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  // const onSubmitHandler = async (event) => {
  //   try {
  //     event.preventDefault();
  //     const { data } = await axios.post(`/api/user/${state}`,{name.email,password})
  //     if(data.success){
  //       navigate('/')
  //       settoken(data.token)
  //       localStorage.setItem('token',data.token)
  //     }
  //     else{
  //       toast.error(data.message
  //         toast.error(error.message)
  //       )
  //     }
  //   } catch (error) {}

  //   if (state === "login") {
  //     console.log("Logging in with:", { email, password });
  //     // TODO: Call login API
  //   } else {
  //     console.log("Registering with:", { name, email, password });
  //     // TODO: Call register API
  //   }
  // };
  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      const payload =
        state === "register"
          ? { name, email, password } // send name for registration
          : { email, password }; // send only email/password for login

      const { data } = await axios.post(`/api/user/${state}`, payload);

      if (data.success) {
        navigate("/");
        settoken(data.token);
        localStorage.setItem("token", data.token);
        toast.success(
          `${state === "login" ? "Login" : "Registration"} successful!`
        );
      } else {
        toast.error(data.message || "Something went wrong");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div
      onClick={() => setShowLogin(false)}
      className="fixed top-0 bottom-0 left-0 right-0 z-[100] flex items-center justify-center text-sm text-gray-600 bg-black/50"
    >
      <form
        onSubmit={onSubmitHandler}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-[352px] rounded-lg shadow-xl border border-gray-200 bg-white"
      >
        {/* Title */}
        <p className="text-2xl font-medium m-auto">
          <span className="text-indigo-500">User</span>{" "}
          {state === "login" ? "Login" : "Sign Up"}
        </p>

        {/* Name field (only for register) */}
        {state === "register" && (
          <div className="w-full">
            <p>Name</p>
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              placeholder="Type here"
              className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
              type="text"
              required
            />
          </div>
        )}

        {/* Email field */}
        <div className="w-full">
          <p>Email</p>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            placeholder="Type here"
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
            type="email"
            required
          />
        </div>

        {/* Password field */}
        <div className="w-full">
          <p>Password</p>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            placeholder="Enter password"
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500"
            type="password"
            required
          />
        </div>

        {/* Submit button */}
        <button
          type="submit"
          className="bg-indigo-500 hover:bg-indigo-600 text-white w-full p-2 rounded mt-4"
        >
          {state === "login" ? "Login" : "Sign Up"}
        </button>

        {/* Toggle login/signup */}
        <p className="text-center text-gray-500 w-full mt-2">
          {state === "login" ? (
            <>
              Don’t have an account?{" "}
              <span
                onClick={() => setState("register")}
                className="text-indigo-500 cursor-pointer"
              >
                Sign Up
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                onClick={() => setState("login")}
                className="text-indigo-500 cursor-pointer"
              >
                Login
              </span>
            </>
          )}
        </p>
      </form>
    </div>
  );
};

export default Login;
