import React from "react"
import Image from "next/image"
import { FiMessageCircle } from "react-icons/fi";
import { FaRetweet } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { MdOutlineFileUpload } from "react-icons/md";

const FeedCard: React.FC = () => {
    return (
        <div className="p-4 border border-r-0 border-l-0 border-b-0 border-gray-700 hover:bg-slate-800 transition-all">
            <div className="grid grid-cols-12 gap-3">
                <div className="col-span-2"><Image src="https://cdn.jsdelivr.net/gh/alohe/avatars/png/vibrent_4.png" alt="userAvatar" height={50} width={50}></Image></div>
                <div className="col-span-10">
                    <h5>Shubham Acharya</h5>
                    <p className="text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque at erat in quam facilisis tincidunt. Sed non ligula a enim facilisis aliquet.</p>
                    <div className="flex justify-between pr-4 text-xl mt-3 items-center">
                        <div>
                            <FiMessageCircle />
                        </div>
                        <div>
                            <FaRetweet />
                        </div>
                        <div>
                            <CiHeart />
                        </div>
                        <div>
                            <MdOutlineFileUpload />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default FeedCard