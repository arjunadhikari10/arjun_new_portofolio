import { motion } from "framer-motion";
import { FlaskConical, MapPin, Database, Brain } from "lucide-react";

const highlights = [
  { icon: FlaskConical, label: "NAST Funded Research" },
  { icon: Database, label: "Data-Driven Engineering" },
  { icon: Brain, label: "Machine Learning + GIS" },
  { icon: MapPin, label: "Engineer at CMTL" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-card">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid md:grid-cols-5 gap-12 items-center"
        >
          <div className="md:col-span-2 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="w-64 h-80 rounded-2xl overflow-hidden glow bg-gradient-to-br from-primary/20 to-accent/10">
                <img
                  src="/images/portrait.png"
                  alt="Arjun Adhikari"
                  className="w-full h-full object-contain mix-blend-normal"
                />
              </div>
              <div className="absolute -bottom-3 -right-3 w-64 h-80 rounded-2xl border border-primary/20 -z-10" />
            </motion.div>
          </div>

          <div className="md:col-span-3">
            <p className="text-primary font-heading tracking-[0.2em] uppercase text-xs mb-3">About</p>
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-8">
              Engineer. Researcher.<br />
              <span className="text-gradient">Explorer.</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              I'm a Civil Engineering graduate of <span className="text-foreground font-medium">Pulchowk Campus, IOE, Tribhuvan University</span> — originally from the lake city of Pokhara. I completed my degree in 2026 (First Division). My work sits at the intersection of geotechnical engineering, computational geomechanics, and geospatial analysis.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              My research focuses on <span className="text-foreground">landslides and avalanches</span>, <span className="text-foreground">slope stability and mass-flow runout</span>, <span className="text-foreground">groundwater</span>, and <span className="text-foreground">tunnels and excavations</span>. My groundwater, Gyapche landslide and excavation manuscripts are under review, and three conference papers have been accepted.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              I work as an Engineer at Central Material Testing Laboratory and Consultancy Services (CMTL), where laboratory and field testing are a large part of my work. Previously, I investigated Kaligandaki Corridor landslides as a research intern at NAST. I am seeking graduate research opportunities in Geotechnical Engineering.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <h.icon className="w-4 h-4 text-primary shrink-0" />
                  <span>{h.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
