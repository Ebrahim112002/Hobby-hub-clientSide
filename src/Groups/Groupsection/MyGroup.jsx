import React from 'react';
import { useLoaderData } from 'react-router';

const MyGroup = () => {
  const groups = useLoaderData();

  // Filter only those groups that have an email field
  const myGroups = groups.filter(group => group.email);

  return (
    <div className="w-[90%] mx-auto my-14">
      <h2 className="text-3xl font-semibold mb-8 text-center text-gray-100">My Groups</h2>

      {myGroups.length === 0 ? (
        <p className="text-center text-gray-400 text-lg">No groups found with email.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-700 shadow-lg">
          <table className="min-w-full table-auto border-collapse border border-gray-700">
            <thead className="bg-gray-800 text-gray-300">
              <tr>
                <th className="border border-gray-700 px-6 py-3 text-left text-sm font-medium uppercase">Name</th>
                <th className="border border-gray-700 px-6 py-3 text-left text-sm font-medium uppercase">Category</th>
                <th className="border border-gray-700 px-6 py-3 text-left text-sm font-medium uppercase">Description</th>
                <th className="border border-gray-700 px-6 py-3 text-left text-sm font-medium uppercase">Deadline</th>
                <th className="border border-gray-700 px-6 py-3 text-left text-sm font-medium uppercase">Photo</th>
              </tr>
            </thead>
            <tbody>
              {myGroups.map(({ _id, name, category, description, deadline, photo }) => (
                <tr key={_id} className="border-b border-gray-700 text-gray-200">
                  <td className="border border-gray-700 px-6 py-4 text-sm">{name}</td>
                  <td className="border border-gray-700 px-6 py-4 text-sm">{category}</td>
                  <td className="border border-gray-700 px-6 py-4 text-sm">{description}</td>
                  <td className="border border-gray-700 px-6 py-4 text-sm">
                    {new Date(deadline).toLocaleDateString()}
                  </td>
                  <td className="border border-gray-700 px-6 py-4 text-sm">
                    <img
                      src={photo}
                      alt={name}
                      className="h-16 w-24 object-cover rounded-md"
                      loading="lazy"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyGroup;
