import styled, {css}  from 'styled-components';

export const ButtonContainer = styled.button`
    background: #565656;
    border: none;
    border-radius: 22px;
    position: relative;

    color: #FFFFFF;
    padding: 5px 12px;
    min-width: 120px;
    width: 100%;
    
    margin-left: 20px;
    font-size: 16px;
    ${({variant}) => variant !== "primary" && css`
        width: 177px;
        height: 33px;
        margin:0;
        
        background: #E4105D;

        &::after {
            content: '';
            position: absolute;
            border: 1px solid #E4105D;
            top: -5px;
            left: -6px;
            width: calc(100% + 10px);
            height: calc(100% + 10px);
            border-radius: 22px;
        }
    `}
`