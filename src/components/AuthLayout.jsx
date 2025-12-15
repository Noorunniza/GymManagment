import styled from "styled-components";
import bgImage from "../assets/images.jpg";


const Wrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;

  background-image: url(${bgImage});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  font-family: Arial, sans-serif;
`;


const Container = styled.div`
  background: white;
  width: 400px;
  padding: 40px;
  margin-left: 80px;
  border-radius: 10px;
`;

const AuthLayout = ({ children }) => {
  return (
    <Wrapper>
      <Container>{children}</Container>
    </Wrapper>
  );
};

export default AuthLayout;
