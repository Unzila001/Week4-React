import {useForm} from '../hooks/formHooks';
import {useAuthentication} from '../hooks/apiHooks';
import {useNavigate} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';

const LoginForm = () => {
  const initValues = {
    username: '',
    password: '',
  };

  const {handleLogin} = useUserContext();

  const {postLogin} = useAuthentication();
  const navigate = useNavigate();

  const doLogin = async () => {
    await handleLogin(inputs);
  };

  const {inputs, handleInputChange, handleSubmit} = useForm(
    doLogin,
    initValues,
  );

  return (
    <>
      <h1 className="text-3xl font-bold my-5">Login</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-[#666666] p-6 rounded-lg max-w-md space-y-4"
      >
        <div>
          <label className="block font-bold mb-2" htmlFor="loginuser">
            Username
          </label>
          <input
            className="w-full bg-white text-black border rounded-md p-2"
            name="username"
            type="text"
            id="loginuser"
            onChange={handleInputChange}
            autoComplete="username"
          />
        </div>
        <div>
          <label className="block font-bold mb-2" htmlFor="loginpassword">
            Password
          </label>
          <input
            className="w-full bg-white text-black border rounded-md p-2"
            name="password"
            type="password"
            id="loginpassword"
            onChange={handleInputChange}
            autoComplete="current-password"
          />
        </div>
        <button
          type="submit"
          className="bg-[#bdefff] text-black px-5 py-2 rounded-md cursor-pointer hover:bg-[#79d7f5]"
        >
          Login
        </button>
      </form>
    </>
  );
};

export default LoginForm;
