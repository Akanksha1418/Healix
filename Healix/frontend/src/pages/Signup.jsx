import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const { signup } = useContext(AuthContext);
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try { await signup(name, email, password); nav("/dashboard"); }
    catch (err) { alert(err?.response?.data?.message || "Signup failed"); }
  };

  return (
    <div style={{minHeight:"100vh",display:"grid",placeItems:"center"}}>
      <form onSubmit={submit} style={{background:"#fff",padding:24,borderRadius:12,boxShadow:"0 6px 24px rgba(0,0,0,0.08)",width:360}}>
        <h2 style={{marginTop:0}}>Create account</h2>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} style={{width:"100%",padding:"10px 12px",marginBottom:10,border:"1px solid #e5e7eb",borderRadius:8}}/>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={{width:"100%",padding:"10px 12px",marginBottom:10,border:"1px solid #e5e7eb",borderRadius:8}}/>
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:"100%",padding:"10px 12px",marginBottom:14,border:"1px solid #e5e7eb",borderRadius:8}}/>
        <button style={{width:"100%",background:"#16a34a",color:"#fff",padding:"10px 12px",borderRadius:8,border:0}}>Sign up</button>
        <p style={{marginTop:12,fontSize:14}}>Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}
