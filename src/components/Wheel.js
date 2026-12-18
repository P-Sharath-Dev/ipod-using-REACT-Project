import React from "react";
import wheelStyles from "../css/wheel.module.css";

export default class Wheel extends React.Component{
    constructor(){
        super();
        // if mouse button is pressed and dragging
        this.isDragging = false;

        // X and Y coordinates of the wheel's center relative to the viewport.
        this.centerOfX = 0;
        this.centerOfY = 0;

        //for calculating the angle 
        this.previousAngle = 0;

        this.accumulatedAngle = 0;

    }


    // ---------------------handling mouse button is pressed event
    handlePointerDown = (event) => {

        if(event.target !== event.currentTarget){
          return;
        }

          this.accumulatedAngle = 0; // setting it to 0 coz starting a new dragging


         // Enable dragging only when the primary mouse button is pressed.
        if(event.button === 0){  // 0 = Left button, 1 = Middle button(means scroll wheel), 2 = Right button... there are default mouse button mappings in the browser.

            this.isDragging = true;
            
            // setPointerCapture() Capture the pointer so the wheel continues receiving pointer events
            // even when the pointer moves outside the wheel during dragging.
            // This ensures pointerup is detected and prevents unwanted rotation after release.
            event.currentTarget.setPointerCapture(event.pointerId); //event.pointerId identifies the active pointer. 
            
        }

       //getBoundingClientRect is built-in DOM method that returns the element's position
        // and dimensions (left, top, width, height, etc.).

       const wheelPositionAndDimensions = event.currentTarget.getBoundingClientRect();

       //finding  x axis coordinates in wheel
       this.centerOfX = wheelPositionAndDimensions.left + (wheelPositionAndDimensions.width / 2);

       //finding y-axix  coordinates in wheel
       this.centerOfY = wheelPositionAndDimensions.top + (wheelPositionAndDimensions.height / 2);

        //console.log("this.centerOfX :- ", this.centerOfX);
        //console.log("this.centerOfY :- ", this.centerOfY);

        //console.log("getBoundingClientRect",event.currentTarget.getBoundingClientRect());

       this.previousAngle = this.calculatePointerAngle(event);

    }


    //----------------------- handling mouse curson moves on the wheel event
    onPointerMove = (event) => {
        
        //setting is dragging to true...
       if (this.isDragging === true) {
        const currentAngleInDegrees = this.calculatePointerAngle(event);

        let angleDifference = currentAngleInDegrees - this.previousAngle;
        

        if(angleDifference < -180){
            angleDifference = angleDifference + 360;
        }else if (angleDifference > 180){
            angleDifference = angleDifference - 360;
        }

        this.accumulatedAngle = angleDifference + this.accumulatedAngle;


        this.previousAngle = currentAngleInDegrees;

        while (this.accumulatedAngle >= 40) {
            this.props.handleWheelRotation("clockWise");
            this.accumulatedAngle = this.accumulatedAngle - 40;
        }
        while (this.accumulatedAngle <= -40) {
             this.props.handleWheelRotation("antiClockWise");
            this.accumulatedAngle = this.accumulatedAngle + 40;
        }
    
       }
    }

    //-----------------------------handling  event when mouse button is released.
    handlePointerUp = (event) => {

        //stopping dragging feature
        this.isDragging = false;
    }

    //funciton for calculating the pointer angle so that we can choose option in menu based on the angle rotated on the wheel
    calculatePointerAngle(event){

        //finding the pointers horizontal position in wheel
        const pointerXFromCenter = event.clientX - this.centerOfX;
        
        
        //finding the pointers vertical position in wheel
        const pointerYFromCenter = event.clientY - this.centerOfY;  


        // --->Math.atan2(y, x) calculates the pointer's angle and gives output in radians.
        const currentAngle = Math.atan2(pointerYFromCenter , pointerXFromCenter); //we get output in radians not in degrees.

        //converting currentAngle from radians to degrees
        const currentAngleInDegrees = currentAngle * 180 / Math.PI;

        return currentAngleInDegrees;

    }

    //---------------------------------handling center button inside the wheel
    onCenterButtonClick = ((event) => {

         this.props.handleCenterButtonClick();
        
    })
    
    //onClick for menu button
    onMenuButtonClick = (event) => {
        this.props.handleMenuButtonClick()
    }

    //onClick for previous button
    onPreviousButtonClick = (event) => {
        this.props.handlePreviousButtonClick();
    }

    //onClick for next button
    onNextButtonClick = (event) => {
        this.props.handleNextButtonClick();
    }

    //onClick for play/pause button
    onPlayPauseButtonClick = () => {
        this.props.handlePlayPauseButtonClick();
    }

    render(){
        return(
            
            <div className={wheelStyles.wheel} onPointerDown = {this.handlePointerDown} onPointerMove = {this.onPointerMove} onPointerUp = {this.handlePointerUp}>

                 {/* Wheel buttons */}
                <button className = {wheelStyles.menuButton} onClick = {this.onMenuButtonClick} ><i>Menu</i></button>
                <button className = {wheelStyles.prevButton} onClick = {this.onPreviousButtonClick}><i className="fa-solid fa-backward-fast"></i></button>
                <button className = {wheelStyles.nextButton} onClick = {this.onNextButtonClick}><i className="fa-solid fa-forward-fast"></i></button>
                <button className = {wheelStyles.playPauseButton} onClick = {this.onPlayPauseButtonClick} ><i className="fa-solid fa-play"></i><i className="fa-solid fa-pause"></i></button>

                {/* Center button for selecting a menu option */}
                <div className = {wheelStyles.centerButton} onClick = {this.onCenterButtonClick}></div>
            </div>
            
        )
    }
}