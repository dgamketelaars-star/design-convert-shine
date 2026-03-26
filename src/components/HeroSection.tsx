import { motion } from "framer-motion";
import { Zap, Smartphone, Users } from "lucide-react";

const highlights = [
  { icon: Zap, label: "Fast turnaround" },
  { icon: Smartphone, label: "Modern & mobile-first" },
  { icon: Users, label: "Built for real users" },
];

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center pt-16">
      <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl leading-tight text-foreground mb-6">
            I design websites that don't just look good — they work.
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-body font-medium mb-4">
            Clean, modern, and built to turn visitors into customers.
          </p>
          <p className="text-base md:text-lg text-muted-foreground font-body max-w-xl mb-10 leading-relaxed">
            Every project is designed with a clear goal: make it easy for your visitors to understand, trust, and take action.
          </p>
          <a
            href="#contact"
            className="inline-block bg-primary text-primary-foreground font-medium px-8 py-3.5 rounded-lg text-base hover:opacity-90 transition-opacity"
          >
            Start a project
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="mt-16 flex flex-wrap gap-8"
        >
          {highlights.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3 text-muted-foreground">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                <Icon size={18} className="text-primary" />
              </div>
              <span className="text-sm font-medium">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
