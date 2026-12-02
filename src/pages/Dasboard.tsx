
export default function Dashboard() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Tableau de bord
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Utilisateurs</h3>
          <p className="text-3xl font-bold mt-2">125</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Opérations</h3>
          <p className="text-3xl font-bold mt-2">350</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-500">Notifications</h3>
          <p className="text-3xl font-bold mt-2">12</p>
        </div>

      </div>
    </div>
  );
}
