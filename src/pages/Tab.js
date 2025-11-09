import { useEffect, useRef, useState } from "react"
import menuIcon from "../images/menu-tab2.png"
import { useSelector, useDispatch } from "react-redux"
import { FavoritedResults } from "./FavoritedResults"
import { TabFolders } from "./TabFolders"
import { addFolderToFolders, updateCurrentFolder } from "../store.ts"
export const Tab = () =>{
  const dispatch = useDispatch()
  const inFolderRef = useRef(false)
  const tabRef = useRef(false)
  const [infoToggled, setInfoToggled] = useState(false)
  const currentFolder = useSelector((state) => state.similarResults.value.currentFolder)
  const folders = useSelector((state) => state.similarResults.value.folders)
  const favoritedMedia = useSelector((state) => state.similarResults.value.favorites)
  const savedFolders = useSelector((state) => state.similarResults.value.folders)
  // console.log("Favorited Media: \n", JSON.stringify(favoritedMedia))
  const updateTabToggle = () =>{
    tabRef.current = !tabRef.current
    document.getElementById("tb").classList.toggle("toggled-tab")
    document.getElementById("tabBtn").classList.toggle("activeTabButton")
    document.getElementById("tbContainer").classList.toggle("active-container")
  }
  // const folderContainer = document.querySelector(".folders-container")

  useEffect(() => {
    document.querySelector(".back-folder-button").disabled = true;
  }, [])

  const handleButtonFolderFunctionality = () => {
    const folderButton = document.querySelector(".add-folder-button")
    const backButton = document.querySelector(".back-folder-button")
    inFolderRef.current = !(inFolderRef.current)
    folderButton.classList.toggle("enabled")
    folderButton.classList.toggle("disabled")
    backButton.classList.toggle("enabled")
    backButton.classList.toggle("disabled")
    if (inFolderRef.current) { //if user in folder, disable add folder button and enable back button
      folderButton.disabled = true;
      backButton.disabled = false;
    } else {
      folderButton.disabled = false;
      backButton.disabled = true;
    }
  }

  function generateRandomString(length) {
    return Math.random().toString(36).substring(2, length + 2);
  }

  const addFolder = () => {
    // console.log("Current Folder: " + currentFolder)
    let randomID = generateRandomString(10);
    const existingID = Object.keys(savedFolders)
    while (existingID.includes(randomID)) {
      randomID = generateRandomString(10);
    }

  dispatch(addFolderToFolders({ folderID: randomID, name: "Untitled Folder" }));
    // folderContainer.appendChild(<div className="folder"></div>)
    // const folder = document.createElement("div");
    // folder.className = "folder";
    // folderContainer.appendChild(folder);
  }

  const handleBackPress = () =>{
    // console.log("Current Folder: " + currentFolder)
    dispatch(updateCurrentFolder(""))
    handleButtonFolderFunctionality()
  }

  const handleInfoClick = (e) => {
    const button = e.target;

    button.classList.toggle("activatedInfo")
    setInfoToggled((prev) => !prev)
  }

  return (
  <div className="tab-container" id="tb">
    <div className="tab-button-container" id="tbContainer">
    <button className="tab-button" onClick={updateTabToggle} id="tabBtn"><img src={menuIcon} className="button-img"></img></button>
    </div>
    <div className="folder-controls-container">
      <div className="folder-controls-section">
        <div className="folder-controls-title-container">
          <p className="folder-controls-title">Folder Controls</p>
        </div>
        <div className="folder-controls-buttons">
          <button className="add-folder-button enabled" onClick={addFolder}>+</button>
          <button className="back-folder-button disabled" onClick={handleBackPress}>⬅</button>
          <div className="info-button-container">
            <button className="info-folder-button" onClick={(e) => handleInfoClick(e)}>i</button>
            {infoToggled && (
              <div className="info-text-container">
                <p className="info-text">Favorite media while having a folder open to save it to the opened folder</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
    <div className="favorited-container">
      <TabFolders toggleButtons={handleButtonFolderFunctionality}/>
      {(Object.keys(favoritedMedia).length === 0 && !currentFolder) && <p style={{color: "#00D9FF"}}>No Non-Folder Favorited Media</p>}
      {(Object.keys(favoritedMedia).length > 0 && !currentFolder) && Object.keys(favoritedMedia).map((name, index) => (
        <FavoritedResults name={name} favoriteData={favoritedMedia[name]} key={index}/>
      ))}
      {(currentFolder && currentFolder.trim() !== "") &&
        Object.entries(folders[currentFolder]?.items || {}).map(([key, data], index) => (
          <FavoritedResults
            name={Object.keys(folders[currentFolder]?.items[key])[0]}
            favoriteData={folders[currentFolder]?.items[key][Object.keys(folders[currentFolder]?.items[key])[0]]}
            key={index}
          />
      ))}
      {(currentFolder && folders[currentFolder].items.length == 0) && <h1 className="no-folder-media">No favorited media in this folder</h1>}
    </div>
  </div>
  )
}