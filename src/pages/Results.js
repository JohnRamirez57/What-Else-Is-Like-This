import { CreateResult } from "../components/CreateResult"
import {useEffect, useState} from "react"
import {useDispatch, useSelector} from "react-redux"
import { useSearchSimilarShows } from "../components/RetrieveData"

export const Results = ({filter}) => {
  const {shows, isLoading, isError, searchSimilarShows} = useSearchSimilarShows();
  const [cleanedData, setCleanedData] = useState([])
  const [imageModal, setImageModal] = useState(null)
  // const dispatch = useDispatch();
  // console.log("Results has received filter: " + filter)
const handleClick = (e) => {
    if (e.target.tagName === "IMG" && e.target.classList.contains("result-img")) {
      setImageModal(e.target.src)
    }
  }

  const shuffleArray = (array) => {
    let currentIndex = array.length;
    let randomIndex;
    const shuffled = [...array]

    while (currentIndex !== 0){
      randomIndex = Math.floor(Math.random() * currentIndex)
      currentIndex--;

      [shuffled[currentIndex], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[currentIndex]]
    }

    return shuffled;
  }

  const query = useSelector((state) => state.similarResults.value.query)
  const filterInStore = useSelector((state) => state.similarResults.value.filter)
  useEffect(() => {
    if (!query || !query.trim()) return /*console.log("No query to search")*/;
    // console.log("Updating query stuff")
    searchSimilarShows(query, filter)
  }, [query, filterInStore])

  const getWikipediaTitle = (url) => {
    if (url === null) return null;
    const match = url.match(/\wiki\/(.+)$/)
    if (!match) return null;
    return decodeURIComponent(match[1])
  }

  const getYoutubeID = (yUrl) => {
    if (yUrl === null) return null;
    const index = yUrl.indexOf("=")
    return yUrl.substring(index + 1);
  }

  const getYoutubeThumbnail = (yUrl) => {
    if (!yUrl) return "https://picsum.photos/200/300"
    return `https://img.youtube.com/vi/${getYoutubeID(yUrl)}/hqdefault.jpg`
  }

  const getWikiPhoto = async (wikipediaURL) => {
    if (!getWikipediaTitle(wikipediaURL)) return null;
    
    const encodedURL = encodeURIComponent(getWikipediaTitle(wikipediaURL));
    const apiURL = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodedURL}`;
    
    try {
      const res = await fetch(apiURL);
      const data = await res.json();
      return data.originalimage?.source || null;
    } catch (error) {
      console.error(error);
      return null;
    }
  }

useEffect(() => {
  setCleanedData([]);
  // console.log("Shows before shuffle: ", shows)
  const shuffledShowed = shuffleArray(shows)
  // console.log("Shows after shuffle: ", shuffledShowed)
  shuffledShowed.forEach(async (show) => {
    const dataImage = await getWikiPhoto(show.wUrl)
    const thumbnail = dataImage != null ? dataImage : getYoutubeThumbnail(show.yUrl) || "https://picsum.photos/200/300"
    // console.log(`${show.name}'s info: `, JSON.stringify(show))
    const data = {
      name: show.name,
      description: show.description,
      wUrl: show.wUrl || "N/A",
      yUrl: show.yUrl || "N/A",
      image: thumbnail
    }
    setCleanedData(prev => [...prev, data])
  })
  }, [shows]);

  return (
    <>
      <div className="results-container" onClick={handleClick}>
        {/* {isLoading && <p>Loading</p>}
        {isError && <p>Couldn't find anything</p>} */}
        {(cleanedData.length === 0) && <img src="https://images.emojiterra.com/mozilla/512px/1f50e.png" className="searchless-image"></img>}
        {(cleanedData.length > 0 && (!isLoading && !isError)) && cleanedData.map((media, index) => (
          <CreateResult result={media} index={index} key={index}/>
        ))}

        {isLoading && <p className="loading-text">Loading...</p>}
        {isError && <p className="error-text">No Results Found</p>}
      </div>
      {imageModal && (
        <div className="image-modal" onClick={() => setImageModal(null)}>
          <img src={imageModal} alt="zoomed"></img>
        </div>
      )}
    </>
  );
}