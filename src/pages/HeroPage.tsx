import { FC, useEffect } from "react";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "../redux/store";
import { fetchAboutInitiatedAction } from "../redux/slice/aboutSlice";
import { aboutSelector } from "../redux/selectors/aboutSelector";
import Button from "../components/Button";
import { scrollToSection } from "../utils/scrollToSection";

const HeroPage: FC<ReduxProps> = ({ about, fetchAbout }) => {
  useEffect(() => {
    if (!about?.id) fetchAbout();
  }, []);

  return (
    <section className="flex items-center bg-gray-100 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col-reverse lg:flex-row gap-4 lg:gap-16 items-center">
        <div>
          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">
            Building reliable,
            <br />
            scalable web systems
          </h1>

          <p className="mt-8 text-lg text-gray-700 leading-relaxed max-w-xl">
            {about.content}
          </p>

          {/* ACTION BUTTONS */}
          <div className="mt-8 mb-4 flex flex-wrap gap-4">
            <Button
              className="border border-gray-300 hover:bg-gray-200 bg-white"
              onClick={() => scrollToSection("skills")}
            >
              View Skills
            </Button>

            <Button
              className="border border-gray-300 hover:bg-gray-200 bg-white"
              onClick={() => scrollToSection("projects")}
            >
              View Projects
            </Button>

            <Button
              className="border border-gray-300 hover:bg-gray-200 bg-white"
              onClick={() => scrollToSection("experience")}
            >
              View Experience
            </Button>

            <Button
              className="border border-gray-300 hover:bg-gray-200 bg-white"
              onClick={() => scrollToSection("media")}
            >
              View Media
            </Button>

            <Button
              className="border border-gray-300 hover:bg-gray-200 bg-white"
              onClick={() => scrollToSection("contact")}
            >
              Contact
            </Button>
          </div>
        </div>

        <div className="w-48 h-48 lg:w-80 lg:h-80 mt-4">
          <img
            src={about.imageUrl}
            alt="Profile"
            className="w-full h-full object-cover rounded-full"
          />
        </div>
      </div>
    </section>
  );
};

const mapStateToProps = (state: AppState) => ({
  about: aboutSelector(state),
});

const mapDispatchToProps = {
  fetchAbout: fetchAboutInitiatedAction,
};

const connector = connect(mapStateToProps, mapDispatchToProps);
type ReduxProps = ConnectedProps<typeof connector>;

export default connector(HeroPage);
