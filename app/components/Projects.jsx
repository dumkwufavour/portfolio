"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

const selectedProjectNames = [
  "", // Replace with actual project names
  "ecommerce",
  "survey_reward_sys",
  "mybot",
];

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get(
          "https://api.github.com/users/dumkwufavour/repos"
        );
        const selectedProjects = response.data.filter((project) =>
          selectedProjectNames.includes(project.name)
        );
        setProjects(selectedProjects);
      } catch (error) {
        console.error("Error fetching GitHub projects:", error);
      }
    };

    fetchProjects();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4 text-warmDark text-center">
        My GitHub Projects
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="p-4 border border-x-warmOrange border-y-warmDark shadow-lg hover:shadow-warmOrange rounded-lg hover:shadow-lg transition-shadow duration-300"
          >
            <h2 className="text-xl font-semibold text-center text-warmOrange">
              {project.name}
            </h2>
            <p className="text-gray-700 text-center text-warmDark">
              {project.description}
            </p>
            <Link
              href={project.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex justify-center items-center text-warm hover:underline mt-5 bg-warmOrange rounded-md px-10"
            >
              View on GitHub
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
