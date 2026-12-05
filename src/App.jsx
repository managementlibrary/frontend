import { Route, Routes } from "react-router";
import "./App.css";
import Dashboard from "./pages/Dashboard/Dashboard";
import UserLayout from "./pages/UserLayout/UserLayout";
import BookPage from "./pages/Book/BookPage";

function App() {
  return (
    <>
      <Routes>
        {/* user router */}
        <Route element={<UserLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/thu-vien-sach" element={<BookPage />} />
          <Route path="/tim-kiem-sach" element={<Dashboard />} />
          <Route path="/lich-su-muon" element={<Dashboard />} />
          <Route path="/dat-truoc" element={<Dashboard />} />
          <Route path="/tien-phat" element={<Dashboard />} />
          <Route path="/dang-ky" element={<Dashboard />} />
          <Route path="/sach-yeu-thich" element={<Dashboard />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
