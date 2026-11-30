export default function Sidebar({ currentPage, onNavigate }) {
    const pages = [
        { id: "record", label: "Record Workout" },
        { id: "history", label: "Workout History" },
        { id: "progress", label: "Progress" }
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <span className="brand-name">Muscle Memory</span>
            </div>

            <nav className="sidebar-navigation" aria-label="Main navigation">
                {pages.map(page => (
                    <button
                        key={page.id}
                        className={
                            currentPage === page.id
                                ? "nav-item active"
                                : "nav-item"
                        }
                        aria-current={
                            currentPage === page.id ? "page" : undefined
                        }
                        onClick={() => onNavigate(page.id)}
                    >
                        {page.label}
                    </button>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="user-avatar">D</div>

                <div className="user-details">
                    <span>Demo User</span>
                    <span className="secondary-text">
                        Personal account
                    </span>
                </div>
            </div>
        </aside>
    );
}