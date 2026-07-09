import { AdminPlaceholder } from "@/components/admin/AdminPlaceholder";
import { AdminShell } from "@/components/admin/AdminShell";

export default function AdminSettingsPage() {
  return (
    <AdminShell title="Cài đặt sự kiện">
      <AdminPlaceholder title="Event settings" description="Cập nhật tên sự kiện, địa điểm, liên hệ, fanpage và link đăng ký." />
    </AdminShell>
  );
}
