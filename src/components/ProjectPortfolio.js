import { projects, leadership } from '../data/profile';

export default function ProjectPortfolio() {
    return (
        <div className="mt-10 space-y-10 text-left">
            <section aria-labelledby="projects-heading">
                <div className="border-b border-cyan-500/20 pb-4 mb-5">
                    <p className="font-mono text-xs text-cyan-400 mb-2">BUILDING & LEARNING // 2025–2026</p>
                    <h2 id="projects-heading" className="font-orbitron text-2xl font-bold text-white">Selected Projects</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {projects.map(project => (
                        <article key={project.title} className="cyber-glass rounded-xl p-5 border border-cyan-500/20 space-y-3">
                            <p className="font-mono text-xs text-yellow-300">{project.period}</p>
                            <h3 className="font-orbitron text-base font-bold text-cyan-300">{project.title}</h3>
                            <p className="font-mono text-xs text-slate-400 leading-relaxed">{project.stack}</p>
                            <p className="font-space text-sm text-slate-300 leading-relaxed">{project.description}</p>
                            {project.outcome && <p className="font-space text-sm text-emerald-300 leading-relaxed">{project.outcome}</p>}
                            {project.url && <a className="inline-block text-sm text-cyan-300 underline underline-offset-4" href={project.url} target="_blank" rel="noopener noreferrer">View project on GitHub</a>}
                        </article>
                    ))}
                </div>
            </section>
            <section aria-labelledby="leadership-heading">
                <h2 id="leadership-heading" className="font-orbitron text-2xl font-bold text-white mb-5">Leadership & Service</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {leadership.map(role => (
                        <article key={role.title} className="cyber-glass rounded-xl p-5 border border-cyan-500/20 space-y-2">
                            <p className="font-mono text-xs text-yellow-300">{role.period}</p>
                            <h3 className="font-space font-bold text-cyan-300">{role.title}</h3>
                            <p className="font-space text-sm text-slate-300 leading-relaxed">{role.description}</p>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
}
