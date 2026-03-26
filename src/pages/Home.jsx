function Home(){
    return (
        <section className="page-stack">
            <div className="hero-card">
                <div className="hero-copy">
                    <p className="eyebrow">Overview</p>
                    <h2>Tasks, without the noise.</h2>
                    <p className="muted">
                        A small task manager for keeping track of what needs attention today, what can wait,
                        and what is already done.
                    </p>
                </div>

                <div className="hero-panel">
                    <div>
                        <span className="stat-label">Open tasks</span>
                        <strong>12</strong>
                    </div>
                    <div>
                        <span className="stat-label">Done this week</span>
                        <strong>8</strong>
                    </div>
                    <div>
                        <span className="stat-label">Next deadline</span>
                        <strong>Today</strong>
                    </div>
                </div>
            </div>

            <div className="card-grid">
                <article className="info-card">
                    <h3>Keep it short</h3>
                    <p>Write tasks in plain language so they are easy to scan later.</p>
                </article>
                <article className="info-card">
                    <h3>Work in order</h3>
                    <p>Focus on one or two items instead of building a giant list.</p>
                </article>
                <article className="info-card">
                    <h3>Use the dashboard</h3>
                    <p>Add, edit, and remove tasks directly from the dashboard page.</p>
                </article>
            </div>
        </section>
    )
}

export default Home;
