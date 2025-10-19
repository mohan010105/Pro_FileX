import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const FooterCTA = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 animate-glow" />
      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container mx-auto px-6 text-center relative z-10"
      >
        <h2 className="text-4xl lg:text-6xl font-bold mb-6">
          Start building your{" "}
          <span className="text-gradient">professional future</span> today
        </h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Join thousands of professionals who have transformed their careers with ProFileX
        </p>
        <Button
          size="lg"
          onClick={() => navigate("/signup")}
          className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-lg px-8 py-6 glow-border"
        >
          Sign Up for Free
        </Button>
      </motion.div>
    </section>
  );
};

export default FooterCTA;