import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const GroupDetails = () => {
  const group = useLoaderData();
  const {
    _id,
    name,
    category,
    description,
    location,
    startDate,
    deadline,
    photo
  } = group;

  const [joined, setJoined] = useState(false);
  const isPastDeadline = new Date(deadline) < new Date();

  const handleJoinToggle = () => {
    if (isPastDeadline) return;

    if (joined) {
      Swal.fire({
        title: 'Are you sure?',
        text: "Do you want to leave this group?",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Yes, leave it!'
      }).then((result) => {
        if (result.isConfirmed) {
          setJoined(false);
          Swal.fire('Left!', 'You have left the group.', 'success');
        }
      });
    } else {
      Swal.fire({
        title: 'Joined!',
        text: `You have successfully joined ${name}.`,
        icon: 'success',
        confirmButtonColor: '#6366F1'
      });
      setJoined(true);
    }
  };

  return (
    <div className='w-[90%] mx-auto my-14'>
      <div className="card lg:card-side bg-[#1E293B] text-white shadow-lg rounded-2xl overflow-hidden">
        <figure className="lg:w-1/2 w-full">
          <img
            src={photo}
            alt={name}
            className="w-full md:h-80 lg:h-[600px] object-cover rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none"
          />
        </figure>
        <div className="card-body lg:w-1/2 p-6 space-y-4">
          <h2 className="text-6xl font-bold">{name}</h2>
          <p className='text-2xl'><span className="text-3xl font-semibold">Category : </span > {category}</p>
          <p className='text-2xl'><span className="text-3xl font-semibold">Meeting Location : </span> {location}</p>
          <p className='text-2xl'><span className="text-3xl font-semibold">Start Date : </span> {startDate}</p>
          <p className='text-2xl'><span className="text-3xl font-semibold">Deadline : </span> {deadline}</p>
          <p className=" text-2xl mt-4">{description}</p>

          <button
            onClick={handleJoinToggle}
            disabled={isPastDeadline}
            className={`btn mt-4 w-full rounded-2xl py-3 font-semibold text-lg transition-all duration-200
              ${isPastDeadline
                ? 'bg-gray-500 text-white cursor-not-allowed'
                : joined
                  ? 'bg-green-500 hover:bg-green-600 text-white'
                  : 'bg-[#9DA0DF] hover:bg-[#7F82C2] text-white'
              }`}
          >
            {isPastDeadline
              ? 'Deadline Passed'
              : joined
                ? 'Joined (Click to Leave)'
                : 'Join Group'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GroupDetails;
