import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="pt-26 md:pt-28 pb-16 md:pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl leading-tight text-foreground mb-5">
            I design clean, modern websites.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground font-body font-medium mb-3">
            Focused on clarity, usability, and real results.
          </p>

          <p className="text-base text-muted-foreground font-body max-w-md mb-8 leading-relaxed">
            Each project is designed to help visitors understand, trust, and take action.
          </p>

          <a
            href="#projects"
            className="inline-block bg-primary text-primary-foreground font-medium px-7 py-3 rounded-lg text-sm"
          >
            View my work
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
