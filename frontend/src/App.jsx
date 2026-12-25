
import { useEffect, useState } from "react";
import api, { logout } from "./services/api";
import Insights from "./Insights.jsx";
import Profile from "./Profile.jsx";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  Plus,
  Search,
  Bell,
  MapPin,
  CalendarDays,
  Pencil,
  Trash2
} from "lucide-react";
import "./App.css";

const API = "/applications";

const companies = [
  "Adobe",
  "Atlassian",
  "Accenture",
  "AMD",
  "Apple",
  "Amazon",
  "Bosch",
  "Capgemini",
  "Cisco",
  "Cognizant",
  "Dell",
  "Deloitte",
  "DXC Technology",
  "Ericsson",
  "Flipkart",
  "Freshworks",
  "HCLTech",
  "Honeywell",
  "HP",
  "IBM",
  "Infosys",
  "Intel",
  "JPMorgan Chase",
  "KPMG",
  "LTIMindtree",
  "Microsoft",
  "Mindtree",
  "Oracle",
  "PayPal",
  "Persistent Systems",
  "Publicis Sapient",
  "Qualcomm",
  "Red Hat",
  "SAP",
  "Samsung",
  "Salesforce",
  "Schneider Electric",
  "ServiceNow",
  "Siemens",
  "TCS",
  "Tech Mahindra",
  "Tesla",
  "Uber",
  "VMware",
  "Wipro",
  "Zoho",
  "Google",
  "Frigga Cloud"
];

const jobRoles = [
  "Software Developer Intern",
  "Software Engineer",
  "Java Developer",
  "Python Developer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "AI/ML Engineer",
  "Data Analyst",
  "Trainee System Engineer",
  "Other"
];

const initialForm = {
  companyName: "",
  jobRole: "",
  customRole: "",
  location: "",
  jobType: "Internship",
  status: "Applied",
  notes: ""
};

const pages = { insights: "Career Insights", profile: "My Profile" };

