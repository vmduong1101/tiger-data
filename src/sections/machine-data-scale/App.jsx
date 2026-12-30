const metrics = [
  { value: '3 TRILLION', label: 'METRICS PER DAY' },
  { value: '1 QUADRILLION', label: 'DATA POINTS STORED' },
  { value: '3 PETABYTES', label: 'DATA VOLUME' },
];

export default function App() {
  return (
    <main>
      <section className="machine-scale" aria-label="Machine-data scale">
        <img className="mobile-background" src="https://assets.21st.dev/42nd/studio/44ebf2c03a6d12c3d91ca1ce82d8e3e553c9c760fb62b482eb0c9bd5e8c777fe/machine-scale.png" alt="" aria-hidden="true" width="750" height="1134" />
        <div className="scale-container">
          <div className="scale-scene">
            <video className="scale-video" autoPlay muted playsInline loop preload="metadata" poster="https://assets.21st.dev/42nd/studio/44ebf2c03a6d12c3d91ca1ce82d8e3e553c9c760fb62b482eb0c9bd5e8c777fe/machine-scale.png" aria-hidden="true" tabIndex={-1}>
              <source src="https://assets.21st.dev/42nd/studio/44ebf2c03a6d12c3d91ca1ce82d8e3e553c9c760fb62b482eb0c9bd5e8c777fe/machine-scale.mp4" type="video/mp4" />
            </video>
            <div className="metrics-panel">
              <p className="metrics-title">{'Real life scale of a single\nTimescaleDB Instance'}</p>
              {metrics.map(({ value, label }) => (
                <div className="metric" key={value}>
                  <p className="metric-value">{value}</p>
                  <p>{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
