"use client";

import Image from "next/image";
import Photo from "@/assets/image/fotoforlinkedin.png";
import memojiComputer from "@/assets/image/memoji-computer.png";
import { ArrowRight, Download } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero({ id }) {
    return (
        <section id={id} className="w-full flex flex-col items-center text-center px-4 sm:px-6 py-16 sm:py-20 md:py-28 lg:py-32 relative">

            {/* PROFILE PHOTO */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <Image
                    src={memojiComputer}
                    alt="Farid"
                    width={100}
                    height={100}
                    className="mb-4 sm:mb-6 w-20 h-20 sm:w-28 sm:h-28 object-cover"
                />
            </motion.div>

            {/* SMALL TITLE */}
            <motion.h2
                className="font-heading text-lg sm:text-xl md:text-2xl text-gray-700 mb-1 sm:mb-2"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
            >
                Hi! I'm Farid<span className="inline-block ml-1">👋</span>
            </motion.h2>

            {/* MAIN HEADING */}
            <motion.h1
                className="font-heading font-medium text-2xl sm:text-3xl md:text-5xl max-w-xl sm:max-w-2xl md:max-w-3xl leading-snug sm:leading-snug md:leading-tight"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.55 }}
            >
                Junior Fullstack Web Developer{" "}
                <br className="hidden sm:block" />
                based in Balikpapan.
            </motion.h1>

            {/* SUBTITLE */}
            <motion.p
                className="font-heading mt-3 sm:mt-4 text-gray-600 max-w-sm sm:max-w-md md:max-w-xl text-xs sm:text-sm md:text-base leading-relaxed"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.55 }}
            >
                Currently expanding skills in Data Science to bridge the gap between development and
                intelligent data-driven solutions.
            </motion.p>

            {/* BUTTONS */}
            <motion.div
                className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-6 sm:mt-8 w-full sm:w-auto"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.55 }}
            >
                <a
                    href="#projects"
                    className="
                        font-button px-5 py-3 sm:px-6 sm:py-3 
                        rounded-full bg-black text-white 
                        flex items-center justify-center gap-2 
                        hover:bg-gray-900 transition w-full sm:w-auto
                    "
                >
                    See My Work <ArrowRight size={15} />
                </a>

                <a
                    href="/resume.pdf"
                    download
                    className="
                        font-button px-5 py-3 sm:px-6 sm:py-3 
                        rounded-full border border-black 
                        flex items-center justify-center gap-2 
                        hover:bg-gray-200 transition 
                        w-full sm:w-auto
                    "
                >
                    my resume <Download size={15} />
                </a>
            </motion.div>
        </section>
    );
}
