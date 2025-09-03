// Warning.js
export default function Warning() {
    return (
      <div style={{
        padding: "20px",
        margin: "10px",
        backgroundColor: "#fff3cd",
        border: "1px solid #ffeeba",
        borderRadius: "5px",
        color: "#856404"
      }}>
        ⚠️ لطفاً قبل از اجرای پروژه مراحل زیر را انجام دهید:
        <ol>
          <li>نصب json-server: <code>npm install -g json-server</code></li>
          <li>اجرای دیتابیس: <code>json-server -w db.json --port 3000</code></li>
          <li>اجرای پروژه React: <code>npm start</code></li>
        </ol>
      </div>
    );
  }
  