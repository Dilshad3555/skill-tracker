import { useEffect, useState } from "react";
import axios from "axios";
import DashboardNavbar from "../components/DashboardNavbar";
import SkillCard from "../components/SkillCard";
import { getToken } from "../utils/auth";
import "../styles/dashboard.css";

export default function Dashboard() {
  const [skills, setSkills] = useState([]);
  const [name, setName] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [progress, setProgress] = useState(0);

  // =====================
  // LOAD SKILLS
  // =====================
  const loadSkills = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/skills", {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });
      setSkills(res.data);
    } catch (err) {
      console.error("Load skills error:", err);
    }
  };

  // =====================
  // ADD SKILL
  // =====================
  const addSkill = async () => {
    if (!name.trim()) return;

    try {
      const res = await axios.post(
        "http://localhost:5000/api/skills",
        { name, level, progress },
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        }
      );

      setSkills([...skills, res.data]);
      setName("");
      setLevel("Beginner");
      setProgress(0);
    } catch (err) {
      console.error("Add skill error:", err);
    }
  };

  useEffect(() => {
    loadSkills();
  }, []);

  // =====================
  // DASHBOARD STATS
  // =====================
  const totalSkills = skills.length;

  const averageProgress =
    totalSkills === 0
      ? 0
      : Math.round(
          skills.reduce((sum, s) => sum + (s.progress || 0), 0) / totalSkills
        );

  const advancedCount = skills.filter(
    (s) => s.level === "Advanced"
  ).length;

  return (
    <div className="dashboard">
      <DashboardNavbar />

      {/* =====================
          STATS SECTION
      ===================== */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>{totalSkills}</h3>
          <p>Total Skills</p>
        </div>

        <div className="stat-card">
          <h3>{averageProgress}%</h3>
          <p>Avg Progress</p>
        </div>

        <div className="stat-card">
          <h3>{advancedCount}</h3>
          <p>Advanced</p>
        </div>
      </div>

      {/* =====================
          ADD SKILL
      ===================== */}
      <div className="add-skill">
        <input
          placeholder="Skill name (e.g. Java)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>

        <input
          type="number"
          min="0"
          max="100"
          placeholder="Progress %"
          value={progress}
          onChange={(e) => setProgress(Number(e.target.value))}
        />

        <button onClick={addSkill}>Add Skill</button>
      </div>
       <div className="add-skill-card">
  <h3>Add a Skill</h3>

  <div className="add-skill-form">
    <input
      placeholder="Skill name (e.g. Java)"
      value={name}
      onChange={(e) => setName(e.target.value)}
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
      onChange={(e) => setProgress(e.target.value)}
    />

    <button onClick={addSkill}>Add Skill</button>
  </div>
</div>

      {/* =====================
          SKILLS LIST
      ===================== */}
      <h2>Your Skills</h2>

      {skills.length === 0 ? (
        <p>No skills yet</p>
      ) : (
        <div className="skills-grid">
          {skills.map((skill) => (
            <SkillCard
              key={skill._id}
              skill={skill}
              refresh={loadSkills}
            />
          ))}
        </div>
      )}
    </div>
  );
}
