import { useDispatch, useSelector } from "react-redux";
import { addFavoriteToFolder, updateFavorites } from "../store.ts";

export const CreateResult = ({result, index}) =>{
  const dispatch = useDispatch()
  const currentFolder = useSelector((state) => state.similarResults.value.currentFolder)
  let imageClasses = "result-img "
  const mediaImage = new Image()
  mediaImage.src = result.image
  if (mediaImage.width > mediaImage.height){
    imageClasses += "youtube-image"
  }

  const handleToggleFavorite = (e) =>{
    const button = e.target;
    const parentDivID = button.closest(".result").id
    const data = {[parentDivID]: {
      description: result.description,
      image: result.image,
      yUrl: result.yUrl,
      wUrl: result.wUrl,
    }}
    // console.log("Handled Toggle Favorite")
    // console.log("In a folder: " + currentFolder !== "")
    if (currentFolder){
      dispatch(addFavoriteToFolder({folderID: currentFolder, favoriteData: data }))
    } else {
      dispatch(updateFavorites(data))
    }
  }
  
  const titleLength = result.name.length
  const fontSize = titleLength < 15 ? '1.8rem' : titleLength < 30 ? '1.4rem' : '1rem';

  return (
    <div className="result" key={index} id={result.name}>
      <div className="result-img-container">
        <div className="favorite-button-container">
          <button className="favorite-button" onClick={(e) => handleToggleFavorite(e)}>🌟</button>
        </div>
        <img className={imageClasses} src={result.image} alt={result.name + " Thumbnail"}></img>
      </div>
      <div className="result-info-container">
        <div className="result-name-container">
          <p className="result-name" style={{fontSize}}><b>{result.name}</b></p>
        </div>
        {(!result.description && !(result.wUrl !== "N/A" && result.yUrl !== "N/A")) && <p className="infoless-message">No Info Found</p>}
        {result.description && (
        <div className="description-container">
          <div className="details-container">
            <summary className="summary-text"><h3>Summary</h3></summary>
            <p className="summary-description">{result.description}</p>
          </div>
        </div>
        )}
        <div className="logos-container">
          {result.wUrl !== "N/A" && <a href={result.wUrl} className="Wiki-anchor" target="_blank" rel="noopener noreferrer"><img src="https://upload.wikimedia.org/wikipedia/commons/6/63/Wikipedia-logo.png"></img></a>}
          {result.yUrl !== "N/A" && <a href={result.yUrl} className="YT-anchor" target="_blank" rel="noopener noreferrer"><img src="https://www.freeiconspng.com/thumbs/youtube-logo-png/hd-youtube-logo-png-transparent-background-20.png"></img></a>}
          {!(result.yUrl !== 'N/A' && result.wUrl !== 'N/A') && <p className="linkless-message">No Links Found</p>}
        </div>
      </div>
    </div>
  )
}