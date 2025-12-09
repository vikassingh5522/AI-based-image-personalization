import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Wand2 } from 'lucide-react';
import PhotoUploader from '@/components/PhotoUploader';
import GeneratedResult from '@/components/GeneratedResult';
import LoadingAnimation from '@/components/LoadingAnimation';
import Instructions from '@/components/Instructions';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';

type AppState = 'upload' | 'generating' | 'result';

const Index: React.FC = () => {
  const [state, setState] = useState<AppState>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const handleImageSelect = (file: File, preview: string) => {
    setSelectedFile(file);
    setPreviewImage(preview);
  };

  const handleClearImage = () => {
    setSelectedFile(null);
    setPreviewImage(null);
  };

  // 🔥 REAL backend API call
  const handleGenerate = async () => {
    if (!selectedFile || !previewImage) {
      toast({
        title: "No image selected",
        description: "Please upload a photo first.",
        variant: "destructive",
      });
      return;
    }

    setState('generating');

    try {
      const formData = new FormData();
      formData.append("image", selectedFile);

      const response = await fetch("http://localhost:5000/api/process", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error("AI failed to generate image");
      }

      // Backend returns base64 generated illustration
      setGeneratedImage(data.image);
      setState('result');

      toast({
        title: "Success! ✨",
        description: "Your illustration is ready!",
      });
    } catch (error) {
      console.error("Generation error:", error);

      setState('upload');
      toast({
        title: "Oops! Something went wrong",
        description: "Could not connect to backend.",
        variant: "destructive",
      });
    }
  };

  const handleReset = () => {
    setState('upload');
    setSelectedFile(null);
    setPreviewImage(null);
    setGeneratedImage(null);
  };

  return (
    <main className="min-h-screen py-8 px-4 md:py-12">
      <div className="max-w-2xl mx-auto space-y-8">

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            className="inline-block"
          >
            <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-gradient-to-br from-coral via-sunshine to-teal shadow-glow">
              <Sparkles size={32} className="text-primary-foreground" />
            </div>
          </motion.div>

          <h1 className="font-fredoka text-4xl md:text-5xl font-bold text-foreground">
            Photo to <span className="text-gradient">Illustration</span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            Transform any photo into a beautiful, whimsical illustration in seconds!
          </p>
        </motion.header>

        {/* Main Content */}
        <AnimatePresence mode="wait">
          {state === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-card rounded-3xl p-6 shadow-card">
                <PhotoUploader
                  onImageSelect={handleImageSelect}
                  selectedImage={previewImage}
                  onClear={handleClearImage}
                />
              </div>

              {previewImage && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-center"
                >
                  <Button
                    variant="magical"
                    size="xl"
                    onClick={handleGenerate}
                    className="gap-3 font-fredoka"
                  >
                    <Wand2 size={24} />
                    Generate Illustration
                  </Button>
                </motion.div>
              )}

              <Instructions />
            </motion.div>
          )}

          {state === 'generating' && (
            <motion.div
              key="generating"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-card rounded-3xl p-8 shadow-card"
            >
              <LoadingAnimation />
            </motion.div>
          )}

          {state === 'result' && previewImage && generatedImage && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-card rounded-3xl p-6 shadow-card"
            >
              <GeneratedResult
                originalImage={previewImage}
                generatedImage={generatedImage}
                onReset={handleReset}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-sm text-muted-foreground"
        >
          <p>Made with ✨ magic and a sprinkle of AI</p>
        </motion.footer>
      </div>
    </main>
  );
};

export default Index;
