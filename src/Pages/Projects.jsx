import React from "react";
import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import movieImg from "../assets/movie_recommendation.jpeg";
import sentimentImg from "../assets/sentiment_analysis.png";
import portfolioImg from "../assets/portfolio.jpeg";
import chatbot from "../assets/chatbot.jpeg";
import realestate from "../assets/realestate.jpeg";

const Projects = ({ theme }) => {
  const projects = [
    {
      title: "AI Doctro Chatbot",
      description: "This project is a chatbot using the NLP technologies, Cosine Similarity and Streamlit that descirbe the disease and medicine and doctors recommendation(if needed) based on user symptoms. User tell the symptoms through the chat to the bot and it tells about the disease it could be, what medicine should be taken and if the condition is serious, it also suggest the docotr user need to visit.",
      tags: ["Python", "NLTK","NLP","Cosine Similarity", "Streamlit", "Pandas"],
      demoLink: "#",
      codeLink: "#",
      image: chatbot
    },
    {
      title: "Amazon Review Sentiment Analysis",
      description: "ML model using RandomForestClassifier and Streamlit that help to analyze the sentiment of a review over the amazon platfomr accroring to the users review over a product and genres with 85% accuracy.",
      tags: ["Python", "Scikit-learn", "Streamlit", "Pandas"],
      demoLink: "#",
      codeLink: "#",
      image: sentimentImg
    },
    {
      title: "Movie Recommendation System",
      description: "ML model using KNN algorithm and Streamlit that recommends movies based on user preferences and genres with 85% accuracy.",
      tags: ["Python", "Scikit-learn", "Streamlit", "Pandas"],
      demoLink: "#",
      codeLink: "#",
      image: movieImg
    },
    {
      title: "Portfolio",
      description: "Interactive platform that helps users create professional portfolios with customizable templates and AI suggestions.",
      tags: ["React","Tailwind CSS"],
      demoLink: "#",
      codeLink: "#",
      image: portfolioImg
    },
    {
      title: "Prime Properties - Real Estate web application",
      description: "A web application soltion for a real estate company, provide user a attractive user interface. In this web application user can see the detail of the properties in the form of pdf by downloading it, send any query to the admin through email, can login and access more information about the proerties and company.",
      tags: ["React", "TailwindCSS", "Nodemailer", "pdflib","MySQL"],
      demoLink: "#",
      codeLink: "#",
      image: realestate
    },
  ];

  return (
    <div id="projects" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mb-16 text-center"
      >
        <h2 className={`text-3xl md:text-5xl font-bold leading-tight md:leading-[1.5] mb-2 md:mb-4 ${
          theme === 'dark'
            ? 'text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500'
            : 'text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-700'
        }`}>
          My Projects
        </h2>
        <p className={`text-lg max-w-3xl mx-auto ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
        }`}>
          Here are some of my featured projects. Each one was built to solve specific problems and demonstrate different skills.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <ProjectCard 
              project={project} 
              theme={theme} 
              index={index}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;