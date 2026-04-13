const AssignmentModule = () => {
  return (
    <div className="space-y-12 w-full">
      {/* First Assignments */}
      <div className="bg-white shadow-lg p-4 sm:p-6 rounded-lg">
        <h2 className="text-lg font-medium text-gray-900">First Assignments</h2>
        <div className="overflow-x-auto">
          <table className="min-w-lg w-full mt-4 rounded-lg border border-gray-400 border-separate border-spacing-0 overflow-hidden">
            <thead>
              <tr>
                <th className="text-base border-b border-r border-gray-400 font-medium text-gray-100 bg-blue-600 p-4 rounded-tl-lg">
                  Subject Name
                </th>
                <th className="text-base border-b border-r border-gray-400 font-medium text-gray-100 bg-blue-600">
                  Status
                </th>
                <th className="text-base border-b border-gray-400 font-medium text-gray-100 bg-blue-600 rounded-tr-lg">
                  Mark
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-blue-400 transition">
                <td className="text-base border-b border-r border-gray-400 bg-blue-200 text-gray-900 font-medium p-4">
                  (CS3452) Theory of Computation
                </td>
                <td className="text-base border-b border-r border-gray-400 bg-blue-200 text-center text-green-600 p-4">
                  ✔
                </td>
                <td className="text-base border-b border-gray-400 bg-blue-200 text-center text-gray-900 p-4">
                  9/10
                </td>
              </tr>
              <tr className="hover:bg-blue-400 transition">
                <td className="text-base border-b border-r border-gray-400 bg-blue-200 text-gray-900 font-medium p-4">
                  (CS3455) Database Systems
                </td>
                <td className="text-base border-b border-r border-gray-400 bg-blue-200 text-center text-green-600 p-4">
                  ✔
                </td>
                <td className="text-base border-b border-gray-400 bg-blue-200 text-center text-gray-900 p-4">
                  3/10
                </td>
              </tr>
              <tr className="hover:bg-blue-400 transition">
                <td className="text-base border-b border-r border-gray-400 bg-blue-200 text-gray-900 font-medium p-4">
                  (CS3453) Computer Networks
                </td>
                <td className="text-base border-b border-r border-gray-400 bg-blue-200 text-center text-red-600 p-4">
                  ✖
                </td>
                <td className="text-base border-b border-gray-400 bg-blue-200 text-center text-gray-900 p-4">
                  1/10
                </td>
              </tr>
              <tr className="hover:bg-blue-400 transition">
                <td className="text-base border-r border-gray-400 bg-blue-200 text-gray-900 font-medium p-4">
                  (CS3455) Database Systems
                </td>
                <td className="text-base border-r border-gray-400 bg-blue-200 text-center text-green-600 p-4">
                  ✔
                </td>
                <td className="text-base border-gray-400 bg-blue-200 text-center text-gray-900 p-4">
                  3/10
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Second Assignments */}
      <div className="bg-white shadow-lg p-4 sm:p-6 rounded-lg">
        <h2 className="text-lg font-medium text-gray-900">
          Second Assignments
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-lg w-full mt-4 rounded-lg border border-gray-400 border-separate border-spacing-0 overflow-hidden">
            <thead>
              <tr>
                <th className="text-base border-b border-r border-gray-400 font-medium text-gray-100 bg-blue-600 p-4 rounded-tl-lg">
                  Subject Name
                </th>
                <th className="text-base border-b border-r border-gray-400 font-medium text-gray-100 bg-blue-600">
                  Status
                </th>
                <th className="text-base border-b border-gray-400 font-medium text-gray-100 bg-blue-600 rounded-tr-lg">
                  Mark
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-blue-400 transition">
                <td className="text-base border-b border-r border-gray-400 bg-blue-200 text-gray-900 font-medium p-4">
                  (CS3452) Theory of Computation
                </td>
                <td className="text-base border-b border-r border-gray-400 bg-blue-200 text-center text-green-600 p-4">
                  ✔
                </td>
                <td className="text-base border-b border-gray-400 bg-blue-200 text-center text-gray-900 p-4">
                  9/10
                </td>
              </tr>
              <tr className="hover:bg-blue-400 transition">
                <td className="text-base border-b border-r border-gray-400 bg-blue-200 text-gray-900 font-medium p-4">
                  (CS3455) Database Systems
                </td>
                <td className="text-base border-b border-r border-gray-400 bg-blue-200 text-center text-green-600 p-4">
                  ✔
                </td>
                <td className="text-base border-b border-gray-400 bg-blue-200 text-center text-gray-900 p-4">
                  3/10
                </td>
              </tr>
              <tr className="hover:bg-blue-400 transition">
                <td className="text-base border-b border-r border-gray-400 bg-blue-200 text-gray-900 font-medium p-4">
                  (CS3453) Computer Networks
                </td>
                <td className="text-base border-b border-r border-gray-400 bg-blue-200 text-center text-red-600 p-4">
                  ✖
                </td>
                <td className="text-base border-b border-gray-400 bg-blue-200 text-center text-gray-900 p-4">
                  1/10
                </td>
              </tr>
              <tr className="hover:bg-blue-400 transition">
                <td className="text-base border-r border-gray-400 bg-blue-200 text-gray-900 font-medium p-4">
                  (CS3455) Database Systems
                </td>
                <td className="text-base border-r border-gray-400 bg-blue-200 text-center text-green-600 p-4">
                  ✔
                </td>
                <td className="text-base border-gray-400 bg-blue-200 text-center text-gray-900 p-4">
                  3/10
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AssignmentModule;
