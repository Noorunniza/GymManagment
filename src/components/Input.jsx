import styled from "styled-components";

const InputGroup = styled.div`
  margin-bottom: 15px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 5px;
  font-size: 14px;
`;
const StyledInput = styled.input`
  width: 100%;
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ccc;
`;

const Input = ({ label, type, placeholder }) => {
  return (
    <InputGroup>
      <Label>{label}</Label>
      <StyledInput type={type} placeholder={placeholder} />
    </InputGroup>
  );
};

export default Input;
