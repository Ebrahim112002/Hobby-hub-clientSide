import React from 'react';

const Groupcard = ({group}) => {
     const {name,category,description,photo} = group;
    return (
        <div className=''>
            <div className="card bg-[#1E293B] rounded-2xl h-full lg:w-md w-80 shadow-lg">
                
  <figure className="px-10 pt-10">
    <img
      src={photo}
      alt="Shoes"
      className="rounded-xl lg:h-70" />
  </figure>
  <div className="card-body items-center text-center">
   
    <h2 className="card-title text-3xl font-medium">{name}</h2>
    <p className='p-2 border rounded-3xl'><span className='font-medium'>Category</span> : {category}</p>
    <p>{description}</p>
    
    <div className="card-actions w-full">
      <button className="btn btn-lg w-full rounded-2xl mt-5 ">Join Now</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Groupcard;