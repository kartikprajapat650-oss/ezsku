import { useEffect, useState } from "react";
import "./App.css";

const TOKEN_KEY = "ezsku_user_token";

const formatCurrency = (value) => {
  const amount = Number(value || 0);
  return amount.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  });
};

const formatDate = (value) => {
  if (!value) return "N/A";
  return new Date(value).toLocaleString("en-IN");
};

const renderList = (items, mapper, emptyText) => {
  if (!Array.isArray(items) || items.length === 0) {
    return <div className="empty">{emptyText}</div>;
  }
  return items.map((item, index) => (
    <div className="list-item" key={index}>
      {mapper(item)}
    </div>
  ));
};

const initialPanelData = {
  profile: {},
  stats: {},
  recentOrders: [],
  recentPayments: [],
  latestProducts: [],
  latestCategories: [],
  accessRights: [],
};

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [status, setStatus] = useState({ message: "", type: "" });
  const [panelData, setPanelData] = useState(initialPanelData);
  const [loaded, setLoaded] = useState(false);
  const [loadingAction, setLoadingAction] = useState("");

  const showStatus = (message, type = "success") => {
    setStatus({ message, type });
  };

  const clearStatus = () => {
    setStatus({ message: "", type: "" });
  };

  const loginUser = async () => {
    clearStatus();
    if (!email.trim() || !password.trim()) {
      showStatus("Email aur password required hain.", "error");
      return;
    }

    setLoadingAction("login");
    try {
      const response = await fetch("/api/auth/loginpassword", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password: password.trim() }),
      });
      const result = await response.json();

      if (!response.ok || !result.token) {
        throw new Error(result.message || "Login failed");
      }

      setToken(result.token);
      localStorage.setItem(TOKEN_KEY, result.token);
      showStatus("Login successful. User panel load ho raha hai.", "success");
      await loadPanel(result.token);
    } catch (error) {
      setLoaded(false);
      showStatus(error.message || "Login mein issue aaya.", "error");
    } finally {
      setLoadingAction("");
    }
  };

  const loadPanel = async (overrideToken) => {
    clearStatus();
    const currentToken = (overrideToken || token || localStorage.getItem(TOKEN_KEY) || "").trim();

    if (!currentToken) {
      showStatus("Pehle token dalo ya login karo.", "error");
      return;
    }

    setToken(currentToken);
    setLoadingAction("load");

    try {
      const response = await fetch("/api/User/panel", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + currentToken,
        },
      });
      const result = await response.json();

      if (!response.ok || !result.status) {
        throw new Error(result.message || "Panel load nahi ho paya");
      }

      localStorage.setItem(TOKEN_KEY, currentToken);
      setPanelData(result.data || initialPanelData);
      setLoaded(true);
      showStatus("User panel successfully load ho gaya.", "success");
    } catch (error) {
      setLoaded(false);
      showStatus(error.message || "Panel load error.", "error");
    } finally {
      setLoadingAction("");
    }
  };

  const saveToken = () => {
    if (!token.trim()) {
      showStatus("Save karne ke liye token required hai.", "error");
      return;
    }
    localStorage.setItem(TOKEN_KEY, token.trim());
    showStatus("Token save ho gaya.", "success");
  };

  const logoutUser = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken("");
    setPassword("");
    setLoaded(false);
    setPanelData(initialPanelData);
    showStatus("Logout successful.", "success");
  };

  useEffect(() => {
    const saved = localStorage.getItem(TOKEN_KEY);
    if (saved) {
      setToken(saved);
      loadPanel(saved);
    }
  }, []);

  const profile = panelData.profile || {};
  const stats = panelData.stats || {};

  return (
    <div className="shell">
      <section className="hero">
        <div>
          <h1>Ezsku User Panel</h1>
          <p>
            Login karo, apni profile dekho, recent orders aur payments track karo,
            aur latest products aur categories ek hi jagah se browse karo.
          </p>
        </div>
        <div className="hero-badge">Live Customer View</div>
      </section>

      <div className={`status-bar ${status.type} ${status.message ? "show" : ""}`}>
        {status.message}
      </div>

      <div className="panel-grid">
        <aside className="card">
          <div className="card-inner">
            <h2 className="form-title">User Access</h2>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
            </div>
            <div className="field">
              <label htmlFor="token">Token</label>
              <textarea
                id="token"
                rows="5"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Login karne ke baad token yahan save ho jayega"
              ></textarea>
            </div>
            <div className="btn-row">
              <button
                className="btn-primary"
                type="button"
                disabled={loadingAction === "login"}
                onClick={loginUser}
              >
                {loadingAction === "login" ? "Please wait..." : "Login"}
              </button>
              <button
                className="btn-secondary"
                type="button"
                disabled={loadingAction === "load"}
                onClick={() => loadPanel()}
              >
                {loadingAction === "load" ? "Loading..." : "Load Panel"}
              </button>
            </div>
            <div className="btn-row">
              <button className="btn-secondary" type="button" onClick={saveToken}>
                Save Token
              </button>
              <button className="btn-secondary" type="button" onClick={logoutUser}>
                Logout
              </button>
            </div>
            <p className="muted-note">
              Page same project APIs use karti hai: pehle login, phir panel auto-load ho
              jayega. Token local storage mein save hota hai.
            </p>
          </div>
        </aside>

        <main className="content">
          <section className={`card ${loaded ? "" : "hidden"}`}>
            <div className="card-inner welcome">
              <div className="avatar">
                {profile.profile_image ? (
                  <img src={profile.profile_image} alt="User" />
                ) : (
                  (profile.name || "U").charAt(0).toUpperCase()
                )}
              </div>
              <div>
                <h2>{profile.name || "Ezsku User"}</h2>
                <p>
                  {profile.email || "No email"} |{" "}
                  {profile.mobile ? `Mobile: ${profile.mobile}` : "Mobile not added"} |{" "}
                  {profile.country ? `Country: ${profile.country}` : "Country not added"}
                </p>
              </div>
            </div>
          </section>

          <section className={`card ${loaded ? "" : "hidden"}`}>
            <div className="card-inner">
              <h2 className="section-title">Quick Stats</h2>
              <div className="stats">
                <div className="stat">
                  <span className="label">Products</span>
                  <span className="value">{stats.totalProducts || 0}</span>
                </div>
                <div className="stat">
                  <span className="label">Categories</span>
                  <span className="value">{stats.totalCategories || 0}</span>
                </div>
                <div className="stat">
                  <span className="label">Orders</span>
                  <span className="value">{stats.totalOrders || 0}</span>
                </div>
                <div className="stat">
                  <span className="label">Payments</span>
                  <span className="value">{stats.successfulPayments || 0}</span>
                </div>
                <div className="stat">
                  <span className="label">Total Spent</span>
                  <span className="value">{formatCurrency(stats.totalSpent)}</span>
                </div>
              </div>
            </div>
          </section>

          <section className={`card ${loaded ? "" : "hidden"}`}>
            <div className="card-inner">
              <h2 className="section-title">Accessible Actions</h2>
              <div className="list">
                {renderList(panelData.accessRights, (item) => <strong>{item}</strong>, "Access information load nahi ho paayi.")}
              </div>
            </div>
          </section>

          <section className="two-col">
            <section className={`card ${loaded ? "" : "hidden"}`}>
              <div className="card-inner">
                <h2 className="section-title">Recent Orders</h2>
                <div className="list">
                  {renderList(
                    panelData.recentOrders,
                    (item) => (
                      <>
                        <strong>{item.product || "Product"}</strong>
                        <small>
                          Price: {formatCurrency(item.price)} | Qty: {item.quantity || 0}
                        </small>
                        <small>
                          Status: {item.status || "Pending"} | Date: {formatDate(item.createdAt)}
                        </small>
                      </>
                    ),
                    "Abhi tak koi recent order available nahi hai."
                  )}
                </div>
              </div>
            </section>

            <section className={`card ${loaded ? "" : "hidden"}`}>
              <div className="card-inner">
                <h2 className="section-title">Recent Payments</h2>
                <div className="list">
                  {renderList(
                    panelData.recentPayments,
                    (item) => (
                      <>
                        <strong>{item.paymentType || "Payment"}</strong>
                        <small>
                          Amount: {formatCurrency(item.amount)} {item.currency || ""}
                        </small>
                        <small>
                          Status: {item.status || "pending"} | Date: {formatDate(item.createdAt)}
                        </small>
                      </>
                    ),
                    "Abhi tak koi recent payment available nahi hai."
                  )}
                </div>
              </div>
            </section>
          </section>

          <section className="two-col">
            <section className={`card ${loaded ? "" : "hidden"}`}>
              <div className="card-inner">
                <h2 className="section-title">Latest Products</h2>
                <div className="list">
                  {renderList(
                    panelData.latestProducts,
                    (item) => (
                      <>
                        <strong>{item.name || "Product"}</strong>
                        <small>Price: {formatCurrency(item.price)}</small>
                        <small>{item.descripation || "No description available"}</small>
                      </>
                    ),
                    "Products list abhi empty hai."
                  )}
                </div>
              </div>
            </section>

            <section className={`card ${loaded ? "" : "hidden"}`}>
              <div className="card-inner">
                <h2 className="section-title">Latest Categories</h2>
                <div className="list">
                  {renderList(
                    panelData.latestCategories,
                    (item) => (
                      <>
                        <strong>{item.name || "Category"}</strong>
                        <small>Status: {item.status || "active"}</small>
                        <small>{item.descripation || "No description available"}</small>
                      </>
                    ),
                    "Categories list abhi empty hai."
                  )}
                </div>
              </div>
            </section>
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;