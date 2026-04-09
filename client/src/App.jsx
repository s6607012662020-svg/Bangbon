import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";

function App() {

  const createTestMatch = async () => {
    try {
      await addDoc(collection(db, "matches"), {
        createdAt: new Date(),
        status: "waiting",
        players: []
      });

      alert("Match created!");
    } catch (error) {
      console.error("Error creating match:", error);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Bangbom Game</h1>

      <button 
        onClick={createTestMatch}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Create Match
      </button>
    </div>
  );
}

export default App;