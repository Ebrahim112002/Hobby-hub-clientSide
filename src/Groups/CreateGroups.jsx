import React from 'react';

const CreateGroups = () => {




    
  return (
    <div
      className="bg-cover bg-center relative "
      style={{
        backgroundImage: `url('https://i.ibb.co/Kx7Yc9vK/3976525-13711.jpg')`,
      }}
    >
      {/* Overlay for darkening the background */}
      <div className="absolute inset-0 bg-[#1E293B]/60"></div>

      {/* Form container */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-10">
        <div className="w-full max-w-3xl bg-[#1E293B] bg-opacity-90 p-8 rounded-2xl shadow-lg text-[#F1F5F9]">
          <h2 className="text-2xl font-semibold mb-6 text-center">Create a Hobby Group</h2>

          <form className="space-y-5">
            <div>
              <label className="block mb-2">Group Name</label>
              <input
                type="text"
                className="w-full p-2 rounded bg-[#0F172A] text-[#F1F5F9] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
              />
            </div>

            <div>
              <label className="block mb-2">Hobby Category</label>
              <select className="w-full p-2 rounded bg-[#0F172A] text-[#F1F5F9] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]">
                <option value="">Select Category</option>
                <option>Drawing & Painting</option>
                <option>Photography</option>
                <option>Video Gaming</option>
                <option>Fishing</option>
                <option>Running</option>
                <option>Cooking</option>
                <option>Reading</option>
                <option>Writing</option>
              </select>
            </div>

            <div>
              <label className="block mb-2">Description</label>
              <textarea
                rows="4"
                className="w-full p-2 rounded bg-[#0F172A] text-[#F1F5F9] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
              ></textarea>
            </div>

            <div>
              <label className="block mb-2">Meeting Location</label>
              <input
                type="text"
                className="w-full p-2 rounded bg-[#0F172A] text-[#F1F5F9] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
              />
            </div>

            <div>
              <label className="block mb-2">Max Members</label>
              <input
                type="number"
                className="w-full p-2 rounded bg-[#0F172A] text-[#F1F5F9] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
              />
            </div>

            <div>
              <label className="block mb-2">Start Date</label>
              <input
                type="date"
                className="w-full p-2 rounded bg-[#0F172A] text-[#F1F5F9] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
              />
            </div>

            <div>
              <label className="block mb-2">Deadline</label>
              <input
                type="date"
                className="w-full p-2 rounded bg-[#0F172A] text-[#F1F5F9] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
              />
            </div>

            <div>
              <label className="block mb-2">Image URL</label>
              <input
                type="url"
                className="w-full p-2 rounded bg-[#0F172A] text-[#F1F5F9] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
              />
            </div>

            <div>
              <label className="block mb-2">User Name</label>
              <input
                type="text"
                className="w-full p-2 rounded bg-gray-700 text-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
              />
            </div>

            <div>
              <label className="block mb-2">User Email</label>
              <input
                type="email"
                className="w-full p-2 rounded bg-gray-700 text-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 mt-4 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded font-semibold"
            >
              Create
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateGroups;
