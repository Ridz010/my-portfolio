"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
    const [open, setOpen] = useState(false);

    // Sidebar animation
    const sidebarVariants = {
        hidden: { x: "100%" },
        visible: { x: 0, transition: { type: "spring", stiffness: 120, damping: 20 } },
        exit: { x: "100%", transition: { type: "spring", stiffness: 120, damping: 20 } }
    };

    // Overlay animation
    const overlayVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.2 } },
        exit: { opacity: 0, transition: { duration: 0.15 } }
    };

    // Stagger menu items
    const listVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.08,
                delayChildren: 0.15,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: 20 },
        visible: { opacity: 1, x: 0, transition: { type: "tween" } },
    };

    const menuLinks = [
        { label: "Home", id: "home" },
        { label: "About Me", id: "about" },
        { label: "Projects", id: "projects" },
        { label: "Blog", id: "blog" },
    ];

    return (
        <header className="w-full flex items-center justify-between px-8 py-6 z-50 relative">
            <h1 className="font-logo text-2xl">
                R1dzDev<span className="text-red-500">.</span>
            </h1>

            {/* Desktop Nav */}
            <nav className="hidden md:flex gap-10 px-10 py-3 rounded-full backdrop-blur-xl bg-white/40 border border-black/10 shadow-sm">
                {menuLinks.map(({ label, id }) => (
                    <a
                        key={id}
                        href={`#${id}`}
                        className="font-heading text-gray-700 hover:text-black transition"
                    >
                        {label}
                    </a>
                ))}
            </nav>
            
            {/* Desktop Button */}
            <button className="hidden md:flex font-heading px-6 py-2 rounded-full border border-black/30 transition flex items-center gap-2">
                Contact <ArrowUpRight size={16} />
            </button>

            {/* Mobile Menu Button */}
            <button
                onClick={() => setOpen(true)}
                className="md:hidden p-2 border border-black/30 rounded-lg"
            >
                <Menu size={20} />
            </button>

            {/* Mobile Menu Animated */}
            <AnimatePresence>
                {open && (
                    <>
                        {/* Overlay */}
                        <motion.div
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
                            variants={overlayVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            onClick={() => setOpen(false)}
                        />

                        {/* Sidebar */}
                        <motion.div
                            className="fixed right-0 top-0 w-64 h-full bg-white shadow-xl p-6 z-50"
                            variants={sidebarVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                        >
                            {/* Close button */}
                            <motion.button
                                onClick={() => setOpen(false)}
                                className="self-end p-2 border border-black/30 rounded-lg mb-6"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1, transition: { delay: 0.2 } }}
                            >
                                <X size={20} />
                            </motion.button>

                            {/* Animated Menu Items */}
                            <motion.div variants={listVariants} initial="hidden" animate="visible">
                                {menuLinks.map(({ label, id }) => (
                                    <motion.a
                                        key={label}
                                        href={`#${id}`}
                                        onClick={() => setOpen(false)}
                                        variants={itemVariants}
                                        className="font-heading text-gray-800 text-lg block mb-4 cursor-pointer"
                                    >
                                        {label}
                                    </motion.a>
                                ))}
                            </motion.div>

                            {/* Contact Button */}
                            <motion.a
                                href="#contact"
                                variants={itemVariants}
                                onClick={() => setOpen(false)}
                                className="mt-6 w-full font-heading px-6 py-2 rounded-full border border-black/30 flex items-center justify-center gap-2 cursor-pointer"
                            >
                                Contact <ArrowUpRight size={16} />
                            </motion.a>
                        </motion.div>

                    </>
                )}
            </AnimatePresence>
        </header>
    );
}
