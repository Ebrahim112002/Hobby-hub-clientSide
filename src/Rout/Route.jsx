import {
  createBrowserRouter,
  
} from "react-router";
import Root from "../Root/Root";
import Home from "../Home/Home";
import Allgroups from "../Groups/Allgroups";
import CreateGroups from "../Groups/CreateGroups";
import MyGroup from "../Groups/MyGroup";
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
                Component:Home
            },
            {
                path:"allgroup",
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


