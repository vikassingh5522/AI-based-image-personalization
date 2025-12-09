import React from 'react';
import { motion } from 'framer-motion';
import { Wand2 } from 'lucide-react';

const LoadingAnimation: React.FC = () => {
  const messages = [
    "Sprinkling magic dust... ✨",
    "Mixing the perfect colors... 🎨",
    "Adding whimsical touches... 🪄",
    "Almost there... 🌟"
  ];

  const [messageIndex, setMessageIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center py-12 space-y-6"
    >
      {/* Magical wand with sparkles */}
      <div className="relative">
        <motion.div
          animate={{
            rotate: [0, -10, 10, -10, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative z-10"
        >
          <div className="p-6 rounded-3xl bg-gradient-to-br from-coral to-sunshine shadow-glow">
            <Wand2 size={40} className="text-primary-foreground" />
          </div>
        </motion.div>

        {/* Floating sparkles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-sunshine"
            initial={{
              opacity: 0,
              x: 0,
              y: 0,
            }}
            animate={{
              opacity: [0, 1, 0],
              x: [0, (Math.random() - 0.5) * 100],
              y: [0, (Math.random() - 0.5) * 100],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3,
            }}
            style={{
              top: '50%',
              left: '50%',
            }}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="w-48 h-2 rounded-full bg-muted overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-coral via-sunshine to-teal"
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{ width: "50%" }}
        />
      </div>

      {/* Animated message */}
      <motion.p
        key={messageIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="text-lg font-medium text-foreground text-center"
      >
        {messages[messageIndex]}
      </motion.p>
    </motion.div>
  );
};

export default LoadingAnimation;