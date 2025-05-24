import React from 'react';
import { useNavigate } from 'react-router';

const Error = () => {

    const navigate = useNavigate();
    return (
        <div className='w-[90%] mx-auto my-10 flex flex-col justify-center items-center'>
            <img src="https://i.ibb.co/q3cCsc3r/1587358-221587-P16-MQB-374.jpg" alt="" className='h-96 rounded-2xl' />
             <button
                onClick={() => { navigate('/') }}
                className=" my-10 btn btn-lg border-none bg-[#9DA0DF] hover:bg-[#EDEBFD] rounded-2xl px-6"
              >
                Go to home page
              </button>
        </div>
    );
};

export default Error;
// 