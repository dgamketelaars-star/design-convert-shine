import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-6">Let's talk</h2>
          <p className="text-muted-foreground leading-relaxed text-base md:text-lg mb-10">
            If you're thinking about a new website or improving your current one, I'd be happy to take a look and explore what would work best for you.
          </p>

          <div className="space-y-5">
            <a
              href="mailto:dgamketelaars@gmail.com"
              className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                <Mail size={18} className="text-primary" />
              </div>
              <span className="text-base font-medium">dgamketelaars@gmail.com</span>
            </a>
            <a
              href="tel:+306993023804"
              className="flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
            >
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                <Phone size={18} className="text-primary" />
              </div>
              <span className="text-base font-medium">0030 6993023804</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
