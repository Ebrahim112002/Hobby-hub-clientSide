import React, { useContext } from 'react';
import { useLoaderData } from 'react-router';
import { Authcontext } from '../../../Provider/Authprovider';
import Swal from 'sweetalert2';

const Updatecard = () => {
    const { user } = useContext(Authcontext);
    const group = useLoaderData();
    const { _id, name, category, description, location, maxnum, startDate, deadline, photo } = group;

    const handleUpdateGroup = e => {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);
        const updatedGroup = Object.fromEntries(formData.entries());
        console.log(updatedGroup)

        fetch(`https://hobby-hub-server-lyart.vercel.app/group/${_id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedGroup)
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount) {
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Group Data have been saved",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            })


    };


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
                    <h2 className="text-2xl font-semibold mb-6 text-center">Update your Hobby Group</h2>

                    <form className="space-y-5" onSubmit={handleUpdateGroup}>
                        <div>
                            <label className="block mb-2">Group Name</label>
                            <input
                                name='name'
                                defaultValue={name}
                                type="text"
                                className="w-full p-2 rounded bg-[#0F172A] text-[#F1F5F9] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                            />
                        </div>

                        <div>
                            <label className="block mb-2">Hobby Category</label>
                            <select name='category' defaultValue={category} className="w-full p-2 rounded bg-[#0F172A] text-[#F1F5F9] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]">
                                <option value="">Select Category</option>
                                <option>Drawing & Painting</option>
                                <option>Photography</option>
                                <option>Video Gaming</option>
                                <option>Music</option>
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
                                name='description'
                                defaultValue={description}
                                rows="4"
                                className="w-full p-2 rounded bg-[#0F172A] text-[#F1F5F9] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                            ></textarea>
                        </div>

                        <div>
                            <label className="block mb-2">Meeting Location</label>
                            <input
                                name='location'
                                defaultValue={location}
                                type="text"
                                className="w-full p-2 rounded bg-[#0F172A] text-[#F1F5F9] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                            />
                        </div>

                        <div>
                            <label className="block mb-2">Max Members</label>
                            <input
                                name='maxnum'
                                defaultValue={maxnum}
                                type="number"
                                className="w-full p-2 rounded bg-[#0F172A] text-[#F1F5F9] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                            />
                        </div>

                        <div>
                            <label className="block mb-2">Start Date</label>
                            <input
                                name='startDate'
                                defaultValue={startDate}
                                type="date"
                                className="w-full p-2 rounded bg-[#0F172A] text-[#F1F5F9] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                            />
                        </div>

                        <div>
                            <label className="block mb-2">Deadline</label>
                            <input
                                name='deadline'
                                defaultValue={deadline}
                                type="date"
                                className="w-full p-2 rounded bg-[#0F172A] text-[#F1F5F9] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                            />
                        </div>

                        <div>
                            <label className="block mb-2">Image URL</label>
                            <input
                                name='photo'
                                defaultValue={photo}
                                type="text"
                                className="w-full p-2 rounded bg-[#0F172A] text-[#F1F5F9] border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                            />
                        </div>

                        <div>
                            <label className="block mb-2">User Name</label>
                            <input
                                name='UserName'
                                value={user?.displayName || ''}
                                type="text"
                                className="w-full p-2 rounded bg-gray-700 text-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                            />
                        </div>

                        <div>
                            <label className="block mb-2">User Email</label>
                            <input
                                name='email'
                                value={user?.email || ''}
                                type="email"
                                className="w-full p-2 rounded bg-gray-700 text-gray-400 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-2 mt-4 bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded font-semibold"
                        >
                            Update Group
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Updatecard;