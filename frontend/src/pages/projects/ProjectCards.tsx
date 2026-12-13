interface ProjectInput {
    _id: string
    name: string,
    description: string,
    status: "active" | "completed" | "archived",
    members: string[],
    tasks: string[],
    createdAt: string

}

export const ProjectCards = () => {
    const projects: ProjectInput[] = [{
        _id: "32",
        name: "project1",
        description: "great",
        status: "active",
        members: ["1", "2", "1", "2", "1", "2", "1", "2", "1", "2"],
        tasks: ["1", "2", "1", "2", "1", "2", "1", "2"],
        createdAt: "today"

    }, {
        _id: "43",
        name: "project2",
        description: "great",
        status: "completed",
        members: ["1", "2", "1", "2", "1", "2", "1", "2", "1", "2", "1", "2", "1", "2", "1", "2", "1", "2", "1", "2",],
        tasks: ["1", "2", "1", "2", "1", "2", "1", "2", "1", "2",],
        createdAt: "yesterday"

    }, {
        _id: "55",
        name: "project3",
        description: "great",
        status: "active",
        members: ["1", "2", "1", "2",],
        tasks: ["1", "2", "1", "2", "1", "2", "1", "2", "1", "2", "1", "2", "1", "2", "1", "2", "1", "2", "1", "2", "1", "2", "1", "2", "1", "2", "1", "2", "1", "2",],
        createdAt: "2 days ago"

    }]
    return (
        <div className="project-cards">{projects.map(project => (
            <div className="project-card" key={project._id}>
                <div className="project-card-header">
                    <h3>{project.name}</h3>
                    <p className={`status-badge-${project.status}`}>{project.status}</p>
                </div>
                <p className="project-card-description">{project.description}</p>
                <div className="project-card-info">
                    <div className="info-item">
                        <h3>{project.members.length}</h3>
                        <span>members</span>
                    </div>
                    <div className="info-item">
                        <h3>{project.tasks.length}</h3>
                        <span>tasks</span>
                    </div>
                    <div className="info-item">
                        <p>{project.createdAt}</p>
                        <span>Created</span>
                    </div>
                </div>
            </div>



        ))}</div>
    )
}
