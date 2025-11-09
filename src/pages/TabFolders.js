import { useSelector } from "react-redux"
import { Folder } from "../components/Folder"
export const TabFolders = ({toggleButtons}) => {
  const savedFolders = useSelector((state) => state.similarResults.value.folders)
  const currentFolder = useSelector((state) => state.similarResults.value.currentFolder)
  return (
  <div> 
  {(Object.keys(savedFolders).length > 0 && !currentFolder) && Object.keys(savedFolders).map((folderID, index) => (
    <Folder folderID={folderID} index={index} toggleButtons={toggleButtons} key={index}/>
    ))}
  </div>
)
}