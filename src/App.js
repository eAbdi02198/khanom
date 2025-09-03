import { useRoutes } from 'react-router-dom';
import './App.css';
import routes from "./routes"
import Warning from "./pages/Warning";

function App() {
  let rotis = useRoutes(routes);
  return (
    <div className="App">
      <Warning />  {/* هشدار همیشه بالای صفحه نمایش داده می‌شود */}
      {rotis}
    </div>
  );
}

export default App;
