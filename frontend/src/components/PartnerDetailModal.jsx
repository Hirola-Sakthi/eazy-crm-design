import React, { useState } from "react";
import { backendUrl } from "../backendUrl";

const glass = "bg-white/10 backdrop-blur-md border border-white/10";

export function PartnerDetailModal({ partner, onClose, refresh }) {
  const [loading, setLoading] = useState(false);

  async function update(status) {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${backendUrl}/api/v1/cms/partners/${partner._id}/status`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Failed to update status");
      await refresh();
      onClose();
    } catch (err) {
      console.error(err);
      alert("Update failed");
    } finally {
      setLoading(false);
    }
  }

  // Open portfolio file in new tab (if available)
  function openPortfolio() {
    if (!partner.portfolio) {
      alert("No portfolio uploaded.");
      return;
    }
    // portfolio path typically like /uploads/partners/filename
    window.open(partner.portfolio, "_blank");
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className={`w-full max-w-lg p-6 rounded-xl bg-white`}>
        <div className="flex justify-between items-start">
          <h2 className="text-xl font-semibold">Partner Details</h2>
          <button onClick={onClose} className="text-sm opacity-80">
            Close
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 text-sm">
          <div>
            <strong>Name:</strong> {partner.fullName}
          </div>
          <div>
            <strong>Company:</strong> {partner.companyName}
          </div>
          <div>
            <strong>Email:</strong> {partner.email}
          </div>
          <div>
            <strong>Phone:</strong> {partner.phone}
          </div>
          <div>
            <strong>Partner Types:</strong> {(partner.partnerTypes || []).join(", ")}
          </div>
          <div>
            <strong>Products:</strong> {(partner.products || []).join(", ")}
          </div>
          <div>
            <strong>Country:</strong> {partner.country}
          </div>
          <div>
            <strong>Company size:</strong> {partner.companySize}
          </div>
          <div>
            <strong>Existing clients:</strong> {partner.existingClients}
          </div>
          <div>
            <strong>Sales team:</strong> {partner.salesTeam}
          </div>
          <div>
            <strong>Technical team:</strong> {partner.technicalTeam}
          </div>
          <div>
            <strong>Business model:</strong> {(partner.businessModel || []).join(", ")}
          </div>
          <div>
            <strong>LinkedIn:</strong> {partner.linkedin}
          </div>
          <div>
            <strong>Submitted At:</strong> {new Date(partner.submittedAt).toLocaleString()}
          </div>

          {partner.portfolio && (
            <div>
              <strong>Portfolio:</strong>{" "}
              <button onClick={openPortfolio} className="ml-2 px-2 py-1 rounded-md bg-white/5 text-white text-xs">
                Open
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button onClick={() => update("rejected")} className="px-3 py-2 rounded-md bg-rose-600 text-white" disabled={loading}>
            {loading ? "Processing..." : "Reject"}
          </button>

          <button onClick={() => update("approved")} className="px-3 py-2 rounded-md bg-green-600 text-white" disabled={loading}>
            {loading ? "Processing..." : "Approve"}
          </button>

          <button onClick={() => update("reviewed")} className="px-3 py-2 rounded-md bg-indigo-600 text-white" disabled={loading}>
            {loading ? "Processing..." : "Mark as Reviewed"}
          </button>
        </div>
      </div>
    </div>
  );
}
