import Input from "./Input";
import Button from "./Button";

import styled from "styled-components";


const Forgot = styled.p`
  text-align: right;
  font-size: 12px;
`;
const LoginForm = () => {
  return (
    <>
      <h2>Logo</h2>
      <p>Welcome back! Sign in to continue.</p>

      <Input
        label="Email"
        type="email"
        placeholder="abc@gmail.com"
      />

      <Input
        label="Password"
        type="password"
        placeholder="********"
      />

       <Forgot>Forgot password?</Forgot>

      <Button text="Log in" />
    </>
  );
};

export default LoginForm;
