import { useState, useRef, useEffect } from "react";

export default function RenderCounter() {
  const [value, setValue] = useState("");
  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current += 1;
  });

  return (
    <div style={{ padding: "10px", border: "1px solid gray", borderRadius: "8px" }}>
        <h2>Component Render Counter</h2>
        <label htmlFor="">Input:  </label>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <p>Đã render: {renderCount.current} lần</p>
    </div>
  );
}
