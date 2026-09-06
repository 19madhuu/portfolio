import React from 'react';

function Education() {
  const education = [
    {
      degree: "Master of Computer Application (MCA)",
      college: "Sardar Vallabhbhai Patel Institute of Technology",
      year: "Pursuing",
      marks: "Current CGPA: 8.71"
    },
    {
      degree: "Bachelor of Computer Application (BCA)",
      college: "ITM (SLS) Vadodara University",
      year: "2020 - 2023",
      marks: "CGPA: 7.08"
    }
  ];

  return (
    <section id="education">
      <h2>Education</h2>

      {education.map((item) => (
        <div className="edu-card" key={item.degree}>
          <h3>{item.degree}</h3>
          
          <div className="edu-body">
            <div className="college-row">
              <strong>{item.college}</strong>
              <span className="year-badge">{item.year}</span>
            </div>
            
            <p>{item.marks}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Education;