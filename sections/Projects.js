"use client";

import { motion } from "framer-motion";
import FlowMotionMenu from "@/components/flowing-menu";
import { projects } from "@/data/project";
import { ArrowUpRight } from "lucide-react";

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};

export default function Projects({ id }) {
    const items = projects.map((p) => ({
        text: p.title,
        link: p.link || "#",
        image: p.image,
    }));

    return (
        <section id={id} className="w-full px-5 sm:px-6 md:px-10 lg:px-20 py-20">
            {/* SECTION HEADER */}
            <motion.div
                initial="hidden"
                whileInView="show"
                variants={fadeUp}
                viewport={{ once: true, margin: "-50px" }}
                className="text-center mb-10"
            >
                <p className="font-heading text-gray-600 text-sm">My Portfolio</p>
                <h2 className="font-heading text-4xl md:text-5xl font-medium mt-1">
                    My Latest Work
                </h2>
            </motion.div>

            {/* FLOWING MENU */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                viewport={{ once: true }}
                className="max-w-4xl mx-auto mb-16"
            >
                <FlowMotionMenu items={items} />
            </motion.div>

            <a
                href="#projects"
                className="
        font-button px-4 py-2 sm:px-5 sm:py-2.5
        rounded-full bg-black text-white 
        flex items-center justify-center gap-1.5
        hover:bg-gray-900 transition
        text-sm sm:text-base
        mx-auto w-fit
    "
            >
                Explore More <ArrowUpRight size={14} />
            </a>
        </section>
    );
}
