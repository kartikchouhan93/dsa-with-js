import { useEffect, useState } from "react";

type Problem = {
  name: string;
  file: string;
};

type ProblemsManifest = Record<string, Problem[]>;

function App() {
  const [problems, setProblems] = useState<ProblemsManifest>({});

  useEffect(() => {
    fetch("/problems.json")
      .then((res) => res.json())
      .then((data) => setProblems(data));
  }, []);

  return (
    <div style={{ padding: "1rem" }}>
      <h1>DSA in JS (TS)</h1>
      {Object.entries(problems).map(([topic, list]) => (
        <div key={topic} style={{ marginBottom: "1rem" }}>
          <h2>{topic}</h2>
          <ul>
            {list.map((problem) => (
              <li key={problem.file}>
                <a
                  href={`/viewer?file=${encodeURIComponent(problem.file)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {problem.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default App;
