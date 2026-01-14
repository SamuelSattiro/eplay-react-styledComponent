import styled from 'styled-components'
import { colors } from '../../styles'
import { TagContainer } from '../Tag/style'

export const Banner = styled.div`
  position: relative;
  display: block;
  width: 100%;
  height: 480px;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  padding-top: 16px;

  &::after {
    content: '';
    position: absolute;
    background: ${colors.blackTrans};
    inset: 0;
  }

  ${TagContainer} {
    margin-right: 8px;
  }

  .container {
    z-index: 1;
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
    justify-content: space-between;
  }
`
export const Infos = styled.div`
  padding: 16px;
  background-color: ${colors.blackTrans};
  max-width: 290px;
  font-weight: bold;

  h2 {
    font-size: 32px;
  }

  p {
    font-size: 18px;
    margin: 16px 0;

    span {
      text-decoration: line-through;
    }
  }
`
