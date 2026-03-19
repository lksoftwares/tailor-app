import { jwtDecode } from "jwt-decode";
import { slideToast } from "./customToast";

function check_token() {
        const token = localStorage.getItem("token");
        if(!token) {
           
            slideToast('token not found', 'error')

            return false;
        }
        else {
          try {
            
            const decoded = jwtDecode(token);
           
            console.log('decoded:', decoded)
            return true;
          } catch (err) {
          
            console.error("Invalid token", err);
            return false;
          }
        }
}

export default check_token