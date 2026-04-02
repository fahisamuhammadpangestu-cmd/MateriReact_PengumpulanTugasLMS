const Team = () => {
  
  const members = [
    { name: "Lionel", role: "Frontend Developer" },
    { name: "Clara", role: "UI/UX Designer" },
    { name: "Reinhard", role: "Backend Developer" },
  ];

  return (
    <section id="team" className="py-5">
      <div className="container">
        <h2 className="text-center fw-bold mb-5">Meet Our Team</h2>
        <div className="row g-4">
          {members.map((member, index) => (
            <div className="col-md-4" key={index}>
              <div className="card h-100 shadow-sm border-0 text-center p-3">
                <div className="card-body">
                  <h5 className="card-title fw-bold">{member.name}</h5>
                  <p className="card-text text-muted">{member.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;