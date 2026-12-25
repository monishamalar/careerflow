import { useEffect, useState } from "react";
import api from "./services/api";

const educationOptions = ["Engineering", "Arts", "Science", "Commerce", "Management", "Other"];

const degreeOptions = {
  Engineering: ["Diploma", "B.E", "B.Tech", "B.Sc (Engineering)", "M.E", "M.Tech",
    "M.Sc (Engineering)", "MPhil", "Ph.D", "Postgraduate Diploma", "Other"],
  Arts: ["B.A", "B.A (Honours)", "BFA", "BSW", "B.Lit", "M.A", "MFA", "MSW",
    "M.Lit", "MPhil", "Ph.D", "Postgraduate Diploma", "Other"],
  Science: ["B.Sc", "B.Sc (Honours)", "BS", "M.Sc", "MS", "MPhil", "Ph.D",
    "Postgraduate Diploma", "Other"],
  Commerce: ["B.Com", "B.Com (Honours)", "BBA", "M.Com", "MBA", "MPhil", "Ph.D",
    "Postgraduate Diploma", "Other"],
  Management: ["BBA", "BBM", "BMS", "MBA", "PGDM", "Executive MBA", "MPhil",
    "Ph.D", "Postgraduate Diploma", "Other"],
  Other: ["Certificate", "B.Voc", "BCA", "MCA", "LLB", "LLM", "MBBS", "BDS",
    "B.Arch", "M.Arch", "B.Ed", "M.Ed", "MPhil", "Ph.D", "Other"]
};

const branchOptions = {
  Engineering: ["Aeronautical Engineering", "Agricultural Engineering", "Artificial Intelligence",
    "Automobile Engineering", "Biomedical Engineering", "Biotechnology",
    "Chemical Engineering", "Civil Engineering", "Computer Science", "Data Science",
    "Electrical Engineering", "Electronics and Communication", "Environmental Engineering",
    "Food Technology", "Industrial Engineering", "Information Technology",
    "Instrumentation Engineering", "Marine Engineering", "Materials Engineering",
    "Mechanical Engineering", "Mechatronics", "Mining Engineering", "Nuclear Engineering",
    "Petroleum Engineering", "Production Engineering", "Robotics", "Textile Engineering",
    "Other"],
  Arts: ["English", "Hindi", "Tamil", "Other Languages", "History", "Economics",
    "Political Science", "Sociology", "Psychology", "Philosophy", "Geography",
    "Anthropology", "Archaeology", "Journalism", "Media Studies", "Public Administration",
    "Fine Arts", "Performing Arts", "Education", "Other"],
  Science: ["Physics", "Chemistry", "Mathematics", "Statistics", "Biology", "Botany",
    "Zoology", "Microbiology", "Biotechnology", "Geology", "Environmental Science",
    "Computer Science", "Electronics", "Food Science", "Forensic Science", "Other"],
  Commerce: ["Accounting", "Finance", "Taxation", "Auditing", "Banking", "Insurance",
    "Economics", "Marketing", "Human Resources", "International Business",
    "Business Analytics", "Entrepreneurship", "E-Commerce", "Other"],
  Management: ["General Management", "Marketing", "Finance", "Human Resources",
    "Operations", "Supply Chain", "Business Analytics", "International Business",
    "Entrepreneurship", "Information Technology", "Healthcare Management",
    "Retail Management", "Logistics", "Project Management", "Other"],
  Other: ["Other"]
};

const collegeOptions = [
  "Anna University", "IIT Madras", "IIT Bombay", "IIT Delhi", "IIT Kanpur",
  "IIT Kharagpur", "IIT Hyderabad", "IIT Roorkee", "IIT Guwahati",
  "NIT Trichy", "NIT Warangal", "NIT Surathkal", "NIT Calicut",
  "VIT Vellore", "VIT Chennai", "SRM Institute of Science and Technology",
  "PSG College of Technology", "College of Engineering Guindy",
  "Amrita Vishwa Vidyapeetham", "Manipal Institute of Technology",
  "BMS College of Engineering", "RV College of Engineering",
  "PES University", "Sathyabama Institute of Science and Technology",
  "Karunya Institute of Technology and Sciences",
  "St. Joseph's College of Engineering", "Thiagarajar College of Engineering",
  "Coimbatore Institute of Technology", "Vel Tech University",
  "Chennai Institute of Technology", "SSN College of Engineering",
  "Kongu Engineering College", "Government College of Technology",
  "Loyola College", "Madras Christian College", "Presidency College",
  "University of Madras", "University of Mumbai", "University of Delhi",
  "Savitribai Phule Pune University", "Osmania University",
  "JNTUH College of Engineering", "Christ University",
  "Symbiosis International University", "BITS Pilani", "Other"
];

