import Driver from "../../screens/Driver";
import JobList from "../../screens/Job/JobList";
import { icons } from "../../utils";
import routes from "../routes";

export const ComponentList = [
  {
    name: routes.joblist,
    title: "Routes",
    component: JobList,
    icon: icons.job
  },
  {
    name: routes.drawerDriver,
    title: "Drivers",
    component: Driver,
    icon: icons.person
  }
]