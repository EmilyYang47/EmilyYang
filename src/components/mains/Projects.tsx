import styled from "styled-components";

const StyledProjects=styled.main`
    height: 270vh;
    width: 70%;
    margin: auto; 
    padding-top: 4%; 

    @media  screen and (max-width: 1000px){
        height: 300vh; 
        width: 100%;
    } 
`;

const StyledH2=styled.h2`
    font-size: calc(2px + 4vh); 
    color: rgb(214, 81, 19); 
`; 

const StyledH3=styled.h3`
    font-size: calc(2px + 2.3vh); 
`; 

const StyledP=styled.p`
    font-size: calc(2px + 1.9vh); 
    margin-top: 0.6%;
`; 

const StyledProject=styled.li`
    margin-top: 1.6%; 
`; 

export default function Projects() {
    return (
        <>
            <title>Skills & Technical Projects | Resume</title>
            <StyledProjects id="main-content">
                <StyledH2 id="main-title">Skills</StyledH2>
                <br/>

                <div id="main">
                    <ul>
                        <li> <StyledP><em><b>Programing Languages:</b></em> Proficient in Python, Java; Familiar with Rust, SQL, XQuery, JavaScript, TypeScript</StyledP> </li> 
                        <li> <StyledP><em><b>Frameworks/Libraries:</b></em> Django, Next.js, React, NumPy, Pandas, Matplotlib, PyTorch, TensorFlow</StyledP> </li>     
                        <li> <StyledP><em><b>Databases:</b></em> SQLite, MongoDB, Postgres, SQLAlchemy, SQL, XQuery</StyledP> </li>  
                        <li> <StyledP><em><b>Tools:</b></em> GitHub, GDB, LaTeX, Microsoft Office, Figma, Vercel, Microsoft Azure, OpenShift, Docker Desktop</StyledP> </li>
                        <li> <StyledP><em><b>Languages:</b></em> Fluent in English and Mandarin Chinese; basic communication skills in Spanish </StyledP> </li> 
                    </ul> 
                </div> 
                <br/> 
                <br/> 
                <br/> 


                <StyledH2 id="main-title">Technical Projects</StyledH2>
                <br/>

                <div id="main">
                    <StyledH3>Machine Learning</StyledH3>           
                    <ul> 
                        <StyledProject> <StyledP><em><b>“Math Language Model”</b></em>-- Class project, <u>DS 542 Deep Learning for Data Science</u></StyledP> 
                            <StyledP>November 2025</StyledP>  
                            <ul> 
                                <li> <StyledP>Built and trained a language model using <b><em>PyTorch</em></b>, which is capable of solving mathematical expressions
                                    composed of positive integers, addition operations, and parentheses. The model achieved 100% test
                                    accuracy across a wide range of input expression lengths and digit magnitudes. </StyledP> 
                                </li> 
                            </ul> 
                        </StyledProject>
                        <StyledProject> <StyledP><em><b>“Butterfly-Species Classification”</b></em>-- Class project, <u>DS 542 Deep Learning for Data Science</u></StyledP> 
                            <StyledP>October 2025</StyledP>  
                            <ul> 
                                <li> <StyledP>Independently designed, built, and trained a ten-class classifier convolutional neural network using <b><em>PyTorch</em></b> to classify butterfly species from images. Monitored training performance and experimented with
                                    various architectural choices, hyperparameters, and regularization techniques to address overfitting,
                                    resulting in stable optimization and significantly improved generalization. </StyledP> 
                                </li> 
                            </ul> 
                        </StyledProject>
                        <StyledProject> <StyledP><em><b>“Food Image Classification”</b></em>-- Class project, <u>DS340 Intro Machine Learning and AI</u></StyledP> 
                            <StyledP>March-April 2025</StyledP>  
                            <ul> 
                                <li> <StyledP>Built a food image classification model using the <b><em>Food-101 Dataset</em></b> and transfer learning with <b><em>MobileNetV2</em></b>. </StyledP> </li> 
                                <li> <StyledP>Implemented a two-phase training strategy; evaluated model performance using precision and recall. </StyledP> </li> 
                                <li> <StyledP>Attained 58% test accuracy across 101 food categories, achieving a maximum F1-score of 1.0. </StyledP> </li> 
                            </ul> 
                        </StyledProject>
                        <StyledProject> <StyledP><em><b>“Pokémon battle simulator”</b></em>-- Class project, <u>CS440 Introduction to Artificial Intelligence</u></StyledP> 
                            <StyledP>March 2025</StyledP>  
                            <ul> 
                                <li> <StyledP>Using stochastic Minimax game tree, developed an agent team in a Pokémon battle game that can strategically choose the best Pokémon and best move at each step. </StyledP> </li> 
                            </ul> 
                        </StyledProject> 
                        <StyledProject> <StyledP><em><b>“Stealth”</b></em> ” -- class project, CS440 Introduction to Artificial Intelligence</StyledP> 
                            <StyledP>February 2025</StyledP>  
                            <ul> 
                                <li> <StyledP>Used A* search, developed an agent in a game project who can efficiently navigate toward and destroy the enemy's base tower, collect gold along the way, and return to its spawn location, while avoiding obstacles and evading enemy pursuit. </StyledP> </li> 
                            </ul> 
                        </StyledProject> 

                    </ul> <br/>

                    <StyledH3>Webapp Development</StyledH3>           
                    <ul> 
                        <StyledProject> <StyledP><em><b>“BU-IS&T: Student GenAI File Analysis”</b></em>-- A collaborative project between the BU CDS and BU IS&T departments </StyledP> 
                            <StyledP>January 2026-Present</StyledP>  
                            <ul> 
                                <li> <StyledP>A platform that uses large language models (LLMs) to extract key information from documents and enables users to build, manage, and share their projects. </StyledP>                     
                                </li> 
                            </ul> 
                        </StyledProject> 
                        <StyledProject> <StyledP><em><b>“Attendance Tool”</b></em>-- Class Project, <u>CS 392S Topics in Computer Science: Web Application Development</u> </StyledP> 
                            <StyledP>July 2025</StyledP>  
                            <ul> 
                                <li> <StyledP>Used <b><em>Django</em></b> to develop a focus tool web application with timer and task management features: </StyledP> 
                                    <ul> 
                                        <li> <StyledP>Built and deployed an attendance tracking system, integrating IP check, information gathering and facial verification. </StyledP> </li> 
                                        <li> <StyledP>Led the frontend development with <b><em>Next.js</em></b> and <b><em>React</em></b>; styled interfaces using <b><em>Tailwind CSS</em></b>. </StyledP> </li> 
                                        <li> <StyledP>Integrated <b><em>MongoDB</em></b> to support record creation, retrieval, and update; implemented the information gathering feature. </StyledP> </li> 
                                        <li> <StyledP>Developed the facial verification model using <b><em>InsightFace</em></b>, <b><em>FastAPI</em></b>, and <b><em>Google Cloud Storage</em></b>. </StyledP> </li> 
                                    </ul>                       
                                </li> 
                            </ul> 
                        </StyledProject> 
                        <StyledProject> <StyledP><em><b>“Focus Tool”</b></em>-- Class Project, <u>CS412 Full Stack Software Engineering</u>  </StyledP> 
                            <StyledP>June 2025</StyledP>  
                            <ul> 
                                <li> <StyledP> Using <b><em>Django</em></b>, independently developed a focus tool web application with authentication system and timer and task management features: </StyledP> 
                                    <ul> 
                                        <li> <StyledP>A to-do list with task tagging, automatic sorting, and countdown timers for upcoming to-do items. </StyledP> </li> 
                                        <li> <StyledP>A custom focus timer for selected task, an incentive system, and a focus time analytics. </StyledP> </li> 
                                    </ul>                       
                                </li> 
                            </ul> 
                        </StyledProject> 
                        <StyledProject> <StyledP><em><b>“Mini Facebook”</b></em>-- Class Project, <u>CS412 Full Stack Software Engineering</u>  </StyledP> 
                            <StyledP>June 2025</StyledP>  
                            <ul> 
                                <li> <StyledP>Using <b><em>Django</em></b>, developed a full-stack social networking web application with core Facebook-like features. </StyledP> </li> 
                            </ul> 
                        </StyledProject> 
                        <StyledProject> <StyledP><em><b>“Academico.ai”</b></em>-- Class Project, <u>DS519 Spark! SE X-Lab Practicum</u> </StyledP> 
                            <StyledP>January-April 2025</StyledP>  
                            <ul> 
                                <li> <StyledP>This is a one-semester-long team project, building a chatbot that provides users with suggestions on
                                        research topics and relevant resources and automatically generates knowledge graphs from retrieved
                                        articles. </StyledP> 
                                </li>
                                <li> <StyledP>As a front-end developer, built the user interface using <em><b>Next.js</b></em> and <em><b>React</b></em>. </StyledP> </li> 
                                <li> <StyledP>Successfully designed and validated an approach for extracting entities and relationships from article
                                        metadata to support knowledge graph construction, which was later integrated by the back-end team. </StyledP> 
                                </li> 
                            </ul> 
                        </StyledProject>


                    </ul> <br/>

                    <StyledH3> UX/UI Design </StyledH3>           
                    <ul> 
                        <StyledProject> <StyledP><em><b>“Health Assistant app prototype”</b></em>-- Class project, <u>DS280 Spark! UX/UI Design</u> </StyledP> 
                            <StyledP>September-December 2024</StyledP>  
                            <ul> 
                                <li> <StyledP>Designed a sitemap, wireframes, high-fidelity screens, and finally a clickable prototype of a <b><em>Health Assistant app</em></b> using Figma. </StyledP> </li> 
                                <li> <StyledP>Designed and implemented a usability test for our prototype; refined the clickable prototype based on collected feedback. </StyledP> </li>  
                            </ul> 
                        </StyledProject> 
                    </ul> 
                    <br/> 
                    
                </div> 

            </StyledProjects>
        </>

    )
}