function App() {
  const [view, setView] = useState("dashboard");
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({ ...initialForm });

  // Fetch applications
  const fetchApplications = async () => {
    try {
      const response = await api.get(API);
      setApplications(response.data);
      setError("");
    } catch {
      setError("Unable to load applications. Check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    fetchApplications();
  }, []);

  // Reset form
  const resetForm = () => {
    setForm({ ...initialForm });
    setEditingId(null);
    setShowForm(false);
    setError("");
  };

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

 
const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  const companyName = form.companyName.trim();

  const jobRole =
    form.jobRole === "Other"
      ? form.customRole.trim()
      : form.jobRole.trim();

  if (!companyName || !jobRole) {
    setError("Please enter a company name and job role.");
    return;
  }

  // Prevent duplicate applications
  const duplicate = applications.some((app) => {
    return (
      app.companyName.trim().toLowerCase() === companyName.toLowerCase() &&
      app.jobRole.trim().toLowerCase() === jobRole.toLowerCase() &&
      app._id !== editingId
    );
  });

  if (duplicate) {
    setError("This company and job role combination already exists!");
    return;
  }

  const applicationData = {
    companyName,
    jobRole,
    location: form.location.trim(),
    jobType: form.jobType,
    status: form.status,
    notes: form.notes.trim()
  };

  try {
    if (editingId) {
      await api.put(`${API}/${editingId}`, applicationData);
    } else {
      await api.post(API, applicationData);
    }

    resetForm();
    await fetchApplications();

  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Unable to save application."
    );
  }
};


  // Edit application
  const handleEdit = (application) => {
    const roleExists = jobRoles.includes(application.jobRole);

    setForm({
      companyName: application.companyName,

      jobRole: roleExists
        ? application.jobRole
        : "Other",

      customRole: roleExists
        ? ""
        : application.jobRole,

      location: application.location || "",
      jobType: application.jobType,
      status: application.status,
      notes: application.notes || ""
    });

    setEditingId(application._id);
    setError("");
    setShowForm(true);
  };

  // Delete application
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) {
      return;
    }

    try {
      setError("");
      await api.delete(`${API}/${id}`);
      await fetchApplications();
    } catch {
      setError("Unable to delete application.");
    }
  };

  // Search and status filtering
  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      `${app.companyName} ${app.jobRole} ${app.location || ""}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      app.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Dashboard statistics
  const count = (status) =>
    applications.filter((app) => app.status === status).length;

  return (
    <div className="app-layout">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">
          Job<span>Track</span>
        </h2>

        <p className="menu-label">MENU</p>

        {Object.entries({ dashboard: "Dashboard", ...pages }).map(([key, label]) => (
          <div key={key} className={`nav-item ${view === key ? "active" : ""}`} onClick={() => setView(key)}>
            {key === "dashboard" ? <LayoutDashboard size={19} /> : <BriefcaseBusiness size={19} />}
            {label}
          </div>
        ))}

        <div className="nav-item" onClick={logout}>Log out</div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">JP</div>

          <div>
            <strong>Job Seeker</strong>
            <p>Personal Workspace</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Topbar */}
        <header className="topbar">
          <div>
            <h2>{pages[view] || "Dashboard"}</h2>
            <p>Track and manage your job applications.</p>
          </div>

          <div className="top-actions">
            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} />
            </button>

            <div className="profile-avatar small">JP</div>
          </div>
        </header>

        {view === "profile" && <Profile />}
        {view === "insights" && <Insights onDashboard={() => setView("dashboard")} />}

        {view === "dashboard" && <>
        {/* Welcome Section */}
        <section className="welcome-section">
          <div>
            <h1>Welcome back! 👋</h1>
            <p>Here's an overview of your job search journey.</p>
          </div>

          <button
            className="primary-button"
            onClick={() => {
              setForm({ ...initialForm });
              setEditingId(null);
              setError("");
              setShowForm(true);
            }}
          >
            <Plus size={18} />
            Add Application
          </button>
        </section>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* Dashboard Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <span>Total Applications</span>
            <h2>{applications.length}</h2>
            <p>All tracked applications</p>
          </div>

          <div className="stat-card">
            <span>Applied</span>
            <h2>{count("Applied")}</h2>
            <p>Applications submitted</p>
          </div>

          <div className="stat-card">
            <span>Interviews</span>
            <h2>{count("Interview")}</h2>
            <p>Interview opportunities</p>
          </div>

          <div className="stat-card">
            <span>Selected</span>
            <h2>{count("Selected")}</h2>
            <p>Successful applications</p>
          </div>

          <div className="stat-card">
            <span>Rejected</span>
            <h2>{count("Rejected")}</h2>
            <p>Applications not successful</p>
          </div>

        </section>

        {/* Applications Section */}
        <section className="applications-section">

          <div className="section-heading">
            <div>
              <h2>My Applications</h2>
              <p>Keep track of your latest opportunities.</p>
            </div>

            {/* Search and Filter */}
            <div className="filter-controls">

              <div className="search-box">
                <Search size={17} />

                <input
                  type="text"
                  placeholder="Search applications..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                className="status-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>

            </div>
          </div>

          {/* Applications Table */}
          {loading ? (
            <p className="empty-state">
              Loading applications...
            </p>
          ) : filteredApplications.length === 0 ? (
            <p className="empty-state">
              No applications found. Try changing your search or filter.
            </p>
          ) : (

            <div className="table-wrapper">
              <table>

                <thead>
                  <tr>
                    <th>COMPANY & ROLE</th>
                    <th>LOCATION</th>
                    <th>JOB TYPE</th>
                    <th>APPLIED DATE</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredApplications.map((app) => (

                    <tr key={app._id}>
                      <td>
                        <strong>{app.companyName}</strong>
                        <p>{app.jobRole}</p>
                      </td>

                      <td>
                        <MapPin size={14} className="inline-icon" />
                        {app.location || "Not specified"}
                      </td>

                      <td>{app.jobType}</td>

                      <td>
                        <CalendarDays size={14} className="inline-icon" />
                        {app.appliedDate
                          ? new Date(app.appliedDate).toLocaleDateString()
                          : "Not available"}
                      </td>

                      <td>
                        <span className={`status ${app.status.toLowerCase()}`}>
                          {app.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="action-button"
                          aria-label="Edit application"
                          onClick={() => handleEdit(app)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          className="action-button delete"
                          aria-label="Delete application"
                          onClick={() => handleDelete(app._id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>

                  ))}
                </tbody>

              </table>
            </div>
          )}

        </section>

        </>}

        {/* Add/Edit Application Modal */}
        {showForm && (

          <div className="modal-overlay">
            <div className="modal">

              <h2>
                {editingId ? "Edit Application" : "Add Application"}
              </h2>

              <form onSubmit={handleSubmit}>

                {/* Company suggestions with custom entry */}
                <label>Company Name *</label>

                <input
                  type="text"
                  name="companyName"
                  value={form.companyName}
                  onChange={handleChange}
                  list="company-suggestions"
                  placeholder="Type or choose a company"
                  required
                />
                <datalist id="company-suggestions">
                  {companies.map((company) => (
                    <option key={company} value={company} />
                  ))}
                </datalist>

                {/* Job Role Dropdown */}
                <label>Job Role *</label>

                <select
                  name="jobRole"
                  value={form.jobRole}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Job Role</option>

                  {jobRoles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>

                {form.jobRole === "Other" && (
                  <>
                    <label>Enter Job Role *</label>

                    <input
                      type="text"
                      name="customRole"
                      value={form.customRole}
                      onChange={handleChange}
                      placeholder="Enter job role"
                      required
                    />
                  </>
                )}
                

                <label>Location</label>

                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. Bangalore"
                />

                <label>Job Type</label>

                <select
                  name="jobType"
                  value={form.jobType}
                  onChange={handleChange}
                >
                  <option>Internship</option>
                  <option>Full-time</option>
                  <option>Part-time</option>
                </select>

                <label>Status</label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option>Applied</option>
                  <option>Interview</option>
                  <option>Selected</option>
                  <option>Rejected</option>
                </select>

                <label>Notes</label>

                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Add additional notes..."
                />

                <div className="modal-actions">

                  <button
                    type="button"
                    className="cancel-button"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="primary-button"
                  >
                    {editingId ? "Save Changes" : "Add Application"}
                  </button>

                </div>

              </form>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default App;
