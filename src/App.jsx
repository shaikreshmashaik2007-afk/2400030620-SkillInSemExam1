function App() {
  const student = {
    name: "Reshma Shaik",
    id: "2400030620",
    course: "B.Tech - CSE",
    section: "CSE",
  };

  return (
    <div id="app">
      <div id="card">
        <div id="info"><strong>Name:</strong> {student.name}</div>
        <div id="info"><strong>ID:</strong> {student.id}</div>
        <div id="info"><strong>Course:</strong> {student.course}</div>
        <div id="info"><strong>Section:</strong> {student.section}</div>
      </div>
    </div>
  );
}

export default App;
