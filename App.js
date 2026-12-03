import { useState } from "react"; 

const EMPTY_MESSAGE = "Chưa lưu nội dung";

export default function QuickMemo() {
  const [inputValue, setInputValue] = useState("");
  const [savedContent, setSavedContent] = useState(""); // "" = chưa lưu


  const handleSave = () => {
    const trimmed = inputValue.trim();
    setSavedContent(trimmed);
    setInputValue(trimmed); 
  };

  const handleClear = () => {
    setInputValue("");
    setSavedContent("");
    setError("");
  };

  return (
    <div style={{ maxWidth: 420, margin: "40px auto", }}>
      <h1>Ghi nhớ nhanh</h1>

      <input
        style={{ width: "100%", padding: 8, boxSizing: "border-box" }}
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Nhập nội dung cần ghi nhớ..."
      />

      <div style={{ margin: "10px 0", display: "flex", gap: 8}}>
        <button onClick={handleSave}>Lưu</button>
        <button onClick={handleClear}>Xóa</button>
      </div>

      <div
        style={{
          border: "1px solid",
          borderRadius: 6,
          padding: 12,
          minHeight: 48
        }}
      >
        {savedContent || EMPTY_MESSAGE}
      </div>
    </div>
  );
}