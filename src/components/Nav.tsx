import {Link} from "react-router";
import styled from "styled-components";



const StyledLink = styled(Link)`
    text-decoration: none;      
    color: whitesmoke;
    display: block;             
`;

const StyledNav=styled.nav`
    background-color: rgb(249, 220, 219); 
    width: 14%;
    
    @media screen and (max-width: 1000px) {
        width: 100%;
    }
`;

const StyledList=styled.ul`
    padding-left: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    
    @media screen and (max-width: 1000px){
        flex-direction: row;
    }
    
`;

const StyledItem=styled.li`
    text-align: center;
    margin: 5% auto;
    width: 80%; 
    background-color:rgb(228, 136, 93); 
    border-radius: 10vw; 
    padding: 2%;     
`;

const StyledH3=styled.h3`
    padding: 1% 2%;
    font-size: calc(2px + 1.5vw);
    text-decoration: none;
    color: whitesmoke; 
`; 

export default function Nav(){
    return(
        <StyledNav>
            <StyledList>
                <StyledItem><StyledLink to={`/`}><StyledH3>Home</StyledH3></StyledLink></StyledItem>
                <StyledItem><StyledLink to={`/education.html`}><StyledH3>Education</StyledH3></StyledLink></StyledItem>
                {/* <StyledItem><StyledLink to={'/skills.html'}><StyledH3>Skills</StyledH3></StyledLink></StyledItem> */}
                <StyledItem><StyledLink to={`/projects.html`}><StyledH3>Skills & Projects</StyledH3></StyledLink></StyledItem>
                {/* <StyledItem><Link to={`/experiences.html`}><StyledH3>Other Technical Experiences</StyledH3></Link></StyledItem> */}
                <StyledItem><StyledLink to={`/works.html`}><StyledH3>Work Experiences</StyledH3></StyledLink></StyledItem>
            </StyledList>
        </StyledNav>
    )
}