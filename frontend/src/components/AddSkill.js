import { useState } from "react";
import axios from "axios";
import { getToken } from "../utils/auth";
import "../styles/addSkill.css";

export default function AddSkill({ onAdd }) {
  const [name, setName] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [progress, setProgress] = useState(0);

  const submit = async (e) => {
    e.preventDefault();

    const res = await axios.post(
      "http://localhost:5000/api/skills",
      { name, level, progress },
      { headers: { Authorization: getToken() } }
    );

    onAdd(res.data);
    setName("");
    setProgress(0);
  };

  return (
    <div className="add-skill-card">
      <h3>Add Skill</h3>

      <form onSubmit={submit}>
        <input
          placeholder="Skill name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>

        <input
          type="number"
          placeholder="Progress %"
          value={progress}
          min="0"
          max="100"
          onChange={(e) => setProgress(e.target.value)}
        />

        <button>Add Skill</button>
      </form>
    </div>
  );
}
