import { useState } from "react";

export default function ClientEditForm() {
  const [name, setName] = useState("محمد أحمد");
  const [email, setEmail] = useState("mohammed@example.com");

  return (
    <div>
      <h2>تعديل بيانات العميل</h2>

      <div style={{ marginTop: 10 }}>
        <label>الاسم:</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ display: "block", marginTop: 5 }}
        />
      </div>

      <div style={{ marginTop: 10 }}>
        <label>البريد:</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ display: "block", marginTop: 5 }}
        />
      </div>

      <button style={{ marginTop: 20 }}>حفظ التغييرات</button>
    </div>
  );
}
