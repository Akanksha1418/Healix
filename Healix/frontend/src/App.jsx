import React from "react";
import { Link, Navigate } from "react-router-dom";

export default function App() {
  const token = localStorage.getItem("token");
  if (token) return <Navigate to="/dashboard" replace />;
  return (
    <div style={{minHeight:"100vh",display:"grid",placeItems:"center"}}>
      <div style={{background:"#fff",padding:24,borderRadius:12,boxShadow:"0 6px 24px rgba(0,0,0,0.08)"}}>
        <h1 style={{marginTop:0}}>Healix</h1>
        <p style={{marginBottom:16,color:"#475569"}}>Your Digital Recovery Companion</p>
        <div style={{display:"flex",gap:12}}>
          <Link to="/login" style={{background:"#16a34a",color:"#fff",padding:"8px 14px",borderRadius:8,textDecoration:"none"}}>Login</Link>
          <Link to="/signup" style={{background:"#e2e8f0",color:"#111827",padding:"8px 14px",borderRadius:8,textDecoration:"none"}}>Sign up</Link>
        </div>
      </div>
    </div>
  );
}
