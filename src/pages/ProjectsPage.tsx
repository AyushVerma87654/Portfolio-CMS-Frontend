import { FC, useEffect } from "react";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "../redux/store";
import { fetchProjectsInitiatedAction } from "../redux/slice/projectsSlice";
import { projectsMapSelector } from "../redux/selectors/projectsSelector";

const ProjectsPage: FC<ReduxProps> = ({ projects, fetchProjects }) => {
  useEffect(() => {
    !projects[0]?.id && fetchProjects();
  }, []);

  return (
    <section className="max-w-6xl mx-auto p-8 bg-gray-100">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900">Projects</h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          A selection of projects demonstrating my experience in building
          scalable, maintainable, and user-focused applications.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <article
            key={project.id}
            className="border border-gray-200 rounded-lg p-6 bg-white flex flex-col"
          >
            {/* Project Image */}
            {project.coverImageUrl && (
              <img
                src={project.coverImageUrl}
                alt={project.title}
                className="w-64 h-64 mx-auto object-cover"
              />
            )}

            {/* Title */}
            <h2 className="text-xl font-semibold text-gray-900 mt-3">
              {project.title}
            </h2>

            {/* Description */}
            <p className="mt-3 text-gray-700 leading-relaxed">
              {project.description}
            </p>

            {/* Tech Stack */}
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-sm px-3 py-1 border border-gray-300 rounded-full text-gray-700"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="mt-6 flex flex-wrap gap-6 text-sm font-medium">
              {/* Live Demo */}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Live Demo
                </a>
              )}

              {/* GitHub Links */}
              {project.githubLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-700 hover:underline"
                >
                  GitHub {link.name}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

const mapStateToProps = (state: AppState) => ({
  projects: projectsMapSelector(state),
});

const mapDispatchToProps = {
  fetchProjects: fetchProjectsInitiatedAction,
};

const connector = connect(mapStateToProps, mapDispatchToProps);
type ReduxProps = ConnectedProps<typeof connector>;

export default connector(ProjectsPage);
