import ProductsList from '../../components/ProductList'

import {
  useGetActionQuery,
  useGetFightQuery,
  useGetRpgQuery,
  useGetSimulationQuery,
  useGetSportsQuery
} from '../../services/api'

const Categories = () => {
  const { data: actionGames, isLoading: isLoadingAction } = useGetActionQuery()
  const { data: sportsGames, isLoading: isLoadingSports } = useGetSportsQuery()
  const { data: rpgGames, isLoading: isLoadingRpg } = useGetRpgQuery()
  const { data: simulationGames, isLoading: isLoadingSimulation } =
    useGetSimulationQuery()
  const { data: fightGames, isLoading: isLoadingFight } = useGetFightQuery()

  return (
    <>
      <ProductsList
        title="Ação"
        background="black"
        games={actionGames}
        id="action"
        isLoading={isLoadingAction}
      />
      <ProductsList
        title="RPG"
        background="gray"
        games={rpgGames}
        id="rpg"
        isLoading={isLoadingRpg}
      />
      <ProductsList
        title="Esportes"
        background="black"
        games={sportsGames}
        id="sports"
        isLoading={isLoadingSports}
      />
      <ProductsList
        title="Simulação"
        background="gray"
        games={simulationGames}
        id="simulation"
        isLoading={isLoadingSimulation}
      />
      <ProductsList
        title="Luta"
        background="black"
        games={fightGames}
        id="fight"
        isLoading={isLoadingFight}
      />
    </>
  )
}

export default Categories
