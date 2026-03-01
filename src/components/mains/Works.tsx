import styled from "styled-components";

const StyledSkills=styled.main`
    height: 100vh;
    width: 70%;
    margin: auto; 
    padding-top: 4%; 

    @media  screen and (max-width: 1000px){
        width: 100%;
    } 
`;

const StyledH2=styled.h2`
    font-size: calc(2px + 4vh); 
    color: rgb(214, 81, 19); 
`; 

const StyledP=styled.p`
    font-size: calc(2px + 2.3vh); 
    margin-top: 0.6%;
`; 


export default function Works() {
    return (
        <>
            <title>Works | Resume</title>
            <StyledSkills id="main-content">
                <StyledH2 id="main-title">Work Experience</StyledH2>
                <br/>

                <div id="main">
                    <StyledP> <b><em>Teaching Assistant/Course Assistant</em></b>-- Faculty of Computing & Data Sciences, Boston University </StyledP> 
                    <StyledP> <u>DS 340 Intro to Machine Learning and AI</u>: September 2025-Present </StyledP> 
                    <ul>
                        <li> <StyledP>Hold office hours, respond to student messages, and grade assignments. </StyledP> </li> 
                    </ul> 
                    <StyledP> <u>DS 310 Data Mechanics</u>: September 2025-December 2025 </StyledP> 
                    <ul>
                        <li> <StyledP>Construct course materials, respond to student messages, lead discussion sessions, hold office hours, and grade assignments. </StyledP> </li> 
                    </ul> 
                    <br/> 

                    <StyledP> <b><em>Secretary</em></b>-- Neighborhood Council (NHC), Boston University </StyledP> 
                    <StyledP> September 2023-May 2024 </StyledP> 
                    <ul>
                        <li> <StyledP>Represented over 3,000 residents during Executive Board meetings. </StyledP> </li> 
                        <li> <StyledP>Helped to plan and execute events/activities sponsored and hosted by the NHC; kept track of all neighborhood events and updated the events calendar accordingly. </StyledP> </li>     
                        <li> <StyledP>Assisted to manage over $26,000 funds; evaluated the founding requests from resident assistants (RAs). </StyledP> </li>  
                    </ul> 
                    <br/> 

                    <StyledP> <b><em>Office Assistant</em></b>-- Faculty of Computing & Data Sciences, Boston University </StyledP> 
                    <StyledP> January-May 2023 </StyledP> 
                    <ul> 
                        <li> <StyledP>Served as the first point of contact for visitors and coordinating miscellaneous tasks among departments. </StyledP> </li> 
                        <li> <StyledP>Help to prepare for the meetings and events. </StyledP> </li> 
                    </ul> 
                </div> 
            </StyledSkills>
        </>

    )
}