import NotesAndHonours from "../sections/Studio/NotesAndHonours"
import OperatingPrinciples from "../sections/Studio/OperatingPrinciples"
import ShortHistory from "../sections/Studio/ShortHistory"
import TheStudio from "../sections/Studio/TheStudio"
import TheTeam from "../sections/Studio/TheTeam"

function Studio() {
  return (
    <>
      <TheStudio/>
      <ShortHistory/>
      <OperatingPrinciples/>
      <TheTeam/>
      <NotesAndHonours/>
    </>
  )
}

export default Studio