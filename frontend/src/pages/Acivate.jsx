import { useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";

const Activate = () => {
  const { uid, token } = useParams();
  const navigate = useNavigate();

  console.log({
    uid,
    token
  })

  useEffect(() => {
    const activateAccount = async () => {
      try {
        await axios.post(
          "http://localhost:8000/auth/users/activation/",
          {
            uid,
            token,
          }
        );

        navigate("/login");
      } catch (err) {
        console.error("Activation failed:", err.response?.data || err.message);
      }
    };

    activateAccount();
  }, [uid, token, navigate]);

  return (
    <div className="flex-1 flex justify-center items-center h-screen">
      <div className="text-center">
        <h2 className="text-xl font-bold">Activating your account...</h2>
        <p className="text-gray-500">Please wait</p>
      </div>
    </div>
  );
};

export default Activate;