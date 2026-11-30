import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "../styles/StaffDashboard.css";

function StaffDashboard() {
  const [redemptions, setRedemptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeFilter, setActiveFilter] = useState("active");
  const [searchTerm, setSearchTerm] = useState("");
  const [redemptionToCollect, setRedemptionToCollect] = useState(null);
  // Product code generation
  const [productName, setProductName] = useState("");
  const [points, setPoints] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [generatedCodes, setGeneratedCodes] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [codeMessage, setCodeMessage] = useState("");
  const [codeError, setCodeError] = useState("");
  const [copiedCode, setCopiedCode] = useState("");

  const fetchRedemptions = async () => {
    try {
      const response = await api.get("/admin/redemptions");
      setRedemptions(response.data.redemptions || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to load reward redemptions."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateCodes = async (e) => {
  e.preventDefault();

  setCodeMessage("");
  setCodeError("");
  setGeneratedCodes([]);

  if (!productName.trim() || !points || !quantity) {
    setCodeError("Please fill in all fields.");
    return;
  }

  try {
    setGenerating(true);

    const response = await api.post("/admin/product-codes/generate", {
      productName: productName.trim(),
      points: Number(points),
      quantity: Number(quantity),
    });

    setGeneratedCodes(response.data.productCodes || []);
    setCodeMessage(response.data.message);

    setProductName("");
    setPoints("");
    setQuantity(1);
  } catch (error) {
    setCodeError(
      error.response?.data?.message ||
        "Unable to generate product codes."
    );
  } finally {
    setGenerating(false);
  }
};

  const handleCollect = async (redemptionId) => {
  try {
    await api.patch(`/admin/redemptions/${redemptionId}/collect`);

    await fetchRedemptions();
  } catch (error) {
    alert(
      error.response?.data?.message ||
        "Unable to mark reward as collected."
    );
  }
};

const confirmCollection = async () => {
  if (!redemptionToCollect) return;

  await handleCollect(redemptionToCollect._id);
  setRedemptionToCollect(null);
};

  useEffect(() => {
    fetchRedemptions();
  }, []);

  const activeRedemptions = redemptions.filter(
  (redemption) => redemption.status === "active"
);

const collectedRedemptions = redemptions.filter(
  (redemption) => redemption.status === "used"
);

const displayedRedemptions =
  activeFilter === "active"
    ? activeRedemptions
    : collectedRedemptions;

    const filteredRedemptions = displayedRedemptions.filter(
  (redemption) => {
    const search = searchTerm.toLowerCase().trim();

    const customerName =
      redemption.customer?.fullName?.toLowerCase() || "";

    const redemptionCode =
      redemption.redemptionCode?.toLowerCase() || "";

    const rewardName =
      redemption.rewardName?.toLowerCase() || "";

    return (
      customerName.includes(search) ||
      redemptionCode.includes(search) ||
      rewardName.includes(search)
    );
  }
);

  return (
    <div className="staff-dashboard">
      <div className="staff-dashboard-container">
        <header className="staff-header">
          <div>
            <p className="staff-eyebrow">STAFF PORTAL</p>
            <h1>Reward Collection</h1>
            <p>
              Verify active redemptions and mark physical rewards as collected.
            </p>
          </div>

          <button
  type="button"
  className="staff-home-link"
  onClick={() => {
    localStorage.removeItem("staffToken");
    localStorage.removeItem("staffData");
    window.location.href = "/login/staff";
  }}
>
  Logout →
</button>
        </header>

        <section className="staff-stats">
          <div className="staff-stat-card">
            <span>Active Redemptions</span>
            <strong>{activeRedemptions.length}</strong>
          </div>

          <div className="staff-stat-card">
            <span>Total Redemptions</span>
            <strong>{redemptions.length}</strong>
          </div>
        </section>

        
<section className="staff-code-generation-section">
  <div className="staff-code-section-heading">
    <div>
      <h2>Generate Product Codes</h2>
      <p>Create unique reward codes for product packaging.</p>
    </div>

    <span className="staff-code-heading-icon">✦</span>
  </div>

  <form onSubmit={handleGenerateCodes}>
    <div className="staff-code-form-grid">
      <div className="staff-code-field">
        <label>Product Name</label>
        <input
          type="text"
          placeholder="e.g. Premium Biscuit Box"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          required
        />
      </div>

      <div className="staff-code-field">
        <label>Points per Code</label>
        <input
          type="number"
          placeholder="e.g. 50"
          min="1"
          step="1"
          value={points}
          onChange={(e) => setPoints(e.target.value)}
          required
        />
      </div>

      <div className="staff-code-field">
        <label>Quantity</label>
        <input
          type="number"
          placeholder="e.g. 100"
          min="1"
          max="500"
          step="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />
      </div>
    </div>

    <div className="staff-code-form-footer">
      <span>Maximum 500 codes per batch</span>

      <button
        type="submit"
        className="staff-generate-button"
        disabled={generating}
      >
        {generating ? "Generating..." : "✦ Generate Codes"}
      </button>
    </div>
  </form>

  {codeMessage && (
    <p className="staff-code-success">{codeMessage}</p>
  )}

  {codeError && (
    <p className="staff-code-error">{codeError}</p>
  )}

  {generatedCodes.length > 0 && (
    <div className="staff-generated-codes">
      <h3>Generated Product Codes</h3>

      <div className="staff-generated-codes-list">
        {generatedCodes.map((item) => (
          
<div
  key={item._id}
  className="staff-generated-code-item"
>
  <div className="staff-generated-code-top">
    <strong>{item.code}</strong>
    <button
  type="button"
  className="staff-copy-code-button"
  onClick={async () => {
    try {
      await navigator.clipboard.writeText(item.code);
      setCopiedCode(item.code);

setTimeout(() => {
  setCopiedCode("");
}, 2000);
    } catch (error) {
      console.error("Failed to copy code:", error);
    }
  }}
>
  {copiedCode === item.code ? "Copied!" : "Copy"}
</button>
  </div>

  <span>
    {item.productName} · {item.points} points
  </span>
</div>

        ))}
      </div>
    </div>
  )}
</section>


        <section className="staff-redemptions-section">
          <div className="staff-section-heading">
            <div>
              <h2>Pending Reward Collections</h2>
              <p>
                Customers with active redemption codes waiting for collection.
              </p>
            </div>

            <button
              type="button"
              className="staff-refresh-button"
              onClick={fetchRedemptions}
            >
              Refresh
            </button>
          </div>

          <div className="staff-search-container">
  <span>⌕</span>

  <input
    type="text"
    placeholder="Search customer, redemption code or reward..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
</div>

            <div className="staff-filter-tabs">
  <button
    type="button"
    className={activeFilter === "active" ? "active" : ""}
    onClick={() => setActiveFilter("active")}
  >
    Pending ({activeRedemptions.length})
  </button>

  <button
    type="button"
    className={activeFilter === "used" ? "active" : ""}
    onClick={() => setActiveFilter("used")}
  >
    Collected ({collectedRedemptions.length})
  </button>
</div>

          {loading ? (
            <div className="staff-empty-state">
              <h3>Loading redemptions...</h3>
            </div>
          ) : error ? (
            <div className="staff-empty-state">
              <h3>Unable to load redemptions</h3>
              <p>{error}</p>
            </div>
          ) : filteredRedemptions.length === 0 ? (
            <div className="staff-empty-state">
              <h3>
  {searchTerm.trim()
    ? "No matching results found"
    : activeFilter === "active"
    ? "No pending collections"
    : "No collected rewards yet"}
</h3>
              <p>
                There are currently no active reward redemptions waiting for
                collection.
              </p>
            </div>
          ) : (
            <div className="staff-redemption-list">
              {filteredRedemptions.map((redemption) => (
                <div
                  className="staff-redemption-card"
                  key={redemption._id}
                >
                  <div className="staff-redemption-info">
                    <h3>{redemption.rewardName}</h3>

                    <p>
                      Customer:{" "}
                      {redemption.customer?.fullName || "Unknown customer"}
                    </p>

                    <p>
                      Redemption Code:{" "}
                      <strong>{redemption.redemptionCode}</strong>
                    </p>

                    <p>
                      Points Used: {redemption.pointsSpent}
                    </p>
                    {redemption.status === "used" && (
  <div className="staff-collection-details">
    <p>
      Collected On:{" "}
      <strong>
        {redemption.collectedAt
          ? new Date(redemption.collectedAt).toLocaleString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })
          : "Date unavailable"}
      </strong>
    </p>

    <p>
      Collected By:{" "}
      <strong>
        {redemption.collectedBy?.fullName ||
          redemption.collectedBy?.username ||
          "Unknown staff"}
      </strong>
    </p>

    <p>
      Collector Role:{" "}
      <strong>
        {redemption.collectedBy?.role || "Unknown"}
      </strong>
    </p>
  </div>
)}
                  </div>

                 {redemption.status === "active" ? (
  <button
    type="button"
    className="staff-collect-button"
    onClick={() => setRedemptionToCollect(redemption)}
  >
    Mark Collected
  </button>
) : (
  <span className="staff-collected-badge">
    ✓ Collected
  </span>
)}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
      {redemptionToCollect && (
  <div className="staff-modal-overlay">
    <div className="staff-confirm-modal">
      <h2>Confirm Reward Collection</h2>

      <p>
        Are you sure you want to mark this reward as collected?
      </p>

      <div className="staff-modal-reward">
        <strong>{redemptionToCollect.rewardName}</strong>
        <span>{redemptionToCollect.redemptionCode}</span>
      </div>

      <div className="staff-modal-actions">
        <button
          type="button"
          onClick={() => setRedemptionToCollect(null)}
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={confirmCollection}
        >
          Confirm Collection
        </button>
      </div>
    </div>
  </div>
      )}
    </div>
  );
}

export default StaffDashboard;