import {configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit"

interface ResultValues {
  favorites: {[key: string] : ResultItem[]},
  query: string,
  filter: string,
  folders: { [folderID: string]: { name: string, items: ResultItem[] } };
  currentFolder: string,
}

interface ResultItem {
  name?: string,
  description?: string,
  wikipediaURL?: string,
  youtubeURL?: string,
  image?: string,
}

interface ResultState {
  value: ResultValues;
}

const initialState: ResultState = {value: {favorites: JSON.parse(localStorage.getItem("favoritedMedia") || "{}"), query: "", filter: "", folders: JSON.parse(localStorage.getItem("savedFolders") || "{}"), currentFolder: ""}}

const userSlice = createSlice({
  name: "similarResults",
  initialState: initialState,
  reducers: {
    updateFavorites: (state, action: PayloadAction<{ [key: string]: ResultItem[] }>) => {
      // console.log(JSON.stringify(state.value.favorites))
      const [key, value] = Object.entries(action.payload)[0]
      // console.log(key, value)
      if (key in state.value.favorites){
        // console.log("Old Favorites: ", JSON.stringify(state.value.favorites))
        // console.log(action.payload + " exists in favorites, so it will be removed")
        delete state.value.favorites[key]
        // console.log("New Favorites: ", JSON.stringify(state.value.favorites))
      } else {
        // console.log("Adding to favorites: ", action.payload)
        state.value.favorites[key] = value
      }
      // state.value.favorites.push(action.payload);
      localStorage.setItem("favoritedMedia", JSON.stringify(state.value.favorites))
    },

    updateQuery: (state, action) => {
      state.value.query = action.payload;
    },

    updateFilter: (state, action) => {
      state.value.filter = action.payload;
    },

    updateCurrentFolder: (state, action) =>{
      state.value.currentFolder = action.payload;
      // console.log(state.value.currentFolder)
    },

    addFolderToFolders: (state, action: PayloadAction<{ folderID: string; name: string }>) => {
      const {folderID, name} = action.payload;
      console.log("Folder ID: " + folderID)
      // console.log("Name: " + name)
      if (!state.value.folders[folderID]) {
        state.value.folders[folderID] = { name, items: [] };
      } else {
        delete state.value.folders[folderID] //deletes da folder if it already exists
      }
      localStorage.setItem("savedFolders", JSON.stringify(state.value.folders))
    },

    updateFolderName: (state, action: PayloadAction<{ folderID: string; newName: string }>) => {
      const { folderID, newName } = action.payload;
      const folder = state.value.folders[folderID];
      // console.log("Updating ")
      if (!folder) {
        console.log("Not found")
        return;
      }
      folder.name = newName;
      localStorage.setItem("savedFolders", JSON.stringify(state.value.folders))
    }, 

    addFavoriteToFolder: (state, action: PayloadAction<{folderID: string, favoriteData: ResultItem}>) => {
      const { folderID, favoriteData } = action.payload;
      const specificFolder = state.value.folders[folderID];
      const mediaName = Object.keys(favoriteData)[0];
      if (!specificFolder || !mediaName) {
        // console.log("returningggggggggggggggggggggggg")
        return;
      };
      // const itemKeys = specificFolder.items.map(data => Object.keys(data)[0])
      const exists = specificFolder.items.some(item => Object.keys(item)[0] === mediaName);
      if (exists) {
        specificFolder.items = specificFolder.items.filter(item => Object.keys(item)[0] !== mediaName);
      } else {
        specificFolder.items.push(favoriteData);
      }
      localStorage.setItem("savedFolders", JSON.stringify(state.value.folders))
    }
  }
})

export const {updateQuery, updateFilter, updateFavorites, addFolderToFolders, updateFolderName, updateCurrentFolder, addFavoriteToFolder} = userSlice.actions;

export const store = configureStore({
  reducer: {
    similarResults: userSlice.reducer
  }
})