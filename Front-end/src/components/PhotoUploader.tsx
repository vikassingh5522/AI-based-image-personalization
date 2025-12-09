import React, { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, ImageIcon, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PhotoUploaderProps {
  onImageSelect: (file: File, preview: string) => void;
  selectedImage: string | null;
  onClear: () => void;
}

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE = 10 * 1024 * 1024; // 10MB

const PhotoUploader: React.FC<PhotoUploaderProps> = ({
  onImageSelect,
  selectedImage,
  onClear,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateFile = (file: File): string | null => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return 'Please upload a JPG, PNG, or WebP image.';
    }
    if (file.size > MAX_SIZE) {
      return 'Image size must be less than 10MB.';
    }
    return null;
  };

  const handleFile = useCallback(
    (file: File) => {
      setError(null);
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const preview = e.target?.result as string;
        onImageSelect(file, preview);
      };
      reader.readAsDataURL(file);
    },
    [onImageSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile]
  );

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {selectedImage ? (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl shadow-card bg-card p-3">
              <img
                src={selectedImage}
                alt="Uploaded preview"
                className="w-full h-72 object-cover rounded-2xl"
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClear}
                className="absolute top-5 right-5 p-2 rounded-full bg-foreground/80 text-background hover:bg-foreground transition-colors"
              >
                <X size={18} />
              </motion.button>
            </div>
            <p className="text-center text-sm text-muted-foreground mt-3">
              Looking great! Click "Generate" when you're ready.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="upload"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <label
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={cn(
                "relative flex flex-col items-center justify-center w-full h-72 rounded-3xl border-3 border-dashed cursor-pointer transition-all duration-300",
                isDragging
                  ? "border-primary bg-coral-light/30 scale-[1.02]"
                  : "border-border bg-card hover:border-primary/50 hover:bg-muted/50"
              )}
            >
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileInput}
                className="hidden"
              />
              
              <motion.div
                animate={isDragging ? { scale: 1.1, y: -5 } : { scale: 1, y: 0 }}
                className="flex flex-col items-center gap-4"
              >
                <div className={cn(
                  "p-4 rounded-2xl transition-colors",
                  isDragging ? "bg-primary text-primary-foreground" : "bg-coral-light text-primary"
                )}>
                  {isDragging ? (
                    <ImageIcon size={40} className="animate-bounce" />
                  ) : (
                    <Upload size={40} />
                  )}
                </div>
                
                <div className="text-center">
                  <p className="font-semibold text-foreground text-lg">
                    {isDragging ? "Drop it like it's hot! 🔥" : "Upload a photo"}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Drag & drop or click to browse
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    JPG, PNG, or WebP • Max 10MB
                  </p>
                </div>
              </motion.div>
            </label>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-2 mt-3 p-3 rounded-xl bg-destructive/10 text-destructive text-sm"
                >
                  <AlertCircle size={18} />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PhotoUploader;