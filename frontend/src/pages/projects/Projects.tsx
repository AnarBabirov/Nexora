import { ProjectCards } from "./ProjectCards"
import type { CreateProjectInput } from "../../types/project";
import React, { useState, type ChangeEvent } from "react";
import { createProject } from "../../services/api";

export const Projects = () => {
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [form, setForm] = useState<CreateProjectInput>({ name: "", description: "", status: "active" });
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }))
  }
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>, workspaceid: string) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      await createProject(form, workspaceid)
      setIsModalOpen(false);

      setForm({
        name: "",
        description: "",
        status: "active"
      });


    }
    catch (error) {
      if (error instanceof Error)
        setError(error.message)
    }
    finally {
      setLoading(false)
    }
  }
  const handleCloseModal=()=>{
    setIsModalOpen(false);
    setForm({
        name: "",
        description: "",
        status: "active"
      });
      setError("")


  }
  return (
    <div className="projects-component">
      <div className="project-header">
        <h1>My Projects</h1>
        <p>Manage and track all your projects</p>
      </div>
      <div className="project-search">
        <button onClick={() => setIsModalOpen(true)}>Create Project</button>
        <input type="text" placeholder="Search for projects" />
        <select name="" id="">
          <option value="">active</option>
          <option value="">Completed</option>
          <option value="">Archived</option>
        </select>
      </div>
      {isModalOpen && (
        <div className="project-modal">
          {error && <p className="error-message">{error}</p>}
          <form onSubmit={(e) => handleSubmit(e, workspaceid)} className="create-project">
            <label htmlFor="name">Name</label>
            <input disabled={loading} onChange={handleOnChange} type="text" placeholder="Write projects name" name="name"
              id="name" value={form.name} required />
            <label htmlFor="description">Description</label>
            <textarea disabled={loading} onChange={handleOnChange} placeholder="Write projects description" name="description"
              id="description" value={form.description} />
            <select disabled={loading} name="status" onChange={handleOnChange} value={form.status}>
              <option value="active">active</option>
              <option value="completed">completed</option>
              <option value="archived">Archived</option>
            </select>
            <button type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create"}
            </button>
            <button type="button" disabled={loading} onClick={handleCloseModal}>cancel</button>


          </form>
        </div>
      )}

      <div className="project-body">
        <ProjectCards />
      </div>




    </div>
  )
}
