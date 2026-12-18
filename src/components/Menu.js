import React from "react";
import menuStyles from "../css/menu.module.css"

export default class Menu extends React.Component{
    // constructor(){
    //     super();
    // }

    render(){
        const menuOptions = this.props.menuOptions; //array

        let selectedOption = this.props.selectedOption;
        
        const option = menuOptions.map((option, index) => { //extracting options from menu
            return <li key={index} className= {index === selectedOption ? menuStyles.selected : "" }> 
            {/* want to use selected class if index and selectedOption values are same and there is no other class in the code to put in else part
            so used "" */}
                {option}
            </li>
        })
        
        return(
            
            <div className={menuStyles.menu}>
                <h4 className= {menuStyles.heading}>{this.props.currentScreen}</h4>
                <ul>
                    {option}
                </ul>
            </div>
            
        )
    }
}