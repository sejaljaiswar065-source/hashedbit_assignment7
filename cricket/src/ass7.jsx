import { useEffect, useState } from "react";

function PointsTable() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://my-json-server.typicode.com/FreSauce/json-ipl/data")
      .then((res) => res.json())
      .then((data) => {
        // sort by Points DESC, then NRR DESC
        const sortedData = data.sort((a, b) => {
          if (b.Points === a.Points) {
            return b.NRR - a.NRR;
          }
          return b.Points - a.Points;
        });
        setTeams(sortedData);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container my-5">
      <div className="card shadow-lg rounded-4 overflow-hidden">
        {/* Header */}
        <div className="py-3 text-center text-white" style={{ background: "linear-gradient(90deg, #f12711, #f5af19)" }}>
          <h2 className="mb-0">🏏 IPL 2022 Points Table</h2>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-warning" role="status"></div>
            <p className="mt-3 fw-semibold text-secondary">Loading data...</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table align-middle text-center mb-0">
              <thead>
                <tr style={{ background: "#343a40", color: "#fff" }}>
                  <th>No</th>
                  <th>Team</th>
                  <th>Matches</th>
                  <th>Won</th>
                  <th>Lost</th>
                  <th>Points</th>
                  <th>NRR</th>
                </tr>
              </thead>

              <tbody>
                {teams.map((team) => (
                  <tr
                    key={team.No}
                    style={{
                      transition: "0.3s",
                      cursor: "pointer",
                    }}
                    className="table-row-hover"
                  >
                    <td>{team.No}</td>
                    <td className="fw-semibold">{team.Team}</td>
                    <td>{team.Matches}</td>
                    <td className="text-success fw-bold">{team.Won}</td>
                    <td className="text-danger fw-bold">{team.Lost}</td>
                    <td className="fw-bold text-primary">{team.Points}</td>
                    <td className={`fw-semibold ${team.NRR >= 0 ? "text-success" : "text-danger"}`}>
                      {team.NRR}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default PointsTable;
