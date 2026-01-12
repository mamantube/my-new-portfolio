import Seo from "../seo/Seo";

export default function About() {
  return (
    <div>
      <Seo
        title="About | Muhammad Firman Hidayat"
        description="Learn more about Muhammad Firman Hidayat a Full-Stack Web Developer with experience building modern web applications."
      />

      <section className=" min-h-screen py-24 px-6">
        <div className=" wax-w-4xl mx-auto">
          <h2 className=" text-3xl font-bold mb-6">About Me</h2>
          <p className=" text-slate-400 leading-relaxed mb-4">
            I am a Full-Stack Web Developer with strong experience in building
            modern web applications using React, Laravel, Node.js, and SQL
            databases. I enjoy turning complex problems into simple,
            maintainable solutions.
          </p>
          <p className=" text-slate-400 leading-relaxed">
            I focus on writing clean, scalable code and delivering products that
            are reliable, secure, and user-friendly. I am comfortable working
            across frontend and backend layers.
          </p>
        </div>
      </section>
    </div>
  );
}
