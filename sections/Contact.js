"use client";

import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};

export default function Contact({ id }) {
    return (
        <section
            id={id}
            className="w-full px-5 sm:px-6 md:px-10 lg:px-20 py-20"
        >
            {/* HEADER */}
            <motion.div
                initial="hidden"
                whileInView="show"
                variants={fadeUp}
                viewport={{ once: true, margin: "-50px" }}
                className="text-center mb-10"
            >
                <p className="font-heading text-gray-600 text-sm">
                    Get In Touch
                </p>
                <h2 className="font-heading text-4xl md:text-5xl font-medium mt-1">
                    Contact Me
                </h2>
                <p className="font-heading mt-3 text-gray-500 max-w-md mx-auto text-sm">
                    Have a project in mind? Let’s build something great together.
                </p>
            </motion.div>

            {/* CONTACT CARD */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                viewport={{ once: true }}
                className="max-w-lg mx-auto p-6 sm:p-7 rounded-2xl border border-gray-200 
                bg-white shadow-sm"
            >
                <form className="space-y-4">
                    <div>
                        <label className="flex items-center gap-2 text-sm font-medium mb-1">
                            <Mail size={15} /> Email
                        </label>
                        <input
                            type="email"
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 
                            focus:outline-none focus:ring-2 focus:ring-black/20 
                            text-sm"
                            placeholder="your@email.com"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium mb-1 block">
                            Message
                        </label>
                        <textarea
                            rows={4}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 
                            focus:outline-none focus:ring-2 focus:ring-black/20 text-sm"
                            placeholder="Tell me about your project..."
                        ></textarea>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        type="submit"
                        className="
                            font-button px-4 py-2.5 rounded-full bg-black text-white flex items-center 
                            justify-center gap-1.5 hover:bg-gray-900 transition text-sm w-full cursor-pointer
                        "
                    >
                        Send Message <Send size={14} />
                    </motion.button>
                </form>
            </motion.div>
        </section>
    );
}
