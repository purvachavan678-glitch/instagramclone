import Input from '../../component/Input';
import Button from '../../component/Button';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Form = ({ isSignInPage = false }) => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    ...(!isSignInPage && { username: '' }),
    email: '',
    password: '',
  });

  //console.log('data',data);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        `http://localhost:8000/api/${isSignInPage ? 'login' : 'register'}`,
        {
          method: 'POST',
          headers: {
            "Content-Type" : 'application/json',
          },
          body: JSON.stringify({ ...data })
        }
      );

    
      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }

      const result = await res.json();
      console.log(result, 'Result from server'); 

      if (isSignInPage && res.ok) {
        const { token, user } = result;

        if (token && user) {
          console.log('Token:', token, 'User:', user); 
          console.log(token,'response');
          localStorage.setItem('user:token', token);

          
          navigate('/');
          console.log("Navigation successful!"); 
        } else {
          console.error("Login response missing token or user data:", result);
        }
      } else {
        console.log(result, 'Registration successfull');
      }
    } catch (error) {
      console.error("Fetch error:", error.message || error);
    }
    finally {
      console.log("Request completed"); 
    }
  };

  return (
    <div className='bg-[#d2cfdf] h-screen w-full flex justify-center items-center'>
      <div className='h-[600px] w-[800px] bg-white flex justify-center items-center'>
        <div className={`h-full w-full flex flex-col justify-center items-center ${!isSignInPage && 'order-2'}`}>
          <div className='text-3xl'>WELCOME {isSignInPage && 'BACK'}</div>
          <div className='mb-[50px]'>
            PLEASE {isSignInPage ? 'LOGIN' : 'REGISTER'} TO CONTINUE
          </div>
          <form className="w-[350px]" onSubmit={(e)=> handleSubmit(e)}>
            {!isSignInPage && (
              <Input
                label="Username"
                type="text"
                placeholder="Enter your username"
                value={data.username}
                onChange={(e) => setData({ ...data, username: e.target.value })}
              />
            )}
            <Input
              label="Email"
              type="text"
              placeholder="Enter your email"
              value={data.email}
              onChange={(e) => setData({ ...data, email: e.target.value })}
            />
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={data.password}
              onChange={(e) => setData({ ...data, password: e.target.value })}
            />

            <Button type="submit" label={isSignInPage ? " LOGIN " : " REGISTER "} className="my-5" />
            <div
              className="cursor-pointer text-md hover:text-blue-700 underline"
              onClick={() => navigate(isSignInPage ? "/account/signup" : "/account/signin")}
            >
              {isSignInPage ? "Create new account" : "Sign in"}
            </div>
          </form>
        </div>
        <div className={`h-full w-full bg-gray-400 ${!isSignInPage && 'order-1'}`} />
      </div>
    </div>
  );
};

export default Form;
