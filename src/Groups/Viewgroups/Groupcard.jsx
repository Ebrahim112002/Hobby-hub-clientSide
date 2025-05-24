import React, { useState } from 'react';
import Swal from 'sweetalert2';

const Groupcard = ({ group }) => {
  const { _id, name, category, description, photo, deadline } = group;

  const deadlineDate = new Date(deadline);
  const now = new Date();
  const isPastDeadline = now > deadlineDate;

  const [joined, setJoined] = useState(false);

  const handleDelete = () => {
    // Placeholder for delete function
  };

  const handleJoin = () => {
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
    <div>
      <div className="card bg-[#1E293B] rounded-2xl h-full lg:w-md w-80 shadow-lg mx-auto">
        <figure className="px-10 pt-10">
          <img
            src={photo}
            alt={name}
            className="rounded-xl lg:h-70 object-cover h-48 w-full"
          />
        </figure>
        <div className="card-body items-center text-center text-white px-4">
          <h2 className="card-title text-3xl font-semibold">{name}</h2>
          <p className="p-2 mt-2 mb-3 border border-[#9DA0DF] rounded-3xl text-sm">
            <span className="font-medium">Category:</span> {category}
          </p>
          <p className="text-sm">{description}</p>

          <div className="card-actions w-full mt-6 flex flex-col gap-6 items-center">
            {/* Join Now / Joined Button */}
            <button
              onClick={handleJoin}
              className={`btn btn-md w-full max-w-md rounded-3xl font-semibold text-lg py-3 transition-all duration-200 ${
                isPastDeadline
                  ? 'bg-gray-500 cursor-not-allowed text-white'
                  : joined
                  ? 'bg-green-500 hover:bg-green-600 text-white'
                  : 'bg-[#9DA0DF] hover:bg-[#7F82C2] text-white'
              }`}
              disabled={isPastDeadline}
            >
              {isPastDeadline
                ? 'Deadline Passed'
                : joined
                ? 'Joined (Click to Leave)'
                : 'Join Now'}
            </button>

            {/* Buttons group: stack on small, row on md+ */}
            <div className="flex flex-col md:flex-row gap-4 justify-center w-full max-w-md">
              <button
                className="btn btn-md  bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-3xl py-3 text-lg"
              >
                View Details
              </button>
              <button
                className="btn btn-md w-full md:flex-1 bg-blue-500 hover:bg-blue-600 text-black font-semibold rounded-3xl py-3 text-lg"
              >
                Update
              </button>
              <button
                onClick={() => handleDelete(_id)}
                className="btn btn-md w-full md:flex-1 bg-red-400 hover:bg-red-500 text-white font-semibold rounded-3xl py-3 text-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Groupcard;
