// import logo from "./logo.svg";
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const persons = [
    { img: "imran.png", name: "Md Imran", title: "Frontend Developer" },
    { img: "profile.jpeg", name: "Sokina", title: "Backend Developer" },
    { img: "profle2.jpeg", name: "Jorina", title: "ux/ui Developer" },
    { img: "profile3.jpeg", name: "Morina", title: "SEO Developer" },
    { img: "profile3.jpeg", name: "Morina", title: "SEO Developer" },
    { img: "profile.jpeg", name: "Ajijol", title: "CPA Developer" },
  ];
  return (
    <div className="App">
      <header className="App-header">
        <Counter />
        <Users />
        {/* {persons.map((person, index) => (
          <Person
            key={index}
            img={person.img}
            name={person.name}
            title={person.title}
          />
        ))} */}
        {persons.map((p, i) => (
          <Person key={i} {...p} />
        ))}
      </header>
    </div>
  );
}
function Users() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>
      <h3>Dynamic Users: {users.length}</h3>
      <ul>
        {users.map((user) => (
          <li>
            Name: {user.name} Email: {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

const Counter = () => {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount((prev) => prev + 1);
  };

  const decrease = () => {
    setCount((prev) => prev - 1);
  };

  return (
    <div>
      <h2>Count:{count}</h2>
      <button onClick={increase}>+</button>
      <button onClick={decrease}>-</button>
    </div>
  );
};

function Person({ img, name, title }) {
  return (
    <div className="person-card">
      <img
        className="person-img"
        src={img || "https://i.pravatar.cc/100"}
        alt="profile"
      />
      <h1 className="person-name">{name}</h1>
      <h3 className="person-title">{title}</h3>
    </div>
  );
}

export default App;
