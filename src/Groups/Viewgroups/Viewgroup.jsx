import React, { useState } from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import Groupcard from './Groupcard';

const Viewgroup = () => {
  const navigate = useNavigate();
  const initialdata = useLoaderData();
  const [groupdata,setGroupdata] = useState(initialdata);
  console.log(groupdata);

  // Filter out expired groups
  const validGroups = groupdata.filter(group => new Date(group.deadline) > new Date());

  return (
    <div className='p-5'>
      <h1 className='lg:text-3xl text-lg font-bold my-10 text-center bg-white px-6 py-4 max-w-xl lg:max-w-2xl mx-auto rounded-2xl text-[#121A2D] shadow-2xl'>
        Join Now your favorite group
      </h1>
      
      <div className='grid lg:grid-cols-3 md:grid-cols-2 gap-6 p-8 items-center justify-center lg:ml-10'>
        {
          validGroups.slice(0, 6).map(group => (
            <Groupcard
            groupdata={groupdata}
            setGroupdata = {setGroupdata}
            key={group._id}
             group={group} />
          ))
        }
      </div>

      <div className='items-center justify-center flex my-10'>
        <button 
          onClick={() => navigate('/allgroup')} 
          className="btn btn-lg text-center border-none bg-[#9DA0DF] hover:bg-[#EDEBFD] rounded-2xl px-8"
        >
          View All Groups
        </button>
      </div>
    </div>
  );
};

export default Viewgroup;
