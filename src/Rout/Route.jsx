import {
  createBrowserRouter,
  
} from "react-router";
import Root from "../Root/Root";
import Home from "../Home/Home";
import Allgroups from "../Groups/Allgroups";
import CreateGroups from "../Groups/CreateGroups";
import MyGroup from "../Groups/MyGroup";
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
            }
    ]
    },

]);