const roleOptions = [
  "Software Developer", "Software Engineer", "Frontend Developer", "Backend Developer",
  "Full Stack Developer", "Data Analyst", "AI/ML Engineer", "Java Developer",
  "Python Developer", "QA Engineer"
];

const locationOptions = ["Bangalore", "Chennai", "Hyderabad", "Pune", "Mumbai", "Delhi", "Remote"];
const skillOptions = [
  "JavaScript", "TypeScript", "React", "Angular", "Vue.js", "HTML", "CSS",
  "SASS", "Tailwind CSS", "Node.js", "Express.js", "NestJS", "Python",
  "Django", "Flask", "FastAPI", "Java", "Spring Boot", "C", "C++", "C#",
  ".NET", "PHP", "Laravel", "Ruby", "Ruby on Rails", "Go", "Rust",
  "SQL", "MySQL", "PostgreSQL", "MongoDB", "Redis", "Git", "GitHub",
  "Docker", "Kubernetes", "AWS", "Azure", "Google Cloud", "Linux",
  "REST APIs", "GraphQL", "Machine Learning", "Deep Learning",
  "Data Analysis", "Power BI", "Tableau", "Excel", "Figma"
];
const quickSkills = [
  "JavaScript", "TypeScript", "React", "Node.js", "Python", "Java", "SQL",
  "MongoDB", "Git", "Docker", "AWS", "HTML", "CSS", "C++", "Spring Boot",
  "Machine Learning", "Excel", "Figma"
];
const graduationYears = Array.from({ length: 36 }, (_, index) => String(2000 + index));

const fields = {
  name: "Full name",
  email: "Account email",
  education: "Education",
  customEducation: "Other education",
  degree: "Degree",
  customDegree: "Other degree",
  branch: "Branch / Specialization",
  customBranch: "Other branch / specialization",
  college: "College",
  customCollege: "Other college",
  graduationYear: "Graduation year",
  skills: "Technical skills (comma separated)",
  preferredRoles: "Preferred roles (comma separated)",
  preferredLocations: "Preferred locations (comma separated)",
  preferredJobType: "Preferred job type"
};

const lists = ["skills", "preferredRoles", "preferredLocations"];

