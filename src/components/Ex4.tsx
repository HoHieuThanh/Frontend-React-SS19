import { useState } from "react";

export default function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const validateName = (value: string) => {
    if (!value.trim()) return "Trường này là bắt buộc";
    return "";
  };

  const validateEmail = (value: string) => {
    if (!value.trim()) return "Trường này là bắt buộc";
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(value)) return "Email không hợp lệ";
    return "";
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setName(value);
    setErrors((prev) => ({ ...prev, name: validateName(value) }));
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    setErrors((prev) => ({ ...prev, email: validateEmail(value) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const nameError = validateName(name);
    const emailError = validateEmail(email);

    setErrors({ name: nameError, email: emailError });

    if (!nameError && !emailError) {
      alert("Gửi thành công!");
    }
  };

  const isDisabled = Boolean(errors.name || errors.email || !name || !email);

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "300px", margin: "20px auto" }}>
      <div>
        <label>Họ tên:</label>
        <input type="text" name="name" value={name} onChange={handleNameChange} />
        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
      </div>

      <div>
        <label>Email:</label>
        <input type="email" name="email"  value={email} onChange={handleEmailChange} />
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
      </div>

      <button type="submit" disabled={isDisabled}>
        Gửi
      </button>
    </form>
  );
}
