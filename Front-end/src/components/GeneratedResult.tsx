import React from 'react';
import { motion } from 'framer-motion';
import { Download, RefreshCw, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

interface GeneratedResultProps {
  originalImage: string;
  generatedImage: string;
  onReset: () => void;
}

const GeneratedResult: React.FC<GeneratedResultProps> = ({
  originalImage,
  generatedImage,
  onReset,
}) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = 'illustrated-portrait.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full space-y-6"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 text-secondary mb-4"
        >
          <Sparkles size={18} className="animate-sparkle" />
          <span className="font-semibold">Transformation Complete!</span>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="relative"
        >
          <div className="absolute -top-3 left-4 px-3 py-1 bg-muted rounded-full text-xs font-medium text-muted-foreground z-10">
            Original
          </div>
          <div className="rounded-3xl overflow-hidden shadow-card bg-card p-3">
            <img
              src={originalImage}
              alt="Original"
              className="w-full h-64 object-cover rounded-2xl"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="relative"
        >
          <div className="absolute -top-3 left-4 px-3 py-1 bg-gradient-to-r from-coral to-sunshine rounded-full text-xs font-medium text-primary-foreground z-10">
            ✨ Illustrated
          </div>
          <div className="rounded-3xl overflow-hidden shadow-glow bg-card p-3">
            <img
              src={generatedImage}
              alt="Illustrated"
              className="w-full h-64 object-cover rounded-2xl"
            />
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex flex-col sm:flex-row gap-3 justify-center pt-4"
      >
        <Button
          variant="magical"
          size="lg"
          onClick={handleDownload}
          className="gap-2"
        >
          <Download size={20} />
          Download Illustration
        </Button>
        <Button
          variant="outline"
          size="lg"
          onClick={onReset}
          className="gap-2"
        >
          <RefreshCw size={20} />
          Try Another Photo
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default GeneratedResult;