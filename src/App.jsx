import { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import ProjectList from './components/ProjectList.jsx';
import AddProject from './components/AddProject.jsx';
import SearchBar from './components/SearchBar.jsx';

function App() {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('projects');
    return saved ? JSON.parse(saved) : [];
  });
  const [searchTerm, setSearchTerm] = useState("");

  // Sla projecten op in localStorage bij wijzigingen
  useEffect(() => {
  localStorage.setItem('projects', JSON.stringify(projects));
}, [projects]);

  // Nieuw project toevoegen
  function addProject(project) {
    setProjects(prevProjects => [...prevProjects, project]);
  }

  // Project verwijderen
  function deleteProject(projectId) {
    setProjects(prevProjects =>
      prevProjects.filter(project => project.id !== projectId)
    );
  }

  // Project bijwerken
  function updateProject(id, newName) {
    const name = newName.trim();
    if (!name) return;

    setProjects(prev =>
      prev.map(project =>
        project.id === id ? { ...project, name } : project
      )
    );
  }

  // Projecten filteren op zoekterm
  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <Header />
      <SearchBar 
        value={searchTerm} 
        onChange={setSearchTerm} 
      />
      <ProjectList
        projects={filteredProjects}
        onDeleteProject={deleteProject}
        onUpdateProject={updateProject}
      />
      <AddProject onAddProject={addProject} />
    </div>
  );
}

export default App;
