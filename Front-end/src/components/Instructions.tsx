import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Sun, Smile } from 'lucide-react';

const instructions = [
  {
    icon: Camera,
    title: "Clear Face Photo",
    description: "Use a well-lit photo with the face clearly visible",
  },
  {
    icon: Sun,
    title: "Good Lighting",
    description: "Natural light works best for amazing results",
  },
  {
    icon: Smile,
    title: "Front Facing",
    description: "A front-facing angle creates the best illustrations",
  },
];

const Instructions: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="grid grid-cols-1 md:grid-cols-3 gap-4"
    >
      {instructions.map((item, index) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 + index * 0.1 }}
          whileHover={{ y: -5, scale: 1.02 }}
          className="flex flex-col items-center text-center p-5 rounded-2xl bg-card shadow-card hover:shadow-soft transition-all duration-300"
        >
          <div className="p-3 rounded-xl bg-coral-light text-primary mb-3">
            <item.icon size={24} />
          </div>
          <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
          <p className="text-sm text-muted-foreground">{item.description}</p>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default Instructions;