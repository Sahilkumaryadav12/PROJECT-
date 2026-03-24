import { Link } from "react-router-dom";

const cols = [
  { title: "Platform", links: ["Courses", "Instructors", "Pricing", "Blog"] },
  { title: "Company",  links: ["About", "Careers", "Press", "Contact"] },
  { title: "Legal",    links: ["Privacy", "Terms", "Cookies", "Licenses"] },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-sm">S</span>
              </div>
              <span className="font-black text-lg text-white">
                Skill<span className="text-brand-400">Sphere</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Empowering learners worldwide with world-class online education and industry-leading instructors.
            </p>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-bold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm hover:text-brand-400 transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm">© {new Date().getFullYear()} SkillSphere. All rights reserved.</p>
          <div className="flex gap-5 text-sm">
            {["Twitter", "LinkedIn", "GitHub", "YouTube"].map((s) => (
              <a key={s} href="#" className="hover:text-brand-400 transition-colors">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
