import axios from "axios";
import React from "react";
import { useToast } from "../context/ToastProvider";

const Profile = () => {
  const [profile, setProfile] = React.useState({});

  const { addToast } = useToast(); 

  const fetchProfile = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/me/", {
        headers: {
          Authorization: `Token ${localStorage.getItem("token")}`,
        },
      });

      if (response.statusText === "OK") {
        const data = response.data;
        setProfile(data);
      } else {
        console.error("Failed to fetch profile");
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setProfile((prevProfile) => ({
      ...prevProfile,
      [id]: value,
    }));
  };

  const handleSave = async () => {
    try {
      const response = await axios.put(
        "http://127.0.0.1:8000/api/me/",
        profile,
        {
          headers: {
            Authorization: `Token ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.statusText === "OK") {
        addToast("Profile updated successfully",  "success" );
      } else {
        addToast("Failed to update profile",  "error" );
      }

      console.log(profile)
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  React.useEffect(() => {
    fetchProfile();
  }, []);
  
  return (
    <div className="flex flex-1 justify-center items-center">
      <div className="card card-dash bg-base-200 w-150">
        <div className="card-body">
          <h2 className=" text-white font-bold text-2xl text-center">
            Edit Profile
          </h2>
          <div className="flex items-center gap-4 flex-col w-full">
            <div className="hover-3d">
              {/* content */}
              <figure className="max-w-100 rounded-2xl">
                <img
                  src="https://scontent.fceb6-3.fna.fbcdn.net/v/t39.30808-1/458287996_2296422620724536_3058798539142498857_n.jpg?stp=dst-jpg_s160x160_tt6&_nc_cat=106&ccb=1-7&_nc_sid=1d2534&_nc_eui2=AeF9JJ5YFi1EUJUWt1rrJKn8VVVwvq1dmsNVVXC-rV2aw8gLQQ8pFPw5iIILH5V5v0GqhrzupKEoYHrkhSr4iwCr&_nc_ohc=beHpcoC6GK4Q7kNvwGSFeZ-&_nc_oc=Adp74Etotwp7ht6PX7ng8a_FNoVjBpsSMKrua6cBphQH0zLosHuOsqNngLkRBBk2d02YaECssFAPkVnRdwFrAfRs&_nc_zt=24&_nc_ht=scontent.fceb6-3.fna&_nc_gid=pevTI7mS-mbNJAOQjHYsmg&_nc_ss=7b2a8&oh=00_Af2v515fJdXjohirDzja0lR1M842RjNAVqpR3JOZst1eFg&oe=69F7BF04"
                  alt="3D card"
                />
              </figure>
              {/* 8 empty divs needed for the 3D effect */}
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
              <div></div>
            </div>
            <div className="mt-10 text-lg font-semibold w-full py-5 gap-4 flex flex-col">
              <div>
                <label htmlFor="Fullname" className="text-base-content">
                  Fullname
                </label>
                <input
                  type="text"
                  value={profile.full_name || ""}
                  id="full_name"
                  className="input input-bordered w-full border-2 border-base-100"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label htmlFor="Email" className="text-base-content">
                  Email
                </label>
                <input
                  type="text"
                  value={profile.email || ""}
                  id="email"
                  className="input input-bordered w-full border-2 border-base-100"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label htmlFor="Phone" className="text-base-content">
                  Gender
                </label>
                <input
                  type="text"
                  value={profile.gender || ""}
                  id="gender"
                  className="input input-bordered w-full border-2 border-base-100"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label htmlFor="Phone" className="text-base-content">
                  Location
                </label>
                <input
                  type="text"
                  value={profile.location || ""}
                  id="location"
                  className="input input-bordered w-full border-2 border-base-100"
                  onChange={handleChange}
                />
              </div>
              <div>
                <label htmlFor="Phone" className="text-base-content">
                  Bio
                </label>
                <input
                  type="text"
                  value={profile.bio || ""}
                  id="bio"
                  className="input input-bordered w-full border-2 border-base-100"
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
          <div className="card-actions justify-end">
            <button className="btn btn-primary" onClick={handleSave}>
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
