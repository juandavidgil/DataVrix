
function Dashboard() {
  const stats = [
    ["Visitas", "8.4k", "12.8%"],
    ["Conversiones", "624", "8.2%"],
    ["Crecimiento", "24.6%", "5.4%"],
  ];

  const months = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL"];

  return (
    <div
      className="visual"
      aria-label="Panel ilustrativo de analítica de datos"
    >
      <div className="floating-tag tag-top">
        ✓ Datos más claros
      </div>

      <div className="dashboard">
        <div className="dash-head">
          <div>
            <div className="dash-title">
              Resumen de rendimiento
            </div>

            <div className="dash-caption">
              Tu negocio, en perspectiva
            </div>
          </div>

          <span aria-hidden="true">•••</span>
        </div>

        <div className="stats">
          {stats.map(([label, value, change]) => (
            <div className="stat" key={label}>
              <div className="stat-label">{label}</div>
              <div className="stat-value">{value}</div>
              <div className="stat-change">↗ {change}</div>
            </div>
          ))}
        </div>

        <div className="chart-box">
          <div className="chart-title">
            <strong>Actividad en el tiempo</strong>
            <span>Últimos 7 meses</span>
          </div>

          <svg
            className="chart"
            viewBox="0 0 390 120"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="chart-fill"
                x1="0"
                x2="0"
                y1="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#5575ef"
                  stopOpacity=".2"
                />

                <stop
                  offset="100%"
                  stopColor="#5575ef"
                  stopOpacity="0"
                />
              </linearGradient>
            </defs>

            <path
              className="gridline"
              d="M0 20h390M0 55h390M0 90h390"
            />

            <path
              className="chart-area"
              d="M0 92C23 84 30 88 50 72S79 78 102 62 131 67 153 52 184 60 205 39 237 48 256 34 290 45 309 25 340 31 359 15 378 19 390 8v112H0z"
            />

            <path
              className="chart-line"
              d="M0 92C23 84 30 88 50 72S79 78 102 62 131 67 153 52 184 60 205 39 237 48 256 34 290 45 309 25 340 31 359 15 378 19 390 8"
            />
          </svg>

          <div className="chart-labels">
            {months.map((month) => (
              <span key={month}>{month}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="floating-tag tag-bottom">
        ▥ Analítica que impulsa decisiones
      </div>
    </div>
  );
}

export default Dashboard;
