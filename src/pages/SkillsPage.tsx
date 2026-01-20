import { FC, useEffect } from "react";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "../redux/store";
import { fetchSkillsInitiatedAction } from "../redux/slice/skillsSlice";
import { skillsMapSelector } from "../redux/selectors/skillsSelector";
import { calculateGroupedSkills } from "../utils/getGroupedSkills";

const SkillsPage: FC<ReduxProps> = ({ skills, fetchSkills }) => {
  useEffect(() => {
    !skills[0]?.id && fetchSkills();
  }, []);

  const groupedSkills = calculateGroupedSkills(skills);

  return (
    <section className="max-w-6xl mx-auto p-8 bg-white">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900">Technical Skills</h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Technologies and tools I use to design, build, and maintain
          production-ready applications.
        </p>
      </div>

      <div className="space-y-8">
        {Object.entries(groupedSkills).map(([category, items]) => (
          <div key={category}>
            <h2 className="text-xl font-semibold text-gray-800 mb-6">
              {category}
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {items.map((skill) => (
                <div
                  key={skill.id}
                  className="border border-gray-200 rounded-lg px-4 py-3 text-sm font-medium text-gray-800 bg-white"
                >
                  {skill.name}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const mapStateToProps = (state: AppState) => ({
  skills: skillsMapSelector(state),
});

const mapDispatchToProps = {
  fetchSkills: fetchSkillsInitiatedAction,
};

const connector = connect(mapStateToProps, mapDispatchToProps);
type ReduxProps = ConnectedProps<typeof connector>;

export default connector(SkillsPage);
