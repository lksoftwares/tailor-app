import React, { useState } from "react";
import { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { SiTicktick } from "react-icons/si";
import { FaEye, FaEyeSlash  } from "react-icons/fa";
import { usePostLoginMutation } from "../App/AllApis";
import { slideToast } from "../utils/customToast";

function Login() {

  const [form, setForm] = useState({
    email_phone: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [captchaText, setCaptchaText] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [isVerified, setIsVerified] = useState(false);

  const [postLogin, {isLoading}] = usePostLoginMutation()

  const canvasRef = useRef(null);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const generateCaptcha = () => {
    const number = Math.floor(1000 + Math.random() * 9000).toString(); // 4 digit
    setCaptchaText(number);
    drawCaptcha(number);
    setIsVerified(false);
    setCaptchaInput("");
  };

  const drawCaptcha = (text) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#f3f4f6";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = "30px Arial";
    ctx.fillStyle = "#111";
    ctx.fillText(text, 40, 40);

    // noise lines
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.stroke();
    }
  };

  const verifyCaptcha = () => {
    if (captchaInput === captchaText) {
      // setIsVerified(true);
      return true;
      
    } else {
      
      generateCaptcha();
      return false;
    }
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleSubmit = async (e) => {
    
    e.preventDefault();
    console.log(form);

    const verify = await verifyCaptcha();
    
    console.log('verify value', verify)
    if(!verify) {
      console.log('hello')
       slideToast('Wrong captcha ❌', "error");

      return;
    }
   
    try{
      const response = await postLogin({
        email_phone: form.email_phone,
        password: form.password
      }).unwrap();

      console.log('login success: ', response)
       console.log('isverified aaaa', isVerified)

      localStorage.setItem("token", response.token)

      slideToast(  'login successful','success')

      navigate("/dashboard");
    }
    catch (err) {
      console.log('login error: ', err)
      slideToast(err?.data?.message,'error')
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      {/* Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-800">
            Log in to your account
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Enter your credentials to continue
          </p>
        </div>

        {/* <div className="flex gap-2 mb-4">
          <button
            type="button"
            onClick={() => setLoginType("email")}
            className={`w-1/2 py-2 rounded-lg ${
              loginType === "email" ? "bg-gray-800 text-white" : "bg-gray-200"
            }`}
          >
            Login with Email
          </button>

          <button
            type="button"
            onClick={() => setLoginType("phone")}
            className={`w-1/2 py-2 rounded-lg ${
              loginType === "phone" ? "bg-gray-800 text-white" : "bg-gray-200"
            }`}
          >
            Login with Phone
          </button>
        </div> */}
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          {/* {loginType === "email" ? (
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-gray-400 outline-none"
                required
              />
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-gray-400 outline-none"
                required
              />
            </div>
          )} */}

          <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Email or Phone 
              </label>
              <input
                type="text"
                name="email_phone"
                value={form.email_phone}
                onChange={handleChange}
                placeholder="you@example.com / 0000000000"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-gray-400 outline-none"
                required
              />
            </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter password"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-gray-400 focus:border-gray-400 outline-none transition"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-xs text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* Options */}
          {/* <div className="flex items-center justify-between text-sm text-gray-600">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-gray-600" />
              Remember me
            </label>

            <span className="cursor-pointer hover:underline">
              Forgot password?
            </span>
          </div> */}

          <div className="flex items-center gap-2">
            <canvas
              ref={canvasRef}
              width="120"
              height="50"
              className="border rounded"
            />

            <input
              type="text"
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
              placeholder="Enter"
              className="border rounded px-2 py-2 w-24"
            />

            {/* <button
              type="button"
              onClick={verifyCaptcha}
              className="bg-blue-500 text-white px-3 py-2 rounded"
            >
              <SiTicktick />
            </button> */}

            <button
              type="button"
              onClick={generateCaptcha}
              className="bg-gray-300 px-3 py-2 rounded"
            >
              ↻
            </button>
          </div>

          {isVerified && console.log(isVerified) && (
            
            <p className="text-green-600 text-sm">Captcha verified ✔</p>
          )}
          {/* Button */}
          <button
            type="submit"
            className="w-full bg-gray-800 text-white py-2.5 rounded-lg font-medium hover:bg-gray-900 transition"
          >
            Sign In
          </button>
        </form>

        {/* Footer */}
        {/* <p className="text-center text-sm text-gray-600 mt-6">
          Don’t have an account?{" "}
          <span className="text-gray-800 font-medium cursor-pointer hover:underline">
            Register
          </span>
        </p> */}
      </div>
    </div>
  );
}

export default Login;