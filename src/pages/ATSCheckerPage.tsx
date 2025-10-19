import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import Navigation from "@/components/Navigation";
import ATSChecker from "@/components/ATSChecker";

const ATSCheckerPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/signin");
      }
    });
  }, [navigate]);

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="container mx-auto px-6 pt-32 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl font-bold mb-2 text-gradient">
            ATS Score Checker
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Upload your resume to get an instant ATS compatibility score and feedback
          </p>

          <ATSChecker />
        </motion.div>
      </div>
    </div>
  );
};

export default ATSCheckerPage;
