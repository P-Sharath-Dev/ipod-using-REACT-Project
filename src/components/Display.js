import React from "react";
import Menu from "./Menu.js";
import Screen from "./Screen.js";
import styles from "../css/display.module.css"

export default class Display extends React.Component{
    

    render(){

        const{menuOptions, selectedOption, currentScreen} = this.props;
        return(
        
                <div  className = {styles.display}>

                    {/* menu component */}
                    {(currentScreen === "Main Menu" || currentScreen === "Music") && <Menu menuOptions = {menuOptions} 
                                        selectedOption = {selectedOption}
                                        currentScreen = {currentScreen} ></Menu> 
                    } 
                    

                    {/* {(currentScreen === "Main Menu" || currentScreen === "Music") ? 
                                                           <Screen selectedItem = {menuOptions[selectedOption]}></Screen> : 
                                                           <Screen selectedItem = {currentScreen}></Screen>} */}

                        {/* created isFullScreen and passing it as prop with value based on the condition */}
                     <Screen isFullScreen = {(currentScreen === "Main Menu" || currentScreen === "Music") ? false : true}
                             selectedItem = {(currentScreen === "Main Menu" || currentScreen === "Music") ?
                                            menuOptions[selectedOption]
                                            : currentScreen
                     } currentSong = {this.props.currentSong} totalSongs = {this.props.totalSongs} songNumber = {this.props.songNumber} selectedSong = {this.props.selectedSong}
                     handleNextButtonClick = {this.props.handleNextButtonClick} audioRef = {this.props.audioRef}></Screen>
                     
                </div>
            
        )
    }
}