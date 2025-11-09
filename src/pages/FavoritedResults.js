import { LongResult } from "../components/LongResult";
import { ShortResult } from "../components/ShortResult";

export const FavoritedResults = ({name, favoriteData}) => {
  // console.log("Name given: " + name)
  // console.log("Favorite Data: " + JSON.stringify(favoriteData))
  let favoriteLong = true;
  const mediaImage = new Image()
  mediaImage.src = favoriteData.image
  if (mediaImage.width > mediaImage.height){
    favoriteLong = false;
  }
  return (
    <div className= "favorited-result">
      {favoriteLong && <LongResult name={name} data={favoriteData}/>}
      {!(favoriteLong) && <ShortResult name={name} data={favoriteData}/>}
    </div>
  )
}