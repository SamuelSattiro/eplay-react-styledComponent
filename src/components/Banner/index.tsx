import Tag from '../Tag'
import Button from '../Button'
import { useGetFeatureGameQuery } from '../../services/api'
import { Image, Prices, Title } from './styles'
import { parceToBrl } from '../../utils'
import Loader from '../Loader'

const Banner = () => {
  const { data: destaque } = useGetFeatureGameQuery()

  if (!destaque) {
    return <Loader />
  }

  return (
    <Image style={{ backgroundImage: `url(${destaque.media.cover})` }}>
      <div className="container">
        <Tag size="big">Destaque do dia</Tag>
        <div>
          <Title>{destaque.name}</Title>
          <Prices>
            De <span>{parceToBrl(destaque.prices.old)}</span> <br />
            por apenas {parceToBrl(destaque.prices.current)}
          </Prices>
        </div>
        <Button
          type="link"
          to={`/product/${destaque.id}`}
          title="Clique aqui para aproveitar esta oferta"
        >
          Aproveitar
        </Button>
      </div>
    </Image>
  )
}

export default Banner
