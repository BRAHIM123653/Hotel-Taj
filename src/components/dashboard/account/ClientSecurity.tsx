import { useState } from "react";

export default function ClientSecurity() {
  const [password, setPassword] = useState("");

  return (
    <div>
      <h2>الأمان</h2>

      <label>تغيير كلمة المرور:</label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ display: "block", marginTop: 5 }}
      />

      <button style={{ marginTop: 10 }}>تحديث</button>
    </div>
  );
}
