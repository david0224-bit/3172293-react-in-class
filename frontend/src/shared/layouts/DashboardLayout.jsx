import { Outlet } from "react-router-dom";
import authBg from "@/assets/images/bg-3.jpg";
// import { UserRegisterForm } from "@/features/users";
import { Navbar } from "@/shared";

export default function DashboardLayout() {
  return (
    <>
      <div
        className="min-h-screen w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${authBg})` }}
      >
        <main className="mx-auto min-h-screen bg-scrim">
            <Navbar />
            {/* <UserRegisterForm/> */}
          <Outlet />
        </main>
      </div>
    </>
  );
}