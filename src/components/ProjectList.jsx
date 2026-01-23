import { useState } from "react";

export default function ProjectList({projects,onDeleteProject,onUpdateProject,}) {
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");
  

  // Aanpassen van een project
  function startEdit(project) {
    setEditingId(project.id);
    setEditValue(project.name);
  }

  // Bewerking annuleren
  function cancelEdit() {
    setEditingId(null);
    setEditValue("");
  }

  // Bewerkte project opslaan
  function saveEdit(projectId) {
    onUpdateProject(projectId, editValue);
    cancelEdit();
  }

  return (
    <div>
      <h2>Project List</h2>
      <ul className="ul">
        {projects.map((project) => (
          <li key={project.id}>
            {editingId === project.id ? (
              <div className="buttons">
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                />
                <button onClick={() => saveEdit(project.id)}>Save</button>
                <button onClick={cancelEdit}>Cancel</button>
              </div>
            ) : (
              <div className="buttons">
                {project.name}
                <button onClick={() => startEdit(project)}>Edit</button>
                <button onClick={() => onDeleteProject(project.id)}>
                  Delete
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
