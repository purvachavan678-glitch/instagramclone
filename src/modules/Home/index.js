import React, { useEffect, useState } from "react";
import logo from "../../assets/avatar.svg";
import Input from "../../component/Input";
import Button from "../../component/Button";
import { stats, navigations } from "./data";
import { Link, useNavigate } from "react-router-dom";
import {
  IconBookmark,
  IconHeart,
  IconMessageCircle,
  IconShare,
} from "@tabler/icons-react";
import GridLoader from "react-spinners/GridLoader";
const Home = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [user, setUser] = useState({});
  const [btnColor, setBtnColor] = useState("red");
  const [isLiked, setIsLiked] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      const response = await fetch("http://localhost:8000/api/posts", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("user:token")}`,
        },
      });
      const data = await response.json();
      setData(data.posts);
      setUser(data.user);
      setLoading(false);
    };
    fetchPosts();
  }, []);

  const { _id: loggedInUserId = "", username = "", email = "" } = user || {};

  const handleLike = async (_id, index) => {
    try {
      const response = await fetch("http://localhost:8000/api/like", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("user:token")}`,
        },
        body: JSON.stringify({ id: _id }),
      });

      const { updatedPost } = await response.json();
      const updatePost = data?.map((post, i) => {
        if (i === index) return updatedPost;
        else return post;
      });
      setData(updatePost);
    } catch (error) {
      console.log(error);
    }
  };

  const handleReaction = async (_id, index, reaction = "like") => {
    try {
      const response = await fetch(`http://localhost:8000/api/${reaction}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("user:token")}`,
        },
        body: JSON.stringify({ id: _id }),
      });

      const { updatedPost } = await response.json();
      const updatePost = data?.map((post, i) => {
        if (i === index) return updatedPost;
        else return post;
      });
      setData(updatePost);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div class="h-screen bg-[#d2cfdf] flex   overflow-hidden">
      <div className="w-[20%] bg-white flex flex-col">
        {loading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "30%",
              border: "boder-b",
            }}
          >
            <GridLoader />
          </div>
        ) : (
          <div className="h-[30%]  flex justify-center items-center border-b ">
            <div className="flex flex-col justify-center items-center cursor-pointer bg-gray-100">
              <img
                loading="lazy"
                src={logo}
                alt=""
                style={{
                  width: "75px",
                  height: "75px",
                  borderRadius: "50%",
                }}
              />
              <p className="my-4">{email}</p>
              <div className="  h-[50px]  flex  justify-around w-[300px] text-center">
                {stats.map(({ id, name, stats }) => {
                  return (
                    <div key={id}>
                      <h4 className="font-bold ">{stats}</h4>
                      <p class="font-light text-sm">{name}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
        <div className="h-[55%]  flex flex-col justify-evenly pl-12 border-b text-gray-400 text-md font-medium">
          {navigations.map(({ id, name, icon, url }) => {
            return (
              <Link
                to={url}
                key={id}
                className="flex cursor-pointer hover:text-[#F00F51]"
              >
                <span>
                  <ion-icon class="mr-4" name={icon}></ion-icon>
                </span>
                {name}
              </Link>
            );
          })}
        </div>
        <div className="h-[15%] pt-10 text-gray-400 text-md font-medium">
          <div
            className=" flex ml-12 cursor-pointer flex hover:text-[#F00F51]"
            onClick={() => {
              localStorage.clear();
              navigate("/account/signin");
            }}
          >
            <ion-icon name="log-out-outline"></ion-icon>Logout
          </div>
        </div>
      </div>
      <div className="w-[60%] overflow-scroll h-full scrollbar-hide ">
        <div className="bg-white h-[75px] border-l border-r  flex justify-evenly items-center pt-4 sticky top-0 shadow-lg">
          
          <div className="flex justify-center items-center">
            <Input
              placeholder="Enter your search"
              className="w-[400px] rounded-full"
            />
            <Button
              logo="search-outline"
              className="mb-4 ml-4 bg-[#F00F51] hover:bg-[#de0d4c] rounded-full"
            />
          </div>
          <Button
            label="Create new post"
            logo="add-outline"
            className="rounded-full bg-[#F00F51] hover:bg-[#de0d4c] mb-4"
            onClick={() => navigate("/new-post")}
          ></Button>
        </div>

        {loading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "90%",
            }}
          >
            <GridLoader />
          </div>
        ) : (
          data?.map(
            ({
              _id = "",
              caption = "",
              description = "",
              image = "",
              user = {},
              likes = [],
              index,
            }) => {
              const isAlreadyLiked =
                likes.length > 0 && likes.includes(loggedInUserId);
              return (
                <div className="bg-white w-[80%]  mx-auto mt-32 p-8">
                  <div
                    className="border-b flex items-center pb-4  mb-4 cursor-pointer"
                    onClick={() => navigate(`/user/${user?.username}`)}
                  >
                    <img
                      src={logo}
                      style={{
                        width: "50px",
                        height: "50px",
                        borderRadius: "50%",
                      }}
                      alt=""
                    />
                    <div className="ml-4">
                      <h3> {user.username}</h3>
                      <p>{user.email}</p>
                    </div>
                  </div>
                  <div className="border-b pb-4 mb-4">
                    <img
                      src={image}
                      style={{ height: "350px", width: "100%" }}
                      alt=""
                    />
                    <p>{caption} </p>
                  </div>
                  <div className="flex justify-evenly text-black text-sm font-medium">
                    <div
                      className="flex cursor-pointer item-center"
                      onClick={() =>
                        isAlreadyLiked
                          ? handleReaction(_id, index, "unlike")
                          : handleReaction(_id, index, "like")
                      }
                    >
                      <span className="mr-2 flex gap-2">
                        <IconHeart
                          color={isAlreadyLiked ? "red" : "black"}
                          fill={isAlreadyLiked ? "red" : "white"}
                        />
                        {likes?.length} Likes
                      </span>
                    </div>
                    <div className="flex cursor-pointer item-center">
                      <span className="mr-2">
                        <IconMessageCircle />
                      </span>
                      Comment 10.5k
                    </div>
                    <div className="flex cursor-pointer item-center">
                      <span className="mr-2">
                        <IconShare />
                      </span>
                      Share 10.5k
                    </div>
                    <div className="flex cursor-pointer item-center">
                      <span className="mr-2">
                        <IconBookmark />
                      </span>
                      Saved 10.5k
                    </div>
                  </div>
                </div>
              );
            }
          )
        )}
      </div>
      <div className="[w-20%] border-l-2 bg-white flex flex-col item-center">
        <div className="w-[300px] mt-8 pr-2 pl-2">
          <h3 className="text-lg font-semibold mb-4">Trending Feeds</h3>
          <div className="bg-[#F00F51] h-[180px] "></div>
        </div>
        <div className="w-[300px] mt-8 pr-2 pl-2">
          <h3 className="text-lg font-semibold mb-4">Suggestions for you</h3>
          <div className="bg-blue-300 h-[150px]"></div>
        </div>
        <div className="w-[300px] mt-8 pr-2 pl-2">
          <h3 className="text-lg font-semibold mb-4">Active followers</h3>
          <div className="bg-[#F00F51] h-[150px]"></div>
        </div>
      </div>
    </div>
  );
};

export default Home;
