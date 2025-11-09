import { useDispatch, useSelector } from "react-redux"
import { updateFavorites, addFavoriteToFolder } from "../store.ts"
export const ShortResult = ({name, data}) => {
  const dispatch = useDispatch()
  // const favorites = useSelector((state) => state.similarResults.value.favorites)
  const currentFolder = useSelector((state) => state.similarResults.value.currentFolder)
  const HandleFavoriteClick = (e) =>{
     const favoriteData = {
      [name]: {
        description: data.description,
        wikipediaURL: data.wUrl,
        youtubeURL: data.yUrl,
        image: data.image
      }
    }
    if (currentFolder){
      dispatch(addFavoriteToFolder({folderID: currentFolder, favoriteData: favoriteData }))
    } else {
      dispatch(updateFavorites(favoriteData))
    }
    // console.log("Updated favorites: ", JSON.stringify(favorites))
  }
  return (
    <div className="short-result-container" id={name}>
          <div className="short-image-result-container">
            <img className="short-image" src={data.image}></img>
            <button className="short-tab-favorite-button" onClick={(e) => HandleFavoriteClick(e)}>⭐</button>
            </div>
          <div className="short-result-links-container">
            <a href={data.wUrl} className="Wiki-anchor" target="_blank" rel="noopener noreferrer"><img src="https://upload.wikimedia.org/wikipedia/commons/6/63/Wikipedia-logo.png"></img></a>
            <a href={data.yUrl} className="YT-anchor" target="_blank" rel="noopener noreferrer"><img src="https://www.freeiconspng.com/thumbs/youtube-logo-png/hd-youtube-logo-png-transparent-background-20.png"></img></a>
          </div>
          <div className="short-result-info-container">
            <div className="short-image-name-container">
              <p className="short-image-name">{name}</p>
            </div>
            <div className="short-result-details-container">
              <div className="short-result-description-title-container">
                  <p className="short-result-description-title"><b>Description</b></p>
              </div>
              <div className="short-result-summary-container">
                  <summary className="long-result-summary">{data.description}</summary>
              </div>
            </div>
          </div>
        </div>
  )
}