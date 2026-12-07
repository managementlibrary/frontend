import { Route, Routes } from "react-router";
import "./App.css";
import Dashboard from "./pages/Dashboard/Dashboard";
import UserLayout from "./pages/UserLayout/UserLayout";
import BookPage from "./pages/Book/BookPage";
import MyLoans from "./pages/MyLoans/MyLoans";
import MyReservation from "./pages/MyReservation/MyReservation";

function App() {
  return (
    <>
      <Routes>
        {/* user router */}
        <Route element={<UserLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/thu-vien-sach" element={<BookPage />} />
          <Route path="/lich-su-muon" element={<MyLoans />} />
          <Route path="/dat-truoc" element={<MyReservation />} />
          <Route path="/tien-phat" element={<Dashboard />} />
          <Route path="/dang-ky" element={<Dashboard />} />
          <Route path="/sach-yeu-thich" element={<Dashboard />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
