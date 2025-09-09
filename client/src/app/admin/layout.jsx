import '@/styles/admin.global.scss';
import AdminLayout from '@/components/layouts/Admin/RootLayout/layout';

const AdminRootLayout = ({ children }) => {
  return <AdminLayout>{children}</AdminLayout>;
};

export default AdminRootLayout;
