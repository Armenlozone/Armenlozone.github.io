import "./Home.css";

export default function Home() {
    return (
        <section className="home-page">

            {/* Introduction */}
            {/* Projects */}
            <section className="home-projects">

                <div className="project-grid">

                    {/* HQ */}
                    <a href="/HQ/" className="project-card">

                        <img
                            src="/AL.png"
                            alt="Armen's HQ"
                        />

                        <div className="project-card-content">

                            <span className="project-status">
                                ACTIVE PROJECT
                            </span>

                            <h3>Armen's HQ</h3>

                            <p>
                                Military History, Research and
                                3D Modelling.
                            </p>

                            <span className="project-card-link">
                                EXPLORE HQ →
                            </span>

                        </div>
                    </a>

                    {/* Archive */}
                    <div className="project-card">

                        <img
                            src="/missing-image.svg"
                            alt="Archive"
                        />

                        <div className="project-card-content">

                            <span className="project-status">
                                COMING SOON
                            </span>

                            <h3>Archive</h3>

                            <p>
                                A dedicated collection of archived
                                material and references.
                            </p>

                        </div>
                    </div>

                </div>
            </section>

            {/* Footer */}
            <footer className="home-footer">
                Armenlozone © 2026
            </footer>

        </section>
    );
}
