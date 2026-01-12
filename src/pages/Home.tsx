import Seo from "../seo/Seo";
import { motion } from "framer-motion"

export default function Home() {
    return (
        <>
            <Seo 
                title="Muhammad Firman Hidayat | Full-Stack Developer"
                description="Full-Stack Developer specializing in React, Laravel, and Node.js."
            />

            <section className=" min-h-screen flex items-center justify-center">
                <div className=" max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
                    <motion.div initial={{ opacity: 0, y: 40}} animate={{ opacity: 1, y: 0}} transition={{ duration: 0.8}}>
                        <h1 className=" text-5xl font-bold leading-tight mb-6">
                            Building Scalable <br />
                            Web Application
                        </h1>
                        <p className=" text-slate-400 mb-8 text-lg">
                            Full-Stack Web Developer with hands-on experience in React, Next Js, Laravel and Node.js. Focused on clean architecture, performance and real-world solution
                        </p>

                        <div className=" flex gap-4">
                            <a href="#" download className=" px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 transition">
                                Download Resume
                            </a>
                            <a href="#" className=" px-6 py-3 rounded-xl border border-slate-700">
                                View projects
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    )
}