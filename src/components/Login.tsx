import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  UserPlus,
  User,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  MoonStar,
  Sun,
} from "lucide-react";

/* ----------------------------------------------------------
   ANIMATION VARIANTS
---------------------------------------------------------- */
const authVariants = {
  initial: { opacity: 0, x: 60, scale: 0.97 },
  enter: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.7, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    x: -60,
    scale: 0.97,
    transition: { duration: 0.5, ease: "easeInOut" },
  },
} as const;

/* ----------------------------------------------------------
   THEMES (Dark Cyberpunk + Light Gold)
---------------------------------------------------------- */
const themes = {
  cyberpunk: {
    bg: "bg-gradient-to-br from-[#05000a] via-[#11001f] to-[#2a0047]",
    panel: "bg-white/10 border-white/10 backdrop-blur-2xl shadow-2xl",
    title: "text-[#ff66ff]",
    inputBorder: "border-[#bb77ff] focus:border-[#ff66ff]",
    inputText: "text-white",
    buttonBg: "linear-gradient(135deg,#ff00ff 0%,#6600ff 40%,#00eaff 100%)",
    switchText: "text-[#00eaff]",
    textSoft: "text-white/70",
  },

  gold: {
    bg: "bg-[#f8f3e8]",
    panel: "bg-white/80 border-[#d1b67a] shadow-xl backdrop-blur-xl",
    title: "text-[#b08132]",
    inputBorder: "border-[#caa76a] focus:border-[#a87e34]",
    inputText: "text-[#4e3d25]",
    buttonBg: "linear-gradient(135deg,#e8c68a 0%,#cca262 40%,#fff2d5 100%)",
    switchText: "text-[#a87e34]",
    textSoft: "text-[#776448]",
  },
} as const;

