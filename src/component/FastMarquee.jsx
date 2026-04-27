import { motion } from "framer-motion";

function FastMarquee({ className, array }) {
  return (
    <div className={`${className} overflow-hidden whitespace-nowrap text-5xl font-serif border-b-3 border-b-accent border-t-3 border-t-accent p-2`}>
      <motion.div
        className="flex w-max gap-10"
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          repeat: Infinity,
          repeatType: "loop",
          duration: 60,
          ease: "linear",
        }}
      >
        {/* DUPLICADO REAL PARA LOOP PERFECTO */}
        {array.map((item, i) => (
          <div className="flex flex-row items-center gap-5" key={`${item}-${i}`}>
            <span className="w-3 h-3 rounded-full bg-accent inline-block"></span>
            <p className={`${(i % 2 == 0) ? "text-accent ": "" }`}>{item}</p>
            </div>
        ))}
      </motion.div>

    </div>
  );
}

export default FastMarquee;