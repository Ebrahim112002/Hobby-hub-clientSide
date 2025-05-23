import React from 'react';
import { useLoaderData } from 'react-router';
import Groupcard from '../Viewgroups/Groupcard';

const Allgroups = () => {
   const groupdata = useLoaderData();
    return (
        <div className='p-5'>
                   <h1 className='lg:text-3xl text-lg font-bold my-10 text-center bg-white px-6 py-4 max-w-xl lg:max-w-2xl mx-auto rounded-2xl text-[#121A2D] shadow-2xl'>All your favorites groups are here</h1>
                   <div className='grid lg:grid-cols-3 md:grid-cols-2   gap-6 p-8 items-center justify-center lg:ml-10'>
                   {
                       groupdata.map(group=><Groupcard key={group._id} group={group}> </Groupcard>)
                   }
                   </div>
       
               </div>
    );
};

export default Allgroups;