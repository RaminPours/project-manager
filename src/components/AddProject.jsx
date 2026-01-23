export default function AddProject({ onAddProject }) {
  // Nieuw project toevoegen
  function handleSubmit(event) {
    event.preventDefault();

    const name = event.target.elements.projectName.value.trim();
    if (!name) return;

    onAddProject({
      id: Date.now(),
      name
    });

    event.target.reset();
  }

  return (
    <div>
      <h2>Voeg projecten toe📑</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="projectName"
          placeholder="Project Naam"
        />
        <button type="submit">Toevoegen</button>
      </form>
    </div>
  );
}
