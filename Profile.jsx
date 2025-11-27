import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import cover from "../../assets/25-free-stunning-abstract-facebook-cover-photos-to-elevate-your-profile.png";
  

export default function ProfilePage() {
  const navigate = useNavigate();
  const fileRef = useRef(null);

  const [user, setUser] = useState(null);
  const [profileImage, setProfileImage] = useState(localStorage.getItem("profileImage") || "");
  const [loginHistory, setLoginHistory] = useState([]);
  const [transactions, setTransactions] = useState([]);

  const [searchLogin, setSearchLogin] = useState("");
  const [searchTxn, setSearchTxn] = useState("");
  const [loginPage, setLoginPage] = useState(1);
  const [txnPage, setTxnPage] = useState(1);
  const [visibleColumn, setVisibleColumn] = useState("all");
  const perPage = 3;

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      navigate("/login");
      return;
    }
    setUser(loggedInUser);

    const logins = JSON.parse(localStorage.getItem("loginHistory")) || [];
    const txns = JSON.parse(localStorage.getItem(`tnxHistory_${loggedInUser.username}`)) || [];
    setLoginHistory(logins);
    setTransactions(txns);
  }, [navigate]);

  const handleUpload = () => fileRef.current.click();
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = reader.result;
     localStorage.setItem("profileImage", file.name); 
      setProfileImage(img);

      const users = JSON.parse(localStorage.getItem("users")) || [];
      const updated = users.map((u) =>
        u.email === user?.email ? { ...u, image: img } : u
      );
      localStorage.setItem("users", JSON.stringify(updated));
    };
    reader.readAsDataURL(file);
  };

  const clearLoginHistory = () => {
    if (window.confirm("Clear all login history?")) {
      localStorage.removeItem("loginHistory");
      setLoginHistory([]);
    }
  };

  const clearTransactionHistory = () => {
    if (window.confirm("Clear all Transaction history?")) {
      localStorage.removeItem("TransactionHistory");
      setTransactions([]);
    }
  };

  const logout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };
  const goToTxn = () => navigate("/transaction");

  const filteredLogins = loginHistory.filter(
    (l) =>
      (l.time || "").toLowerCase().includes(searchLogin) ||
      (l.browser || "").toLowerCase().includes(searchLogin)
  );
  const paginatedLogins = filteredLogins.slice((loginPage - 1) * perPage, loginPage * perPage);

  const filteredTxns = transactions.filter(
    (t) =>
      (t.date || "").toLowerCase().includes(searchTxn) ||
      t.amount?.toString().includes(searchTxn) ||
      (t.status || "").toLowerCase().includes(searchTxn)
  );
  const paginatedTxns = filteredTxns.slice((txnPage - 1) * perPage, txnPage * perPage);

  const totalLoginPages = Math.ceil(filteredLogins.length / perPage);
  const totalTxnPages = Math.ceil(filteredTxns.length / perPage);

  return (
    <div className="flex flex-col items-center p-4 text-gray-600">
    
      <div className="w-full h-56 mb-4">
        <img src={cover} alt="cover" className="w-full h-full object-cover rounded-xl shadow-sm" />
      </div>

      <div className="w-full max-w-5xl bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex flex-col items-center">
          {profileImage ? (
            <img
              src={profileImage}
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover border border-gray-200 shadow-sm -mt-20"
            />
          ) : (
            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 -mt-20">
              No Photo
            </div>
          )}

          <button
            onClick={handleUpload}
            className="mt-4 bg-gray-400 text-white px-4 py-1 rounded-lg hover:bg-gray-500"
          >
            Upload Photo
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />

          {user && (
            <div className="mt-6 text-center text-gray-700">
              <p><strong>Name:</strong> {user.firstname} {user.lastname}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Balance:</strong> Rs. {user.balance}</p>
            </div>
          )}
        </div>
      </div>

      <div className="w-full max-w-5xl bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-700">Login History</h3>
          <button
            onClick={clearLoginHistory}
            className="bg-red-400 text-white px-3 py-1 rounded hover:bg-red-500"
          >
            Clear
          </button>
        </div>

        <input
          type="text"
          placeholder="Search by date or browser..."
          value={searchLogin}
          onChange={(e) => setSearchLogin(e.target.value.toLowerCase())}
          className="w-full p-2 border border-gray-200 rounded mb-4 text-sm focus:ring focus:ring-gray-200"
        />

        {paginatedLogins.length ? (
          <>
            <table className="w-full border border-gray-200 text-sm">
              <thead className="bg-gray-100 text-gray-600">
                <tr>
                  <th className="p-2 border-gray-200">Photo</th>
                  <th className="p-2 text-left border-gray-200">Time</th>
                  <th className="p-2 border-gray-200">Browser</th>
                </tr>
              </thead>
              <tbody>
                {paginatedLogins.map((l, i) => (
                  <tr key={i} className="text-gray-600">
                    <td className="p-4 border-gray-200 text-center">
                      {l.photo ? (
                        <img
                          src={l.photo}
                          alt="capture"
                          className="w-full h-14 rounded-full mx-auto"
                        />
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="p-2 border-gray-200">{l.time}</td>
                    <td className="p-2 border-gray-200">{l.browser}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-center mt-4 gap-2">
              <button
                disabled={loginPage === 1}
                onClick={() => setLoginPage(loginPage - 1)}
                className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
              >
                Prev
              </button>
             
              <button
                disabled={loginPage === totalLoginPages}
                onClick={() => setLoginPage(loginPage + 1)}
                className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </>
        ) : (
          <p className="text-sm text-gray-400">No login history available</p>
        )}
      </div>

      <div className="w-full max-w-5xl bg-white rounded-xl shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-700">Transaction History</h3>
          <button
            onClick={clearTransactionHistory}
            className="bg-red-400 text-white px-3 py-1 rounded hover:bg-red-500"
          >
            Clear
          </button>
        </div>

        <input
          type="text"
          placeholder="Search by date, amount, or status..."
          value={searchTxn}
          onChange={(e) => setSearchTxn(e.target.value.toLowerCase())}
          className="w-full p-2 border border-gray-200 rounded mb-4 text-sm focus:ring focus:ring-gray-200"
        />
<div className="flex gap-4 mb-4 text-sm">
  <label className="flex items-center gap-1">
    <input
      type="checkbox"
      checked={visibleColumn === "date"}
      onChange={() => setVisibleColumn(visibleColumn === "date" ? "all" : "date")}
    />
    Date
  </label>

  <label className="flex items-center gap-1">
    <input
      type="checkbox"
      checked={visibleColumn === "amount"}
      onChange={() => setVisibleColumn(visibleColumn === "amount" ? "all" : "amount")}
    />
    Amount
  </label>

  <label className="flex items-center gap-1">
    <input
      type="checkbox"
      checked={visibleColumn === "status"}
      onChange={() => setVisibleColumn(visibleColumn === "status" ? "all" : "status")}
    />
    Status
  </label>
</div>



        {paginatedTxns.length ? (
          <>
            <table className="w-full border border-gray-200 text-sm">
          <thead className="bg-gray-100 text-gray-600">
  <tr>
    {(visibleColumn === "all" || visibleColumn === "date") && (
      <th className="p-2 text-left border-gray-200 ">Date</th>
    )}
    {(visibleColumn === "all" || visibleColumn === "amount") && (
      <th className="p-2 text-left border-gray-200 ">Amount</th>
    )}
    {(visibleColumn === "all" || visibleColumn === "status") && (
      <th className="p-2 text-left border-gray-200 ">Status</th>
    )}
  </tr>
</thead>

<tbody>
  {paginatedTxns.map((t, i) => (
    <tr key={i}>
      {(visibleColumn === "all" || visibleColumn === "date") && (
        <td className="p-2 border-gray-200">{t.date}</td>
      )}
      {(visibleColumn === "all" || visibleColumn === "amount") && (
        <td className="p-2 border-gray-200">Rs. {t.amount}</td>
      )}
      {(visibleColumn === "all" || visibleColumn === "status") && (
        <td className="p-2 border-gray-200">{t.status}</td>
      )}
    </tr>
  ))}
</tbody>

 </table>

 <div className="flex justify-center mt-4 gap-2">
<button
 disabled={txnPage === 1}
  onClick={() => setTxnPage(txnPage - 1)}
  className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50" >Prev </button>        
       <button
   disabled={txnPage === totalTxnPages}
   onClick={() => setTxnPage(txnPage + 1)}
className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"  >  Next </button>
       </div>
    </>
     ) : (      <p className="text-sm text-gray-400">No transactions yet</p>
        )}
      </div>
    <div className="flex gap-4 mb-10">
        <button onClick={logout} className="bg-red-400 text-white px-4 py-2 rounded hover:bg-red-500">
    Logout
        </button>
        <button onClick={goToTxn} className="bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-500">
          Go to Transaction  </button>
      </div>
    </div>
  );
}