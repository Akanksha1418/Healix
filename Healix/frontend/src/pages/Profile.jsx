import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function Profile() {
  const { user } = useContext(AuthContext);

  const progressData = [
    { week: "Week 1", progress: 30 },
    { week: "Week 2", progress: 40 },
    { week: "Week 3", progress: 50 },
    { week: "Week 4", progress: 65 },
    { week: "Week 5", progress: 75 },
  ];

  if (!user) return <div className="text-center mt-20 text-lg">Loading profile...</div>;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <div className="bg-white w-full max-w-2xl shadow-xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">👤 My Profile</h2>

        <div className="flex flex-col items-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/1946/1946429.png"
            alt="profile"
            className="w-24 h-24 rounded-full mb-4 border-2 border-green-400"
          />
          <h3 className="text-2xl font-semibold">{user.name}</h3>
          <p className="text-gray-600">{user.email}</p>
          <p className="text-gray-500 mt-2 italic">Role: {user.role || "Patient"}</p>
        </div>

        {/* Progress Tracker */}
        <div className="mt-10 bg-green-50 p-5 rounded-xl">
          <h3 className="text-xl font-semibold text-green-700 mb-3 text-center">
            📈 Recovery Progress
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="progress" stroke="#10B981" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-center text-green-600 mt-2 font-medium">
            Great job, keep improving each week! 💪
          </p>
        </div>
      </div>
    </div>
  );
}
