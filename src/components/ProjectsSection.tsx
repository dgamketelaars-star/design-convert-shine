import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import bakeryImg from "@/assets/project-bakery-mockup.jpg";
import yogaImg from "@/assets/project-yoga-mockup.jpg";
import travelImg from "@/assets/project-travel-mockup.jpg";
import photographyImg from "@/assets/project-photography-mockup.jpg";
import realestateImg from "@/assets/project-realestate-mockup.jpg";
import rentalImg from "@/assets/project-rental-mockup.jpg";
import agencyImg from "@/assets/project-agency-mockup.jpg";

const projects = [
  {
    title: "Bakery App UI",
    description: "A conversion-focused app-style interface designed to make browsing and ordering effortless.",
    link: "https://bakery1demo.netlify.app/",
    image: bakeryImg,
  },
  {
    title: "Yoga Website",
    description: "A calm, nature-inspired website that builds trust and encourages visitors to book a class.",
    link: "https://yoga1demo.netlify.app/",
    image: yogaImg,
  },
  {
    title: "Travel Blog",
    description: "A clean, content-driven layout focused on storytelling and readability.",
    link: "https://blogdemo12.netlify.app/",
    image: travelImg,
  },
  {
    title: "Interior Photography",
    description: "A minimal portfolio designed to highlight visuals without distraction.",
    link: "https://photography1demo.netlify.app/",
    image: photographyImg,
  },
  {
    title: "Real Estate Website",
    description: "A modern, high-end layout designed to present properties in a premium and compelling way.",
    link: "https://realestate1demo.netlify.app/",
    image: realestateImg,
  },
  {
    title: "Holiday Rental Website",
    description: "A high-converting holiday rental website designed to showcase the space, build trust, and drive direct bookings.",
    link: "https://creterental1demo.netlify.app/",
    image: rentalImg,
  },
  {
    title: "Digital Agency",
    description: "A bold, modern landing page built to make a strong first impression and drive action.",
    link: "https://digital1demo.netlify.app/",
    image: agencyImg,
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => (
  <motion.a
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay: index * 0.08 }}
    className="group block bg-card rounded-xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg"
  >
    <div className="overflow-hidden">
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        width={800}
        height={544}
        className="w-full aspect-[3/2] object-cover group-hover:scale-[1.03] transition-transform duration-500"
      />
    </div>
    <div className="p-6">
      <h3 className="font-heading text-xl text-foreground mb-2">{project.title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{project.description}</p>
      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary group-hover:gap-2.5 transition-all">
        View project <ArrowUpRight size={15} />
      </span>
    </div>
  </motion.a>
);

const ProjectsSection = () => {
  return (
    <section id="projects" className="pt-8 md:pt-10 pb-16 md:pb-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">Selected Projects</h2>
          <p className="text-muted-foreground max-w-lg">A selection of recent work — each designed with conversion and clarity in mind.</p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
