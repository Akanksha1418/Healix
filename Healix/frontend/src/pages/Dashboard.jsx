import React, { useContext, useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import { AuthContext } from "../context/AuthContext";
import axiosClient from "../api/axiosClient";
import { Brain, Dumbbell, Salad, Sparkles, Star, X } from "lucide-react";

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  /* --------- MOTIVATION --------- */
  const quotes = useMemo(
    () => [
      "Healing is a journey—one strong step at a time.",
      "Cravings pass; your strength remains.",
      "Small daily wins become lifelong recovery.",
      "Progress, not perfection. Keep going.",
      "You’re not alone. Your future self is cheering for you.",
    ],
    []
  );
  const [quote, setQuote] = useState(quotes[0]);
  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, [quotes]);

  /* --------- MODAL CONTROL --------- */
  // Values: null | 'quiz' | 'diet' | 'exercise'
  const [activeModal, setActiveModal] = useState(null);

  /* --------- QUIZ --------- */
  const [status, setStatus] = useState("Not evaluated");
  const questions = [
    { id: 1, q: "How often do you feel the urge to consume?", options: ["Never","Rarely","Sometimes","Often","Always"] },
    { id: 2, q: "Do you feel anxious without consumption?", options: ["Never","Rarely","Sometimes","Often"] },
    { id: 3, q: "Have you skipped tasks due to consumption?", options: ["Never","Rarely","Sometimes","Often"] },
    { id: 4, q: "Tried quitting but relapsed?", options: ["No","Once","Multiple times","Often"] },
    { id: 5, q: "Is your environment supportive?", options: ["Very","Somewhat","Neutral","Not supportive"] },
  ];
  const [answers, setAnswers] = useState({});

  const submitQuiz = async () => {
    try {
      const req = [1,2,3,4,5];
      if (!req.every(id => answers[id])) {
        alert("Please answer all 5 questions.");
        return;
      }
      const res = await axiosClient.post("/api/quiz", { answers });
      const s = res?.data?.result?.status || "Evaluated";
      setStatus(s);
      alert(`Addiction Status: ${s}`);
      setActiveModal(null);
    } catch (e) {
      console.error("QUIZ ERROR →", e?.response?.status, e?.response?.data, e?.message);
      alert(e?.response?.data?.message || e?.message || "Failed to submit quiz.");
    }
  };

  /* --------- TASKS / PROGRESS --------- */
  const [tasks, setTasks] = useState([
    { id:1, label:"Drink 8–10 glasses of water", done:false },
    { id:2, label:"Meditate for 10 minutes", done:false },
    { id:3, label:"Walk 30 minutes", done:false },
    { id:4, label:"No alcohol/drugs today", done:false },
  ]);
  const completion = Math.round((tasks.filter(t=>t.done).length / tasks.length) * 100);
  const toggleTask = async (id) => {
    const next = tasks.map(t => (t.id===id ? {...t, done:!t.done} : t));
    setTasks(next);
    const nextCompletion = Math.round((next.filter(t=>t.done).length/next.length)*100);
    try { await axiosClient.post("/api/user/update-progress", { value: nextCompletion }); } catch {}
  };

  /* --------- STATIC DATA --------- */
  const diet = [
    "Oatmeal + fruits for breakfast",
    "Brown rice + salad + lentils for lunch",
    "Veg soup + chapati for dinner",
    "Hydrate: 8–10 glasses of water",
  ];
  const exercise = [
    "Meditation 10–15 mins (morning)",
    "Brisk walk 30 mins",
    "Body-weight workout (3x/week)",
    "Sleep 7–8 hours",
  ];
  const rehabs = [
    { id:1, name:"Sunrise Recovery Centre", city:"Pune", rating:4.7 },
    { id:2, name:"GreenHope De-addiction Clinic", city:"Mumbai", rating:4.5 },
    { id:3, name:"Renew Wellness Rehab", city:"Nashik", rating:4.3 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-100 to-emerald-50 relative">
      {/* Ensure no invisible overlay blocks clicks */}
      <div className="relative z-0">
        <Navbar />

        {/* Quote */}
        <div className="mx-auto mt-6 max-w-5xl px-6">
          <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-white p-4 shadow-sm">
            <Sparkles className="h-5 w-5 text-emerald-600" />
            <p className="font-medium text-emerald-700">{quote}</p>
          </div>
        </div>

        {/* Profile */}
        <div className="mx-auto mt-3 flex max-w-5xl justify-end px-6">
          <div className="flex items-center gap-3 rounded-full border border-gray-100 bg-white px-4 py-2 shadow">
            <img
              src="https://cdn-icons-png.flaticon.com/512/1946/1946429.png"
              alt="avatar"
              className="h-8 w-8 rounded-full"
            />
            <div className="text-sm">
              <p className="font-semibold">{user?.name || "User"}</p>
              <p className="text-gray-500">{status}</p>
            </div>
          </div>
        </div>

        {/* Cards (clickable) */}
        <section className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-6 px-6">
          <button
            type="button"
            onClick={() => setActiveModal("quiz")}
            className="text-left cursor-pointer rounded-2xl border border-emerald-200 bg-white p-6 shadow-lg transition hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-emerald-400"
          >
            <div className="flex items-center gap-3">
              <Brain className="h-8 w-8 text-emerald-600" />
              <h3 className="text-2xl font-semibold text-gray-800">Addiction Assessment Quiz</h3>
            </div>
            <p className="mt-2 text-gray-500">Take a 5-question check-in. Latest status: <span className="font-medium text-emerald-700">{status}</span></p>
          </button>

          <button
            type="button"
            onClick={() => setActiveModal("diet")}
            className="text-left cursor-pointer rounded-2xl border border-emerald-200 bg-white p-6 shadow-lg transition hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-emerald-400"
          >
            <div className="flex items-center gap-3">
              <Salad className="h-7 w-7 text-emerald-600" />
              <h3 className="text-xl font-semibold text-gray-800">Diet Plan</h3>
            </div>
            <p className="mt-2 text-gray-500">Click to view your meals.</p>
          </button>

          <button
            type="button"
            onClick={() => setActiveModal("exercise")}
            className="text-left cursor-pointer rounded-2xl border border-emerald-200 bg-white p-6 shadow-lg transition hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-emerald-400"
          >
            <div className="flex items-center gap-3">
              <Dumbbell className="h-7 w-7 text-emerald-600" />
              <h3 className="text-xl font-semibold text-gray-800">Exercise Plan</h3>
            </div>
            <p className="mt-2 text-gray-500">Click to view your routine.</p>
          </button>
        </section>

        {/* Tasks */}
        <section className="mx-auto mt-8 max-w-5xl px-6">
          <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-lg">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-xl font-semibold">Daily Tasks</h3>
              <span className="text-sm text-gray-500">Completion: {completion}%</span>
            </div>
            <div className="mb-4 h-3 w-full overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-3 rounded-full bg-emerald-500 transition-all"
                style={{ width: `${completion}%` }}
              />
            </div>
            <ul className="space-y-2">
              {tasks.map((t) => (
                <li key={t.id} className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    className="h-5 w-5 accent-emerald-600"
                    checked={t.done}
                    onChange={() => toggleTask(t.id)}
                  />
                  <span className={t.done ? "text-gray-400 line-through" : ""}>{t.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Rehab suggestions */}
        <section className="mx-auto mb-24 mt-8 max-w-5xl px-6">
          <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-lg">
            <h3 className="mb-4 text-xl font-semibold">Suggested Rehab Centres Near You</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {rehabs.map((r) => (
                <div key={r.id} className="rounded-xl border border-gray-100 p-4 hover:shadow-md">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{r.name}</p>
                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star className="h-4 w-4 fill-yellow-500" />
                      <span className="text-sm font-medium">{r.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500">{r.city}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* --------- MODAL (z-50) --------- */}
      {activeModal && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40">
          <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute right-3 top-3 rounded-md bg-slate-100 px-2 py-1 text-sm"
            >
              <X className="inline h-4 w-4" /> Close
            </button>

            {activeModal === "quiz" && (
              <div>
                <h3 className="mb-4 text-2xl font-bold text-emerald-700">🧠 Addiction Assessment</h3>
                {questions.map((q) => (
                  <div key={q.id} className="mb-4">
                    <p className="font-medium text-gray-800">{q.q}</p>
                    <div className="mt-2 flex flex-wrap gap-3">
                      {q.options.map((opt) => (
                        <label key={opt} className="cursor-pointer text-sm">
                          <input
                            type="radio"
                            name={`q${q.id}`}
                            value={opt}
                            className="mr-1"
                            onChange={(e) =>
                              setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                            }
                          />
                          {opt}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                <button
                  onClick={submitQuiz}
                  className="mt-2 rounded-lg bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700"
                >
                  Submit Quiz
                </button>
              </div>
            )}

            {activeModal === "diet" && (
              <div>
                <h3 className="mb-4 text-2xl font-bold text-emerald-700">🥗 Diet Plan</h3>
                <ul className="list-disc space-y-2 pl-6">
                  {diet.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
              </div>
            )}

            {activeModal === "exercise" && (
              <div>
                <h3 className="mb-4 text-2xl font-bold text-emerald-700">💪 Exercise Plan</h3>
                <ul className="list-disc space-y-2 pl-6">
                  {exercise.map((x, i) => <li key={i}>{x}</li>)}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
