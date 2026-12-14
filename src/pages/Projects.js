import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "../components/ProjectCard";
import asteroidsVideo from "../assets/Asteroids_Recording.mp4";
import drivesenseVideo from "../assets/drivesenseClipped.mp4";
import shardsVideo from "../assets/seltClipped.mp4";
import commNetsImg from "../assets/commNets.png";
import imageSegVideo from "../assets/Image_Seg.mp4";
import geoGenieVideo from "../assets/GeoGenie.mp4";
import tweetSentImg from "../assets/tweetSentimentAnalysis.png";
import streamlineVideo from "../assets/StreamlineDemo.mp4"
import summitSlopeVideo from "../assets/SummitSlopeDemo.mp4"
import voice_auto from "../assets/Voice_Controlled_Auto_Demo.mp4"
import compSecurityVideo from "../assets/CompSecurity_Video.mp4"
import moveRecommenderVideo from "../assets/MDB_Project_Demo.mp4"
import "../styles/Projects.css";

const Projects = () => {
  return (
    <section className="project-section" id="projects">
      <Container>
        <h1 className="project-heading">
          My <span className="purple">Projects</span>
        </h1>
        <Row className="justify-content-center">
          <Col md={6} lg={4} className="project-card d-flex">
            <ProjectCard
              videoPath={streamlineVideo}
              title="🍺 Streamline Bar App"
              description="Developed a full-stack bar management application using React, Django, and Flutter. Implemented mobile ordering, role-based access, real-time order tracking, and analytics using AWS and REST APIs."
              ghLink="https://github.com/uiowaSEP2025/sep2025-project-team_001"
            />
          </Col>

          <Col md={6} lg={4} className="project-card d-flex">
            <ProjectCard
              videoPath={imageSegVideo}
              title="👁️🤖ML For Images"
              description="Built a real-time machine learning model to track pupil movement in eye images, enabling eye-based interaction with 99.5% segmentation accuracy at 60Hz. Designed for assistive communication and optimized for both speed and efficiency."
            />
          </Col>

          <Col md={6} lg={4} className="project-card d-flex">
            <ProjectCard
              videoPath={voice_auto}
              title="🗣️ Voice Controlled Automobile"
              description="Built an Arduino-based voice-controlled car using C/C++, integrating voice recognition, four DC motors, adjustable speeds, driving modes, and LED indicators."              ghLink="https://github.com/ShaunRichter/Embedded-Systems/tree/main/Project"
            />
          </Col>

          <Col md={6} lg={4} className="project-card d-flex">
            <ProjectCard
              videoPath={drivesenseVideo}
              title="🚗 DriveSense"
              description="We utilized computer vision to monitor and record driver distractedness. We used a Raspberry Pi and Teachable Machine for our machine learning model. We also constructed a React dashboard application for data visualization."
              ghLink="https://github.com/ShaunRichter/ECE-5550-Internet-of-Things"
            />
          </Col>

          <Col md={6} lg={4} className="project-card d-flex">
            <ProjectCard
              videoPath={shardsVideo}
              title="💎Shards of the Grid"
              description="Our team developed a multiplayer game with Generative AI components in the form of a SaaS application using the Rails web framework."
              ghLink="https://github.com/olduiowahjmjohnsonSELT2024/projectdirectory-selt_2024_team_003"
            />
          </Col>

          <Col md={6} lg={4} className="project-card d-flex">
            <ProjectCard
              videoPath={summitSlopeVideo}
              title="🏔️ Summit Slope VR"
              description="Developed a Unity VR game for the Meta Quest 2 where players race up a steep slope while dodging incoming projectiles. Implemented multiple difficulty levels, power-ups, knockback physics, and a competitive scoreboard."
            />
          </Col>

          <Col md={6} lg={4} className="project-card d-flex">
            <ProjectCard
              videoPath={compSecurityVideo}
              title="🔐 Understanding and Mitigating Browser Fingerprinting"
              description="Co-authored a research paper examining browser fingerprinting and its use in online tracking. Explored techniques such as browser attribute standardization, randomization, and fingerprinting script detection to evaluate their effectiveness in improving online privacy."
              paperRoute="/research-paper"
            />
          </Col>

          <Col md={6} lg={4} className="project-card d-flex">
            <ProjectCard
              videoPath={moveRecommenderVideo}
              title="🍿 Movie Recommender"
              description="A database-driven movie recommender using PostgreSQL, Redis caching, and Flask. Implemented cosine similarity on movie rating data to generate personalized movie recommendations."
              ghLink="https://github.com/ShaunRichter/Movie_Recommender"
            />
          </Col>

          <Col md={6} lg={4} className="project-card d-flex">
            <ProjectCard
              videoPath={asteroidsVideo}
              title="☄️ Asteroids Arcade Game"
              description="Added features to Asteroids using OOP, dynamic memory, SFML, inheritance & polymorphism. Also helped 100+ students learn advanced C++ concepts as a TA."
              ghLink="https://github.com/ShaunRichter/Computers-In-Engineering/tree/main/hw7"
            />
          </Col>

          <Col md={6} lg={4} className="project-card d-flex">
            <ProjectCard
              imgPath={commNetsImg}
              title="📡 Comm Nets Protocol"
              description="Designed a secure and efficient messaging protocol over UDP for fast client-server communication. Features a lightweight handshake system, password protection, and custom packet headers to store and verify messages reliably."
              ghLink="https://github.com/ShaunRichter/Communication-Networks"
            />
          </Col>

          <Col md={6} lg={4} className="project-card d-flex">
            <ProjectCard
              videoPath={geoGenieVideo}
              title="🌍 GeoGenie"
              description="An AI-powered assistant for GeoGuessr that uses the OpenAI API to detect game start, predict location from images, and narrate guesses using ElevenLabs text-to-speech. Combines computer vision, language models, and Google Maps to enhance gameplay with real-time location assistance."
              ghLink="https://github.com/ShaunRichter/GAIT-GeoGuessr"
            />
          </Col>

          <Col md={6} lg={4} className="project-card d-flex">
            <ProjectCard
              imgPath={tweetSentImg}
              title="🐦TweetMood"
              description="We built sentiment classifiers using traditional ML and fine-tuned LLMs (BERT, DistilBERT, GPT-2) on the Sentiment140 dataset to analyze tweet polarity."
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Projects;