export default function Profile() {
  const [form, setForm] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api.get("/auth/me")
      .then(({ data }) => setForm(Object.fromEntries(
        Object.keys(fields).map((key) => [key, String(data[key] ?? "")])
      )))
      .catch(() => setMsg("Unable to load profile."));
  }, []);

  if (!form) return <p>{msg || "Loading..."}</p>;

  const done = Math.round(
    (100 * Object.values(form).filter((value) => value.trim()).length) / Object.keys(fields).length
  );

  const change = (key, value) => {
    setForm((current) => {
      const next = { ...current, [key]: value };
      if (key === "education") {
        next.degree = "";
        next.branch = "";
        next.customEducation = "";
        next.customDegree = "";
        next.customBranch = "";
      }
      if (key === "degree") next.customDegree = "";
      if (key === "branch") next.customBranch = "";
      if (key === "college") next.customCollege = "";
      return next;
    });
  };

  const save = async (event) => {
    event.preventDefault();
    const body = { ...form, graduationYear: form.graduationYear || null };
    lists.forEach((key) => {
      body[key] = form[key].split(",").map((value) => value.trim()).filter(Boolean);
    });

    try {
      await api.put("/auth/me", body);
      setMsg("Profile saved.");
    } catch {
      setMsg("Unable to save profile.");
    }
  };

  const addSkill = (skill) => {
    const skills = form.skills.split(",").map((value) => value.trim()).filter(Boolean);
    if (!skills.some((value) => value.toLowerCase() === skill.toLowerCase())) {
      change("skills", [...skills, skill].join(", "));
    }
  };

  const renderField = (key) => {
    const common = {
      value: form[key],
      onChange: (event) => change(key, event.target.value)
    };

    if (key === "email") {
      return <input {...common} readOnly />;
    }

    if (key === "education") {
      return (
        <select {...common} required>
          <option value="">Select education</option>
          {educationOptions.map((option) => <option key={option}>{option}</option>)}
        </select>
      );
    }

    if (key === "customEducation") {
      return form.education === "Other"
        ? <input {...common} placeholder="Enter your education" required />
        : null;
    }

    if (key === "degree") {
      return (
        <input {...common} list="degree-options" placeholder="Select or type a degree" />
      );
    }

    if (key === "customDegree") {
      return form.degree === "Other"
        ? <input {...common} placeholder="Enter your degree" required />
        : null;
    }

    if (key === "branch") {
      return (
        <input {...common} list="branch-options" placeholder="Select or type a branch" />
      );
    }

    if (key === "customBranch") {
      return form.branch === "Other"
        ? <input {...common} placeholder="Enter your branch / specialization" required />
        : null;
    }

    if (key === "college") {
      return <input {...common} list="college-options" placeholder="Select or type a college" />;
    }

    if (key === "customCollege") {
      return form.college === "Other"
        ? <input {...common} placeholder="Enter your college" required />
        : null;
    }

    if (key === "graduationYear") {
      return <input {...common} type="number" min="1950" max="2035" list="graduation-years" placeholder="e.g. 2026" />;
    }

    if (key === "preferredRoles") {
      return <input {...common} list="role-options" placeholder="e.g. Frontend Developer" />;
    }

    if (key === "preferredLocations") {
      return <input {...common} list="location-options" placeholder="e.g. Chennai" />;
    }

    if (key === "skills") {
      return (
        <>
          <input {...common} list="skill-options" placeholder="e.g. React, JavaScript, SQL" />
          <small className="field-helper">
            Add multiple skills separated by commas. You can also click suggestions below.
          </small>
          <div className="skill-suggestions">
            {quickSkills.map((skill) => (
              <button type="button" key={skill} onClick={() => addSkill(skill)}>
                {skill}
              </button>
            ))}
          </div>
        </>
      );
    }

    if (key === "preferredJobType") {
      return (
        <select {...common}>
          <option value="">Select job type</option>
          <option>Full-time</option>
          <option>Internship</option>
          <option>Part-time</option>
        </select>
      );
    }

    return <input {...common} />;
  };

  return (
    <section className="applications-section modal profile-page">
      <h2>Profile {done}% complete</h2>
      <progress value={done} max="100" />
      <form onSubmit={save}>
        {Object.entries(fields).map(([key, label]) => {
          const field = renderField(key);
          return field && (
            <div key={key}>
              <label>{label}</label>
              {field}
            </div>
          );
        })}

        <datalist id="degree-options">
          {(degreeOptions[form.education] || []).map((option) => <option key={option} value={option} />)}
        </datalist>
        <datalist id="branch-options">
          {(branchOptions[form.education] || []).map((option) => <option key={option} value={option} />)}
        </datalist>
        <datalist id="college-options">
          {collegeOptions.map((option) => <option key={option} value={option} />)}
        </datalist>
        <datalist id="graduation-years">
          {graduationYears.map((option) => <option key={option} value={option} />)}
        </datalist>
        <datalist id="role-options">
          {roleOptions.map((option) => <option key={option} value={option} />)}
        </datalist>
        <datalist id="location-options">
          {locationOptions.map((option) => <option key={option} value={option} />)}
        </datalist>
        <datalist id="skill-options">
          {skillOptions.map((option) => <option key={option} value={option} />)}
        </datalist>

        <button className="primary-button">Save profile</button>
      </form>
      <p>{msg}</p>
    </section>
  );
}
