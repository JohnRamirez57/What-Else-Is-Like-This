import { useState, useEffect, useRef } from "react";
import { Results } from "./Results";
import { updateQuery, updateFilter, updateCurrentFolder } from "../store.ts";
import {useDispatch, useSelector} from "react-redux"
import { Tab } from "./Tab.js";

export const Home = () => {
  const dispatch = useDispatch();
  const [currentFilter, setCurrentFilter] = useState("movie")
  const [isTyping, setIsTyping] = useState(false);
  const [currentPlaceholder, setCurrentPlaceholder] = useState("I want something like...")
  const [currentQuery, setCurrentQuery] = useState(null)
  const intervalRef = useRef(null);
  const searchedQuery = useSelector((state) => state.similarResults.value.query)
  const filterInStore = useSelector((state) => state.similarResults.value.filter)

  useEffect(() => {
    dispatch(updateCurrentFolder(""))
    console.log()
  }, [])

  // useEffect(() => {
  //   console.log("Current Filter is now: " + currentFilter)
  // }, [currentFilter])

  const handleMouseEnter = () => {
    if (isTyping) return;    
    setIsTyping(true);

    const placeholderVariations = ["I want a song like...", "I want a movie like...", "I want a show like..."];
    let currentVariation = 0;
    let index = 0;
    let isBuilding = true; 
    let pauseCounter = 0;

    intervalRef.current = setInterval(() => {
      const variation = placeholderVariations[currentVariation % placeholderVariations.length];

      if (isBuilding) {
        if (index < variation.length) {
          setCurrentPlaceholder(variation.slice(0, index + 1));
          index++;
        } else {
          // Pause at full text (15 cycles => 1.5 seconds)
          pauseCounter++;
          if (pauseCounter >= 15) {
            isBuilding = false;
            pauseCounter = 0;
          }
        }
      } else {
        if (index > 0) {
          setCurrentPlaceholder(variation.slice(0, index - 1));
          index--;
        } else {
          isBuilding = true;
          currentVariation++;
          if (currentVariation >= placeholderVariations.length) {
            clearInterval(intervalRef.current);
            setCurrentPlaceholder("I want something like...");
            setIsTyping(false);
          }
        }
      }
    }, 100);
  };

  const handleMouseLeave = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setCurrentPlaceholder("I want something like...")
    setIsTyping(false)
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);


  const handleSearch = () =>{
    const query = currentQuery;
    if (!query || !query.trim()) return;
    if ((currentQuery === searchedQuery && currentFilter !== filterInStore) || (currentQuery !== searchedQuery)){
      // console.log("Dispatching new query and filter to store")
      dispatch(updateQuery(query));
      dispatch(updateFilter(currentFilter));
    }
  }

  const updateCurrentQuery = (e) =>{
    setCurrentQuery(e.target.value)
  }

  const checkKey = (e) =>{
    if (e.key === "Enter"){
      handleSearch()
    }
  }

  return (
  <div>
    <Tab/>
    <div className="header-container">
      <div className="show-off-container">
        <div className="watch-any-container">
          <p className="watch-text"><b>What else is like this</b></p>
        </div>
        <div className="scrolling-text-container">
          <p id="scrolling-text" className="scroll"><b>media<br/>movie<br/>show<br/>song</b></p>
        </div>
        <div className="punc-container">
          <p className="punc-text"><b>?</b></p>
        </div>
      </div>
      <div className="search-container">
        <input id="query-field" type="text" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} placeholder={currentPlaceholder} onKeyDown={(e) => checkKey(e)} onChange={(e) => updateCurrentQuery(e)}/>
        <button id="submit-query" onClick={handleSearch}>🔍</button>
        <div className="filter-container">
          <label className="filter-label" htmlFor="filter-menu">Filter</label>
          <select id="filter-menu" onChange={(e) => setCurrentFilter(e.target.value)}>
            <option value="movie">Movie</option>
            <option value="book">Book</option>
            <option value="game">Game</option>
            <option value="music">Music</option>
            <option value="podcast">Podcast</option>
          </select>
        </div>
      </div>
    </div>
    <Results filter={currentFilter}/>
  </div>
  )
}