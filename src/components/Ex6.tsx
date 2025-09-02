import { useEffect, useState } from "react";

export default function KeyTracker() {
  const [lastKey, setLastKey] = useState<string>("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setLastKey(e.key.toUpperCase());
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        fontFamily: "sans-serif",
      }}
    >
      <h3>Phím bạn vừa nhấn:</h3>
      <div
        style={{
          border: "2px dashed #333",
          padding: "20px 40px",
          fontSize: "32px",
          fontWeight: "bold",
          marginTop: "10px",
        }}
      >
        {lastKey ? `[ ${lastKey} ]` : "[  ]"}
      </div>
    </div>
  );
}
