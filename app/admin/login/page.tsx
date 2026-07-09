import { Shield } from "lucide-react";
import { OdinBackground } from "@/components/odin/OdinBackground";
import { OdinButton } from "@/components/odin/OdinButton";
import { OdinCard } from "@/components/odin/OdinCard";

export default function AdminLoginPage() {
  return (
    <OdinBackground>
      <div className="grid min-h-screen place-items-center px-4 py-12">
        <OdinCard className="w-full max-w-md">
          <Shield className="mb-4 h-12 w-12 text-odin-ember" />
          <p className="font-display text-5xl uppercase leading-none text-odin-white">Admin Login</p>
          <p className="mt-3 text-odin-muted">Đăng nhập Supabase Auth sẽ được nối ở phase CRUD. Giao diện giữ sẵn style ODIN.</p>
          <form className="mt-6 space-y-4">
            <input className="w-full border border-odin-line bg-black/50 px-4 py-3 text-odin-white outline-none focus:border-odin-orange" placeholder="Email admin" type="email" />
            <input className="w-full border border-odin-line bg-black/50 px-4 py-3 text-odin-white outline-none focus:border-odin-orange" placeholder="Mật khẩu" type="password" />
            <OdinButton className="w-full">Đăng nhập</OdinButton>
          </form>
        </OdinCard>
      </div>
    </OdinBackground>
  );
}
