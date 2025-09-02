import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const Content: React.FC = () => {
  const themeContext = useContext(ThemeContext);
  if (!themeContext) return null;

  const { theme } = themeContext;

  return (
    <main>
      <p>Đây là phần nội dung chính của ứng dụng.</p>
      <p>Theme hiện tại: <b>{theme.toUpperCase()}</b></p>
    </main>
  );
};

export default Content;
