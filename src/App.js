import './App.css';

function App() {
  return (
    <div>

      {/* Header */}
      <header style={{backgroundColor:"#282c34", color:"white", padding:"20px"}}>
        <h1>My First React Website</h1>
        <p>Welcome to my React Webpage</p>
      </header>

      {/* Main Content */}
      <main style={{padding:"20px"}}>
        <h2>About Me</h2>
        <p>
          This is my first webpage built using React.
          React allows us to create reusable UI components.
        </p>

        <h2>My Skills</h2>
        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React</li>
        </ul>
      </main>

      {/* Footer */}
      <footer style={{backgroundColor:"#eee", padding:"10px", textAlign:"center"}}>
        <p>© 2026 My React App</p>
      </footer>

    </div>
  );
}

export default App;