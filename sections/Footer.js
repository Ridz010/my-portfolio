"use client";

import { motion } from "framer-motion";
import { Instagram, Linkedin, Github } from "lucide-react";
import Image from "next/image";

export default function Footer({ id }) {
    return (
        <footer id={id} className="w-full px-5 sm:px-6 md:px-10 lg:px-20 py-12 border-t border-gray-200 bg-white">
            {/* LOGO */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="flex justify-center mb-6"
            >
                <h1 className="font-logo text-2xl">
                    R1dzDev<span className="text-red-500">.</span>
                </h1>
            </motion.div>

            {/* EMAIL */}
            <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="text-center font-bold font-button text-gray-600 text-sm mb-8"
            >
                r1dzx4698@gmail.com
            </motion.p>

            {/* BOTTOM AREA */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

                {/* LEFT - COPYRIGHT */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    viewport={{ once: true }}
                    className="font-button text-gray-500 text-xs"
                >
                    © 2025 R1dzDev. All rights reserved.
                </motion.p>

                {/* RIGHT - SOCIAL ICONS */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-5"
                >
                    <a href="https://www.instagram.com/rdzx6_/" className="font-button text-gray-600 hover:text-black transition">
                        Instagram
                    </a>
                    <a href="https://www.linkedin.com/in/farid-kusuma/" className="font-button text-gray-600 hover:text-black transition">
                        Linkedin
                    </a>
                    <a href="https://github.com/Ridz010" className="font-button text-gray-600 hover:text-black transition">
                        Github
                    </a>
                </motion.div>
            </div>
        </footer>
    );
}
