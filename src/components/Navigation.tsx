import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { User } from "@supabase/supabase-js";

const Navigation = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/10"
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold text-gradient cursor-pointer"
          onClick={() => navigate("/")}
        >
          ProFileX
        </motion.div>

        <div className="flex gap-4">
          {user ? (
            <>
              <Button
                variant="outline"
                onClick={() => navigate("/dashboard")}
                className="border-primary/50 hover:bg-primary/10"
              >
                Dashboard
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/ats-checker")}
                className="border-primary/50 hover:bg-primary/10 glow-border"
              >
                ATS Score Checker
              </Button>
              <Button
                variant="outline"
                onClick={handleSignOut}
                className="border-primary/50 hover:bg-primary/10"
              >
                Sign Out
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                onClick={() => navigate("/signin")}
                className="border-primary/50 hover:bg-primary/10"
              >
                Sign In
              </Button>
              <Button
                onClick={() => navigate("/signup")}
                className="bg-gradient-to-r from-primary to-secondary hover:opacity-90"
              >
                Get Started
              </Button>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;