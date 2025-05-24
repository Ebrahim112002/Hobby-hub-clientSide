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
 export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children: [
            {
                index:true,
                path:"/",
                loader: ()=>fetch('http://localhost:3000/group'),
                Component:Home
            },
            {
                path:"allgroup",
                loader: ()=>fetch('http://localhost:3000/group'),
                Component:Allgroups
            },
            {
              path:"creategroup",
              element: <PrivateRoute> <CreateGroups></CreateGroups>  </PrivateRoute> 
            
            },
            {
              path:"mygroup",
             element:<PrivateRoute> <MyGroup></MyGroup>  </PrivateRoute>
            },
            {
              path:'login',
              Component:Login
            },
            {
              path:'register',
              Component:Register
            }

    ]
    },

]);


