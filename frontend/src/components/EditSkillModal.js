import { useState } from "react";
import axios from "axios";
import { getToken } from "../utils/auth";
import "../styles/modal.css";

export default function EditSkillModal({ skill, onClose, onUpdated }) {
  const [name, setName] = useState(skill.name);
  const [level, setLevel] = useState(skill.level);
  const [progress, setProgress] = useState(skill.progress);

  const updateSkill = async () => {
    await axios.put(
      `http://localhost:5000/api/skills/${skill._id}`,
      { name, level, progress },
      {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      }
    );

    onUpdated();
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Edit Skill</h3>

        <input value={name} onChange={(e) => setName(e.target.value)} />

        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>

        <input
          type="number"
          min="0"
          max="100"
          value={progress}
          onChange={(e) => setProgress(Number(e.target.value))}
        />

        <div className="modal-actions">
          <button onClick={updateSkill}>Save</button>
          <button className="danger" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
