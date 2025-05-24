import React from 'react';
import { useNavigate } from 'react-router';

const HowItWork = () => {
    const navigate = useNavigate();
    return (
      <section className="bg-[#0F172A] text-white py-20 px-6 w-[80%] rounded-2xl mx-auto mb-8">
  <div className="max-w-6xl mx-auto text-center">
    <h2 className="text-3xl lg:text-4xl font-semibold mb-12">How It Works</h2>
    <div className="grid md:grid-cols-3 gap-10">
      <div className="p-6 bg-[#1E253A] rounded-xl shadow-md text-left">
        <h3 className="text-xl font-medium mb-2">1. Discover Groups</h3>
        <p className="text-sm text-gray-300">Explore a curated list of active groups based on your interests and goals.</p>
      </div>
      <div className="p-6 bg-[#1E253A] rounded-xl shadow-md text-left">
        <h3 className="text-xl font-medium mb-2">2. Join Easily</h3>
        <p className="text-sm text-gray-300">Click to join any group that’s still accepting members before the deadline.</p>
      </div>
      <div className="p-6 bg-[#1E253A] rounded-xl shadow-md text-left">
        <h3 className="text-xl font-medium mb-2">3. Grow Together</h3>
        <p className="text-sm text-gray-300">Collaborate, participate, and stay connected with like-minded people.</p>
      </div>
    </div>
    <button 
          onClick={() => navigate('/allgroup')} 
          className="btn btn-lg mt-8 text-center border-none bg-[#9DA0DF] hover:bg-slate-400 rounded-2xl px-8"
        >
          Explore groups
        </button>
  </div>
   
</section>


    );
};

export default HowItWork;