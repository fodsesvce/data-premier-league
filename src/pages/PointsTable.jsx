
const teams = [
  {
    name: "Sydney Cloud Thunder",
    logo: "/team-logos/team-04-sydney-cloud-thunder.png",
    played: 5,
    won: 5,
    loss: 0,
    tied: 0,
    points: 9,
    nrr: 1.900,
    last3: ["W", "W", "W"],
  },
  {
    name: "Perth Pixel Scorchers",
    logo: "/team-logos/team-09-perth-pixel-scorchers.png",
    played: 5,
    won: 4,
    loss: 1,
    tied: 0,
    points: 8,
    nrr: 1.200,
    last3: ["L", "W", "W"],
  },
  {
    name: "Sydney Silicon Sixers",
    logo: "/team-logos/team-06-sydney-silicon-sixers.png",
    played: 5,
    won: 4,
    loss: 1,
    tied: 0,
    points: 8,
    nrr: 0.900,
    last3: ["L", "W", "W"],
  },
  {
    name: "Melbourne Tech Stars",
    logo: "/team-logos/team-01-melbourne-tech-stars.png",
    played: 5,
    won: 4,
    loss: 1,
    tied: 0,
    points: 7,
    nrr: 1.000,
    last3: ["W", "W", "W"],
  },
  {
    name: "Newcastle Network Blazers",
    logo: "/team-logos/team-10-newcastle-network-blazers.png",
    played: 5,
    won: 2,
    loss: 3,
    tied: 0,
    points: 3,
    nrr: -0.200,
    last3: ["W", "L", "L"],
  },
  {
    name: "Canberra Code Comets",
    logo: "/team-logos/team-02-canberra-code-comets.png",
    played: 5,
    won: 1,
    loss: 3,
    tied: 1,
    points: 3,
    nrr: -0.400,
    last3: ["L", "T", "W"],
  },
  {
    name: "Geelong GenAI Chargers",
    logo: "/team-logos/team-07-geelong-genai-chargers.png",
    played: 5,
    won: 2,
    loss: 3,
    tied: 0,
    points: 3,
    nrr: -0.500,
    last3: ["W", "L", "L"],
  },
  {
    name: "Townsville Tech Titans",
    logo: "/team-logos/team-03-townsville-tech-titans.png",
    played: 5,
    won: 1,
    loss: 3,
    tied: 1,
    points: 2,
    nrr: -0.600,
    last3: ["W", "T", "L"],
  },
  {
    name: "Brisbane Byte Heat",
    logo: "/team-logos/team-08-brisbane-byte-heat.png",
    played: 5,
    won: 1,
    loss: 4,
    tied: 0,
    points: 2,
    nrr: -1.000,
    last3: ["L", "L", "L"],
  },
  {
    name: "Darwin Data Cyclones",
    logo: "/team-logos/team-05-darwin-data-cyclones.png",
    played: 5,
    won: 0,
    loss: 5,
    tied: 0,
    points: 0,
    nrr: -1.800,
    last3: ["L", "L", "L"],
  },
];

export default function PointsTable() {
  return (
    <main className="points-page">
      <div className="points-container">

        {/* Heading */}
        <div className="points-heading">
          <div>
            <span className="points-eyebrow">DPL 2026</span>
            <h1>POINTS TABLE</h1>
            <p>After Round 5 | Data Premier League</p>
          </div>

          <div className="points-season">2026</div>
        </div>

        {/* Points Table */}
        <div className="points-table-wrapper">
          <table className="points-table">
            <thead>
              <tr>
                <th className="position-column">#</th>
                <th className="team-column">Team</th>
                <th>Played</th>
                <th>Won</th>
                <th>Loss</th>
                <th>Tied</th>
                <th className="pts-column">Pts</th>
                <th className="nrr-column">NRR</th>
                <th>Last 3</th>
              </tr>
            </thead>

            <tbody>
              {teams.map((team, index) => (
                <tr key={team.name}>
                  <td className="position-column">
                    {index + 1}
                  </td>

                  <td className="team-column">
                    <div className="points-team">
                      <img
                        src={team.logo}
                        alt={`${team.name} logo`}
                        className="points-team-logo"
                      />
                      <span>{team.name}</span>
                    </div>
                  </td>

                  <td>{team.played}</td>
                  <td>{team.won}</td>
                  <td>{team.loss}</td>
                  <td>{team.tied}</td>

                  <td className="pts-column">
                    <strong>{team.points}</strong>
                  </td>

                  <td className="nrr-column">
                    <strong>
                      {team.nrr > 0 ? "+" : ""}
                      {team.nrr.toFixed(3)}
                    </strong>
                  </td>

                  <td>
                    <div className="last-three">
                      {team.last3.map((result, i) => (
                        <span
                          key={i}
                          className={`result-indicator ${
                            result === "W"
                              ? "result-win"
                              : result === "L"
                              ? "result-loss"
                              : result === "T"
                              ? "result-tie"
                              : "result-pending"
                          }`}
                        >
                          {result}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Points Table Legend */}
        <div className="points-legend">
          <span><b>P</b> Played</span>
          <span><b>W</b> Won</span>
          <span><b>L</b> Loss</span>
          <span><b>T</b> Tied</span>
          <span><b>Pts</b> Points</span>
          <span><b>NRR</b> Net Run Rate</span>
          <span><b>Last 3</b> Recent match results</span>
        </div>

        {/* Result Legend */}
        <div className="points-result-legend">
          <span>
            <i className="legend-dot win-dot"></i> Won
          </span>

          <span>
            <i className="legend-dot loss-dot"></i> Lost
          </span>

          <span>
            <i className="legend-dot tie-dot"></i> Tied
          </span>
        </div>

        {/* Qualification and Round 5 Evaluation Note */}
        <div className="points-qualification">
          <strong>TOP 4 QUALIFY FOR THE SEMI-FINALS</strong>

          <p>
            WIN = 2 PTS&nbsp; | &nbsp;TIE = 1 PT&nbsp; | &nbsp;LOSS = 0 PTS
          </p>

          <p className="round-five-note">
            Round 5: all winning teams awarded 1 point (workflow not followed)
          </p>

          <strong className="points-hashtag">#DPL2026</strong>
        </div>

      </div>
    </main>
  );
}
