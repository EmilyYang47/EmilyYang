import styled from "styled-components";

const StyledHome=styled.main`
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

// const StyledH4=styled.h4`
//     font-size: calc(2px + 1.5vh); 
// `; 

const StyledP=styled.p`
    font-size: calc(2px + 1.9vh); 
    margin-top: 0.6%;
`; 

const StyledImage=styled.img`
    max-width: 30%; 
    display: block; 
    margin: auto; 
`; 

export default function Home() {
    return (
        <>
            <title>Home | Resume</title>
            <StyledHome id="main-content">
                <StyledH2 id="main-title">Home</StyledH2>
                <br/>

                <div id="main">
                    <div id="main-image">
                        <StyledImage id="profile-image" src={`/profile.jpg`} alt="Emily Yang"/> <br/>
                    </div>

                    <div id="main-text">
                        <StyledP>
                            Hi! Welcome to my personal website. I am Emily Yang, a senior undergraduate at Boston University majoring in Data Science with a minor in Computer Science. I am passionate about building data-driven solutions, developing scalable applications, and applying machine learning techniques to solve real-world problems. I am currently seeking internship opportunities where I can contribute to innovative and impact-driven teams while continuing to grow as a developer and data scientist.
                        </StyledP>

                        <br/>

                        
                        <StyledP>
                            <b>My Contact Information: </b>
                        </StyledP>
                        <ul>
                            <li> <b>Personal Email: </b> yang.emily2017@hotmail.com </li> 
                            <li> <b>BU Email: </b> eyang4@bu.edu </li> 
                            <li> <b>LinkedIn: </b> <a href="https://linkedin.com/in/emily-yang-4092442b5" target="_blank" rel="noreferrer"> Emily Yang </a> </li> 
                            <li> <b>GitHub: </b> <a href="https://github.com/EmilyYang47" target="_blank" rel="noreferrer"> EmilyYang47 </a> </li> 
                        </ul> 

                    </div>
                </div> 
                
            </StyledHome>
        </>

    )
}