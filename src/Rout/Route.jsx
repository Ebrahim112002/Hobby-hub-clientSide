import {
  createBrowserRouter,
  
} from "react-router";
import Root from "../Root/Root";
import Home from "../Home/Home";
import Allgroups from "../Groups/Groupsection/Allgroups";
import CreateGroups from "../Groups/Groupsection/CreateGroups";
import MyGroup from "../Groups/Groupsection/MyGroup";
import Login from "../User/Login";
import Register from "../User/Register";
import PrivateRoute from "../Provider/PrivateRoute";
import GroupDetails from "../Groups/Viewgroups/GroupDetails";
import Updatecard from "../Groups/Viewgroups/Update/Updatecard";
import Loading from "../Provider/Loading";
import Error from "../Error/Error";
 export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    errorElement:<Error></Error>,
    children: [
            {
                index:true,
                path:"/",
                loader: ()=>fetch('https://hobby-hub-server-lyart.vercel.app/group'),
                Component:Home,
               
            },
            {
                path:"allgroup",
                loader: ()=>fetch('https://hobby-hub-server-lyart.vercel.app/group'),
                Component:Allgroups
            },
            {
              path:"creategroup",
              element: <PrivateRoute> <CreateGroups></CreateGroups>  </PrivateRoute> 
            
            },
            {
              path:"mygroup",
              loader: ()=>fetch('https://hobby-hub-server-lyart.vercel.app/group'),
             element:<PrivateRoute> <MyGroup></MyGroup>  </PrivateRoute>
            },
            {
              path:'login',
              Component:Login
            },
            {
              path:'register',
              Component:Register
            },
            {
              path:'/groupdetails/:id',
              loader: ({params})=> fetch(`https://hobby-hub-server-lyart.vercel.app/group/${params.id}`),
              element:<PrivateRoute><GroupDetails></GroupDetails></PrivateRoute>
            },
            {
               path:'/Updatedetails/:id',
               loader: ({params})=> fetch(`https://hobby-hub-server-lyart.vercel.app/group/${params.id}`),
              element:<PrivateRoute><Updatecard></Updatecard></PrivateRoute>
            }

    ]
    },

]);


