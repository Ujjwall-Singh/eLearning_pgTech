import { Menu, LogOut, LayoutDashboard, BookOpen, User } from "lucide-react";
import React, { useEffect } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import DarkMode from "@/DarkMode";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { Link, useNavigate } from "react-router-dom";
import { useLogoutUserMutation } from "@/features/api/authApi";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import pgLogo from "@/assets/PGTECH Logo.png";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const [logoutUser, { data, isSuccess }] = useLogoutUserMutation();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    await logoutUser();
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message || "User log out.");
      navigate("/login");
    }
  }, [isSuccess]);

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="h-16 px-6 bg-gradient-to-r from-blue-100 via-orange-100 to-purple-100 dark:bg-card/95 backdrop-blur-xl border-b border-primary/20 dark:border-border fixed top-0 left-0 right-0 z-50 shadow-lg"
    >
      {/* Desktop */}
      <div className="max-w-7xl mx-auto hidden md:flex justify-between items-center gap-10 h-full">
        {/* Logo */}
        <motion.div 
          className="flex items-center gap-2 hover-glow cursor-pointer"
          whileHover={{ scale: 1.05 }}
        >
          <Link to="/" className="flex items-center gap-2 group">
            <img 
              src={pgLogo} 
              alt="PGTECH Logo" 
              className="h-12 w-auto transition-all duration-300 group-hover:drop-shadow-lg"
            />
          </Link>
        </motion.div>

        {/* Center - empty for balance */}
        <div className="flex-1"></div>

        {/* Right - User & Auth */}
        <div className="flex items-center gap-6">
          {user ? (
            <motion.div whileHover={{ scale: 1.02 }}>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="cursor-pointer ring-2 ring-primary/30 hover:ring-primary/60 transition-all duration-300 hover-lift">
                    <AvatarImage
                      src={user?.photoUrl || "https://github.com/shadcn.png"}
                      alt={user?.name}
                    />
                    <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 bg-card/95 backdrop-blur-xl border border-border/50 text-foreground shadow-2xl rounded-xl">
                  <DropdownMenuLabel className="text-primary font-semibold">{user?.name}</DropdownMenuLabel>
                  <DropdownMenuLabel className="text-xs text-muted-foreground font-normal">{user?.email}</DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-border/50" />
                  <DropdownMenuGroup>
                    <DropdownMenuItem className="cursor-pointer transition-all hover:bg-primary/10 hover:text-primary">
                      <BookOpen size={16} className="mr-2" />
                      <Link to="/my-learning" className="text-foreground">My Learning</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer transition-all hover:bg-primary/10 hover:text-primary">
                      <User size={16} className="mr-2" />
                      <Link to="/profile" className="text-foreground">Edit Profile</Link>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  {user?.role === "instructor" && (
                    <>
                      <DropdownMenuSeparator className="bg-border/50" />
                      <DropdownMenuGroup>
                        <DropdownMenuItem className="cursor-pointer transition-all hover:bg-primary/10 hover:text-primary">
                          <LayoutDashboard size={16} className="mr-2" />
                          <Link to="/admin/dashboard" className="text-foreground">Instructor Dashboard</Link>
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </>
                  )}
                  {user?.role === "superAdmin" && (
                    <>
                      <DropdownMenuSeparator className="bg-border/50" />
                      <DropdownMenuGroup>
                        <DropdownMenuItem className="cursor-pointer transition-all hover:bg-primary/10 hover:text-primary">
                          <LayoutDashboard size={16} className="mr-2" />
                          <Link to={`/superadmin-dashboard/${user._id}`} className="text-foreground">SuperAdmin Panel</Link>
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </>
                  )}
                  <DropdownMenuSeparator className="bg-border/50" />
                  <DropdownMenuItem 
                    onClick={logoutHandler}
                    className="cursor-pointer transition-all hover:bg-destructive/10 text-destructive hover:text-destructive"
                  >
                    <LogOut size={16} className="mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </motion.div>
          ) : (
            <div className="flex items-center gap-3">
              <motion.div whileHover={{ scale: 1.05 }}>
                <Button 
                  variant="ghost" 
                  onClick={() => navigate("/login")}
                  className="text-foreground hover:bg-primary/10 hover:text-primary font-semibold"
                >
                  Login
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }}>
                <Button 
                  onClick={() => navigate("/login")}
                  className="bg-gradient-to-r from-primary to-secondary text-white font-bold hover:from-primary/90 hover:to-secondary/90 shadow-lg hover:shadow-xl"
                >
                  Signup
                </Button>
              </motion.div>
            </div>
          )}
          <DarkMode />
        </div>
      </div>

      {/* Mobile */}
      <div className="flex md:hidden items-center justify-between px-2 h-full">
        <motion.div whileHover={{ scale: 1.05 }}>
          <Link to="/" className="flex items-center gap-2">
            <img 
              src={pgLogo} 
              alt="PGTECH Logo" 
              className="h-10 w-auto transition-all duration-300 hover:drop-shadow-lg"
            />
          </Link>
        </motion.div>
        <MobileNavbar user={user} logoutHandler={logoutHandler} />
      </div>
    </motion.div>
  );
};

