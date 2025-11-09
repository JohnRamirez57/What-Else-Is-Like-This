import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addFolderToFolders, updateCurrentFolder, updateFolderName } from "../store.ts"
export const Folder = ({folderID, index, toggleButtons}) =>{
  const folders = useSelector((state) => state.similarResults.value.folders)
  // console.log("Folder Name: " + folderID)
  const dispatch = useDispatch()
  const [currentValue, setCurrentValue] = useState(folders[folderID]?.name || "Untitled Folder")
  const handleEnterPress = (e) =>{
    if (e.keyCode === 13){
      e.preventDefault();
      e.target.blur()
    } 
  }

  const handleInput = (e) =>{
    setCurrentValue(e.target.value)
  }

  const handleBlur = (e) =>{
    const divID = e.target.id
    if (!(e.target.value && e.target.value.trim())){
      e.target.value = "Untitled Folder";
    } else {
      e.target.value = currentValue;
    }
    // console.log("Div ID: " + divID)
    dispatch(updateFolderName({ folderID: divID, newName: e.target.value }))
  }
  
  const handleOpenFolder = (e) => {
    dispatch(updateCurrentFolder(e.target.id))
  }

  const handleFolderDelete = (e) => {
    const fID = e.target.id;
    dispatch(addFolderToFolders({folderID: fID, name: ""}))
  }

  return (
    <div className="folder" key={index}>
      <div className="open-folder-button-container">
        <button className="open-folder-button" onClick={(e) => {handleOpenFolder(e); toggleButtons()}} id={folderID}>📂</button>
      </div>
      <div className="folder-input-container">
        <input type="text" id={folderID} required className="folder-input" onKeyUp={handleEnterPress} onBlur={handleBlur} placeholder="Untitled" value={currentValue} onChange={handleInput}></input>
      </div>
      <div className="folder-options-container">
        <button className="folder-options-button">⋮</button>
        <div className="option-dropdown">
          <button onClick={(e) => handleFolderDelete(e)} id={folderID}>Delete</button>
        </div>
      </div>
    </div>
  )
}