import React from 'react';
import { useLoaderData } from 'react-router';

const MyGroup = () => {
  const group = useLoaderData();
const { _id,email, name, category, description, photo, deadline } = group;
  // Replace this with actual logged-in user email from your auth context or props


  const myGroups = Array.isArray(group) ? group.filter(g => g.email === email) : [];

  return (
    <div className="w-[90%] mx-auto my-14">
      <h2 className="text-3xl font-semibold mb-8 text-center text-gray-100">My Groups</h2>

      {myGroups.length === 0 ? (
        <p className="text-center text-gray-400 text-lg">No groups found for your email.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-700 shadow-lg">
          <table className="min-w-full table-auto border-collapse border border-gray-700">
            <thead className="bg-gray-800">
              <tr>
                <th className="border border-gray-700 px-6 py-3 text-left text-sm font-medium uppercase tracking-wider">
                  Name
                </th>
                <th className="border border-gray-700 px-6 py-3 text-left text-sm font-medium uppercase tracking-wider">
                  Category
                </th>
                <th className="border border-gray-700 px-6 py-3 text-left text-sm font-medium uppercase tracking-wider">
                  Description
                </th>
                <th className="border border-gray-700 px-6 py-3 text-left text-sm font-medium uppercase tracking-wider">
                  Deadline
                </th>
                <th className="border border-gray-700 px-6 py-3 text-left text-sm font-medium uppercase tracking-wider">
                  Photo
                </th>
              </tr>
            </thead>
            <tbody>
              {myGroups.map(({ _id, name, category, description, deadline, photo }) => (
                <tr key={_id} className="border-b border-gray-700">
                  <td className="border border-gray-700 px-6 py-4 text-sm align-top">{name}</td>
                  <td className="border border-gray-700 px-6 py-4 text-sm align-top">{category}</td>
                  <td className="border border-gray-700 px-6 py-4 text-sm align-top">{description}</td>
                  <td className="border border-gray-700 px-6 py-4 text-sm align-top">
                    {new Date(deadline).toLocaleDateString()}
                  </td>
                  <td className="border border-gray-700 px-6 py-4 text-sm align-top">
                    <img
                      src={photo}
                      alt={name}
                      className="h-16 w-24 rounded-md object-cover"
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
