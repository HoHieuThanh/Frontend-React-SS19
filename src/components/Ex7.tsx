import { useRef } from "react";

export default function ScrollToSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const scrollToContent = () => {
    sectionRef.current?.scrollIntoView();
  };

  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <div
        style={{
          height: "60vh",
          background: "#0d6efd",
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <h1>🧭 Cuộn tới nội dung</h1>
        <button
          onClick={scrollToContent}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "6px",
            border: "1px solid #000",
            cursor: "pointer",
          }}
        >
          Đi tới phần nội dung
        </button>
      </div>

      <div style={{ padding: "40px", background: "#f0f0f0" }}>
        <p>Đây là nội dung giả lập để tạo khoảng cách cho trang...</p>
        <p>Bạn có thể thêm nhiều đoạn như thế này để tăng chiều dài.</p>
        <p>Cuộn trang sẽ mượt mà hơn khi có nhiều nội dung.</p>
      </div>

      <div
        ref={sectionRef}
        style={{
          height: "50vh",
          background: "#e0ffe0",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "24px",
          fontWeight: "bold",
        }}
      >
      </div>
    </div>
  );
}
