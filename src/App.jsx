import { useState, useEffect } from "react";
import { Trash2 } from "lucide-react";
import "./App.css";
import binsImage from "./assets/bins.png";
import truckImage from "./assets/truck.png";
import emblemImage from "./assets/emblem.png";

function generateHouses(count) {
const houses = [];

for (let i = 1; i <= count; i++) {
houses.push({
id: i,
wet: Math.floor(Math.random() * 100),
dry: Math.floor(Math.random() * 100),
distance: (Math.random() * 3).toFixed(1)
});
}

return houses;
}

// ✅ FIX: persistent villages
const getInitialVillages = () => {
const saved = localStorage.getItem("villagesData");

if (saved) return JSON.parse(saved);

const data = [
{ name: "Village A", houses: generateHouses(65) },
{ name: "Village B", houses: generateHouses(72) },
{ name: "Village C", houses: generateHouses(58) },
{ name: "Village D", houses: generateHouses(66) },
{ name: "Village E", houses: generateHouses(61) },
{ name: "Village F", houses: generateHouses(70) }
];

localStorage.setItem("villagesData", JSON.stringify(data));
return data;
};

export default function App() {

const [selectedVillage, setSelectedVillage] = useState(null);
const [selectedHouse, setSelectedHouse] = useState(null);
const [showAnalytics, setShowAnalytics] = useState(false);

const [villagesData] = useState(getInitialVillages);

const [collected, setCollected] = useState(() => {
const saved = localStorage.getItem("collectedData");
return saved ? JSON.parse(saved) : {
"Village A": {},
"Village B": {},
"Village C": {},
"Village D": {},
"Village E": {},
"Village F": {}
};
});

const [filter, setFilter] = useState("both");
const [sort, setSort] = useState("distance");

// ✅ LOGIN STATES
const [loggedIn, setLoggedIn] = useState(false);
const [workerId, setWorkerId] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState("");

// ✅ USERS LIST
const users = [
"Manjunatha.N.K",
"Skanda.G.Munikote",
"Dhanush N gowda",
"Shreyas J R"
];

useEffect(() => {
window.scrollTo(0, 0);
}, [selectedVillage, selectedHouse]);

useEffect(() => {
localStorage.setItem("collectedData", JSON.stringify(collected));
}, [collected]);

const getHouses = (houses, villageName) =>
houses.filter(
(h) =>
(h.wet >= 75 || h.dry >= 75) &&
!collected[villageName]?.[h.id]
);


if (!loggedIn) {
return (
 <div className="app-wrapper">
  <div className="mobile-frame">
<div className="login-page">

{/* HEADER */}  
  <div className="login-header">  
    <div className="avatar">👤</div>  
    <h2>WORKER LOGIN</h2>  
  </div>  

  {/* CARD */}  
  <div className="login-card">  

    <input  
      placeholder="WORKER ID 👤"  
      value={workerId}  
      onChange={(e) => setWorkerId(e.target.value)}  
    />  

    <input  
      placeholder="PASSWORD 🔒"  
      type="password"  
      value={password}  
      onChange={(e) => setPassword(e.target.value)}  
    />  

    <button

className="login-btn"
onClick={() => {
if (!workerId || !password) {
setError("Please enter all fields");
return;
}

if (!users.includes(workerId)) {  
  setError("Invalid Worker ID");  
  return;  
}  

if (password !== "1234") {  
  setError("Wrong Password");  
  return;  
}  

setError("");  
setLoggedIn(true);

}}

> 

LOGIN
</button>

{/* ERROR MESSAGE */}  
    {error && (  
      <p style={{ color: "red", marginTop: "10px" }}>  
        {error}  
      </p>  
    )}

<img  
src={binsImage}  
alt="recycling bins"  
className="login-img"  
/>
<img  
  src={emblemImage}  
  alt="national emblem"  
  className="emblem-img"  
/>

</div>
</div>
</div>

</div>
);
}

// ---------------- ANALYTICS ----------------
if (showAnalytics) {
 

const totalNeed = villagesData.reduce((sum, v) => {  
  return sum + getHouses(v.houses, v.name).length;  
}, 0);  

const totalCollected = Object.values(collected).reduce((sum, v) => {  
  return sum + Object.keys(v).length;  
}, 0);  

const avgTime = totalCollected === 0 ? 0 : 3;  

const avgPerDay = totalCollected === 0 ? 0 :  
  Math.round(totalCollected / 1);  

const efficiency = totalCollected === 0 ? 0 :  
  Math.min(100, Math.round((totalCollected / (totalCollected + totalNeed)) * 100));  

return (  
  
  <div className="container">  
    <div className="premium-header">  
      <span className="back" onClick={() => setShowAnalytics(false)}>←</span>  
      <h2>WASTE ANALYTICS</h2>  
    </div>  

    <div className="analytics-grid">  
      <div className="card">  
        <p>AVG TIME</p>  
        <h2>{avgTime}</h2>  
        <span>min/house</span>  
      </div>  

      <div className="card">  
        <p>EFFICIENCY</p>  
        <h2 style={{ color: "#22c55e" }}>{efficiency}%</h2>  
        <span>overall</span>  
      </div>  

      <div className="card">  
        <p>AVG COLLECTION</p>  
        <h2>{avgPerDay}</h2>  
        <span>houses/day</span>  
      </div>  
    </div>  

    <div className="chart-box">  
      <h3 style={{marginBottom:"20px",textAlign:"center"}}>  
        COLLECTION DONE BY VILLAGE  
      </h3>  

      <div className="chart-wrapper">  
        <div className="chart-area">  
          <div className="chart-bars">  
            {villagesData.map((v, i) => {  
              const count = Object.keys(collected[v.name] || {}).length;  

              return (  
                <div key={i} className="bar-col">  
                  <span className="bar-value">{count}</span>  

                  <div  
                    className="bar"  
                    style={{  
                      height: `${Math.max(12,(count / 30 )* 180)}px`,  
                      background:  
                        count > 15  
                          ? "#22c55e"  
                          : count > 10  
                          ? "#f59e0b"  
                          : "#ef4444"  
                    }}  
                  ></div>  

                  <span className="bar-label">{v.name}</span>  
                </div>  
              );  
            })}  
          </div>  
        </div>  
      </div>  
      </div>
      </div>
      
);

}

// ---------------- HOME ----------------
if (!selectedVillage) {
return (

<div className="container">  
<div className="premium-header">  
    
    {/* your entire app UI here */}  

<h2>SMART WASTE COLLECTION</h2>  
</div>  
<button 
className="logout-btn"
onClick={() => setLoggedIn(false)}
>
  Logout
</button>
<button  
className="analytics-btn"  
onClick={() => setShowAnalytics(true)}  > 

VIEW ANALYTICS
</button>

<div className="home-content">    
      <div className="top-banner">    
      </div>    <div className="section-title">TODAY'S TARGET</div>    

  <div className="targets">    
    {villagesData.map((v, i) => {    
      const count = getHouses(v.houses, v.name).length;    

      if (count < 30) return null;    

      return (    
        <div key={i} className="card">    
          <h4>{v.name}</h4>    
          <h1>{count}</h1>    
          <p>houses need collection</p>    
        </div>    
      );    
    })}    
  </div>    

  <div className="section-title">SELECT VILLAGE</div>    

  <div className="grid">    
    {villagesData.map((v, i) => {    
      const count = getHouses(v.houses, v.name).length;    

      return (   
        <button    
          key={i}    
          className={`village-btn ${    
            count >= 30 ? "red" :    
            count >= 20 ? "yellow" :    
            "green"    
          }`}    
          onClick={() => setSelectedVillage(v)}    
        >    
          {v.name}    
          <br />    
          {count}    
        </button>    
      );    
    })}    
 </div>
 <div className="bottom-image">
  <img src={truckImage} alt="collection truck" />
</div>
</div>
    </div> 
);  }

// ---------------- VILLAGE ----------------
if (selectedVillage && !selectedHouse) {
let houses = getHouses(
selectedVillage.houses,
selectedVillage.name
);

if (filter === "wet") houses = houses.filter((h) => h.wet >= 75);
if (filter === "dry") houses = houses.filter((h) => h.dry >= 75);

if (sort === "distance") {
houses.sort((a, b) => a.distance - b.distance);
} else {
houses.sort((a, b) => a.id - b.id);
}

const total = selectedVillage.houses.filter(
(h) => h.wet >= 75 || h.dry >= 75
).length;

const done = selectedVillage.houses.filter((h) => {
if (!(h.wet >= 75 || h.dry >= 75)) return false;

const state = collected[selectedVillage.name]?.[h.id];

return (
(h.wet < 75 || state?.wet) &&
(h.dry < 75 || state?.dry)
);
}).length;

const percent = total === 0 ? 0 : (done / total) * 100;

const getProgressColor = () => {
if (percent < 40) return "#ef4444";
if (percent < 70) return "#f59e0b";
return "#22c55e";
};

return (

  <div className="container">    
    <div className="premium-header big-header">    
      <span    
        className="back"    
        onClick={() => setSelectedVillage(null)}    
      >    
        ←    
      </span>    <div className="header-content">    
    <h2>{selectedVillage.name}</h2>    
    <p>{total - done} houses need collection</p>    

    <div className="progress-wrapper">    
      <span>{done}/{total}</span>    

      <div className="progress-bar">    
        <div    
          className="progress-fill"    
          style={{    
            width: `${percent}%`,    
            background: getProgressColor()    
          }}    
        ></div>    
      </div>    
    </div>    
  </div>    
</div>    

<div className="filters">    
  <button    
    className={filter === "both" ? "active" : ""}    
    onClick={() => setFilter("both")}    
  >    
    BOTH    
  </button>    

  <button    
    className={filter === "wet" ? "active" : ""}    
    onClick={() => setFilter("wet")}    
  >    
    WET    
  </button>    

  <button    
    className={filter === "dry" ? "active" : ""}    
    onClick={() => setFilter("dry")}    
  >    
    DRY    
  </button>    

  <button    
    onClick={() =>    
      setSort(sort === "distance" ? "number" : "distance")    
    }    
  >    
    SORT: {sort === "distance" ? "NEAREST" : "HOUSE NO"}    
  </button>    
</div>    

{houses.map((h) => (    
  <div key={h.id} className="card">    
    <div className="house-header">    
      <h3>House #{h.id}</h3>    
      <span>{h.distance} km</span>    
    </div>    

    {h.wet >= 75 && (    
      <div className="waste-box">    
        <Trash2 size={16} />    
        <div>    
          <p>WET BIN</p>    
          <b>{h.wet}%</b>    
          <span className="badge">CRITICAL</span>    
        </div>    
      </div>    
    )}    

    {h.dry >= 75 && (    
      <div className="waste-box">    
        <Trash2 size={16} />    
        <div>    
          <p>DRY BIN</p>    
          <b>{h.dry}%</b>    
          <span className="badge">CRITICAL</span>    
        </div>    
      </div>    
    )}    

    <button    
      className="collect-btn"    
      onClick={() => setSelectedHouse(h)}    
    >    
      COLLECT    
    </button>    
  </div>    
))}
</div>
   
);  }

// ---------------- HOUSE ----------------
if (selectedHouse) {
const state =
collected[selectedVillage?.name]?.[selectedHouse.id] || {
wet: false,
dry: false
};

const canConfirm =
(selectedHouse.wet < 75 || state.wet) &&
(selectedHouse.dry < 75 || state.dry);

return (

  <div className="container">    
    <div className="blue-header">    
      <span onClick={() => setSelectedHouse(null)}>←</span>    
      <div>    
        <b>House #{selectedHouse.id}</b>    
        <p>{selectedHouse.distance} km away</p>    
      </div>    
    </div>    {selectedHouse.wet >= 75 && (    
  <div className="card">    
    <h3>Wet Bin {selectedHouse.wet}%</h3>    
    <button    
      disabled={state.wet}    
      className={state.wet ? "collected" : "danger"}    
      onClick={() => {    
        if (state.wet) return;    

        setCollected({    
          ...collected,    
          [selectedVillage.name]: {    
            ...collected[selectedVillage.name],    
            [selectedHouse.id]: {    
              ...state,    
              wet: true    
            }    
          }    
        });    
      }}    
    >    
      {state.wet ? "COLLECTED ✓" : "MARK COLLECTED"}    
    </button>    
  </div>    
)}    

{selectedHouse.dry >= 75 && (    
  <div className="card">    
    <h3>Dry Bin {selectedHouse.dry}%</h3>    
    <button    
      disabled={state.dry}    
      className={state.dry ? "collected" : "danger"}    
      onClick={() => {    
        if (state.dry) return;    

        setCollected({    
          ...collected,    
          [selectedVillage.name]: {    
            ...collected[selectedVillage.name],    
            [selectedHouse.id]: {    
              ...state,    
              dry: true    
            }    
          }    
        });    
      }}    
    >    
      {state.dry ? "COLLECTED ✓" : "MARK COLLECTED"}    
    </button>    
  </div>    
)}    

<button    
  className="confirm"    
  disabled={!canConfirm}    
  onClick={() => {    
    if (!canConfirm) return;    

    setCollected({    
      ...collected,    
      [selectedVillage.name]: {    
        ...collected[selectedVillage.name],    
        [selectedHouse.id]: {    
          wet: true,    
          dry: true    
        }    
      }    
    });    

    setSelectedHouse(null);    
  }}    
>    
  CONFIRM COLLECTION    
</button>
</div>
    
);  }

return (
    <div className="app-wrapper">
      <div className="mobile-frame">
        {content}
      </div>
    </div>
  );
}