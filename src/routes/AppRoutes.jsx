import { useRoutes } from "react-router-dom";
import routes from "./routesConfig";

const AppRoutes = () => {
  const element = useRoutes(routes);
  return element;
};

export default AppRoutes;