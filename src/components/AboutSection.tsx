import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="about" className="py-16 md:py-20 bg-secondary/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-6">About</h2>
          <div className="space-y-5 text-muted-foreground leading-relaxed text-base md:text-lg">
            <p>
              I focus on building websites that are not only visually strong, but also clear and effective.
            </p>
            <p>
              No unnecessary complexity — just clean structure, good design, and a smooth user experience.
            </p>
            <p>
              Whether you need a simple website or something more custom, I always look for the most practical and effective solution.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
