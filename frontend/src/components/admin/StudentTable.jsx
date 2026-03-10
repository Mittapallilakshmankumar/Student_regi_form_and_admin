// function StudentTable({ students, loading, onView, onDelete, hideStudentInfo = false }) {
//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
//       </div>
//     );
//   }

//   if (!students || students.length === 0) {
//     return (
//       <div className="text-center py-12">
//         <svg
//           className="mx-auto h-12 w-12 text-gray-400"
//           fill="none"
//           viewBox="0 0 24 24"
//           stroke="currentColor"
//           aria-hidden="true"
//         >
//           <path
//             vectorEffect="non-scaling-stroke"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={2}
//             d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"
//           />
//         </svg>
//         <h3 className="mt-2 text-sm font-medium text-gray-900">No students found</h3>
//         <p className="mt-1 text-sm text-gray-500">Try adjusting your filters or search terms.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="overflow-x-auto">
//       <table className="min-w-full divide-y divide-gray-200">
//         <thead className="bg-gray-50">
//           <tr>
//             {!hideStudentInfo && (
//               <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                 Student Info
//               </th>
//             )}
//             <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//               Academic
//             </th>
//             <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//               Future Plan
//             </th>
//             <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//               Registered
//             </th>
//             <th scope="col" className="relative px-6 py-3">
//               <span className="sr-only">Actions</span>
//             </th>
//           </tr>
//         </thead>
//         <tbody className="bg-white divide-y divide-gray-200">
//           {students.map((student) => (
//             <tr key={student.id} className="hover:bg-gray-50 transition-colors">
//               {!hideStudentInfo && (
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <div className="flex items-center">
//                     <div className="ml-4">
//                       <div className="text-sm font-medium text-gray-900">{student.full_name}</div>
//                       <div className="text-sm text-gray-500">{student.email}</div>
//                       <div className="text-xs text-gray-400">{student.mobile}</div>
//                     </div>
//                   </div>
//                 </td>
//               )}
//               <td className="px-6 py-4 whitespace-nowrap">
//                 <div className="text-sm text-gray-900">{student.academic_info?.course || "N/A"}</div>
//                 <div className="text-sm text-gray-500">Year: {student.academic_info?.study_year || "N/A"}</div>
//               </td>
//               <td className="px-6 py-4 whitespace-nowrap">
//                 <div className="text-sm text-gray-900">{student.future_plan?.plan_after_graduation || "N/A"}</div>
//                 <div className="text-sm text-gray-500">{student.future_plan?.career_goal || "N/A"}</div>
//               </td>
//               <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                 {student.created_at ? new Date(student.created_at).toLocaleDateString() : "N/A"}
//               </td>
//               <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                 <button
//                   onClick={() => onView(student)}
//                   className="inline-flex items-center px-3 py-1.5 border border-blue-200 text-xs font-medium rounded text-blue-700 bg-blue-50 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors mr-3"
//                 >
//                   View / Edit
//                 </button>
//                 <button
//                   onClick={() => onDelete(student.id)}
//                   className="inline-flex items-center px-3 py-1.5 border border-red-200 text-xs font-medium rounded text-red-700 bg-red-50 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default StudentTable;


function StudentTable({ students, loading, hideStudentInfo = false }) {

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (!students || students.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-sm font-medium text-gray-900">No students found</h3>
        <p className="text-sm text-gray-500">Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="w-full">

      <table className="w-full table-fixed border border-gray-200">

        <thead className="bg-gray-100">
          <tr>

            {!hideStudentInfo && (
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Student Info
              </th>
            )}

            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Academic
            </th>

            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Future Plan
            </th>

            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Registered
            </th>

          </tr>
        </thead>

        <tbody className="bg-white divide-y divide-gray-200">

          {students.map((student) => (
            <tr key={student.id} className="hover:bg-gray-50">

              {!hideStudentInfo && (
                <td className="px-4 py-3">
                  <div className="text-sm font-medium text-gray-900">
                    {student.full_name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {student.email}
                  </div>
                  <div className="text-xs text-gray-400">
                    {student.mobile}
                  </div>
                </td>
              )}

              <td className="px-4 py-3">
                <div className="text-sm text-gray-900">
                  {student.academic_info?.course || "N/A"}
                </div>
                <div className="text-sm text-gray-500">
                  Year: {student.academic_info?.study_year || "N/A"}
                </div>
              </td>

              <td className="px-4 py-3">
                <div className="text-sm text-gray-900">
                  {student.future_plan?.plan_after_graduation || "N/A"}
                </div>
                <div className="text-sm text-gray-500">
                  {student.future_plan?.career_goal || "N/A"}
                </div>
              </td>

              <td className="px-4 py-3 text-sm text-gray-500">
                {student.created_at
                  ? new Date(student.created_at).toLocaleDateString()
                  : "N/A"}
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default StudentTable;