import { Link } from "react-router-dom";
import {
    ArrowRight,
    Layers,
    Users,
    CheckCircle,
    Bell,
    LayoutDashboard,
    FolderKanban,
    Calendar,
    Zap
} from "lucide-react";

export const LandingPage = () => {
    return (
        <main className="landing-page">
            <section className="hero-section">

                <div className="hero-content">

                    <div className="hero-badge">
                        <Zap size={15} />
                        Project Management Reimagined
                    </div>

                    <h1>
                        Work smarter.
                        <br />
                        Build <span>together.</span>
                    </h1>

                    <p>
                        Nexora brings your projects, tasks, and team
                        collaboration into one powerful workspace.
                        Stay organized and achieve more together.
                    </p>

                    <div className="hero-actions">
                        <Link to="/register" className="hero-primary">
                            Get Started
                            <ArrowRight size={18} />
                        </Link>

                        <a href="#features" className="hero-secondary">
                            Explore Features
                        </a>
                    </div>

                    <div className="hero-trust">
                        <CheckCircle size={16} />
                        Everything your team needs in one place
                    </div>

                </div>



                <div className="hero-preview">

                    <div className="preview-window">

                        <div className="preview-header">
                            <div className="preview-brand">
                                <Layers size={19} />
                                Nexora
                            </div>

                            <div className="preview-dots">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>

                        <div className="preview-body">

                            <aside className="preview-sidebar">
                                <div><LayoutDashboard size={16} /> Dashboard</div>
                                <div><FolderKanban size={16} /> Projects</div>
                                <div><CheckCircle size={16} /> My Tasks</div>
                                <div><Users size={16} /> Team</div>
                            </aside>

                            <div className="preview-content">

                                <div className="preview-title">
                                    <div>
                                        <span>WORKSPACE</span>
                                        <h3>Product Development</h3>
                                    </div>
                                    <Calendar size={20} />
                                </div>

                                <div className="preview-stats">
                                    <div>
                                        <span>Total Tasks</span>
                                        <strong>48</strong>
                                    </div>

                                    <div>
                                        <span>Completed</span>
                                        <strong>32</strong>
                                    </div>

                                    <div>
                                        <span>In Progress</span>
                                        <strong>12</strong>
                                    </div>
                                </div>

                                <div className="preview-board">

                                    <div className="preview-column">
                                        <span className="column-label">TO DO</span>
                                        <div className="preview-task">
                                            <strong>Design System</strong>
                                            <small>High Priority</small>
                                        </div>
                                        <div className="preview-task">
                                            <strong>API Integration</strong>
                                            <small>Medium Priority</small>
                                        </div>
                                    </div>

                                    <div className="preview-column">
                                        <span className="column-label progress">
                                            IN PROGRESS
                                        </span>
                                        <div className="preview-task">
                                            <strong>Dashboard UI</strong>
                                            <small>High Priority</small>
                                        </div>
                                    </div>

                                    <div className="preview-column">
                                        <span className="column-label completed">
                                            COMPLETED
                                        </span>
                                        <div className="preview-task">
                                            <strong>Authentication</strong>
                                            <small>Completed</small>
                                        </div>
                                    </div>

                                </div>

                            </div>
                        </div>
                    </div>

                    <div className="preview-glow"></div>

                </div>

            </section>



            <section className="features-section" id="features">

                <div className="section-heading">
                    <span>POWERFUL FEATURES</span>

                    <h2>
                        Everything you need.
                        <br />
                        <span>Nothing you don't.</span>
                    </h2>

                    <p>
                        All your project management tools in one
                        organized and collaborative workspace.
                    </p>
                </div>

                <div className="features-grid">

                    <div className="feature-card">
                        <div className="feature-icon">
                            <FolderKanban />
                        </div>
                        <h3>Project Management</h3>
                        <p>
                            Organize projects, manage progress and
                            keep everything structured.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">
                            <CheckCircle />
                        </div>
                        <h3>Task Management</h3>
                        <p>
                            Create tasks, assign responsibilities
                            and track every milestone.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">
                            <Users />
                        </div>
                        <h3>Team Collaboration</h3>
                        <p>
                            Bring your team together and
                            collaborate in shared workspaces.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">
                            <Bell />
                        </div>
                        <h3>Smart Notifications</h3>
                        <p>
                            Stay informed about assignments,
                            updates and important activities.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">
                            <Layers />
                        </div>
                        <h3>Workspaces</h3>
                        <p>
                            Keep teams and projects organized
                            in dedicated workspaces.
                        </p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">
                            <LayoutDashboard />
                        </div>
                        <h3>Clear Dashboard</h3>
                        <p>
                            Get an overview of your tasks,
                            projects and team activities.
                        </p>
                    </div>

                </div>

            </section>



            <section className="about-section" id="about">

                <div className="about-content">

                    <span>ABOUT NEXORA</span>

                    <h2>
                        Turn complexity into
                        <br />
                        <span>clarity.</span>
                    </h2>

                    <p>
                        Nexora is a project management platform
                        designed to simplify teamwork.

                        From organizing projects to tracking tasks
                        and collaborating with your team,
                        everything happens in one place.
                    </p>

                    <Link to="/register" className="about-button">
                        Start Your Journey
                        <ArrowRight size={18} />
                    </Link>

                </div>

                <div className="about-visual">
                    <div className="about-icon">
                        <Layers size={90} />
                    </div>
                    <div className="about-decoration"></div>
                </div>

            </section>
            <section className="how-section" id="how-it-works">

                <div className="section-heading">
                    <span>GET STARTED</span>
                    <h2>Three steps to better teamwork.</h2>
                </div>

                <div className="steps-grid">

                    <div className="step-card">
                        <span>01</span>
                        <h3>Create Workspace</h3>
                        <p>
                            Set up your workspace and invite
                            your team members.
                        </p>
                    </div>

                    <div className="step-card">
                        <span>02</span>
                        <h3>Organize Projects</h3>
                        <p>
                            Create projects, add tasks
                            and assign responsibilities.
                        </p>
                    </div>

                    <div className="step-card">
                        <span>03</span>
                        <h3>Achieve More</h3>
                        <p>
                            Track progress, collaborate
                            and complete your goals.
                        </p>
                    </div>

                </div>

            </section>

            <section className="cta-section">

                <h2>
                    Ready to move your projects forward?
                </h2>

                <p>
                    Start organizing your work with Nexora today.
                </p>

                <Link to="/register" className="hero-primary">
                    Get Started
                    <ArrowRight size={18} />
                </Link>

            </section>

            <footer className="public-footer">

                <Link to="/" className="public-logo">
                    <Layers size={23} />
                    <span>NEXORA</span>
                </Link>

                <p>Organize. Collaborate. Achieve.</p>

                <span>© 2026 Nexora. All rights reserved.</span>

            </footer>

        </main>
    );
};