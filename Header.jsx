import { motion } from "framer-motion";

function Header() {
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="header"
    >
      <h1>My Portfolio</h1>
    </motion.header>
  );
}

export default Header;
