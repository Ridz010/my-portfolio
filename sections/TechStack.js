"use client";

import Image from "next/image";

import htmlIcon from "@/assets/icon/techstack/html.svg";
import cssIcon from "@/assets/icon/techstack/css.svg";
import jsIcon from "@/assets/icon/techstack/js.svg";
import reactIcon from "@/assets/icon/techstack/react.svg";
import nextjsIcon from "@/assets/icon/techstack/nextjs.svg";
import laravelIcon from "@/assets/icon/techstack/laravel.svg";
import tailwindIcon from "@/assets/icon/techstack/tailwind.svg";
import phpIcon from "@/assets/icon/techstack/php.svg";
import mysqlIcon from "@/assets/icon/techstack/mysql.svg";
import dockerIcon from "@/assets/icon/techstack/docker.svg";
import gitIcon from "@/assets/icon/techstack/git.svg";
import pythonIcon from "@/assets/icon/techstack/python.svg";
import streamlitIcon from "@/assets/icon/techstack/streamlit.svg";

export default function TechStack({ id }) {
    const icons = [
        htmlIcon,
        cssIcon,
        jsIcon,
        reactIcon,
        tailwindIcon,
        nextjsIcon,
        laravelIcon,
        phpIcon,
        dockerIcon,
        mysqlIcon,
        pythonIcon,
        gitIcon,
        streamlitIcon,
    ];

    return (
        <section id={id} className="w-full py-20 px-5 overflow-hidden">
            <h2 className="text-center font-heading text-3xl md:text-4xl font-medium mb-10">
                TechStack
            </h2>

            {/* wrapper */}
            <div className="relative w-full overflow-hidden border-y border-gray-200 py-6">

                {/* marquee track */}
                <div className="flex whitespace-nowrap animate-marquee w-max">

                    {icons.map((icon, i) => (
                        <div
                            key={i}
                            className="flex items-center justify-center mx-8 md:mx-12"
                        >
                            <Image
                                src={icon}
                                alt="tech icon"
                                width={45}
                                height={45}
                                className="w-8 h-8 sm:w-10 sm:h-10 object-contain opacity-90 hover:opacity-100 transition"
                            />
                        </div>
                    ))}

                    {/* Duplicate icons for seamless infinite scroll */}
                    {icons.map((icon, i) => (
                        <div
                            key={`dup-${i}`}
                            className="flex items-center justify-center mx-8 md:mx-12"
                        >
                            <Image
                                src={icon}
                                alt="tech icon"
                                width={45}
                                height={45}
                                className="w-8 h-8 sm:w-10 sm:h-10 object-contain opacity-90 hover:opacity-100 transition"
                            />
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}
