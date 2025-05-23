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
              Component:CreateGroups
            },
            {
              path:"mygroup",
              Component:MyGroup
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


