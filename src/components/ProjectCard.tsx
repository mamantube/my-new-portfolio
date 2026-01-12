import { easeOut, motion } from "framer-motion";
import type { Project } from "../types/project";

interface ProjectCardProps {
    project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
    return (
        <motion.article whileHover={{ y: -6}} transition={{ duration: 0.25, ease: easeOut}} className=" group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm hover:shadow-lg transition">
            <h3 className=" text-xl font-semibold mb-2 group-hover:text-indigo-500 transition">{project.title}</h3>
            <p className=" text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">{project.description}</p>
            <div className=" flex flex-wrap gap-2 mb-6">
                {project.stack.map((tech) => (
                    <span key={tech} className=" text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate300">
                        {tech}
                    </span>
                ))}

                {project.github && (
                    <a href={project.github} target="_blank" rel="norefferer" className=" text-indigo-400 hover:underline">
                        GitHub
                    </a>
                )}

                {project.demo && (
                    <a href={project.demo} target="_blank" rel="norefferer" className=" text-indigo-600 dark:text-indigo-400 hover:underline">
                        Live Demo
                    </a>
                )}
            </div>


            
        </motion.article>
    )
}