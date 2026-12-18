// import React from "react";

// export default class MusicPlayer extends React.Component{}
import musicPlayerStyles from "../css/musicPlayer.module.css"

import { Component } from "react";

export default class MusicPlayer extends Component {
    constructor(){
        super();
        this.state = {
            currentTime : 0, 
            duration : 0,
        }
    }
    
    //for setting the song duration which is now playing
    handleSongLoadedMetadata = (event) => {
        // console.log("song durationg :- ",event.target.duration);
        this.setState({
            duration : event.target.duration,
        });
    }

    //for getting the current time of the song which is playing
    handleSongTimeUpdate = (event) => {
        // console.log("current time of the song :- ", event.target.currentTime);
        this.setState({
            currentTime : event.target.currentTime,
        })
    }

    //we get time in seconds format and changing it to 00:00 format
    formatTime = (time) => {
        let timeInMinutes = Math.floor(time / 60);
        let secondsLeftAfterConvertingToMinutes = Math.floor(time % 60);
        
        return (`${String(timeInMinutes).padStart(2,"0")} : ${String(secondsLeftAfterConvertingToMinutes).padStart(2,"0")}`); //00 : 00 format. padStart is a string method so convert number to string befor using
        
    }

    

    render(){
        return (
                <div className = {musicPlayerStyles.container}>
                    <div className = {musicPlayerStyles.songData}>
                        <div className = {musicPlayerStyles.songImage}>
                            <img src = {this.props.currentSong.image} alt="" />
                        </div>
                        <div className = {musicPlayerStyles.currentSongData}>
                            <p>{this.props.songNumber} of {this.props.totalSongs}</p>
                            <h2>{this.props.currentSong.title}</h2>
                            <h5>{this.props.currentSong.artist}</h5>
                        </div>
                    </div>
                    <div className = {musicPlayerStyles.songBar}>
                        {/* "value" means current time where song is at (ex: 00:45 ) and "max" means duration of song */}
                        <progress value = {this.state.currentTime} max = {this.state.duration}></progress> 
                        <div className = {musicPlayerStyles.songTime}>
                            <span>{this.formatTime(this.state.currentTime)}</span><span>{this.formatTime(this.state.duration)}</span>
                        </div>
                        <audio src={this.props.currentSong.song} onLoadedMetadata = {this.handleSongLoadedMetadata} onTimeUpdate = {this.handleSongTimeUpdate}
                                onEnded = {this.props.handleNextButtonClick} autoPlay ref = {this.props.audioRef}></audio>
                    </div>
                </div>
            )
    }
}