import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLoginUserMutation, useRegisterUserMutation } from "@/features/api/authApi";
import { Loader2, Eye, EyeOff } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";

const Login = () => {
  const [signupInput, setSignupInput] = useState({ name: "", email: "", password: "" });
  const [loginInput, setLoginInput] = useState({ email: "", password: "" });
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  const [registerUser, { data: registerData, error: registerError, isLoading: registerIsLoading, isSuccess: registerIsSuccess }] = useRegisterUserMutation();
  const [loginUser, { data: loginData, error: loginError, isLoading: loginIsLoading, isSuccess: loginIsSuccess }] = useLoginUserMutation();
  const navigate = useNavigate();

  const changeInputHandler = (e, type) => {
    const { name, value } = e.target;
    if (type === "signup") {
      setSignupInput((prev) => ({ ...prev, [name]: value }));
    } else {
      setLoginInput((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleRegistration = async (type) => {
    const inputData = type === "signup" ? signupInput : loginInput;
    const action = type === "signup" ? registerUser : loginUser;
    try {
      await action(inputData);
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const handleLoginRedirect = (user) => {
    if (!user || !user.role) {
      navigate("/");
      return;
    }
    switch (user.role) {
      case "superAdmin":
        navigate(`/superadmin-dashboard/${user._id}`);
        break;
      case "instructor":
        navigate("/admin/dashboard");
        break;
      case "student":
      default:
        navigate("/");
        break;
    }
  };

  useEffect(() => {
    if (registerIsSuccess && registerData) {
      toast.success(registerData.message || "Signup successful.");
    }
    if (registerError) {
      toast.error(registerError?.data?.message || registerError?.message || "Signup Failed");
    }
    if (loginIsSuccess && loginData) {
      toast.success(loginData.message || "Login successful.");
      if (loginData.user && loginData.user._id) {
        localStorage.setItem("userId", loginData.user._id);
      }
      if (loginData.token) {
        localStorage.setItem("token", loginData.token);
      }
      handleLoginRedirect(loginData.user);
    }
    if (loginError) {
      toast.error(loginError?.data?.message || loginError?.message || "Login Failed");
    }
  }, [loginIsSuccess, registerIsSuccess, loginData, registerData, loginError, registerError, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-blue-50 to-orange-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">PGTECH E-Learning</h1>
          <p className="text-gray-600">Master new skills at your own pace</p>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-white border-2 border-gray-200 rounded-xl p-1 mb-6">
            <TabsTrigger value="signup" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-secondary data-[state=active]:text-white rounded-lg font-semibold">Signup</TabsTrigger>
            <TabsTrigger value="login" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-secondary data-[state=active]:text-white rounded-lg font-semibold">Login</TabsTrigger>
          </TabsList>

          <TabsContent value="signup">
            <Card className="bg-white border-2 border-gray-200 rounded-2xl shadow-xl">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b-2 border-gray-200 rounded-t-2xl">
                <CardTitle className="text-2xl font-bold text-gray-900">Create Account</CardTitle>
                <CardDescription className="text-gray-600">Join our community and start learning today</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 p-6">
                <div className="space-y-2">
                  <Label className="text-gray-700 font-semibold">Full Name</Label>
                  <Input type="text" name="name" value={signupInput.name} onChange={(e) => changeInputHandler(e, "signup")} placeholder="Enter your full name" required className="border-2 border-gray-300 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 text-gray-900 placeholder:text-gray-400" />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-700 font-semibold">Email Address</Label>
                  <Input type="email" name="email" value={signupInput.email} onChange={(e) => changeInputHandler(e, "signup")} placeholder="Enter your email" required className="border-2 border-gray-300 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 text-gray-900 placeholder:text-gray-400" />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-700 font-semibold">Password</Label>
                  <div className="relative">
                    <Input 
                      type={showSignupPassword ? "text" : "password"} 
                      name="password" 
                      value={signupInput.password} 
                      onChange={(e) => changeInputHandler(e, "signup")} 
                      placeholder="Create a strong password" 
                      required 
                      className="border-2 border-gray-300 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 text-gray-900 placeholder:text-gray-400 pr-10" 
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignupPassword(!showSignupPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
                    >
                      {showSignupPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-3 p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-t-2 border-gray-200 rounded-b-2xl">
                <button disabled={registerIsLoading} onClick={() => handleRegistration("signup")} className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-bold text-base py-3 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg active:scale-95 flex items-center justify-center gap-2">
                  {registerIsLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating account...</> : "Create Account"}
                </button>
                <div className="w-full flex flex-col gap-2 mt-2">
                  <a href="http://localhost:8080/api/v1/auth/google" className="w-full">
                    <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-blue-300 text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-all duration-300 active:scale-95">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Logo_2013_Google.png" alt="Google" className="w-5 h-5" />
                      Continue with Google
                    </button>
                  </a>
                  <a href="http://localhost:8080/api/v1/auth/facebook" className="w-full">
                    <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-blue-400 text-blue-700 font-bold rounded-lg hover:bg-blue-50 transition-all duration-300 active:scale-95">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" alt="Facebook" className="w-5 h-5" />
                      Continue with Facebook
                    </button>
                  </a>
                  <a href="http://localhost:8080/api/v1/auth/github" className="w-full">
                    <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-gray-400 text-gray-800 font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 active:scale-95">
                      <img src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png" alt="GitHub" className="w-5 h-5" />
                      Continue with GitHub
                    </button>
                  </a>
                </div>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="login">
            <Card className="bg-white border-2 border-gray-200 rounded-2xl shadow-xl">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b-2 border-gray-200 rounded-t-2xl">
                <CardTitle className="text-2xl font-bold text-gray-900">Welcome Back</CardTitle>
                <CardDescription className="text-gray-600">Sign in to access your courses and continue learning</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 p-6">
                <div className="space-y-2">
                  <Label className="text-gray-700 font-semibold">Email Address</Label>
                  <Input type="email" name="email" value={loginInput.email} onChange={(e) => changeInputHandler(e, "login")} placeholder="Enter your email" required className="border-2 border-gray-300 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 text-gray-900 placeholder:text-gray-400" />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-700 font-semibold">Password</Label>
                  <div className="relative">
                    <Input 
                      type={showLoginPassword ? "text" : "password"} 
                      name="password" 
                      value={loginInput.password} 
                      onChange={(e) => changeInputHandler(e, "login")} 
                      placeholder="Enter your password" 
                      required 
                      className="border-2 border-gray-300 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/20 text-gray-900 placeholder:text-gray-400 pr-10" 
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
                    >
                      {showLoginPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                <div className="flex justify-end">
                  <Link to="/forgot-password" className="text-sm text-primary hover:text-primary/80 font-semibold">
                    Forgot Password?
                  </Link>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-3 p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-t-2 border-gray-200 rounded-b-2xl">
                <button disabled={loginIsLoading} onClick={() => handleRegistration("login")} className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-bold text-base py-3 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg active:scale-95 flex items-center justify-center gap-2">
                  {loginIsLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing in...</> : "Sign In"}
                </button>
                <div className="w-full flex flex-col gap-2 mt-2">
                  <a href="http://localhost:8080/api/v1/auth/google" className="w-full">
                    <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-blue-300 text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-all duration-300 active:scale-95">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Logo_2013_Google.png" alt="Google" className="w-5 h-5" />
                      Continue with Google
                    </button>
                  </a>
                  <a href="http://localhost:8080/api/v1/auth/facebook" className="w-full">
                    <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-blue-400 text-blue-700 font-bold rounded-lg hover:bg-blue-50 transition-all duration-300 active:scale-95">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" alt="Facebook" className="w-5 h-5" />
                      Continue with Facebook
                    </button>
                  </a>
                  <a href="http://localhost:8080/api/v1/auth/github" className="w-full">
                    <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-gray-400 text-gray-800 font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 active:scale-95">
                      <img src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png" alt="GitHub" className="w-5 h-5" />
                      Continue with GitHub
                    </button>
                  </a>
                </div>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Login;
