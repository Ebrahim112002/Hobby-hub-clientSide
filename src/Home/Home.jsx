import React from 'react';
import Banner from '../Component/Banner/Banner';
import Viewgroup from '../Groups/Viewgroups/Viewgroup';
import HowItWork from '../Component/Static/HowItWork';
import Tesmonial from '../Component/Static/Tesmonial';
import { useLoaderData } from 'react-router';

const Home = () => {
    
    return (
        <div>
           <Banner></Banner>
           <Viewgroup ></Viewgroup>
            <Tesmonial></Tesmonial>
           <HowItWork></HowItWork>
          
        </div>
    );
};

export default Home;