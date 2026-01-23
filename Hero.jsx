import { motion } from "framer-motion";

function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2 }}
      className="hero"
    >
      <h2>Hello, I'm a Beginner Web Developer</h2>
      <p>Learning React & building projects</p>
    </motion.section>
  );
}

export default Hero;
