import { useState } from "react";

export default function RandomQuote() {
  const quotes = [
    "Học, học nữa, học mãi.",
    "Thất bại là mẹ thành công.",
    "Không gì là không thể.",
    "Kiến tha lâu đầy tổ.",
    "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau."
  ];

  const [quote, setQuote] = useState(quotes[2]);

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h3>
        Câu nói truyền cảm hứng hôm nay:
      </h3>
      <p style={{ fontStyle: "italic", fontSize: "18px" }}>
        "{quote}"
      </p>
      <button 
        onClick={getRandomQuote} 
        style={{
          padding: "10px 20px",
          marginTop: "10px",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Lấy câu nói mới
      </button>
    </div>
  );
}
