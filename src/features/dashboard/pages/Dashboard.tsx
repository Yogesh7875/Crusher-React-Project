import Sidebar from "../pages/Sidebar";
import "../pages/dashboard.css";

const Dashboard = () => {
  return (
    <div className="layout">
      <Sidebar />

      <main className="content">
        <h2>
          Current Site: <span>Satara Backside</span>
        </h2>

        <div className="cards">
          <div className="card">
            <h3>Crusher Details</h3>
            <p>Crusher Details</p>
          </div>

          <div className="card">
            <h3>RMC Details</h3>
            <p>RMC Details</p>
          </div>
        </div>

        <section className="entries">
          <h3>Recent Entries</h3>

          <div className="entry-card">
            <h4>Dust Boulder</h4>
            <p><b>Quantity:</b> 1500 kg</p>
            <p><b>Truck No:</b> MH 11 BS 1111</p>
            <p><b>Date:</b> 3rd Feb 2025</p>
            <p className="note">
              Note: Material XYZ sent with these details.
            </p>
          </div>
        </section>

        <footer>© 2026 - Construction Management</footer>
      </main>
    </div>
  );
};

export default Dashboard;
