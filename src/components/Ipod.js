import React from "react";
import Display from "./Display.js";
import Wheel from "./Wheel.js";
import styles from "../css/ipod.module.css"

// _________importing songs images___________
import GasolinaImage from "../assets/images/songImages/gasolina.webp";
import LevitatingImage from "../assets/images/songImages/levitating.webp";
import NoLieImage from "../assets/images/songImages/no-lie.webp";
import SafariImage from "../assets/images/songImages/safari.webp";

// ___________importing songs ____________________
import GasolinaSong from "../assets/music/Gasolina.mp3";
import LevitatingSong from "../assets/music/Levitating.mp3";
import NoLieSong from "../assets/music/No-Lie.mp3";
import SerenaSafariSong from "../assets/music/Serena-Safari.mp3";


//creating arrays for menu options and music options

const mainMenuOptions = ["Cover Flow", "Music", "Games", "Settings"];
const musicMenuOptions = ["All Songs", "Artists", "Albums"];

//array for songs

const songs = [
    {
        title : "Gasolina",
        artist : "Daddy Yankee",
        image : GasolinaImage,
        song : GasolinaSong,
    },
    {
        title : "Levitating",
        artist : "Dua Lipa",
        image : LevitatingImage,
        song : LevitatingSong,
    },
    {
        title : "No-Lie",
        artist : "Sean Paul",
        image : NoLieImage,
        song : NoLieSong,
    },
    {
        title : "Safiri",
        artist : "Serena",
        image : SafariImage,
        song : SerenaSafariSong,
    },
    
];


export default class Ipod extends React.Component{

    //audioRef for play/pause button
    audioRef = React.createRef(); //can be written outside the class and inside the constructor. -- const audioRef = React.creatRef();  for outside the constructor but inside the class
    constructor(){
        super();
        //alternate way to create audioRef is : we can create it in constructor as follows
        //this.aduioRef = React.createRef();
        this.state = {
            currentScreen : "Main Menu", //The screen currently being displayed.
            selectedOption : 0,  //The option currently highlighted in the menu.
            selectedSong : 0, 
        };

    }

    // Updates the highlighted menu option based on the wheel's rotation direction.
    // Supports circular navigation between the first and last menu options.    
    handleWheelRotation = (direction) => {
        
        //  Pick the list of options for the screen currently being shown,
        //  so we know how many options there are to move through.
        let totalOptionsOfArray = [];

        if(this.state.currentScreen === "Main Menu"){
            totalOptionsOfArray = mainMenuOptions;
        } else if(this.state.currentScreen === "Music"){
            totalOptionsOfArray = musicMenuOptions;
        }

        // Do nothing if the current screen has no menu options.
        if(totalOptionsOfArray.length === 0){
            return;
        }

        // Wheel rotated clockwise: move the highlight to the next option.
        if(direction === "clockWise"){

            // Using prevState so we always work with the latest selectedOption value.
            this.setState((prevState) => {
                let newSelectedOption = prevState.selectedOption + 1;

                // Past the last option? Wrap around to the first one.
                if(newSelectedOption > totalOptionsOfArray.length-1){
                    newSelectedOption = 0;
                }
                return {
                    selectedOption : newSelectedOption,
                }
            });
        }

        // Wheel rotated anti-clockwise: move the highlight to the previous option.
        if(direction === "antiClockWise"){
            this.setState((prevState) => {
                let newSelectedOption = prevState.selectedOption - 1;

                // Before the first option? Wrap around to the last one.
                if(newSelectedOption < 0){
                    newSelectedOption = totalOptionsOfArray.length-1;
                }
                return {
                    selectedOption : newSelectedOption,
                }
            });
        }
    }


    //handling center button inside wheel
    handleCenterButtonClick = () => {
        
        if(this.state.currentScreen === "Main Menu"){
            
            let selectedItem = mainMenuOptions[this.state.selectedOption];
            this.setState(() => { //didnt passed prevState as it is not need here...
                return {
                    currentScreen : selectedItem,
                    selectedOption : 0
                }
            })

        } else if(this.state.currentScreen === "Music"){
            let selectedItem = musicMenuOptions[this.state.selectedOption];
            this.setState(() => {
                return {
                    currentScreen : selectedItem,
                    selectedOption : 0
                }
            })
        }  
    }
    
    //handling menu button
    handleMenuButtonClick = () => {
        this.setState((prevState) => {

            let elementFound = ""; // used for storing the index of the array element by comparing the currentScreen 

            if(prevState.currentScreen === "Main Menu"){
                return{
                    currentScreen : "Main Menu",
                    selectedOption : 0,
                }
            } else if(prevState.currentScreen === "All Songs" || prevState.currentScreen === "Artists" || prevState.currentScreen === "Albums"){
                elementFound = musicMenuOptions.indexOf(prevState.currentScreen);
                return{
                    currentScreen : "Music",
                    selectedOption : elementFound,
                }
            } else {
                elementFound = mainMenuOptions.indexOf(prevState.currentScreen);
 
                return{
                    currentScreen : "Main Menu",
                    selectedOption : elementFound,
                }
            }
            
        });
    }

    // handling next button click
    handleNextButtonClick = () => {
        if(this.state.currentScreen === "All Songs"){
            this.setState((prevState) => {
                
                if(	prevState.selectedSong >= songs.length - 1){
                    return{
                        selectedSong : 0
                    }
                }
                return {
                    selectedSong : prevState.selectedSong + 1,
                }
            })
        }
    }

    // handling previous button click
    handlePreviousButtonClick = () => {
        if(this.state.currentScreen === "All Songs"){
            this.setState((prevState) => {
                
                if(prevState.selectedSong <= 0 ){
                    return{
                        selectedSong : songs.length-1
                    }
                }
                return {
                    selectedSong : prevState.selectedSong - 1,
                }
            })
        }
    }

    //handling play pause button 
    handlePlayPauseButtonClick = () => {

        // console.log("this.audioRef.current", this.audioRef.current);

        if(this.state.currentScreen === "All Songs" ){
            if (this.audioRef.current.paused === true) {
                this.audioRef.current.play(); // play(), pause() are inbuilt. audio has those
            }else {
            this.audioRef.current.pause();
            }
            
        } 
    }

    render(){
        let menuOptions = [];

        let currentSong = songs[this.state.selectedSong];

        const totalSongs = songs.length;

        if(this.state.currentScreen === "Main Menu"){
            menuOptions = mainMenuOptions;
        } else if (this.state.currentScreen === "Music"){
            menuOptions = musicMenuOptions;
        }

        const displayProps = {
            menuOptions , // same as menuOptions : menuOptions
            selectedOption : this.state.selectedOption,
            currentScreen : this.state.currentScreen,
            currentSong , //same as currentSong : currentSong
            totalSongs , //same as totalSongs : totalSongs
            songNumber : this.state.selectedSong + 1, 
            selectedSong : this.state.selectedSong,
            handleNextButtonClick : this.handleNextButtonClick,
            audioRef : this.audioRef,
        }

        const wheelProps = {

            handleWheelRotation : this.handleWheelRotation,
            handleCenterButtonClick : this.handleCenterButtonClick,
            handleMenuButtonClick : this.handleMenuButtonClick,
            handleNextButtonClick : this.handleNextButtonClick,
            handlePreviousButtonClick : this.handlePreviousButtonClick,
            handlePlayPauseButtonClick : this.handlePlayPauseButtonClick,
        }
        
        
        return(
            <div className = {styles.ipod} >
                <Display {...displayProps} /> 
                <Wheel {...wheelProps} />
            </div>
        )
    }
}