/* ----------------------------------------------------------
   MAIN AUTH COMPONENT
---------------------------------------------------------- */
export default function LuxuryAuth() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [theme, setTheme] = useState<"cyberpunk" | "gold">("cyberpunk");

  const T = themes[theme];

  return (
    <div
      className={`
        w-screen h-screen flex overflow-hidden relative 
        transition-all duration-700 ${T.bg}
        max-md:flex-col max-md:h-auto max-md:pb-0
      `}
      style={{
        backgroundImage:
          theme === "cyberpunk"
            ? "url('https://res.cloudinary.com/dwirflzyg/image/upload/v1765210786/background1_jp0s9m.webp')"
            : "url('https://res.cloudinary.com/dwirflzyg/image/upload/v1765210811/background4_oaha1z.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >

      {/* OVERLAY */}
      <div
        className={`absolute inset-0 ${
          theme === "cyberpunk" ? "bg-black/60" : "bg-white/60"
        }`}
      />

      {/* THEME SWITCH */}
      <button
        onClick={() => setTheme(theme === "cyberpunk" ? "gold" : "cyberpunk")}
        className="absolute top-6 right-6 z-50 p-3 rounded-full 
          backdrop-blur-xl border border-white/20 hover:scale-110 transition"
        style={{
          background: theme === "cyberpunk" ? "#0e0e1a" : "#ffffffcc",
        }}
      >
        {theme === "cyberpunk" ? (
          <Sun size={20} className="text-yellow-300" />
        ) : (
          <MoonStar size={20} className="text-blue-600" />
        )}
      </button>

      {/* LEFT IMAGE */}
      {/* IMAGE — MOBILE TOP — DESKTOP LEFT */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="
          w-full md:w-1/2 
          h-64 md:h-full 
          relative overflow-hidden 
          max-md:rounded-b-[45px]
          z-10
        "
      >
        <motion.img
          src={
            theme === "cyberpunk"
              ? "https://res.cloudinary.com/dwirflzyg/image/upload/v1765210798/login1_byibxe.webp"
              : "https://res.cloudinary.com/dwirflzyg/image/upload/v1765210824/login5_ffxzox.webp"
          }
          className="
            w-full h-full object-cover 
            brightness-95
            md:rounded-r-[55px]
          "
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />

        {/* DARK / LIGHT OVERLAY ON IMAGE ONLY */}
        <div
          className={`
            absolute inset-0 
            ${theme === "cyberpunk" ? "bg-black/40" : "bg-white/40"}
          `}
        />
      </motion.div>


      {/* RIGHT PANEL */}
      <div
        className="
          w-full md:w-1/2 h-full flex items-center justify-center px-6 relative
          max-md:relative max-md:w-full max-md:h-auto max-md:bg-black/10 
          max-md:backdrop-blur-md
        "
      >
        <AnimatePresence mode="wait">
          {mode === "login" ? (
            <LoginForm
              key="login"
              theme={T}
              switchToRegister={() => setMode("register")}
            />
          ) : (
            <RegisterForm
              key="register"
              theme={T}
              switchToLogin={() => setMode("login")}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------
   LOGIN FORM
---------------------------------------------------------- */
function LoginForm({ switchToRegister, theme }: any) {
  const [email, setEmail] = useState("");
  const [bookingId, setBookingId] = useState("");
  const [errors, setErrors] = useState({ email: "", bookingId: "", api: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    let valid = true;
    const errs = { email: "", bookingId: "", api: "" };

    if (!/\S+@\S+\.\S+/.test(email)) {
      errs.email = "Invalid email";
      valid = false;
    }
    if (bookingId.length < 3) {
      errs.bookingId = "Booking ID must be at least 3 characters";
      valid = false;
    }

    setErrors(errs);
    return valid;
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setErrors({ email: "", bookingId: "", api: "" });

    try {
      const res = await fetch("http://127.0.0.1:8000/api/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email,
          booking_id: bookingId,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrors((prev) => ({ ...prev, api: data.error || "Login failed" }));
        setLoading(false);
        return;
      }

      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem(
        "client_profile",
        JSON.stringify(data.client_profile)
      );
      localStorage.setItem("booking", JSON.stringify(data.booking));

      navigate("/dashboard");
    } catch {
      setErrors((prev) => ({ ...prev, api: "Network error. Try again." }));
    }

    setLoading(false);
  };

  return (
    <motion.div
      key="login"
      variants={authVariants}
      initial="initial"
      animate="enter"
      exit="exit"
      className={`
        w-full max-w-md px-8 py-6 rounded-2xl border ${theme.panel}
        max-md:rounded-none max-md:border-0 max-md:p-8
      `}
    >
      {/* MOBILE HEADER */}
      <div className="md:hidden flex items-center gap-3 mb-8">
        <button
          onClick={() => switchToRegister?.()}
          className="p-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/20"
        >
          <ArrowLeft className="text-white" />
        </button>
        <h1 className="text-white text-xl font-medium">Sign in</h1>
      </div>

      <h2
        className={`
        text-3xl font-semibold mb-2 flex items-center gap-2 ${theme.title}
        max-md:text-4xl max-md:mb-6
      `}
      >
        <LogIn size={24} />
        Sign in
      </h2>
      <p className={`${theme.textSoft} mb-10`}>Access your account</p>

      <form className="space-y-7" onSubmit={handleSubmit}>
        <Input
          icon={Mail}
          placeholder="Email"
          value={email}
          onChange={(e: any) => setEmail(e.target.value)}
          error={errors.email}
          theme={theme}
        />

        <Input
          icon={User}
          placeholder="Booking ID"
          value={bookingId}
          onChange={(e: any) => setBookingId(e.target.value)}
          error={errors.bookingId}
          theme={theme}
        />

        {errors.api && (
          <p className="text-red-500 text-sm font-medium mt-2">{errors.api}</p>
        )}

        <motion.button
          type="submit"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          disabled={loading}
          className="w-full py-3 rounded-xl font-semibold shadow-xl text-white
            disabled:opacity-50 max-md:py-4 max-md:text-lg max-md:rounded-2xl"
          style={{ background: theme.buttonBg }}
        >
          {loading ? "Processing..." : "Sign in"}
        </motion.button>
      </form>

      <div className={`mt-6 text-sm flex items-center gap-1 ${theme.switchText}`}>
        <span className={theme.textSoft}>Don't have a Booking ID?</span>
        <button onClick={switchToRegister} className="flex items-center gap-1">
          Create one <ArrowRight size={14} />
        </button>
      </div>
    </motion.div>
  );
}

/* ----------------------------------------------------------
   REGISTER FORM
---------------------------------------------------------- */
function RegisterForm({ switchToLogin, theme }: any) {
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({
    fullName: "",
    contact: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);


  const validate = () => {
    let valid = true;
    const errs: any = {
      fullName: "",
      contact: "",
      password: "",
      confirmPassword: "",
    };

    if (fullName.trim().length < 3) {
      errs.fullName = "Full name must be at least 3 characters";
      valid = false;
    }

    const emailRegex = /\S+@\S+\.\S+/;
    const phoneRegex = /^\d{8,15}$/;

    if (!emailRegex.test(contact) && !phoneRegex.test(contact)) {
      errs.contact = "Enter a valid email or phone number";
      valid = false;
    }

    if (password.length < 6) {
      errs.password = "Password must be at least 6 characters";
      valid = false;
    }

    if (confirmPassword !== password) {
      errs.confirmPassword = "Passwords do not match";
      valid = false;
    }

    setErrors(errs);
    return valid;
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!validate()) return;

    console.log({ fullName, contact, password });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.7 }}
      className={`
        w-full max-w-md px-8 py-6 rounded-2xl border ${theme.panel}
        max-md:rounded-none max-md:border-0 max-md:p-8
      `}
    >
      <h2
        className={`
        text-3xl font-semibold mb-2 flex items-center gap-2 ${theme.title}
        max-md:text-4xl max-md:mb-6
      `}
      >
        <UserPlus size={24} /> Create Account
      </h2>

      <p className={`${theme.textSoft} mb-10`}>Join the experience</p>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <Input
          icon={User}
          placeholder="Full Name"
          theme={theme}
          value={fullName}
          onChange={(e: any) => setFullName(e.target.value)}
          error={errors.fullName}
        />
        <Input
          icon={Mail}
          placeholder="Email or Phone Number"
          theme={theme}
          value={contact}
          onChange={(e: any) => setContact(e.target.value)}
          error={errors.contact}
        />
        <Input
          icon={Lock}
          placeholder="Password"
          type={showPassword ? "text" : "password"}
          theme={theme}
          value={password}
          onChange={(e: any) => setPassword(e.target.value)}
          error={errors.password}
          rightIcon={
            <div onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </div>
          }
        />
        <Input
          icon={ShieldCheck}
          placeholder="Confirm Password"
          type={showConfirm ? "text" : "password"}
          theme={theme}
          value={confirmPassword}
          onChange={(e: any) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
          rightIcon={
            <div onClick={() => setShowConfirm(!showConfirm)}>
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </div>
          }
        />


        <motion.button
          type="submit"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="w-full py-3 rounded-md font-semibold shadow-xl text-white"
          style={{ background: theme.buttonBg }}
        >
          Create Account
        </motion.button>
      </form>

      <button
        onClick={switchToLogin}
        className={`mt-6 text-sm flex items-center gap-1 ${theme.switchText}`}
      >
        <ArrowLeft size={14} /> Back to login
      </button>
    </motion.div>
  );
}

/* ----------------------------------------------------------
   INPUT COMPONENT
---------------------------------------------------------- */
function Input({
  icon: Icon,
  placeholder,
  theme,
  type = "text",
  rightIcon,
  value,
  onChange,
  error,
}: any) {
  return (
    <div className="relative">
      {/* Left Icon */}
      <Icon
        size={18}
        className={`absolute left-3 top-1/2 -translate-y-1/2 ${theme.textSoft}`}
      />

      {/* Input Field */}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`
          w-full pl-12 pr-10 py-3 bg-transparent border-b outline-none 
          transition ${theme.inputBorder} ${theme.inputText}
          ${error ? "border-red-500" : ""}

          max-md:py-4 max-md:text-lg
        `}
      />

      {/* Right icon */}
      {rightIcon && (
        <div
          className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-white/70"
        >
          {rightIcon}
        </div>
      )}


      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
