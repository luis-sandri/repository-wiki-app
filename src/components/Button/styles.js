import styled from 'styled-components';

export const ButtonContainer = styled.div`
    background-color: #FAFAFA;
    border: 1px solid #FAFAFA;
    border-radius: 20px;

    height: 62px;
    width: 80%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 20px;

    color: #000000;

    &: hover {
        background-color: #FAFAFA40;
        color: #FFFFFF;
        cursor: pointer;
    }
`

export default ButtonContainer;