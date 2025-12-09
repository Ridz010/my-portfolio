"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function FlowMotionMenu({ items }) {
    return (
        <div className="w-full max-w-4xl mx-auto font-heading">
            <div className="flex flex-col">
                {items.map((item, i) => (
                    <MenuItem key={i} {...item} index={i} />
                ))}
            </div>
        </div>
    );
}

function MenuItem({ text, link, image, index }) {
    const [isHovered, setIsHovered] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 640);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const imageX = useSpring(mouseX, { stiffness: 150, damping: 20 });
    const imageY = useSpring(mouseY, { stiffness: 150, damping: 20 });

    const handleMouseMove = (e) => {
        if (isMobile) return;
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left - 100);
        mouseY.set(e.clientY - rect.top - 75);
    };

    return (
        <motion.a
            href={link}
            onMouseEnter={() => !isMobile && setIsHovered(true)}
            onMouseLeave={() => !isMobile && setIsHovered(false)}
            onMouseMove={handleMouseMove}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative group overflow-hidden py-6 sm:py-8 border-b border-black/10 cursor-pointer"
        >
            {/* highlight */}
            <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: isHovered ? 1 : 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 bg-black/5 origin-left"
            />

            {/* top line */}
            <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: isHovered ? 1 : 0, opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.4 }}
                className="absolute left-0 top-0 h-0.5 w-full bg-black origin-left"
            />

            {/* TEXT + NUMBER */}
            <div className="relative z-10 flex items-center justify-between">
                <div className="overflow-hidden h-8 sm:h-10 flex items-center">
                    <motion.div
                        animate={{
                            y: isHovered ? "-120%" : 0,
                            opacity: isHovered ? 0 : 1,
                        }}
                        transition={{ duration: 0.5 }}
                        className="text-xl sm:text-3xl md:text-4xl font-heading font-medium "
                    >
                        {text}
                    </motion.div>

                    <motion.div
                        animate={{
                            y: isHovered ? "-120%" : "120%",
                            opacity: isHovered ? 1 : 0,
                        }}
                        transition={{ duration: 0.5 }}
                        className="absolute text-xl sm:text-3xl md:text-4xl font-heading font-medium text-black/80"
                    >
                        {text}
                    </motion.div>
                </div>

                <motion.div
                    animate={{ scale: isHovered ? 1.2 : 1, opacity: isHovered ? 1 : 0.3 }}
                    transition={{ duration: 0.3 }}
                    className="text-gray-600 text-lg sm:text-xl md:text-2xl font-heading font-bold"
                >
                    0{index + 1}
                </motion.div>
            </div>

            {/* IMAGE FOLLOWER */}
            {!isMobile && (
                <motion.div
                    style={{ x: imageX, y: imageY }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                        opacity: isHovered ? 1 : 0,
                        scale: isHovered ? 1 : 0.8,
                    }}
                    transition={{ duration: 0.4 }}
                    className="absolute pointer-events-none z-20 hidden sm:block"
                >
                    <div className="w-40 h-28 md:w-48 md:h-32 rounded-xl overflow-hidden shadow-xl ring-2 ring-black/20 relative">
                        <motion.div
                            animate={{ scale: isHovered ? 1.1 : 1 }}
                            transition={{ duration: 0.6 }}
                            className="absolute inset-0"
                        >
                            <Image src={image} alt={text} fill className="object-cover" />
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </motion.a>
    );
}
