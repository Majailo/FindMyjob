import "./Admin.scss";
import Users from "./users/Users";
import Companie from "./companie/Companie";
import Advertissement from "./advertissement/Advertissement";
import Detail from "./detail/Detail";
import Apply from "./apply/Apply";

function Admin() {

  return (
    <>
      <Users />
      <Companie />
      <Advertissement />
      <Detail />
      <Apply />
    </>
  )

}

export default Admin;
