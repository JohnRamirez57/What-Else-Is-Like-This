import { useDispatch, useSelector } from "react-redux"
import { addFavoriteToFolder, updateFavorites } from "../store.ts"
export const LongResult = ({name, data}) =>{
  const dispatch = useDispatch()
  const currentFolder = useSelector((state) => state.similarResults.value.currentFolder)
  const handleFavoriteClick = () => {
    // console.log("Da data: " + JSON.stringify(data))
    const favoriteData = {
      [name]: {
        description: data.description,
        wikipediaURL: data.wUrl,
        youtubeURL: data.yUrl,
        image: data.image
      }
    }
    if (currentFolder){
      dispatch(addFavoriteToFolder({folderID: currentFolder, favoriteData: favoriteData}))
    } else {
      dispatch(updateFavorites(favoriteData))
    }
  }

  return (
    <div className="long-result-container" id={name}>
          <div className="long-image-result-container">
            <button className="long-tab-favorite-button" onClick={handleFavoriteClick}>⭐</button>
            <img className="long-image" src={data.image}></img>
          </div>
          <div className="long-result-info-container">
            <div className="long-image-name-container">
              <p className="long-image-name"><b>{name}</b></p>
            </div>
            <div className="long-result-details-container">
              <div className="long-result-description-container">
                <div className="long-result-description-title-container">
                  <p className="long-result-description-title"><b>Description</b></p>
                </div>
                <div className="long-result-summary-container">
                  <summary className="long-result-summary">{data.description}</summary>
                </div>
              </div>
              <div className="long-result-links-container">
                <a href={data.wUrl} className="Wiki-anchor" target="_blank" rel="noopener noreferrer"><img src="https://upload.wikimedia.org/wikipedia/commons/6/63/Wikipedia-logo.png"></img></a>
                <a href={data.yUrl} className="YT-anchor" target="_blank" rel="noopener noreferrer"><img src="https://www.freeiconspng.com/thumbs/youtube-logo-png/hd-youtube-logo-png-transparent-background-20.png"></img></a>
              </div>
            </div>
          </div>
        </div>
  )
}