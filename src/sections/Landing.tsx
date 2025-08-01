import { motion } from "framer-motion";
import Button from "../components/ui/Button";



export default function Landing() {
  return (
    <section id="home" className="w-full min-h-screen bg-white text-black dark:bg-black dark:text-white flex items-center justify-center px-6 py-12 pt-28">
      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            Hi, I'm <span className="text-[#B2FF33]">Akshitha</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-xl">
            UI/UX Designer crafting intuitive digital experiences with elegance and purpose.
          </p>
          <Button>Explore My Work</Button>
        </motion.div>

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <div className="relative w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] rounded-2xl overflow-hidden shadow-xl border-4 border-[#B2FF33]">
            <img
              src="/gnapika-profile.jpg"
              alt="Akshitha"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}