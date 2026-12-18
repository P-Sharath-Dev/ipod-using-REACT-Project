import React from "react";
import screenstyles from "../css/screen.module.css";
import MusicPlayer from "./MusicPlayer.js";

// <----- importing images ----->
import coverflow from "../assets/images/coverflow.jpeg";
import music from "../assets/images/music.jpg";
import games from "../assets/images/games.webp";
import settings from "../assets/images/settings.jpeg";
import allSongs from "../assets/images/all-songs.jpeg";
import artists from "../assets/images/artists.jpg";
import albums from "../assets/images/albums.avif"

// object for images
const menuImages = {
    "Cover Flow" : coverflow,
    "Music" : music,
    "Games" : games,
    "Settings" : settings,
    "All Songs" : allSongs,
    "Artists" : artists,
    "Albums" : albums,
}


export default class Screen extends React.Component{

        render(){
            return(
                <>
                    {((this.props.selectedItem === "All Songs")  && (this.props.isFullScreen === true)) ? 
                    <div className = {screenstyles.fullScreenImage} >
                        <MusicPlayer  currentSong = {this.props.currentSong} totalSongs = {this.props.totalSongs} songNumber = {this.props.songNumber} 
                                        handleNextButtonClick = {this.props.handleNextButtonClick} audioRef = {this.props.audioRef}/>
                        
                    </div> : 
                    <div className = {this.props.isFullScreen ? screenstyles.fullScreenImage : screenstyles.screen}>
                        <img  className = {screenstyles.menuImages} src = {menuImages[this.props.selectedItem]} alt="" />
                    </div>
                    }
                
                </>
            )
        }
}