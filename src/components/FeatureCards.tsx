import { motion } from "framer-motion";
import { Brain, Settings, Palette } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Generated Summaries",
    description: "Let AI craft compelling professional summaries that highlight your unique strengths and achievements.",
  },
  {
    icon: Settings,
    title: "Dynamic Resume Updates",
    description: "Your resume updates in real-time as you add verified achievements from professional platforms.",
  },
  {
    icon: Palette,
    title: "Customizable Templates",
    description: "Choose from professional ATS-friendly templates that make your resume stand out instantly.",
  },
];

const FeatureCards = () => {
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
            Powerful <span className="text-gradient">Features</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to create the perfect resume
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-card p-8 rounded-2xl glow-border group cursor-pointer"
            >
              <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-primary to-secondary flex items-center justify-center mb-6 group-hover:shadow-glow transition-all">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;