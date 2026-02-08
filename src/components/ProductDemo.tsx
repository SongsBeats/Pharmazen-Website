import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductDemoProps {
    onClose?: () => void;
}

export const ProductDemo = ({ onClose }: ProductDemoProps) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    // Prevent background scrolling when modal is open
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "unset";
        };
    }, []);

    const demoSteps = [
        {
            title: "Welcome to PharmaZen",
            description: "Let's take a quick tour of our powerful features",
            image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop",
            highlight: "Get started in minutes",
        },
        {
            title: "Smart Inventory Management",
            description: "Track stock levels, expiry dates, and get automated reorder alerts",
            image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&h=600&fit=crop",
            highlight: "Reduce wastage by 40%",
        },
        {
            title: "Intelligent Billing",
            description: "Fast, accurate billing with GST compliance and digital payments",
            image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&h=600&fit=crop",
            highlight: "Process bills 3x faster",
        },
        {
            title: "Advanced Analytics",
            description: "Real-time insights into sales, inventory, and business performance",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
            highlight: "Data-driven decisions",
        },
        {
            title: "Multi-Platform Access",
            description: "Access your pharmacy from anywhere - web, mobile, or tablet",
            image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
            highlight: "Work from anywhere",
        },
    ];

    const handleNext = () => {
        if (currentStep < demoSteps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            onClose?.();
        }
    };

    const handlePrev = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handlePlayDemo = () => {
        setIsPlaying(true);
        const interval = setInterval(() => {
            setCurrentStep((prev) => {
                if (prev >= demoSteps.length - 1) {
                    clearInterval(interval);
                    setIsPlaying(false);
                    return prev;
                }
                return prev + 1;
            });
        }, 3000);
    };

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-background rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-border">
                    <div>
                        <h2 className="text-2xl font-display font-bold">Product Demo</h2>
                        <p className="text-sm text-muted-foreground">
                            Step {currentStep + 1} of {demoSteps.length}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* Image */}
                            <div className="relative rounded-xl overflow-hidden mb-6 aspect-video">
                                <img
                                    src={demoSteps[currentStep].image}
                                    alt={demoSteps[currentStep].title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute top-4 right-4 px-3 py-1 bg-primary text-primary-foreground text-sm font-semibold rounded-full">
                                    {demoSteps[currentStep].highlight}
                                </div>
                            </div>

                            {/* Text */}
                            <h3 className="text-2xl font-display font-bold mb-3">
                                {demoSteps[currentStep].title}
                            </h3>
                            <p className="text-muted-foreground text-lg mb-6">
                                {demoSteps[currentStep].description}
                            </p>

                            {/* Progress Dots */}
                            <div className="flex gap-2 mb-6">
                                {demoSteps.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentStep(index)}
                                        className={`h-2 rounded-full transition-all ${index === currentStep
                                            ? "w-8 bg-primary"
                                            : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                                            }`}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between p-6 border-t border-border">
                    <Button
                        variant="outline"
                        onClick={handlePrev}
                        disabled={currentStep === 0 || isPlaying}
                    >
                        Previous
                    </Button>

                    <Button
                        variant="ghost"
                        onClick={handlePlayDemo}
                        disabled={isPlaying}
                        className="gap-2"
                    >
                        <Play className="w-4 h-4" />
                        {isPlaying ? "Playing..." : "Auto Play"}
                    </Button>

                    <Button onClick={handleNext} className="glow">
                        {currentStep === demoSteps.length - 1 ? "Get Started" : "Next"}
                    </Button>
                </div>
            </motion.div>
        </div>
    );
};