export default Navbar;

const MobileNavbar = ({ user, logoutHandler }) => {
  const navigate = useNavigate();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <motion.div whileHover={{ scale: 1.1 }}>
          <Button
            size="icon"
            variant="ghost"
            className="rounded-lg bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20"
          >
            <Menu size={24} />
          </Button>
        </motion.div>
      </SheetTrigger>
      <SheetContent className="bg-gradient-to-br from-card via-card to-background text-foreground border-l border-border shadow-2xl">
        <SheetHeader className="flex flex-row items-center justify-between mt-4">
          <Link to="/" className="flex items-center gap-2">
            <img 
              src={pgLogo} 
              alt="PGTECH Logo" 
              className="h-10 w-auto transition-all duration-300"
            />
          </Link>
          <DarkMode />
        </SheetHeader>
        <div className="mt-8 space-y-3 text-lg">
          {user && (
            <>
              <motion.div whileHover={{ x: 8 }}>
                <SheetClose asChild>
                  <Link to="/my-learning" className="flex items-center gap-2 p-3 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-300">
                    <BookOpen size={20} />
                    <span>My Learning</span>
                  </Link>
                </SheetClose>
              </motion.div>
              <motion.div whileHover={{ x: 8 }}>
                <SheetClose asChild>
                  <Link to="/profile" className="flex items-center gap-2 p-3 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-300">
                    <User size={20} />
                    <span>Edit Profile</span>
                  </Link>
                </SheetClose>
              </motion.div>

              {user?.role === "instructor" && (
                <motion.div whileHover={{ x: 8 }}>
                  <SheetClose asChild>
                    <Link to="/admin/dashboard" className="flex items-center gap-2 p-3 rounded-lg hover:bg-secondary/10 hover:text-secondary transition-all duration-300">
                      <LayoutDashboard size={20} />
                      <span>Dashboard</span>
                    </Link>
                  </SheetClose>
                </motion.div>
              )}

              {user?.role === "superAdmin" && (
                <motion.div whileHover={{ x: 8 }}>
                  <SheetClose asChild>
                    <Link to={`/superadmin-dashboard/${user._id}`} className="flex items-center gap-2 p-3 rounded-lg hover:bg-secondary/10 hover:text-secondary transition-all duration-300">
                      <LayoutDashboard size={20} />
                      <span>SuperAdmin Panel</span>
                    </Link>
                  </SheetClose>
                </motion.div>
              )}

              <motion.div whileHover={{ scale: 1.02 }}>
                <button 
                  onClick={logoutHandler} 
                  className="w-full flex items-center gap-2 p-3 rounded-lg bg-destructive/20 hover:bg-destructive/30 transition-all duration-300 text-destructive"
                >
                  <LogOut size={20} />
                  <span>Logout</span>
                </button>
              </motion.div>
            </>
          )}
          {!user && (
            <>
              <motion.div whileHover={{ scale: 1.02 }}>
                <Button 
                  variant="ghost" 
                  className="w-full bg-primary/10 hover:bg-primary/20 text-primary font-semibold"
                  onClick={() => navigate("/login")}
                >
                  Login
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }}>
                <Button 
                  className="w-full bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:from-primary/90 hover:to-secondary/90 shadow-lg"
                  onClick={() => navigate("/login")}
                >
                  Signup
                </Button>
              </motion.div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};
