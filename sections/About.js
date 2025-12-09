"use client";

import Image from "next/image";
import Photo from "@/assets/image/fotoforlinkedin.png";
import LogoSMK from "@/assets/image/Logo_SMKN_7_Samarinda.png";
import LogoITK from "@/assets/image/Logo_ITK.webp";
import { motion } from "framer-motion";

const fadeUp = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};

const stagger = {
    show: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

export default function About({ id }) {
    return (
        <section id={id} className="w-full px-5 sm:px-6 md:px-10 lg:px-20 py-20">

            {/* TITLE */}
            <motion.div
                initial="hidden"
                whileInView="show"
                variants={fadeUp}
                viewport={{ once: true, margin: "-50px" }}
                className="text-center mb-14"
            >
                <p className="font-heading text-gray-600 text-sm">
                    Introduction
                </p>
                <h2 className="font-heading text-4xl md:text-5xl font-medium mt-1">
                    About Me
                </h2>
            </motion.div>

            {/* MAIN */}
            <motion.div
                initial="hidden"
                whileInView="show"
                variants={stagger}
                viewport={{ once: true, margin: "-70px" }}
                className="
                    max-w-5xl mx-auto 
                    flex flex-col md:flex-row 
                    items-start gap-10 md:gap-14
                "
            >
                {/* PHOTO */}
                <motion.div
                    variants={fadeUp}
                    className="flex justify-center w-full md:w-auto"
                >
                    <Image
                        src={Photo}
                        alt="Farid"
                        width={260}
                        height={260}
                        className="
                            rounded-2xl shadow-sm object-cover 
                            w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60
                        "
                    />
                </motion.div>

                {/* RIGHT CONTENT */}
                <motion.div
                    variants={fadeUp}
                    className="flex-1 text-left"
                >
                    <p className="font-heading text-gray-700 leading-relaxed text-sm sm:text-base text-justify">
                        I’m Farid, an 18-year-old web developer and Information
                        Systems student at the Institut Teknologi Kalimantan, based in
                        Balikpapan. I have a strong interest in cybersecurity and an IT
                        background from SMKN 7 Samarinda where I studied Software and
                        Game Development and participated in Capture The Flag competitions.
                    </p>

                    <div className="w-full border-t border-gray-200 mt-8 mb-6"></div>

                    <p className="font-heading text-gray-500 text-sm text-center md:text-left mb-6">
                        My Educational Background
                    </p>

                    {/* EDUCATION */}
                    <motion.div variants={stagger} className="space-y-5">

                        {/* ITK */}
                        <motion.div
                            variants={fadeUp}
                            className="flex items-center justify-between border-b border-gray-200 pb-4"
                        >
                            <div className="flex items-center gap-4">
                                <Image
                                    src={LogoITK}
                                    alt="ITK Logo"
                                    width={45}
                                    height={45}
                                    className="object-contain w-10 sm:w-12"
                                />
                                <div className="font-heading">
                                    <h3 className="font-medium text-sm md:text-base">
                                        Kalimantan Institute Of Technology
                                    </h3>
                                    <p className="text-gray-600 text-xs md:text-sm">
                                        Information Systems
                                    </p>
                                </div>
                            </div>
                            <p className="text-gray-500 text-xs md:text-sm">2025 - present</p>
                        </motion.div>

                        {/* SMK */}
                        <motion.div
                            variants={fadeUp}
                            className="flex items-center justify-between border-b border-gray-200 pb-4"
                        >
                            <div className="flex items-center gap-4">
                                <Image
                                    src={LogoSMK}
                                    alt="SMK Logo"
                                    width={45}
                                    height={45}
                                    className="object-contain w-10 sm:w-12"
                                />
                                <div className="font-heading">
                                    <h3 className="font-medium text-sm md:text-base">
                                        SMK Negeri 7 Samarinda
                                    </h3>
                                    <p className="text-gray-600 text-xs md:text-sm">
                                        Pengembangan Perangkat Lunak dan Gim
                                    </p>
                                </div>
                            </div>
                            <p className="text-gray-500 text-xs md:text-sm">2022 - 2025</p>
                        </motion.div>

                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    );
}
