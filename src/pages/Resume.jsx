import { resume } from "../resume";

export default function Resume() {
    return (
        <>
            <header>
                <h1>{resume.name}</h1>
                <p className="role">{resume.role}</p>
                <p>{resume.bio}</p>

                <nav className="links">
                    {resume.links.map((link) => (
                        <a key={link.label} href={link.url} target="_blank" rel="noreferrer">
                            {link.label}
                        </a>
                    ))}
                </nav>
            </header>

            <section>
                <h2>Experience</h2>
                {resume.experience.map((job) => (
                    <article key={job.title} className="job">
                        <div className="job-header">
                            <strong>{job.title}</strong>
                            <span>{job.period}</span>
                        </div>
                        <div className="org">{job.org}</div>
                        <p>{job.summary}</p>
                    </article>
                ))}
            </section>
        </>
    );
}