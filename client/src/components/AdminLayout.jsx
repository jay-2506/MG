import AdminSidebar from './AdminSidebar';

const AdminLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <AdminSidebar />
      <main className="flex-1 md:ml-64">
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
