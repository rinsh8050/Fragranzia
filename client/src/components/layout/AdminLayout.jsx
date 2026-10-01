import AdminNavBar from "../../pages/admin/AdminNavBar";
const AdminLayout = ({ children }) => {
  return (
    <div className="admin-page">
      <AdminNavBar />
      <div className="adform">
        {children}
      </div>
    </div>
  );
};

export default AdminLayout;