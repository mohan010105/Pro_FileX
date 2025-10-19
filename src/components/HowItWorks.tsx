import { motion } from "framer-motion";
import { Link, Sparkles, Download } from "lucide-react";

const steps = [
  {
    icon: Link,
    title: "Connect Your Achievements",
    description: "Link your professional profiles and verified platforms to automatically import your accomplishments.",
  },
  {
    icon: Sparkles,
    title: "Let AI Analyze",
    description: "Our AI analyzes your profile to create compelling summaries and highlight your best qualities.",
  },
  {
    icon: Download,
    title: "Generate & Download",
    description: "Get your perfect, ATS-friendly resume ready to send to employers in seconds.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Three simple steps to your perfect resume
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="flex items-center gap-8 mb-12 last:mb-0"
            >
              <div className="flex-shrink-0 w-20 h-20 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-2xl font-bold glow-border">
                {index + 1}
              </div>
              
              <div className="glass-card p-6 rounded-2xl flex-1 group hover:glow-border transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-primary/20 to-secondary/20 flex items-center justify-center group-hover:shadow-glow transition-all">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;