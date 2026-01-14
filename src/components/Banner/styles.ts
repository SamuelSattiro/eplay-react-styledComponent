import styled from 'styled-components'
import { TagContainer } from '../Tag/style'
import { colors } from '../../styles'

export const Image = styled.div`
  position: relative;
  width: 100%;
  height: 560px;
  display: block;
  background-repeat: no-repeat;
  font-weight: bold;
  background-size: cover;

  .container {
    z-index: 1;
    position: relative;
    padding-top: 340px;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
  }

  ${TagContainer} {
    position: absolute;
    top: 32px;
  }

  &::after {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    background: ${colors.blackTrans};
    content: '';
  }
`
export const Title = styled.h2`
  font-size: 36px;
  max-width: 450px;
`
export const Prices = styled.p`
  font-size: 24px;
  margin-top: 24px;

  span {
    text-decoration: line-through;
  }
`
