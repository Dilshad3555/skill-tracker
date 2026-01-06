import { useState } from "react";
import axios from "axios";
import { getToken } from "../utils/auth";
import EditSkillModal from "./EditSkillModal";
import "../styles/skillCard.css";

export default function SkillCard({ skill, onDelete, refresh }) {
  const [showEdit, setShowEdit] = useState(false);

  const deleteSkill = async () => {
    await axios.delete(
      `http://localhost:5000/api/skills/${skill._id}`,
      {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      }
    );
    refresh();
  };

  return (
    <>
      <div className="skill-card">
        <h4>{skill.name}</h4>
        <p>{skill.level}</p>

        <div className="progress-bar">
  <div
    className="progress-fill"
    style={{ width: `${skill.progress}%` }}
  />
</div>

<p className="progress-text">{skill.progress}% complete</p>


        <span>{skill.progress}%</span>

        <div className="skill-actions">
          <button onClick={() => setShowEdit(true)}>✏️ Edit</button>
          <button className="danger" onClick={deleteSkill}>
            🗑 Delete
          </button>
        </div>
      </div>

      {showEdit && (
        <EditSkillModal
          skill={skill}
          onClose={() => setShowEdit(false)}
          onUpdated={refresh}
        />
      )}
    </>
  );
}
