import { motion } from "framer-motion";

function Main() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2 }}
      viewport={{ once: true }}
      className="projects"
    ><section className="projects">
  <h3>My Projects</h3>

  <div className="project-card">
    <h4>Project 1</h4>
    <a
      href="https://github.com/Shubham16-tech/resturant-page-.css.git"
      target="_blank"
      rel="noopener noreferrer"
    >
      View on GitHub
    </a>
  </div>

  <div className="project-card">
    <h4>Project 2</h4>
    <a
      href="https://github.com/Shubham16-tech/small-business-page-.git"
      target="_blank"
      rel="noopener noreferrer"
    >
      View on GitHub
    </a>
  </div>

  <div className="project-card">
    <h4>Project 3</h4>
     <a
      href="https://github.com/Shubham16-tech/my-startups.git"
      target="_blank"
      rel="noopener noreferrer"
    >
      View on GitHub
    </a>
  </div>
</section>
    </motion.section>
  );
}

export default Main;
