import React, { useCallback } from "react";
import { FaTwitter, FaHashtag, FaRegBell, FaRegEnvelope, FaRegBookmark, FaMoneyBill } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa6";
import { RiHome7Line } from "react-icons/ri";
import FeedCard from "../../components/FeedCard";
import { CiCircleMore } from "react-icons/ci";
import { CredentialResponse, GoogleLogin } from "@react-oauth/google";
import toast from "react-hot-toast";
import { graphqlClient } from "../../clients/api";
import { verifyGoogleTokenQuery } from "../../graphql/query/user";

interface TwitterSidebarButtons {
  title: string;
  icon: React.ReactNode;
}

const sideBarMenuItems: TwitterSidebarButtons[] = [
  {
    title: "Home",
    icon: <RiHome7Line />
  },
  {
    title: "Explore",
    icon: <FaHashtag />
  },
  {
    title: "Notifications",
    icon: <FaRegBell />
  },
  {
    title: "Messages",
    icon: <FaRegEnvelope />
  },
  {
    title: "Bookmarks",
    icon: <FaRegBookmark />
  },
  {
    title: "Twitter Blue",
    icon: <FaMoneyBill />
  },
  {
    title: "Profile",
    icon: <FaRegUser />
  },
  {
    title: "More",
    icon: <CiCircleMore />
  }
]

export default function Home() {
  const handleLoginWithGoogle = useCallback(async (cred: CredentialResponse) => {
     // Logic to handle Google login
     const googleToken = cred.credential;
     if(!googleToken) {
      toast.error("Google token not found...") 
      return
    }
     const {verifyGoogleToken}  = await graphqlClient.request(verifyGoogleTokenQuery, { token: googleToken });
     console.log("verified token ==> ",verifyGoogleToken);
     toast.success("Google login successful!")
     if(verifyGoogleToken) {
      window.localStorage.setItem("__twitter_token__", googleToken);
     }
    },[])
  return (
    <div>
      <div className="grid grid-cols-12 h-screen w-screen px-56">
        <div className="col-span-3 ml-12">
          <div className="hover:bg-gray-600 rounded-full p-4 cursor-pointer w-fit transition-all h-fit">
            <FaTwitter className="text-2xl"></FaTwitter>
          </div>
          <div className="mt-4 text-xl">
            <ul>
              {sideBarMenuItems.map((item) => (
                <li className="flex justify-start items-center gap-4 hover:bg-gray-600 rounded-full h-fit w-fit px-4 py-2 cursor-pointer mt-2" key={item.title}>
                  <span className="text-2xl">{item.icon}</span>
                  <span>{item.title}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 px-3">
            <button className="bg-sky-600 p-4 rounded-full hover:cursor-pointer w-full">Tweet</button></div>
          </div>
        </div>
        <div className="col-span-6 border-r-[1px] border-l-[1px] h-screen overflow-scroll border-gray-700">
          <FeedCard />
        </div>
        <div className="col-span-3 p-4">
          <div className= "bg-gray-800 rounded-lg p-4 ">
            <h1 className="my-4 text-xl">New to twitter ??</h1>
            <GoogleLogin onSuccess={(cred) => handleLoginWithGoogle(cred)}></GoogleLogin>
          </div>
        </div>
      </div>
    </div>
  );
}
