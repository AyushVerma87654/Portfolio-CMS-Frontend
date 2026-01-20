import type { FC } from "react";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "../redux/store";
import HeroPage from "./HeroPage";
import SkillsPage from "./SkillsPage";
import ProjectsPage from "./ProjectsPage";
import ExperiencePage from "./ExperiencePage";
import MediaPage from "./MediaPage";
import ContactPage from "./ContactPage";
import { messagesLoadingSelector } from "../redux/selectors/messagesSelector";
import { aboutLoadingSelector } from "../redux/selectors/aboutSelector";
import { mediaLoadingSelector } from "../redux/selectors/mediaSelector";
import { projectsLoadingSelector } from "../redux/selectors/projectsSelector";
import { skillsLoadingSelector } from "../redux/selectors/skillsSelector";
import { experienceLoadingSelector } from "../redux/selectors/experienceSelector";
import Loading from "../components/Loading";

interface MainPageProps extends ReduxProps {}

const MainPage: FC<MainPageProps> = ({
  mediaLoading,
  messageLoading,
  experienceLoading,
  heroLoading,
  projectLoading,
  skillLoading,
}) => {
  if (
    mediaLoading ||
    messageLoading ||
    experienceLoading ||
    heroLoading ||
    projectLoading ||
    skillLoading
  )
    return <Loading className="h-72" />;

  return (
    <div>
      <section id="hero">
        <HeroPage />
      </section>

      <section id="skills">
        <SkillsPage />
      </section>

      <section id="projects">
        <ProjectsPage />
      </section>

      <section id="experience">
        <ExperiencePage />
      </section>

      <section id="media">
        <MediaPage />
      </section>

      <section id="contact">
        <ContactPage />
      </section>
    </div>
  );
};

const mapStateToProps = (state: AppState) => ({
  messageLoading: messagesLoadingSelector(state),
  heroLoading: aboutLoadingSelector(state),
  mediaLoading: mediaLoadingSelector(state),
  projectLoading: projectsLoadingSelector(state),
  skillLoading: skillsLoadingSelector(state),
  experienceLoading: experienceLoadingSelector(state),
});

const mapDispatchToProps = {};

const connector = connect(mapStateToProps, mapDispatchToProps);

type ReduxProps = ConnectedProps<typeof connector>;

export default connector(MainPage);
