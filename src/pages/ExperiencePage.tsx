import { FC, useEffect } from "react";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "../redux/store";
import { experienceMapSelector } from "../redux/selectors/experienceSelector";
import { fetchExperiencesInitiatedAction } from "../redux/slice/experienceSlice";
import { calculateWorkingDuration } from "../utils/getWorkingDuration";
import { MdOutlineAlternateEmail } from "react-icons/md";

const ExperiencePage: FC<ReduxProps> = ({ experiences, fetchExperiences }) => {
  useEffect(() => {
    !experiences[0]?.id && fetchExperiences();
  }, []);

  return (
    <section className="max-w-6xl mx-auto p-8 bg-white">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900">
          Professional Experience
        </h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Roles and contributions that showcase my experience in building
          scalable, high-quality applications.
        </p>
      </div>

      <div className="space-y-12">
        {experiences.map((exp) => (
          <div
            key={exp.id}
            className="border-l-4 border-blue-600 pl-6 py-4 bg-gray-50 rounded relative"
          >
            <div className="absolute -left-3 top-5 w-6 h-6 bg-blue-600 rounded-full border-2 border-white" />

            <h2 className="text-xl font-semibold text-gray-900">
              {exp.role}
              <span className="flex items-center text-gray-500 font-normal gap-1">
                <MdOutlineAlternateEmail />
                <span className="-mt-1">{exp.company}</span>
              </span>
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              {calculateWorkingDuration(
                exp.currentlyWorking,
                exp.startDate,
                exp.endDate
              )}
            </p>

            <ul className="mt-3 list-disc list-inside text-gray-700 space-y-2">
              {exp.description}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

const mapStateToProps = (state: AppState) => ({
  experiences: experienceMapSelector(state),
});

const mapDispatchToProps = {
  fetchExperiences: fetchExperiencesInitiatedAction,
};

const connector = connect(mapStateToProps, mapDispatchToProps);
type ReduxProps = ConnectedProps<typeof connector>;

export default connector(ExperiencePage);
