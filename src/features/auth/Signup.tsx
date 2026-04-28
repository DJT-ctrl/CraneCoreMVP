import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, ArrowLeft, ChevronLeft, ChevronRight, Quote, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { features, testimonials } from "@/constants/authMockData";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    password: "",
  });

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Signup Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 lg:px-16 py-12 bg-background">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.5 }}
           className="max-w-md mx-auto w-full"
         >
           <Link
             to="/"
             className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
           >
             <ArrowLeft className="w-4 h-4" />
             Back to home
           </Link>

           <div className="mb-8">
             <h1 className="text-3xl font-bold mb-2">Start optimizing</h1>
             <p className="text-muted-foreground">
               Create your account and start saving on construction costs
             </p>
           </div>

           <form className="space-y-5">
             <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                 <Label htmlFor="name">Full name</Label>
                 <Input
                   id="name"
                   placeholder="John Doe"
                   value={formData.name}
                   onChange={(e) =>
                     setFormData({ ...formData, name: e.target.value })
                   }
                   className="bg-secondary border-border"
                 />
               </div>
               <div className="space-y-2">
                 <Label htmlFor="company">Company</Label>
                 <Input
                   id="company"
                   placeholder="Company GmbH"
                   value={formData.company}
                   onChange={(e) =>
                     setFormData({ ...formData, company: e.target.value })
                   }
                   className="bg-secondary border-border"
                 />
               </div>
             </div>

             <div className="space-y-2">
               <Label htmlFor="email">Work email</Label>
               <Input
                 id="email"
                 type="email"
                 placeholder="name@company.eu"
                 value={formData.email}
                 onChange={(e) =>
                   setFormData({ ...formData, email: e.target.value })
                 }
                 className="bg-secondary border-border"
               />
             </div>

             <div className="space-y-2">
               <Label htmlFor="password">Password</Label>
               <div className="relative">
                 <Input
                   id="password"
                   type={showPassword ? "text" : "password"}
                   placeholder="Min. 8 characters"
                   value={formData.password}
                   onChange={(e) =>
                     setFormData({ ...formData, password: e.target.value })
                   }
                   className="bg-secondary border-border pr-10"
                 />
                 <button
                   type="button"
                   onClick={() => setShowPassword(!showPassword)}
                   className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                 >
                   {showPassword ? (
                     <EyeOff className="w-4 h-4" />
                   ) : (
                     <Eye className="w-4 h-4" />
                   )}
                 </button>
               </div>
             </div>

             <div className="flex items-start gap-2">
               <Checkbox id="terms" className="mt-1" />
               <label
                 htmlFor="terms"
                 className="text-sm text-muted-foreground leading-relaxed"
               >
                 I agree to the{" "}
                 <Link to="/terms" className="text-primary hover:underline">
                   Terms of Service
                 </Link>{" "}
                 and{" "}
                 <Link to="/privacy" className="text-primary hover:underline">
                   Privacy Policy
                 </Link>
               </label>
             </div>

             <Link to="/app">
               <Button className="w-full bg-primary hover:bg-primary/90" size="lg">
                 Create account
               </Button>
             </Link>
           </form>

           <p className="mt-6 text-center text-muted-foreground">
             Already have an account?{" "}
             <Link to="/login" className="text-primary hover:underline">
               Sign in
             </Link>
           </p>
         </motion.div>
       </div>

       {/* Right Side - Features & Testimonials */}
       <div className="hidden lg:flex w-1/2 flex-col justify-center relative bg-card blueprint-grid">
         <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />

         <div className="relative z-10 px-16">
           {/* Features */}
           <div className="mb-16">
             <h2 className="text-2xl font-bold mb-6">
               What you'll get with Crane Core Group
             </h2>
             <ul className="space-y-4">
               {features.map((feature, i) => (
                 <motion.li
                   key={feature}
                   initial={{ opacity: 0, x: -20 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: i * 0.1 }}
                   className="flex items-center gap-3"
                 >
                   <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                     <Check className="w-3 h-3 text-primary" />
                   </div>
                   <span className="text-muted-foreground">{feature}</span>
                 </motion.li>
               ))}
             </ul>
           </div>

           {/* Testimonial */}
           <AnimatePresence mode="wait">
             <motion.div
               key={currentTestimonial}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -20 }}
               transition={{ duration: 0.4 }}
               className="bg-secondary/50 rounded-xl p-6 border border-border"
             >
               <Quote className="w-8 h-8 text-primary mb-4 opacity-50" />
               <blockquote className="text-lg mb-4">
                 "{testimonials[currentTestimonial].quote}"
               </blockquote>
               <div>
                 <p className="font-medium">
                   {testimonials[currentTestimonial].author}
                 </p>
                 <p className="text-sm text-muted-foreground">
                   {testimonials[currentTestimonial].role}
                 </p>
               </div>
             </motion.div>
           </AnimatePresence>

           <div className="flex items-center gap-4 mt-6">
             <button
               onClick={prevTestimonial}
               className="p-2 rounded-lg border border-border hover:bg-accent transition-colors"
             >
               <ChevronLeft className="w-4 h-4" />
             </button>
             <div className="flex gap-2">
               {testimonials.map((_, i) => (
                 <button
                   key={i}
                   onClick={() => setCurrentTestimonial(i)}
                   className={`w-2 h-2 rounded-full transition-all ${
                     i === currentTestimonial
                       ? "bg-primary w-4"
                       : "bg-muted-foreground/30"
                   }`}
                 />
               ))}
             </div>
             <button
               onClick={nextTestimonial}
               className="p-2 rounded-lg border border-border hover:bg-accent transition-colors"
             >
               <ChevronRight className="w-4 h-4" />
             </button>
           </div>
         </div>
       </div>
     </div>
   );
 }
