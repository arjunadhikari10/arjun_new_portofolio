import { motion } from "framer-motion";

const tests = [
  "CBR",
  "Compaction (Modified Proctor)",
  "Consolidation",
  "Direct shear",
  "Point load",
  "Sieve analysis",
  "Hydrometer",
  "Atterberg limits (LL/PL)",
  "Specific gravity",
  "SPT",
  "DCPT",
  "ERT",
  "Ultrasonic pulse velocity",
  "Non-destructive testing (NDT)",
];

const LabSection = () => (
  <section id="lab" className="py-24">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="container mx-auto px-6 max-w-4xl text-center"
    >
      <p className="text-primary font-heading tracking-[0.2em] uppercase text-xs mb-3">Hands-on</p>
      <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
        Lab & <span className="text-gradient">Field Testing</span>
      </h2>
      <p className="text-muted-foreground max-w-xl mx-auto mb-10">
        Geotechnical testing is a core part of my work, from CMTL projects to the Gyapche Landslide investigation.
      </p>
      <ul className="flex flex-wrap justify-center gap-3">
        {tests.map((test) => (
          <li key={test} className="px-4 py-2 rounded-full border border-primary/30 bg-card text-sm font-medium text-foreground">
            {test}
          </li>
        ))}
      </ul>
    </motion.div>
  </section>
);

export default LabSection;
