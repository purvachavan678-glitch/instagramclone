import React from "react";
import logo from "../../assets/avatar.svg";
import { stats } from "../Home/data";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../component/Button";
import  GridLoader  from "react-spinners/GridLoader";


const People = () => {
  const { username } = useParams();
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState([]);
  const [isFollowed, setIsFollowed] = useState(false);
  const [ loading, setLoading ] = useState(false)
  const [token, setToken] = useState(localStorage.getItem("user:token"));

  useEffect(() => {
    const getPosts = async () => {
      setLoading(true)
      const response = await fetch(
        `http://localhost:8000/api/people?username=${username}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await response.json();
      setPosts(data?.posts);
      setUser(data?.userDetail);
      setIsFollowed(data?.isFollowed);
      setLoading(false)
    };
    getPosts();
  }, []);

  const handleFollowing = async ( purpose = 'follow') => {
    setLoading(true)
    const response = await fetch(`http://localhost:8000/api/${purpose}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ id: user.id }),
    });
    const data = await response.json();
    setIsFollowed(data?.isFollowed)
    setLoading(false)
  };

  console.log(posts, "posts");



if(loading || !(posts?.length))   return <div className="flex justify-center items-center h-screen"><GridLoader/></div>

  return (
    <div className=" flex justify-center items-center">
      <div className="  mt-6  flex flex-col items-center p-10">
        <div className="flex flex-col justify-center items-center">
          <img
            src={logo}
            alt=""
            style={{
              width: "100px",
              height: "100px",
              borderRadius: "50%",
            }}
          />
          <h3 className="text-xl font-semibold">{user?.username}</h3>
          <p className="my-4">{user?.email}</p>
          <div className=" flex  justify-around w-[600px] text-center my-4 border  p-4">
            {stats.map(({ id, name, stats }) => {
              return (
                <div key={id}>
                  <h4 className="font-bold text-1xl">{stats}</h4>
                  <p class="font-light text-lg">{name}</p>
                </div>
              );
            })}
          </div>
          <div>
            {!isFollowed ? (
              <Button label="Follow" disabled={loading} onClick={() => handleFollowing('follow')} />
            ) : (
              <Button label="unfollow" disabled={loading} onClick={() => handleFollowing('unfollow')} />
            )}
          </div>
        </div>
        <div className="flex justify-between flex-wrap">
          {posts.map((post) => (
            <div className="w-[400px]   mt-6 mx-2 flex flex-col border p-4 rounded-lg">
              <div className="flex items-center pb-4  mb-4">
                <div className="ml-4">
                  <div className=" pb-4 mb-4">
                    <img
                      src={post.image}
                      alt=""
                      style={{ height: "350px", width: "100%" }}
                    />
                    <p className="font-medium text-center">{post.caption} </p>
                    <p className="mb-4 text-sm font-normal text-center">
                      {post.description}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex justify-evenly text-black text-sm font-medium ">
                <div className="flex  item-center">
                  <span className="mr-2">
                    <ion-icon name="heart-outline"></ion-icon>{" "}
                  </span>
                  10.5k
                </div>
                <div className="flex  item-center">
                  <span className="mr-2">
                    <ion-icon name="chatbubble-outline"></ion-icon>
                  </span>
                  10.5k
                </div>
                <div className="flex  item-center">
                  <span className="mr-2">
                    <ion-icon name="navigate-outline"></ion-icon>
                  </span>
                  10.5k
                </div>
                <div className="flex  item-center">
                  <span className="mr-2">
                    <ion-icon name="bookmark-outline"></ion-icon>
                  </span>
                  10.5k
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default People;
