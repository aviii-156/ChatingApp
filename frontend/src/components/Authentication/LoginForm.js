import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiClient } from "../../config/apiClient";
import toast from "react-hot-toast";

const LoginForm = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pic, setPic] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const uploadImageToCloud = async (file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    try {
      setUploadingImage(true);

      const { data: signatureData } = await apiClient.get(
        "/api/user/cloudinary-signature"
      );

      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", signatureData.apiKey);
      formData.append("timestamp", signatureData.timestamp);
      formData.append("signature", signatureData.signature);
      formData.append("folder", signatureData.folder);

      const uploadResponse = await fetch(
        `https://api.cloudinary.com/v1_1/${signatureData.cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const uploadData = await uploadResponse.json();

      if (!uploadResponse.ok || !uploadData.secure_url) {
        throw new Error(uploadData?.error?.message || "Image upload failed");
      }

      setPic(uploadData.secure_url);
      toast.success("Image uploaded successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setUploadingImage(false);
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      if (isSignUp) {
        if (!name || !email || !password || !confirmPassword) {
          toast.error("Please fill all the fields");
          return;
        }

        if (uploadingImage) {
          toast.error("Please wait for image upload to finish");
          return;
        }

        if (password !== confirmPassword) {
          toast.error("Passwords do not match");
          return;
        }
      } else if (!email || !password) {
        toast.error("Please fill all the fields");
        return;
      }

      setLoading(true);
      const endpoint = isSignUp ? "/api/user" : "/api/user/login";
      const payload = isSignUp
        ? { name, email, password, pic }
        : { email, password };
      const { data } = await apiClient.post(endpoint, payload);

      toast.success(isSignUp ? "Sign up successful" : "Login successful");

      localStorage.setItem("userInfo", JSON.stringify(data));
      navigate("/chats");
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  const guestLoginHandler = () => {
    setEmail("guest1234@gmail.com");
    setPassword("123456");
    toast.success("Guest credentials filled");
  };

  return (
    <section className="w-full md:w-1/2 flex flex-col items-center justify-center p-8 md:p-16 bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Mobile Header */}
      <div className="md:hidden w-full flex justify-center mb-12">
        <span className="font-headline text-3xl font-bold tracking-tighter bg-gradient-to-r from-blue-700 to-blue-900 bg-clip-text text-transparent">Talk-Space</span>
      </div>
      {/* Auth Container */}
      <div className="w-full max-w-md">
        {/* Toggle Switch (Tonal Shift Boundary) */}
        <div className="flex p-1.5 bg-blue-100 rounded-full mb-10 w-fit mx-auto border border-blue-200">
          <button
            type="button"
            className={`px-8 py-2.5 rounded-full text-sm transition-all font-medium ${
              !isSignUp
                ? "font-semibold bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md"
                : "text-blue-700 hover:text-blue-900 hover:bg-blue-50"
            }`}
            onClick={() => setIsSignUp(false)}
          >
            Login
          </button>
          <button
            type="button"
            className={`px-8 py-2.5 rounded-full text-sm transition-all font-medium ${
              isSignUp
                ? "font-semibold bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md"
                : "text-blue-700 hover:text-blue-900 hover:bg-blue-50"
            }`}
            onClick={() => setIsSignUp(true)}
          >
            Sign Up
          </button>
        </div>
        {/* Headline */}
        <div className="text-center mb-10">
          <h2 className="font-headline text-3xl font-bold text-blue-900 mb-2">
            {isSignUp ? "Create Your Account" : "Welcome Back"}
          </h2>
          <p className="text-blue-600 font-light text-sm">
            {isSignUp
              ? "Join the conversation in your own space."
              : "Step back into your sanctuary."}
          </p>
        </div>
        {/* Tip Component (Mandatory High-Priority Tip) */}
        <div className="mb-8 p-4 bg-blue-100 text-blue-900 rounded-lg flex items-start gap-4 border border-blue-200">
          <span className="material-symbols-outlined text-blue-700 text-2xl flex-shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
          <p className="text-sm font-medium">Tip: use the guest login to explore the app quickly</p>
        </div>
        {/* Form */}
        <form className="space-y-6" onSubmit={submitHandler}>
          {isSignUp && (
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-widest text-blue-700 ml-4" htmlFor="name">Full Name</label>
              <input
                className="w-full px-6 py-3 bg-white border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-blue-900 placeholder:text-blue-400 transition-all"
                id="name"
                placeholder="Alex Rivera"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-widest text-blue-700 ml-4" htmlFor="email">Email Address</label>
            <input
              className="w-full px-6 py-3 bg-white border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-blue-900 placeholder:text-blue-400 transition-all"
              id="email"
              placeholder="alex@talkspace.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center px-4">
              <label className="block text-xs font-bold uppercase tracking-widest text-blue-700" htmlFor="password">Password</label>
              <a className="text-xs font-bold text-blue-600 hover:text-blue-800 hover:underline" href="/">Forgot?</a>
            </div>
            <input
              className="w-full px-6 py-3 bg-white border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-blue-900 placeholder:text-blue-400 transition-all"
              id="password"
              placeholder="••••••••"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {isSignUp && (
            <>
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-widest text-blue-700 ml-4" htmlFor="confirmPassword">Confirm Password</label>
                <input
                  className="w-full px-6 py-3 bg-white border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-blue-900 placeholder:text-blue-400 transition-all"
                  id="confirmPassword"
                  placeholder="••••••••"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-widest text-blue-700 ml-4" htmlFor="profileImage">Upload Profile Image (optional)</label>
                <label className="w-full flex items-center justify-center px-6 py-4 bg-white border-2 border-dashed border-blue-300 rounded-xl focus-within:ring-2 focus-within:ring-blue-300 text-blue-900 transition-all cursor-pointer hover:bg-blue-50 hover:border-blue-400">
                  <input
                    className="hidden"
                    id="profileImage"
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const selectedFile = e.target.files?.[0];
                      uploadImageToCloud(selectedFile);
                      e.target.value = "";
                    }}
                  />
                  <span className="text-sm font-semibold text-blue-600">
                    {uploadingImage ? "⏳ Uploading image..." : "📷 Choose Image"}
                  </span>
                </label>
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-widest text-blue-700 ml-4" htmlFor="pic">Profile Image URL (optional)</label>
                <input
                  className="w-full px-6 py-3 bg-white border-2 border-blue-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 text-blue-900 placeholder:text-blue-400 transition-all"
                  id="pic"
                  placeholder="https://example.com/avatar.jpg"
                  type="url"
                  value={pic}
                  onChange={(e) => setPic(e.target.value)}
                />
              </div>
            </>
          )}
          {/* Primary Action */}
          <button
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-full shadow-lg active:scale-[0.98] transition-all flex justify-center items-center gap-2 mt-2"
            type="submit"
            disabled={loading || uploadingImage}
          >
            {loading ? "Please wait..." : isSignUp ? "Create Account" : "Enter Space"}
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
          </button>
          {/* Secondary/Guest Action */}
          {!isSignUp && (
            <button
              className="w-full py-3 text-blue-700 font-bold rounded-full hover:bg-blue-100 transition-all border-2 border-blue-300"
              type="button"
              onClick={guestLoginHandler}
            >
              👤 Guest Login
            </button>
          )}
        </form>
        {/* Social/Editorial Divider */}
        <div className="mt-12 flex items-center gap-4">
          <div className="h-[1px] flex-1 bg-blue-200"></div>
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-blue-600">Secure & Human</span>
          <div className="h-[1px] flex-1 bg-blue-200"></div>
        </div>
        {/* Secondary Sign-in Method (Visual Polish) */}
        <div className="mt-8 flex justify-center gap-6">
          <button className="w-12 h-12 flex items-center justify-center bg-blue-100 rounded-full hover:bg-blue-200 transition-all border border-blue-200">
            <img className="w-5 h-5 opacity-80" alt="google icon logo small" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmNphF2GRcPO98rh5D-7eu0GHlUhnSmrxZ_tsdGUYPUO9YKGcVx9kmnX1Jy0XSRhyO0pfxV4yKkIYctKYmZgbiBETAdUbCRrQOnUfBPouVd6eRrvZSyXYxf6Nqi5J8Np5IfSDQLJqYy9q5cxI7K7ojXYT-24OUgX-5vmwIFXKJWukQ3tO7b2fuwhHUFYRxRTkBEcXpmB9d8-3tV9a61cUkKzHvvh9TJK9weizOcqjZZKJCVPwf3O0jn5T07u4Ead4ox3Y4-b8Tdg" />
          </button>
          <button className="w-12 h-12 flex items-center justify-center bg-blue-100 rounded-full hover:bg-blue-200 transition-all border border-blue-200">
            <span className="material-symbols-outlined text-blue-700 text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>ios</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default LoginForm;