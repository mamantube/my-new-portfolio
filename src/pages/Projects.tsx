import Seo from "../seo/Seo";
import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
    return (
        <div>
            <Seo title="Projects | Muhammad Firman Hidayat" description="A collection of real-world projects showcasing my experience as a Full-Stack Web Developer using React, Laravel, Node.js, and modern web technologies." />

            <section>
                <div>
                    <motion.h1></motion.h1>
                </div>
            </section>
        </div>
    )
}