function App() {
  const creators = [
    { id: 1, name: "MrBeast", description: "Crazy challenge videos" },
    { id: 2, name: "Pokimane", description: "Gaming streamer" },
    { id: 3, name: "Mark Rober", description: "Science experiments" },
    { id: 4, name: "Ali Abdaal", description: "Productivity content" },
    { id: 5, name: "Fireship", description: "Coding tutorials" }
  ];

  return (
    <div>
      <h1>Creatorverse</h1>

      {creators.map((creator) => (
        <div key={creator.id}>
          <h3>{creator.name}</h3>
          <p>{creator.description}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
