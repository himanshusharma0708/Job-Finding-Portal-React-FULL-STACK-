import React, { useState } from 'react';
import { Search, Trash2, PlusCircle, Briefcase, MapPin, Building2, Calendar, Clock, Star } from 'lucide-react';

const App = () => {
  // 1. STATIC DATA (Always present on load)
  const staticJobs = [
    { id: 's1', title: "Software Engineer Intern", company: "Google", location: "Bangalore", type: "Internship", salary: "₹50k/month", date: "2h ago", featured: true },
    { id: 's2', title: "Full Stack Developer", company: "Meta", location: "Remote", type: "Full-time", salary: "₹25L - ₹35L PA", date: "5h ago", featured: true },
    { id: 's3', title: "Data Analyst Intern", company: "Microsoft", location: "Hyderabad", type: "Internship", salary: "₹45k/month", date: "1d ago", featured: false },
    { id: 's4', title: "Frontend Developer", company: "Amazon", location: "Pune", type: "Full-time", salary: "₹18L - ₹22L PA", date: "2d ago", featured: false },
    { id: 's5', title: "UI/UX Designer", company: "Adobe", location: "Noida", type: "Full-time", salary: "₹15L - ₹20L PA", date: "3d ago", featured: false },
    { id: 's6', title: "Marketing Intern", company: "Zomato", location: "Gurgaon", type: "Internship", salary: "₹20k/month", date: "Just now", featured: false }
  ];

  // 2. STATE (For user-added jobs)
  const [userJobs, setUserJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({ title: '', company: '', location: '', type: 'Full-time' });

  // Combine Static + User Jobs for searching
  const allJobs = [...userJobs, ...staticJobs];

  const handleAddJob = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.company) return;
    const newJob = { 
      ...formData, 
      id: Date.now(), 
      date: "Just now", 
      salary: formData.type === "Internship" ? "Stipend Negotiable" : "Competitive Pay",
      featured: false 
    };
    setUserJobs([newJob, ...userJobs]);
    setFormData({ title: '', company: '', location: '', type: 'Full-time' });
  };

  const deleteJob = (id) => {
    // Only delete from user-added jobs
    setUserJobs(userJobs.filter(job => job.id !== id));
  };

  const filteredJobs = allJobs.filter(job =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ backgroundColor: 'var(--bg)', minHeight: '100vh' }}>
      {/* Navbar */}
      <nav style={{ borderBottom: '1px solid var(--border)', padding: '15px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', fontWeight: 'bold', fontSize: '24px' }}>
          <Briefcase size={28} /> DevHire
        </div>
        <div style={{ display: 'flex', gap: '25px', fontSize: '14px', fontWeight: '600' }}>
          <span>Jobs</span> <span>Internships</span> <span>Companies</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ padding: '50px 20px', textAlign: 'center', background: 'linear-gradient(180deg, var(--accent-bg) 0%, var(--bg) 100%)' }}>
        <h1 style={{ marginBottom: '10px', fontSize: '42px' }}>Find your dream role</h1>
        <p style={{ marginBottom: '30px', color: 'var(--text)' }}>Discover the best opportunities in tech</p>
        
        <div style={{ maxWidth: '750px', margin: '0 auto', display: 'flex', background: 'var(--bg)', padding: '8px', borderRadius: '50px', boxShadow: 'var(--shadow)', border: '1px solid var(--border)' }}>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '0 15px' }}>
            <Search size={20} color="var(--accent)" />
            <input 
              style={{ border: 'none', width: '100%', padding: '12px', background: 'transparent' }} 
              placeholder="Search by role, company or skills..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="primary-btn" style={{ borderRadius: '40px', padding: '0 35px' }}>Search</button>
        </div>
      </section>

      {/* Main Content */}
      <main style={{ maxWidth: '1100px', margin: '40px auto', display: 'grid', gridTemplateColumns: '320px 1fr', gap: '30px', padding: '0 20px' }}>
        
        {/* Sidebar Form */}
        <aside>
          <div style={{ background: 'var(--bg)', padding: '25px', borderRadius: '16px', border: '1px solid var(--border)', position: 'sticky', top: '20px' }}>
            <h2 style={{ fontSize: '18px', marginBottom: '20px', borderBottom: '1px solid var(--border)', paddingBottom: '10px' }}>Quick Post</h2>
            <form onSubmit={handleAddJob} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <input placeholder="Job Title" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
              <input placeholder="Company" value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})} />
              <input placeholder="Location" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} />
              <select 
                value={formData.type} 
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)' }}
              >
                <option value="Full-time">Full-time</option>
                <option value="Internship">Internship</option>
              </select>
              <button type="submit" className="primary-btn" style={{ width: '100%' }}>Create Listing</button>
            </form>
          </div>
        </aside>

        {/* Job Listings */}
        <section>
          <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0 }}>Showing {filteredJobs.length} results</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {filteredJobs.map(job => (
              <div key={job.id} className="job-card" style={{ borderLeft: job.featured ? '4px solid var(--accent)' : '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className={`badge ${job.type === 'Internship' ? 'intern' : 'full'}`}>{job.type}</span>
                      {job.featured && <span style={{ display: 'flex', alignItems: 'center', fontSize: '11px', color: 'orange', fontWeight: 'bold' }}><Star size={12} fill="orange" /> Featured</span>}
                    </div>
                    <h2 style={{ fontSize: '20px', margin: '10px 0 5px 0', color: 'var(--text-h)' }}>{job.title}</h2>
                    <div style={{ display: 'flex', gap: '15px', color: 'var(--text)', fontSize: '14px' }}>
                      <span className="info-item"><Building2 size={14} /> {job.company}</span>
                      <span className="info-item"><MapPin size={14} /> {job.location}</span>
                      <span className="info-item"><Clock size={14} /> {job.salary}</span>
                    </div>
                  </div>
                  {/* Delete button only shows for user jobs, not the static ones */}
                  {typeof job.id === 'number' && (
                    <button onClick={() => deleteJob(job.id)} style={{ background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer' }}>
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
                <div style={{ borderTop: '1px solid var(--border)', marginTop: '15px', paddingTop: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', color: 'var(--text)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={12} /> {job.date}
                  </span>
                  <button className="apply-btn">Apply Now</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;